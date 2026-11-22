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
from .telemetry_pipeline import (
    INTERNAL_TRANSPORT_KEYS,
    OTA_EXEMPT_SUBPATHS,
    TelemetrySubpath,
    extract_telemetry_error,
    get_slice_ttl,
    sanitize_telemetry_payload,
    validate_telemetry_subpath,
)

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

        self._supports_modern_subpaths: bool | None = None
        self._last_rpc_by_subpath: dict[TelemetrySubpath, float] = {}
        self._rpc_lock = asyncio.Lock()

    def is_cached_fresh(
        self,
        subpath: str | TelemetrySubpath,
        max_age_sec: float | None = None,
    ) -> bool:
        """Return True if a successful telemetry payload was received within the slice freshness window."""
        try:
            validated_subpath = validate_telemetry_subpath(subpath)
        except ValueError:
            return False

        last_ts = self._last_rpc_by_subpath.get(validated_subpath)
        if last_ts is None:
            return False

        if max_age_sec is None:
            poll_interval = getattr(self.node, "effective_interval_s", None)
            if not isinstance(poll_interval, (int, float)):
                poll_interval = None
            if poll_interval is not None and poll_interval > 0:
                max_age = min(get_slice_ttl(validated_subpath, poll_interval), self.cooldown_sec)
            else:
                max_age = min(get_slice_ttl(validated_subpath, None), self.cooldown_sec)
        else:
            max_age = max_age_sec

        if max_age == float("inf"):
            return True

        return (time.monotonic() - last_ts) < max_age

    def invalidate_slice(self, subpath: str | TelemetrySubpath | None = None) -> None:
        """Invalidate cache freshness for a specific slice or all slices upon reboot."""
        if subpath is None:
            self._last_rpc_by_subpath.clear()
        else:
            try:
                validated = validate_telemetry_subpath(subpath)
                self._last_rpc_by_subpath.pop(validated, None)
            except ValueError:
                pass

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
        subpath: str | TelemetrySubpath = TelemetrySubpath.LIVE,
        timeout: float = TELEMETRY_RPC_TIMEOUT_SEC,
        force: bool = False,
        is_flashing: bool = False,
        is_verdict_query: bool = False,
        caller_is_probe: bool = False,
        get_cached_fn: Callable[[], dict[str, Any]] | None = None,
        on_data_fn: Callable[[dict[str, Any]], dict[str, Any]] | None = None,
    ) -> dict[str, Any]:
        """Execute hardware telemetry RPC protected by SingleFlight and Freshness Cooldown."""
        validated_subpath = validate_telemetry_subpath(subpath)
        cached_data = get_cached_fn() if get_cached_fn else {}

        # 1. Flash protection: Never send routine telemetry during active LAN binary chunk streaming (port 3232)
        # Edge bootloader verdict queries (subpath=OTA or is_verdict_query=True) are strictly exempt.
        if is_flashing and validated_subpath not in OTA_EXEMPT_SUBPATHS and not is_verdict_query:
            _LOGGER.debug(
                "Skipping routine telemetry RPC for %s: LAN OTA streaming active", self.mac
            )
            return dict(cached_data)

        # 2. Freshness Gate (Per-Slice Cooldown): If slice data is fresh, return cache without network hit
        if not force and self.is_cached_fresh(validated_subpath):
            _LOGGER.debug(
                "Telemetry [%s] for %s is fresh. Returning cache without network hit.",
                validated_subpath.value,
                self.mac,
            )
            cached_copy = dict(cached_data)
            cached_copy["_cached"] = True
            return cached_copy

        # 3. SingleFlight Coalescing: All concurrent callers share one execution per subpath
        flight_key = f"telemetry_{clean_mac(self.mac)}_{validated_subpath.value}"
        result = await self.singleflight.execute(
            flight_key,
            lambda: self._async_execute_telemetry_rpc(
                subpath=validated_subpath,
                timeout=timeout,
                caller_is_probe=caller_is_probe,
                get_cached_fn=get_cached_fn,
                on_data_fn=on_data_fn,
            ),
        )
        if result and not result.get("_cached"):
            self._last_rpc_by_subpath[validated_subpath] = time.monotonic()
        return result

    async def _async_execute_telemetry_rpc(
        self,
        subpath: TelemetrySubpath,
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
                subpath_arg = (
                    TelemetrySubpath.SYSTEM.value
                    if self._supports_modern_subpaths is False and subpath == TelemetrySubpath.LIVE
                    else subpath.value
                )
                service_data = {"subpath": subpath_arg}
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

                sanitized = sanitize_telemetry_payload(response)
                if sanitized:
                    if self.presence:
                        self.presence.signal(PresenceSignal.HEARTBEAT)
                    _LOGGER.debug(
                        "Received direct api.respond telemetry (subpath=%s) from %s: %s keys",
                        subpath.value,
                        self.mac,
                        len(sanitized),
                    )
                    self._last_rpc_by_subpath[subpath] = time.monotonic()
                    return on_data_fn(sanitized) if on_data_fn else sanitized

                err_code, requested = extract_telemetry_error(response)
                if err_code:
                    if self.presence:
                        self.presence.signal(PresenceSignal.HEARTBEAT)
                    _LOGGER.debug(
                        "Device %s returned application-level telemetry error: %s (requested=%s)",
                        self.mac,
                        err_code,
                        requested,
                    )
                    # If legacy baseline firmware rejects live/ota subpaths, immediately query universal 'system' route
                    if (
                        err_code == "unknown_subpath"
                        and subpath in (TelemetrySubpath.LIVE, TelemetrySubpath.OTA)
                        and self._supports_modern_subpaths is not False
                    ):
                        self._supports_modern_subpaths = False
                        _LOGGER.info(
                            "Device %s is running legacy baseline firmware without '%s' subpath. Fallback to universal 'system' telemetry.",
                            self.mac,
                            subpath.value,
                        )
                        try:
                            fb_resp = await asyncio.wait_for(
                                self.hass.services.async_call(
                                    ESPHOME_DOMAIN,
                                    matched_service,
                                    service_data={"subpath": TelemetrySubpath.SYSTEM.value},
                                    blocking=True,
                                    return_response=True,
                                ),
                                timeout=timeout,
                            )
                            sanitized_fb = sanitize_telemetry_payload(fb_resp)
                            if sanitized_fb:
                                self._last_rpc_by_subpath[subpath] = time.monotonic()
                                return on_data_fn(sanitized_fb) if on_data_fn else sanitized_fb
                        except Exception as fb_err:
                            _LOGGER.debug("Legacy baseline telemetry fallback failed for %s: %s", self.mac, fb_err)

                    # Application-level error is NOT a network transport drop; never trigger RPC_TIMEOUT!
                    cached = dict(get_cached_fn() if get_cached_fn else {})
                    if cached:
                        cached["_cached"] = True
                    return cached

                # Empty or invalid response -> Treat as RPC timeout / no data received only if response was truly empty
                _LOGGER.debug(
                    "Received empty or invalid direct api.respond response from %s (subpath=%s)",
                    self.mac,
                    subpath.value,
                )
                if not caller_is_probe and self.presence:
                    self.presence.signal(PresenceSignal.RPC_TIMEOUT)

            except asyncio.TimeoutError:
                _LOGGER.debug(
                    "Timed out (%.1fs) waiting for direct api.respond from %s (subpath=%s, probe=%s)",
                    timeout,
                    self.mac,
                    subpath.value,
                    caller_is_probe,
                )
                if not caller_is_probe and self.presence:
                    self.presence.signal(PresenceSignal.RPC_TIMEOUT)

            except Exception as err:
                err_msg = str(err)
                _LOGGER.debug(
                    "Could not call telemetry service %s (subpath=%s): %s (probe=%s)",
                    matched_service,
                    subpath.value,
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
