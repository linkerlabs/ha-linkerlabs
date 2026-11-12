"""Node Presence and Network Reachability Manager for OpenHVAC."""

from __future__ import annotations

import asyncio
from collections.abc import Callable
import logging
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import async_track_state_change_event
import homeassistant.util.dt as dt_util

from ..const import CONF_HOST, DOMAIN
from .helpers import async_get_parent_device

_LOGGER = logging.getLogger(__name__)


def _resolve_parent_device(hass: HomeAssistant, mac: str) -> Any:
    """Resolve parent device, respecting mock patches on core.node.async_get_parent_device."""
    try:
        from . import node as node_module
        if hasattr(node_module, "async_get_parent_device"):
            return node_module.async_get_parent_device(hass, mac)
    except Exception:
        pass
    return async_get_parent_device(hass, mac)


class NodePresenceManager:
    """Manages dynamic IP resolution, reactive entity tracking, and TCP reachability probes."""

    def __init__(
        self,
        hass: HomeAssistant,
        mac: str,
        entry: ConfigEntry | None = None,
        default_host: str = "",
        ota_port: int = 3232,
        on_presence_change: Callable[[bool], None] | None = None,
    ) -> None:
        """Initialize the presence manager."""
        self.hass = hass
        self.mac = mac
        self.entry = entry
        self.entry_id = entry.entry_id if entry else ""
        self._default_host = default_host
        self._host_override: str | None = None
        self.ota_port = ota_port
        self.on_presence_change = on_presence_change

        self.is_online: bool = True
        self.last_seen: str | None = None
        self._is_reachable: bool = True
        self._tracked_entity_ids: set[str] = set()
        self._unsub_state_tracker: Callable[[], None] | None = None

    @property
    def host(self) -> str:
        """Dynamically resolve current host IP, checking companion ESPHome entry and live entry data."""
        # 1. Check parent ESPHome device entry in device registry if attached
        parent = _resolve_parent_device(self.hass, self.mac)
        if parent:
            entry_ids = (
                [parent.config_entry_id]
                if getattr(parent, "config_entry_id", None)
                else list(getattr(parent, "config_entries", []))
            )
            for entry_id in entry_ids:
                if entry_id and entry_id != self.entry_id:
                    other_entry = self.hass.config_entries.async_get_entry(entry_id)
                    if other_entry and other_entry.data.get("host"):
                        return str(other_entry.data["host"])

        # 2. Check current LinkerLabs config entry data
        if self.entry and self.entry.data.get(CONF_HOST):
            return str(self.entry.data[CONF_HOST])

        # 3. Fallback to explicitly set host or cached config data
        return self._host_override or self._default_host

    @host.setter
    def host(self, val: str) -> None:
        """Set explicit host override."""
        self._host_override = val

    def evaluate_is_online(self) -> bool:
        """Evaluate device presence based on socket reachability and adopted child entities."""
        if not self._is_reachable:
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

            if hasattr(self.hass, "async_create_task"):
                self.hass.async_create_task(self._async_handle_state_change())

        self._unsub_state_tracker = async_track_state_change_event(
            self.hass, list(target_ids), _on_state_change
        )

    async def _async_handle_state_change(self) -> None:
        """Verify reachability upon entity state changes and notify on transition."""
        old_online = self.is_online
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
                    self.is_online = False
                    if old_online and self.on_presence_change:
                        _LOGGER.info(
                            "OpenHVAC device %s: all adopted entities unavailable; transitioning to offline",
                            self.mac,
                        )
                        self.on_presence_change(False)
                    return

        new_online = await self.async_check_reachability(timeout=0.8)
        if new_online != old_online:
            _LOGGER.info(
                "OpenHVAC device %s presence transitioned to %s",
                self.mac,
                "online" if new_online else "offline",
            )
            if self.on_presence_change:
                self.on_presence_change(new_online)

    async def async_check_reachability(self, timeout: float = 0.8) -> bool:
        """Check TCP reachability of the device over LAN without slamming API port 6053."""
        for port in (self.ota_port, 80):
            writer = None
            try:
                reader, writer = await asyncio.wait_for(
                    asyncio.open_connection(self.host, port),
                    timeout=timeout,
                )
                self._is_reachable = True
                self.is_online = True
                self.last_seen = dt_util.utcnow().isoformat()
                return True
            except (OSError, asyncio.TimeoutError):
                continue
            finally:
                if writer is not None:
                    try:
                        writer.close()
                        await writer.wait_closed()
                    except (OSError, asyncio.TimeoutError):
                        pass

        self._is_reachable = False
        self.is_online = False
        return False

    def async_teardown(self) -> None:
        """Clean teardown of presence tracker."""
        if self._unsub_state_tracker:
            self._unsub_state_tracker()
            self._unsub_state_tracker = None
        self._tracked_entity_ids.clear()
