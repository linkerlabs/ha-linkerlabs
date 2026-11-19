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

    def resolve_esphome_service_name(
        self, action_suffix: str, esphome_services: dict[str, Any] | None = None
    ) -> str | None:
        """Resolve the exact ESPHome service name for this device by action suffix."""
        if esphome_services is None:
            esphome_services = self.hass.services.async_services().get(ESPHOME_DOMAIN, {})

        clean = clean_mac(self.mac).lower()
        suffix = mac_suffix(self.mac, DEFAULT_MAC_SUFFIX_LEN).lower()
        parent = async_get_parent_device(self.hass, self.mac)

        for s_name in esphome_services:
            if s_name.endswith(action_suffix):
                s_lower = s_name.lower()
                if clean in s_lower or suffix in s_lower:
                    return s_name

        if parent and parent.name:
            parent_slug = parent.name.lower().replace(" ", "_").replace("-", "_")
            for s_name in esphome_services:
                if s_name.endswith(action_suffix):
                    if parent_slug in s_name.lower():
                        return s_name

        candidates = [
            s for s in esphome_services if s.endswith(action_suffix)
        ]
        if len(candidates) == 1:
            return candidates[0]

        return None

    def resolve_telemetry_service_name(
        self, esphome_services: dict[str, Any] | None = None
    ) -> str | None:
        """Resolve the exact ESPHome request_telemetry service name for this device."""
        return self.resolve_esphome_service_name(SERVICE_SUFFIX_REQUEST_TELEMETRY, esphome_services)

    async def async_request_telemetry(
        self,
        subpath: str = "all",
        timeout: float = TELEMETRY_RPC_TIMEOUT_SEC,
        force: bool = False,
        is_flashing: bool = False,
        is_verdict_query: bool = False,
        caller_is_probe: bool = False,
        get_cached_fn: Callable[[], dict[str, Any]] | None = None,
        on_data_fn: Callable[[dict[str, Any]], dict[str, Any]] | None = None,
    ) -> dict[str, Any]:
        """Execute hardware telemetry RPC protected by SingleFlight and Freshness Cooldown."""
        cached_data = get_cached_fn() if get_cached_fn else {}

        # 1. Flash protection: Never send routine telemetry during active LAN binary chunk streaming (port 3232)
        # Edge bootloader verdict queries (subpath="flash" or is_verdict_query=True) are strictly exempt.
        if is_flashing and subpath != "flash" and not is_verdict_query:
            _LOGGER.debug("Skipping routine telemetry RPC for %s: LAN OTA streaming active", self.mac)
            return dict(cached_data)

        # 2. Freshness Gate (Cooldown): If data was fetched within cooldown_sec and full snapshot requested, reuse it
        if not force and subpath in ("all", "") and self.is_cached_fresh():
            _LOGGER.debug(
                "Telemetry for %s is fresh (age: %.2fs < %.1fs). Returning cache without network hit.",
                self.mac,
                time.monotonic() - self.last_rpc_monotonic,
                self.cooldown_sec,
            )
            cached_copy = dict(cached_data)
            cached_copy["_cached"] = True
            return cached_copy

        # 3. SingleFlight Coalescing: All concurrent callers share one execution per subpath
        flight_key = f"telemetry_{clean_mac(self.mac)}_{subpath}"
        result = await self.singleflight.execute(
            flight_key,
            lambda: self._async_execute_telemetry_rpc(
                subpath=subpath,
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
        subpath: str,
        timeout: float,
        caller_is_probe: bool,
        get_cached_fn: Callable[[], dict[str, Any]] | None,
        on_data_fn: Callable[[dict[str, Any]], dict[str, Any]] | None,
    ) -> dict[str, Any]:
        """Internal worker executing direct api.respond request-response via Native API."""
        matched_service = self.resolve_telemetry_service_name()
        if not matched_service:
            cached = dict(get_cached_fn() if get_cached_fn else {})
            if cached:
                cached["_cached"] = True
            return cached

        # Parent ESPHome connection gate: Never fire service calls if parent device is known disconnected
        if self.presence and hasattr(self.presence, "is_parent_available"):
            if self.presence.is_parent_available() is False:
                _LOGGER.debug(
                    "Skipping telemetry RPC for %s: parent ESPHome connection is offline/unavailable",
                    self.mac,
                )
                cached = dict(get_cached_fn() if get_cached_fn else {})
                if cached:
                    cached["_cached"] = True
                return cached

        async with self._rpc_lock:
            try:
                service_data = {"subpath": subpath} if subpath else {}
                response = await asyncio.wait_for(
                    self.hass.services.async_call(
                        ESPHOME_DOMAIN,
                        matched_service,
                        service_data=service_data,
                        blocking=True,
                        return_response=True,
                    ),
                    timeout=timeout,
                )

                if isinstance(response, dict) and response:
                    _LOGGER.debug(
                        "Received direct api.respond telemetry (subpath=%s) from %s: %s keys",
                        subpath,
                        self.mac,
                        len(response),
                    )
                    self.last_rpc_monotonic = time.monotonic()
                    return on_data_fn(response) if on_data_fn else response

                # Empty or invalid response -> Treat as RPC timeout / no data received
                _LOGGER.debug("Received empty direct api.respond response from %s (subpath=%s)", self.mac, subpath)
                if not caller_is_probe and self.presence:
                    self.presence.signal(PresenceSignal.RPC_TIMEOUT)

            except asyncio.TimeoutError:
                _LOGGER.debug(
                    "Timed out (%.1fs) waiting for direct api.respond from %s (subpath=%s, probe=%s)",
                    timeout,
                    self.mac,
                    subpath,
                    caller_is_probe,
                )
                if not caller_is_probe and self.presence:
                    self.presence.signal(PresenceSignal.RPC_TIMEOUT)

            except Exception as err:
                err_msg = str(err)
                _LOGGER.debug(
                    "Could not call telemetry service %s (subpath=%s): %s (probe=%s)",
                    matched_service,
                    subpath,
                    err_msg,
                    caller_is_probe,
                )
                if not caller_is_probe and self.presence:
                    # Action validation errors (e.g. service does not support return_response on older/recovery firmware)
                    # are software schema mismatches, NOT hardware transport drops.
                    if "does not return responses" in err_msg or "ServiceValidationError" in type(err).__name__:
                        _LOGGER.warning(
                            "Device %s is running baseline/recovery firmware without api.respond support. Keeping device ONLINE.",
                            self.mac,
                        )
                        # Do not mark OFFLINE! Keep current presence intact.
                    elif any(s in type(err).__name__.lower() for s in ("connection", "socket", "timeout", "oserror", "brokenpipe")):
                        self.presence.signal(PresenceSignal.RPC_ERROR, {"error": err_msg})
                    else:
                        self.presence.signal(PresenceSignal.RPC_TIMEOUT)

        cached = dict(get_cached_fn() if get_cached_fn else {})
        if cached:
            cached["_cached"] = True
        return cached
