"""Flight control, singleflight request coalescing, and RPC throttling for OpenHVAC."""

from __future__ import annotations

import asyncio
from collections.abc import Callable, Coroutine
import logging
import time
from typing import TYPE_CHECKING, Any, Final

from homeassistant.core import HomeAssistant

from ..const import (
    DEFAULT_MAC_SUFFIX_LEN,
    ESPHOME_DOMAIN,
    SERVICE_SUFFIX_REQUEST_TELEMETRY,
    TELEMETRY_COOLDOWN_SEC,
    TELEMETRY_RPC_TIMEOUT_SEC,
)
from .helpers import async_get_parent_device, clean_mac, mac_suffix
from .node_presence import PresenceSignal

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)


class SingleFlightGate:
    """Coalesces concurrent asynchronous requests for identical operations into a single execution."""

    def __init__(self) -> None:
        self._inflight: dict[str, asyncio.Future[Any]] = {}
        self._lock = asyncio.Lock()

    async def execute(
        self,
        key: str,
        coro_fn: Callable[[], Coroutine[Any, Any, Any]],
    ) -> Any:
        """Execute coro_fn once for the given key among concurrent callers.

        All concurrent callers await the same in-flight task/future and receive the identical result.
        """
        async with self._lock:
            if key in self._inflight:
                _LOGGER.debug("SingleFlight coalescing concurrent request for key: %s", key)
                return await self._inflight[key]

            loop = asyncio.get_running_loop()
            fut: asyncio.Future[Any] = loop.create_future()
            self._inflight[key] = fut

        try:
            result = await coro_fn()
            if not fut.done():
                fut.set_result(result)
            return result
        except BaseException as err:
            if not fut.done():
                fut.set_exception(err)
            raise
        finally:
            async with self._lock:
                self._inflight.pop(key, None)


class NodeRpcCoordinator:
    """Flight controller for OpenHVAC node hardware RPCs.

    Guarantees:
    1. SingleFlight coalescing across concurrent UI probes, focus events, and poller tasks.
    2. Freshness TTL cooldown to protect microcontroller RAM/CPU from request stampedes.
    3. Failure decoupling: opportunistic UI probes cannot inadvertently mark a live device OFFLINE.
    """

    def __init__(
        self,
        hass: HomeAssistant,
        mac: str,
        node: OpenHVACNodeController | None = None,
        cooldown_sec: float = TELEMETRY_COOLDOWN_SEC,
        singleflight: SingleFlightGate | None = None,
        presence: Any = None,
    ) -> None:
        self.hass = hass
        self.mac = mac
        self.node = node
        self.presence = presence or (node.presence if node and hasattr(node, "presence") else None)
        self.cooldown_sec = cooldown_sec
        self.singleflight = singleflight or SingleFlightGate()

        self.last_rpc_monotonic: float = 0.0
        self._rpc_lock = asyncio.Lock()
        self._pending_telemetry_future: asyncio.Future[dict[str, Any]] | None = None

    def is_cached_fresh(self, max_age_sec: float | None = None) -> bool:
        """Return True if a successful telemetry payload was received within the freshness window."""
        if self.last_rpc_monotonic <= 0.0:
            return False

        if max_age_sec is None:
            # Dynamic cooldown: adapt to active polling interval (70% of poll cadence, max 2.0s)
            # This ensures that in 1.0s focused polling, cooldown is 0.7s so every 1.0s tick hits the network!
            poll_interval = getattr(self.node, "effective_interval_s", None)
            if isinstance(poll_interval, (int, float)) and poll_interval > 0:
                max_age = min(poll_interval * 0.7, self.cooldown_sec)
            else:
                max_age = self.cooldown_sec
        else:
            max_age = max_age_sec

        return (time.monotonic() - self.last_rpc_monotonic) < max_age

    def resolve_telemetry_service_name(
        self, esphome_services: dict[str, Any] | None = None
    ) -> str | None:
        """Resolve the exact ESPHome service name for this device."""
        if esphome_services is None:
            esphome_services = self.hass.services.async_services().get(ESPHOME_DOMAIN, {})

        clean = clean_mac(self.mac).lower()
        suffix = mac_suffix(self.mac, DEFAULT_MAC_SUFFIX_LEN).lower()
        parent = async_get_parent_device(self.hass, self.mac)

        for s_name in esphome_services:
            if s_name.endswith(SERVICE_SUFFIX_REQUEST_TELEMETRY):
                s_lower = s_name.lower()
                if clean in s_lower or suffix in s_lower:
                    return s_name

        if parent and parent.name:
            parent_slug = parent.name.lower().replace(" ", "_").replace("-", "_")
            for s_name in esphome_services:
                if s_name.endswith(SERVICE_SUFFIX_REQUEST_TELEMETRY):
                    if parent_slug in s_name.lower():
                        return s_name

        telemetry_candidates = [
            s for s in esphome_services if s.endswith(SERVICE_SUFFIX_REQUEST_TELEMETRY)
        ]
        if len(telemetry_candidates) == 1:
            return telemetry_candidates[0]

        return None

    def notify_telemetry_received(self, data: dict[str, Any]) -> None:
        """Called when a telemetry event arrives to resolve any pending future and record timestamp."""
        self.last_rpc_monotonic = time.monotonic()
        if self._pending_telemetry_future and not self._pending_telemetry_future.done():
            self._pending_telemetry_future.set_result(data)

    async def async_request_telemetry(
        self,
        timeout: float = TELEMETRY_RPC_TIMEOUT_SEC,
        force: bool = False,
        is_flashing: bool = False,
        caller_is_probe: bool = False,
        get_cached_fn: Callable[[], dict[str, Any]] | None = None,
        on_data_fn: Callable[[dict[str, Any]], dict[str, Any]] | None = None,
    ) -> dict[str, Any]:
        """Execute hardware telemetry RPC protected by SingleFlight and Freshness Cooldown."""
        cached_data = get_cached_fn() if get_cached_fn else {}

        # 1. Flash protection: Never send telemetry RPC during active firmware flashing
        if is_flashing:
            _LOGGER.debug("Skipping telemetry RPC for %s: OTA update in progress", self.mac)
            return dict(cached_data)

        # 2. Freshness Gate (Cooldown): If data was fetched within cooldown_sec, reuse it immediately
        if not force and self.is_cached_fresh():
            _LOGGER.debug(
                "Telemetry for %s is fresh (age: %.2fs < %.1fs). Returning cache without network hit.",
                self.mac,
                time.monotonic() - self.last_rpc_monotonic,
                self.cooldown_sec,
            )
            cached_copy = dict(cached_data)
            cached_copy["_cached"] = True
            return cached_copy

        # 3. SingleFlight Coalescing: All concurrent callers share one execution
        flight_key = f"telemetry_{clean_mac(self.mac)}"
        result = await self.singleflight.execute(
            flight_key,
            lambda: self._async_execute_telemetry_rpc(
                timeout=timeout,
                caller_is_probe=caller_is_probe,
                get_cached_fn=get_cached_fn,
                on_data_fn=on_data_fn,
            ),
        )
        if result and not result.get("_cached"):
            self.last_rpc_monotonic = time.monotonic()
        return result

    async def _async_execute_telemetry_rpc(
        self,
        timeout: float,
        caller_is_probe: bool,
        get_cached_fn: Callable[[], dict[str, Any]] | None,
        on_data_fn: Callable[[dict[str, Any]], dict[str, Any]] | None,
    ) -> dict[str, Any]:
        """Internal worker executing the actual ESPHome service call under RPC lock."""
        matched_service = self.resolve_telemetry_service_name()
        if not matched_service:
            cached = dict(get_cached_fn() if get_cached_fn else {})
            if cached:
                cached["_cached"] = True
            return cached

        async with self._rpc_lock:
            loop = asyncio.get_running_loop()
            self._pending_telemetry_future = loop.create_future()
            try:
                # 1. Primary Modern RPC: Attempt direct request-response call (api.respond)
                response = None
                try:
                    response = await self.hass.services.async_call(
                        ESPHOME_DOMAIN,
                        matched_service,
                        blocking=True,
                        return_response=True,
                    )
                except Exception as call_err:
                    if (
                        "return_response=True" in str(call_err)
                        or "does not return responses" in str(call_err)
                    ):
                        await self.hass.services.async_call(
                            ESPHOME_DOMAIN,
                            matched_service,
                            blocking=True,
                            return_response=False,
                        )
                    else:
                        raise

                if isinstance(response, dict) and response:
                    _LOGGER.debug(
                        "Received direct api.respond telemetry from %s: %s keys",
                        self.mac,
                        len(response),
                    )
                    self.last_rpc_monotonic = time.monotonic()
                    return on_data_fn(response) if on_data_fn else response

                # 2. Event fallback: Wait for openhvac_telemetry_event on the bus
                res = await asyncio.wait_for(self._pending_telemetry_future, timeout)
                self.last_rpc_monotonic = time.monotonic()
                return res

            except asyncio.TimeoutError:
                _LOGGER.debug(
                    "Timed out (%.1fs) waiting for telemetry response from %s (probe=%s)",
                    timeout,
                    self.mac,
                    caller_is_probe,
                )
                # Failure Decoupling: Opportunistic probes do NOT trigger RPC_TIMEOUT on presence!
                if not caller_is_probe and self.presence:
                    self.presence.signal(PresenceSignal.RPC_TIMEOUT)

            except Exception as err:
                _LOGGER.debug("Could not call telemetry service %s: %s (probe=%s)", matched_service, err, caller_is_probe)
                if not caller_is_probe and self.presence:
                    self.presence.signal(PresenceSignal.RPC_ERROR, {"error": str(err)})

            finally:
                self._pending_telemetry_future = None

        cached = dict(get_cached_fn() if get_cached_fn else {})
        if cached:
            cached["_cached"] = True
        return cached
