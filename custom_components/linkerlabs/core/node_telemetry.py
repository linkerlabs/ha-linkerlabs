"""Node Telemetry and Diagnostic Metrics Manager for OpenHVAC."""

from __future__ import annotations

import asyncio
from collections.abc import Callable
from enum import StrEnum
import json
import logging
from typing import TYPE_CHECKING, Any

from homeassistant.core import HomeAssistant

from ..const import (
    CONF_TELEMETRY_MODE,
    DEFAULT_MAC_SUFFIX_LEN,
    DEFAULT_TELEMETRY_MODE,
    ESPHOME_DOMAIN,
    PROBE_TIMEOUT_DEFAULT,
    SERVICE_SUFFIX_REQUEST_TELEMETRY,
    TELEMETRY_FAST_TIMEOUT_SEC,
    TELEMETRY_INTERVAL_FOCUSED_ECO,
    TELEMETRY_INTERVAL_FOCUSED_RESPONSIVE,
    TELEMETRY_INTERVAL_RELAXED_ECO,
    TELEMETRY_INTERVAL_RELAXED_RESPONSIVE,
    TELEMETRY_MODE_ECO,
    TELEMETRY_RPC_TIMEOUT_SEC,
)
from .helpers import async_get_parent_device, clean_mac, mac_suffix
from .node_presence import PresenceSignal

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)


class TelemetryState(StrEnum):
    """Discrete operational states of adaptive telemetry tracking."""

    OFF = "off"
    ECO = "eco"
    REAL = "real"


class NodeTelemetryManager:
    """Manages ESPHome Native API telemetry RPC, payload unpacking, and metadata persistence."""

    def __init__(
        self,
        hass: HomeAssistant,
        mac: str,
        node: OpenHVACNodeController | None = None,
        on_telemetry_updated: Callable[[dict[str, Any]], None] | None = None,
    ) -> None:
        """Initialize the telemetry manager."""
        self.hass = hass
        self.mac = mac
        self.node = node
        self.on_telemetry_updated = on_telemetry_updated

        self._state: TelemetryState = TelemetryState.OFF
        self.advanced_telemetry: dict[str, Any] = {}
        self.last_telemetry_snapshot: dict[str, Any] = {}
        self.custom_notes: str = ""
        self.indoor_model: str = ""
        self.outdoor_model: str = ""
        self.location_tag: str = ""

        self._rpc_lock = asyncio.Lock()
        self._pending_telemetry_future: asyncio.Future[dict[str, Any]] | None = None
        self._polling_task: asyncio.Task[None] | None = None
        self._wake_event = asyncio.Event()

    def hydrate_metadata(self, meta: dict[str, Any]) -> None:
        """Hydrate persistent metadata and last known telemetry from .storage."""
        self.custom_notes = str(meta.get("custom_notes", ""))
        self.indoor_model = str(meta.get("indoor_model", ""))
        self.outdoor_model = str(meta.get("outdoor_model", ""))
        self.location_tag = str(meta.get("location_tag", ""))
        if "last_telemetry" in meta and isinstance(meta["last_telemetry"], dict):
            self.last_telemetry_snapshot = dict(meta["last_telemetry"])
            if not self.advanced_telemetry:
                self.advanced_telemetry = dict(self.last_telemetry_snapshot)

    def handle_telemetry_event(self, data: dict[str, Any]) -> dict[str, Any]:
        """Process incoming openhvac_telemetry_event payload and unpack JSON if nested."""
        if "data" in data and isinstance(data["data"], str):
            try:
                payload = json.loads(data["data"])
                if isinstance(payload, dict):
                    payload.setdefault("mac", data.get("mac"))
                    data = payload
            except Exception:
                pass

        self.advanced_telemetry.update(data)
        self.last_telemetry_snapshot = dict(self.advanced_telemetry)

        if self.node and hasattr(self.node, "presence"):
            self.node.presence.signal(PresenceSignal.HEARTBEAT)

        if self._pending_telemetry_future and not self._pending_telemetry_future.done():
            self._pending_telemetry_future.set_result(self.advanced_telemetry)

        if self.on_telemetry_updated:
            self.on_telemetry_updated(self.advanced_telemetry)

        return self.advanced_telemetry

    def _resolve_telemetry_service_name(
        self, esphome_services: dict[str, Any] | None = None
    ) -> str | None:
        """Resolve the exact esphome service name for this device."""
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

        telemetry_candidates = [s for s in esphome_services if s.endswith(SERVICE_SUFFIX_REQUEST_TELEMETRY)]
        if len(telemetry_candidates) == 1:
            return telemetry_candidates[0]

        return None

    async def async_request_advanced_telemetry(
        self, timeout: float = TELEMETRY_RPC_TIMEOUT_SEC, is_flashing: bool = False
    ) -> dict[str, Any]:
        """Trigger ESPHome request_telemetry service and return structured telemetry data."""
        if is_flashing or self._rpc_lock.locked():
            return dict(self.advanced_telemetry or self.last_telemetry_snapshot)

        matched_service = self._resolve_telemetry_service_name()
        if not matched_service:
            cached = dict(self.advanced_telemetry or self.last_telemetry_snapshot)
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
                    # An action which does not return responses raises ValueError/ServiceValidationError
                    # when invoked with return_response=True. In that case, trigger it normally without return_response.
                    if "return_response=True" in str(call_err) or "does not return responses" in str(call_err):
                        await self.hass.services.async_call(
                            "esphome",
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
                    return self.handle_telemetry_event(response)

                # 2. Wait for event fallback (openhvac_telemetry_event on the bus)
                res = await asyncio.wait_for(self._pending_telemetry_future, timeout)
                return res
            except asyncio.TimeoutError:
                _LOGGER.debug("Timed out waiting for telemetry response from %s", self.mac)
                if self.node and hasattr(self.node, "presence"):
                    self.node.presence.signal(PresenceSignal.RPC_TIMEOUT)
            except Exception as err:
                _LOGGER.debug("Could not call telemetry service %s: %s", matched_service, err)
                if self.node and hasattr(self.node, "presence"):
                    self.node.presence.signal(PresenceSignal.RPC_ERROR, {"error": str(err)})
            finally:
                self._pending_telemetry_future = None

        cached = dict(self.advanced_telemetry or self.last_telemetry_snapshot)
        if cached:
            cached["_cached"] = True
        return cached

    @property
    def state(self) -> TelemetryState:
        """Return the current operational telemetry state (off, eco, real)."""
        return self._state

    def evaluate_state(self) -> TelemetryState:
        """Evaluate the operational telemetry state based on presence, subscribers, and UI focus."""
        node = self.node
        if not node or not node.is_online or node.ota_in_progress:
            return TelemetryState.OFF

        has_subscribers = bool(node.hub and getattr(node.hub, "has_active_subscribers", False))
        is_debug = bool(node.is_verbose_debug)

        if not has_subscribers and not is_debug:
            return TelemetryState.OFF

        focused_id = getattr(node.hub, "focused_node_id", None) if node.hub else None
        is_focused = bool(
            focused_id and focused_id in (node.clean_mac, node.mac, getattr(node, "node_id", ""))
        )

        if is_debug or is_focused:
            return TelemetryState.REAL

        return TelemetryState.ECO

    def _transition_to(self, target_state: TelemetryState) -> None:
        """Transition telemetry state and notify if changed."""
        old_state = self._state
        if target_state != old_state:
            self._state = target_state
            _LOGGER.debug(
                "OpenHVAC device %s telemetry state: %s -> %s",
                self.mac,
                old_state.value,
                target_state.value,
            )
            if self.node:
                self.node.async_notify_listeners()
                if self.node.hub:
                    self.node.hub.async_dispatch(
                        "telemetry_state_changed",
                        {
                            "node_id": self.node.node_id,
                            "entry_id": self.node.entry_id,
                            "mac": self.mac,
                            "state": target_state.value,
                        },
                    )

    def trigger_wake(self) -> None:
        """Wake up the poller when presence changes or subscribers connect."""
        self._wake_event.set()

    def async_start_polling(self) -> None:
        """Start adaptive background telemetry poller."""
        if self._polling_task and not self._polling_task.done():
            return
        if hasattr(self.hass, "async_create_background_task"):
            self._polling_task = self.hass.async_create_background_task(
                self._async_polling_loop(),
                name=f"openhvac_telemetry_poll_{clean_mac(self.mac)}",
            )
        elif hasattr(self.hass, "async_create_task"):
            self._polling_task = self.hass.async_create_task(
                self._async_polling_loop(),
            )

    def async_stop_polling(self) -> None:
        """Cancel and clean up the poller task."""
        if self._polling_task and not self._polling_task.done():
            self._polling_task.cancel()
        self._polling_task = None
        self._transition_to(TelemetryState.OFF)

    async def _async_polling_loop(self) -> None:
        """Adaptive loop driven by explicit TelemetryState state machine."""
        _LOGGER.debug("Started adaptive telemetry poller for %s", self.mac)
        while True:
            try:
                node = self.node
                if not node:
                    self._transition_to(TelemetryState.OFF)
                    await asyncio.sleep(2.0)
                    continue

                # 1. Evaluate state transition
                current_state = self.evaluate_state()
                self._transition_to(current_state)

                # 2. Dormancy Gate: In OFF state, suspend polling until wake signal arrives
                if current_state == TelemetryState.OFF:
                    self._wake_event.clear()
                    await self._wake_event.wait()
                    continue

                # 3. Telemetry RPC execution (ECO or REAL)
                try:
                    await self.async_request_advanced_telemetry(timeout=TELEMETRY_FAST_TIMEOUT_SEC)
                except Exception as poll_err:
                    _LOGGER.debug(
                        "Telemetry poll error for %s (%s); triggering fast reachability probe",
                        self.mac,
                        poll_err,
                    )
                    # Trigger instant failover reachability probe on failure
                    if hasattr(node, "presence"):
                        await node.presence.async_check_reachability(timeout=PROBE_TIMEOUT_DEFAULT)

                # 4. Adaptive wait driven by TelemetryState & configuration options
                options = node.entry.options if (node.entry and hasattr(node.entry, "options")) else {}
                telemetry_mode = options.get(CONF_TELEMETRY_MODE, DEFAULT_TELEMETRY_MODE)
                is_eco_pref = telemetry_mode == TELEMETRY_MODE_ECO

                if current_state == TelemetryState.REAL:
                    poll_interval = (
                        TELEMETRY_INTERVAL_FOCUSED_ECO if is_eco_pref else TELEMETRY_INTERVAL_FOCUSED_RESPONSIVE
                    )
                else:  # TelemetryState.ECO
                    poll_interval = (
                        TELEMETRY_INTERVAL_RELAXED_ECO if is_eco_pref else TELEMETRY_INTERVAL_RELAXED_RESPONSIVE
                    )

                try:
                    await asyncio.wait_for(self._wake_event.wait(), timeout=poll_interval)
                    self._wake_event.clear()
                except asyncio.TimeoutError:
                    pass

            except asyncio.CancelledError:
                self._transition_to(TelemetryState.OFF)
                break
            except Exception as loop_err:
                _LOGGER.debug("Unexpected error in telemetry loop for %s: %s", self.mac, loop_err)
                await asyncio.sleep(2.0)

            except asyncio.CancelledError:
                break
            except Exception as loop_err:
                _LOGGER.debug("Unexpected error in telemetry loop for %s: %s", self.mac, loop_err)
                await asyncio.sleep(2.0)
