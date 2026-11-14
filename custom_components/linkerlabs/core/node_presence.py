"""Node Presence and Network Reachability Engine for OpenHVAC."""

from __future__ import annotations

import asyncio
from collections.abc import Awaitable, Callable
from enum import StrEnum
import logging
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import async_track_state_change_event
import homeassistant.util.dt as dt_util

from ..const import (
    CONF_HOST,
    DEFAULT_OTA_PORT,
    DOMAIN,
    PORT_ESPHOME_API,
    PORT_HTTP_PROBE,
    PROBE_TIMEOUT_DEFAULT,
    TELEMETRY_CONSECUTIVE_TIMEOUTS_THRESHOLD,
)
from . import helpers

_LOGGER = logging.getLogger(__name__)


class PresenceState(StrEnum):
    """Discrete states of device presence."""

    ONLINE = "online"
    UNRESPONSIVE = "unresponsive"
    RECONNECTING = "reconnecting"
    OFFLINE = "offline"


class PresenceSignal(StrEnum):
    """Signals ingested by the presence engine."""

    HEARTBEAT = "heartbeat"
    RPC_TIMEOUT = "rpc_timeout"
    RPC_ERROR = "rpc_error"
    DISCOVERY = "discovery"
    ENTITY_STATE = "entity_state"
    PROBE_REQUEST = "probe_request"


def _resolve_parent_device(hass: HomeAssistant, mac: str) -> Any:
    """Resolve parent device via core helpers."""
    return helpers.async_get_parent_device(hass, mac)


class NodePresenceManager:
    """Authoritative presence state machine, dynamic IP resolver, and reachability engine."""

    def __init__(
        self,
        hass: HomeAssistant,
        mac: str,
        entry: ConfigEntry | None = None,
        default_host: str = "",
        ota_port: int = DEFAULT_OTA_PORT,
        on_presence_change: Callable[[bool], None] | None = None,
        probe_fn: Callable[[float], Awaitable[bool]] | None = None,
        node: Any = None,
    ) -> None:
        """Initialize the presence engine."""
        self.hass = hass
        self.mac = mac
        self.entry = entry
        self.entry_id = entry.entry_id if entry else ""
        self._default_host = default_host
        self._host_override: str | None = None
        self.ota_port = ota_port
        self.on_presence_change = on_presence_change

        self._probe_fn = probe_fn
        if self._probe_fn is None and node is not None and hasattr(node, "async_request_advanced_telemetry"):
            async def _adapted_probe(timeout: float) -> bool:
                try:
                    res = await node.async_request_advanced_telemetry(timeout=timeout, caller_is_probe=True)
                    return bool(res and (not res.get("_cached") or getattr(node, "is_online", True)))
                except Exception:
                    return False

            self._probe_fn = _adapted_probe

        self._state: PresenceState = PresenceState.ONLINE
        self.last_seen: str | None = None
        self._is_reachable: bool = True
        self._consecutive_timeouts: int = 0
        self._probe_lock = asyncio.Lock()

        self._tracked_entity_ids: set[str] = set()
        self._unsub_state_tracker: Callable[[], None] | None = None

    @property
    def state(self) -> PresenceState:
        """Current discrete presence state."""
        return self._state

    @property
    def is_online(self) -> bool:
        """Current boolean presence for Home Assistant entities and UI."""
        return self._state in (PresenceState.ONLINE, PresenceState.UNRESPONSIVE)

    @is_online.setter
    def is_online(self, val: bool) -> None:
        """Explicitly set online status with state transition."""
        target = PresenceState.ONLINE if val else PresenceState.OFFLINE
        self._is_reachable = val
        self._transition_to(target)

    @property
    def host(self) -> str:
        """Dynamically resolve current host IP, checking explicit override, companion entry, and live data."""
        if self._host_override:
            return self._host_override

        parent = _resolve_parent_device(self.hass, self.mac)
        if parent:
            entry_ids: list[str] = []
            cfg_id = getattr(parent, "config_entry_id", None)
            if isinstance(cfg_id, str):
                entry_ids.append(cfg_id)
            else:
                prim_id = getattr(parent, "primary_config_entry", None)
                if isinstance(prim_id, str):
                    entry_ids.append(prim_id)
                cfgs = getattr(parent, "config_entries", None)
                if isinstance(cfgs, (set, list, tuple)):
                    entry_ids.extend(x for x in cfgs if isinstance(x, str))

            for entry_id in entry_ids:
                if entry_id and entry_id != self.entry_id:
                    other_entry = self.hass.config_entries.async_get_entry(entry_id)
                    if other_entry and other_entry.data.get("host"):
                        return str(other_entry.data["host"])

        if self.entry and self.entry.data.get(CONF_HOST):
            return str(self.entry.data[CONF_HOST])

        return self._default_host

    @host.setter
    def host(self, val: str) -> None:
        """Set explicit host override."""
        self._host_override = val

    def signal(self, sig: PresenceSignal, data: dict[str, Any] | None = None) -> None:
        """Single ingestion point for all device presence and liveness signals."""
        data = data or {}

        if sig == PresenceSignal.HEARTBEAT:
            self._consecutive_timeouts = 0
            self._is_reachable = True
            self.last_seen = dt_util.utcnow().isoformat()
            self._transition_to(PresenceState.ONLINE)

        elif sig == PresenceSignal.RPC_TIMEOUT:
            self._consecutive_timeouts += 1
            if self._consecutive_timeouts == 1:
                if self._state == PresenceState.ONLINE:
                    self._transition_to(PresenceState.UNRESPONSIVE)
            elif self._consecutive_timeouts >= TELEMETRY_CONSECUTIVE_TIMEOUTS_THRESHOLD:
                # Consecutive timeouts in active polling mode -> transition directly to OFFLINE
                self._is_reachable = False
                self._transition_to(PresenceState.OFFLINE)

        elif sig == PresenceSignal.RPC_ERROR:
            # Immediate hard socket/connection error -> transition directly to OFFLINE
            self._consecutive_timeouts += 1
            self._is_reachable = False
            self._transition_to(PresenceState.OFFLINE)

        elif sig == PresenceSignal.DISCOVERY:
            new_host = data.get("host")
            if new_host:
                self.host = str(new_host)
            self._consecutive_timeouts = 0
            self._is_reachable = True
            self.last_seen = dt_util.utcnow().isoformat()
            self._transition_to(PresenceState.ONLINE)

        elif sig == PresenceSignal.ENTITY_STATE:
            if hasattr(self.hass, "async_create_task"):
                self.hass.async_create_task(self._async_handle_state_change())

    def _transition_to(self, target_state: PresenceState) -> None:
        """Execute state transition and notify on presence boundary crossing."""
        old_state = self._state
        old_online = self.is_online

        self._state = target_state
        new_online = self.is_online

        if target_state != old_state:
            _LOGGER.debug(
                "OpenHVAC device %s presence: %s -> %s (is_online=%s)",
                self.mac,
                old_state.value,
                target_state.value,
                new_online,
            )

        if new_online != old_online:
            _LOGGER.info(
                "OpenHVAC device %s presence transitioned to %s",
                self.mac,
                "online" if new_online else "offline",
            )
            if self.on_presence_change:
                self.on_presence_change(new_online)

    async def _async_verify_reachability(self, timeout: float = PROBE_TIMEOUT_DEFAULT) -> bool:
        """Active socket probe to verify reachability and update presence state."""
        async with self._probe_lock:
            reachable = await self.async_check_reachability(timeout=timeout)
            self._is_reachable = reachable
            if reachable:
                self._consecutive_timeouts = 0
                self._transition_to(PresenceState.ONLINE)
            else:
                self._transition_to(PresenceState.OFFLINE)
            return reachable

    def evaluate_is_online(self) -> bool:
        """Evaluate device presence based on socket reachability and adopted child entities."""
        # If consecutive timeouts exceeded threshold, do not trust stale cached entity states
        if self._consecutive_timeouts >= TELEMETRY_CONSECUTIVE_TIMEOUTS_THRESHOLD:
            return False

        if not self._is_reachable or self._state == PresenceState.OFFLINE:
            return False

        parent = _resolve_parent_device(self.hass, self.mac)
        if parent:
            ent_reg = er.async_get(self.hass)
            entries = er.async_entries_for_device(ent_reg, parent.id)
            adopted_entries = [
                e
                for e in entries
                if e.platform != DOMAIN and not e.entity_id.startswith(f"{DOMAIN}.")
            ]
            if adopted_entries:
                all_unavailable = all(
                    (state_obj := self.hass.states.get(e.entity_id)) is None
                    or state_obj.state in (STATE_UNAVAILABLE, STATE_UNKNOWN)
                    for e in adopted_entries
                )
                if all_unavailable:
                    return False

        return self.is_online

    def async_setup_state_tracking(self) -> None:
        """Set up reactive event listeners on parent device entities."""
        parent = _resolve_parent_device(self.hass, self.mac)
        if not parent:
            return

        ent_reg = er.async_get(self.hass)
        device_entries = er.async_entries_for_device(ent_reg, parent.id)
        target_ids = {
            entry.entity_id
            for entry in device_entries
            if entry.platform != DOMAIN and not entry.entity_id.startswith(f"{DOMAIN}.")
        }

        if target_ids == self._tracked_entity_ids and self._unsub_state_tracker is not None:
            return

        if self._unsub_state_tracker:
            self._unsub_state_tracker()
            self._unsub_state_tracker = None

        self._tracked_entity_ids = target_ids
        if not target_ids:
            return

        @callback
        def _on_state_change(event: Any) -> None:
            """Reactive callback fired when an adopted entity state changes."""
            event_data = getattr(event, "data", {}) or {}
            new_state_obj = event_data.get("new_state")
            old_state_obj = event_data.get("old_state")

            # Avoid unnecessary probes on attribute-only noise when state didn't change
            if (
                new_state_obj is not None
                and old_state_obj is not None
                and getattr(new_state_obj, "state", None) == getattr(old_state_obj, "state", None)
            ):
                return

            self.signal(PresenceSignal.ENTITY_STATE)

        self._unsub_state_tracker = async_track_state_change_event(
            self.hass, list(target_ids), _on_state_change
        )

    async def _async_handle_state_change(self) -> None:
        """Handle state change event for adopted parent entities."""
        parent = _resolve_parent_device(self.hass, self.mac)
        if parent:
            ent_reg = er.async_get(self.hass)
            entries = er.async_entries_for_device(ent_reg, parent.id)
            adopted_entries = [
                e
                for e in entries
                if e.platform != DOMAIN and not e.entity_id.startswith(f"{DOMAIN}.")
            ]
            if adopted_entries:
                all_unavailable = all(
                    (state_obj := self.hass.states.get(e.entity_id)) is None
                    or state_obj.state in (STATE_UNAVAILABLE, STATE_UNKNOWN)
                    for e in adopted_entries
                )
                if all_unavailable:
                    self._is_reachable = False
                    self._transition_to(PresenceState.OFFLINE)
                    return

                # Active adopted entities confirm ESPHome Native API connection is live
                self._is_reachable = True
                self.last_seen = dt_util.utcnow().isoformat()
                self._consecutive_timeouts = 0
                self._transition_to(PresenceState.ONLINE)
                return

        # If no adopted entities exist, perform active check
        await self._async_verify_reachability()

    async def async_check_reachability(self, timeout: float = PROBE_TIMEOUT_DEFAULT) -> bool:
        """Check reachability of the device using active probe fn or adopted entities."""
        # 1. Active check: Request advanced telemetry over native ESPHome connection (Port 6053) via probe_fn
        if self._probe_fn:
            try:
                if await self._probe_fn(timeout):
                    self._is_reachable = True
                    self.last_seen = dt_util.utcnow().isoformat()
                    self._consecutive_timeouts = 0
                    self._transition_to(PresenceState.ONLINE)
                    return True
            except Exception:
                pass

        # 2. Passive check: If adopted entities are available AND active telemetry has not failed
        if self._consecutive_timeouts == 0:
            parent = _resolve_parent_device(self.hass, self.mac)
            if parent:
                ent_reg = er.async_get(self.hass)
                entries = er.async_entries_for_device(ent_reg, parent.id)
                adopted_entries = [
                    e
                    for e in entries
                    if e.platform != DOMAIN and not e.entity_id.startswith(f"{DOMAIN}.")
                ]
                if adopted_entries:
                    any_available = any(
                        (state_obj := self.hass.states.get(e.entity_id)) is not None
                        and state_obj.state not in (STATE_UNAVAILABLE, STATE_UNKNOWN)
                        for e in adopted_entries
                    )
                    if any_available:
                        self._is_reachable = True
                        self.last_seen = dt_util.utcnow().isoformat()
                        self._transition_to(PresenceState.ONLINE)
                        return True

        self._is_reachable = False
        self._transition_to(PresenceState.OFFLINE)
        return False

    def async_teardown(self) -> None:
        """Clean teardown of presence tracker."""
        if self._unsub_state_tracker:
            self._unsub_state_tracker()
            self._unsub_state_tracker = None
        self._tracked_entity_ids.clear()
