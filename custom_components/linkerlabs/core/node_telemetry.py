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
from .node_rpc import NodeRpcCoordinator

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
        presence: Any = None,
    ) -> None:
        """Initialize the telemetry manager."""
        self.hass = hass
        self.mac = mac
        self.node = node
        self.presence = presence or (node.presence if node and hasattr(node, "presence") else None)
        self.on_telemetry_updated = on_telemetry_updated

        self._state: TelemetryState = TelemetryState.OFF
        self.advanced_telemetry: dict[str, Any] = {}
        self.last_telemetry_snapshot: dict[str, Any] = {}

        self.rpc = NodeRpcCoordinator(hass=hass, mac=mac, node=node, presence=self.presence)
        self._polling_task: asyncio.Task[None] | None = None
        self._wake_event = asyncio.Event()

    @property
    def _rpc_lock(self) -> asyncio.Lock:
        return self.rpc._rpc_lock

    @property
    def _pending_telemetry_future(self) -> asyncio.Future[dict[str, Any]] | None:
        return self.rpc._pending_telemetry_future

    @_pending_telemetry_future.setter
    def _pending_telemetry_future(self, val: asyncio.Future[dict[str, Any]] | None) -> None:
        self.rpc._pending_telemetry_future = val

    def hydrate_metadata(self, meta: dict[str, Any]) -> None:
        """Hydrate last known telemetry snapshot from .storage cache."""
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

        if self.presence:
            self.presence.signal(PresenceSignal.HEARTBEAT)
        elif self.node and hasattr(self.node, "presence"):
            self.node.presence.signal(PresenceSignal.HEARTBEAT)

        self.rpc.notify_telemetry_received(self.advanced_telemetry)

        if self.on_telemetry_updated:
            self.on_telemetry_updated(self.advanced_telemetry)

        return self.advanced_telemetry

    def _resolve_telemetry_service_name(
        self, esphome_services: dict[str, Any] | None = None
    ) -> str | None:
        """Resolve the exact esphome service name for this device delegating to flight coordinator."""
        return self.rpc.resolve_telemetry_service_name(esphome_services)

    async def async_request_advanced_telemetry(
        self,
        timeout: float = TELEMETRY_RPC_TIMEOUT_SEC,
        force: bool = False,
        is_flashing: bool = False,
        caller_is_probe: bool = False,
    ) -> dict[str, Any]:
        """Trigger ESPHome request_telemetry service protected by flight coordinator."""
        return await self.rpc.async_request_telemetry(
            timeout=timeout,
            force=force,
            is_flashing=is_flashing,
            caller_is_probe=caller_is_probe,
            get_cached_fn=lambda: dict(self.advanced_telemetry or self.last_telemetry_snapshot),
            on_data_fn=self.handle_telemetry_event,
        )
        if cached:
            cached["_cached"] = True
        return cached

    @property
    def state(self) -> TelemetryState:
        """Return the current operational telemetry state (off, eco, real)."""
        return self._state

    @property
    def is_focused(self) -> bool:
        """True if this specific node has active UI focus in the hub."""
        node = self.node
        if not node or not node.hub:
            return False
        # Support bounded multi-focus queue (focused_node_ids) and legacy single-focus (focused_node_id)
        focused_ids = getattr(node.hub, "focused_node_ids", None)
        if focused_ids is None:
            single = getattr(node.hub, "focused_node_id", None)
            focused_ids = [single] if single else []

        node_keys = (
            getattr(node, "node_id", None),
            getattr(node, "entry_id", None),
            getattr(node, "clean_mac", None),
        )
        return any(k in focused_ids for k in node_keys if k is not None)

    @property
    def effective_interval_s(self) -> float:
        """The single authoritative polling cadence in seconds."""
        if self._state == TelemetryState.OFF:
            return 0.0

        node = self.node
        options = node.entry.options if (node and node.entry and hasattr(node.entry, "options")) else {}
        telemetry_mode = options.get(CONF_TELEMETRY_MODE, DEFAULT_TELEMETRY_MODE)
        is_eco_pref = telemetry_mode == TELEMETRY_MODE_ECO

        if self._state == TelemetryState.REAL or self.is_focused:
            return (
                TELEMETRY_INTERVAL_FOCUSED_ECO if is_eco_pref else TELEMETRY_INTERVAL_FOCUSED_RESPONSIVE
            )
        return (
            TELEMETRY_INTERVAL_RELAXED_ECO if is_eco_pref else TELEMETRY_INTERVAL_RELAXED_RESPONSIVE
        )

    def evaluate_state(self) -> TelemetryState:
        """Evaluate the operational telemetry state based on presence, subscribers, focus, and debug switch."""
        node = self.node
        if not node or not node.is_online or node.ota_in_progress:
            return TelemetryState.OFF

        has_subscribers = bool(node.hub and getattr(node.hub, "has_active_subscribers", False))
        is_debug = bool(node.is_verbose_debug)

        if not has_subscribers and not is_debug:
            return TelemetryState.OFF

        # REAL state (1.0s) is active when node has UI focus (debug drawer open) OR Verbose Debug switch is ON
        if is_debug or self.is_focused:
            return TelemetryState.REAL

        # Standard viewing mode (card/panel open on dashboard, debug & focus OFF) -> ECO (5.0s)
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
                        "Telemetry poll error for %s: %s",
                        self.mac,
                        poll_err,
                    )

                # 4. Adaptive wait driven by single authoritative effective_interval_s
                poll_interval = self.effective_interval_s
                if poll_interval <= 0:
                    poll_interval = 2.0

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
