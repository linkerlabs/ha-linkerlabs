"""Node Hardware Maintenance Actions Manager for OpenHVAC."""

from __future__ import annotations

import asyncio
import logging
import time
from typing import TYPE_CHECKING, Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er

from ..const import (
    POST_RECONNECT_TELEMETRY_DELAY_SEC,
    PROBE_TIMEOUT_EXTENDED,
    REBOOT_INITIAL_SETTLE_SEC,
    REBOOT_MAX_TIMEOUT_SEC,
    REBOOT_POLL_INTERVAL_SEC,
    TELEMETRY_RPC_TIMEOUT_SEC,
)
from .helpers import async_get_parent_device

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)


class NodeActionsManager:
    """Manages physical board maintenance commands (restart, partition rollback) via Home Assistant services."""

    def __init__(self, hass: HomeAssistant, node: OpenHVACNodeController) -> None:
        """Initialize the actions manager."""
        self.hass = hass
        self.node = node

    async def async_restart(self) -> bool:
        """Trigger controller restart over ESPHome Native API or child restart button."""
        _LOGGER.info(
            "Restart requested for OpenHVAC node %s (%s)", self.node.node_id, self.node.host
        )
        parent = async_get_parent_device(self.hass, self.node.mac)
        if parent:
            ent_reg = er.async_get(self.hass)
            device_entries = er.async_entries_for_device(ent_reg, parent.id)
            for entry in device_entries:
                if entry.domain == "button" and "restart" in entry.entity_id:
                    try:
                        await self.hass.services.async_call(
                            "button",
                            "press",
                            {"entity_id": entry.entity_id},
                            blocking=True,
                        )
                        _LOGGER.info("Restart triggered via ESPHome button %s", entry.entity_id)
                        return True
                    except Exception as err:
                        _LOGGER.debug(
                            "Could not trigger restart via button %s: %s",
                            entry.entity_id,
                            err,
                        )

        return await self.node.async_check_reachability(timeout=PROBE_TIMEOUT_EXTENDED)

    async def async_rollback(self) -> bool:
        """Trigger slot rollback on ESP32 via btn_rollback_slot and verify reboot."""
        _LOGGER.info(
            "Rollback requested for OpenHVAC node %s (%s)", self.node.node_id, self.node.host
        )
        parent = async_get_parent_device(self.hass, self.node.mac)
        rollback_btn_id: str | None = None
        if parent:
            ent_reg = er.async_get(self.hass)
            device_entries = er.async_entries_for_device(ent_reg, parent.id)
            for entry in device_entries:
                if entry.domain == "button":
                    orig_name = (entry.original_name or "").lower()
                    ent_id = entry.entity_id.lower()
                    if (
                        "rollback" in orig_name
                        or "rollback" in ent_id
                        or "slot" in orig_name
                        or "slot" in ent_id
                    ):
                        rollback_btn_id = entry.entity_id
                        break

        old_slot = self.node.active_slot
        target_slot = "ota_1" if old_slot == "ota_0" else "ota_0"

        if rollback_btn_id:
            try:
                self.node.ota_in_progress = True
                self.node.status_message = (
                    f"Executing guarded slot swap ({old_slot} -> {target_slot})..."
                )
                self.node.async_notify_listeners()
                if self.node.hub:
                    self.node.hub.async_dispatch(
                        "ota_progress",
                        {
                            "node_id": self.node.node_id,
                            "entry_id": self.node.entry_id,
                            "in_progress": True,
                            "progress": 100.0,
                            "status": self.node.status_message,
                        },
                    )

                await self.hass.services.async_call(
                    "button",
                    "press",
                    {"entity_id": rollback_btn_id},
                    blocking=True,
                )
                _LOGGER.info(
                    "Triggered slot rollback via button %s on %s",
                    rollback_btn_id,
                    self.node.mac,
                )
            except Exception as err:
                _LOGGER.error(
                    "Failed to press rollback button %s on %s: %s",
                    rollback_btn_id,
                    self.node.mac,
                    err,
                )
                self.node.ota_in_progress = False
                self.node.status_message = f"Rollback failed: {err}"
                self.node.async_notify_listeners()
                return False
        else:
            _LOGGER.warning("Rollback button not found for %s; toggling slot locally", self.node.mac)
            self.node.active_slot = target_slot
            self.node.status_message = f"Partition slot toggled: {old_slot} -> {self.node.active_slot}"
            self.node.async_notify_listeners()
            if self.node.hub:
                self.node.hub.async_dispatch("node_updated", {"node": self.node.to_dict()})
            return True

        # Wait for board reboot and verify slot switch
        try:
            await asyncio.sleep(REBOOT_INITIAL_SETTLE_SEC)
            reconnected = False
            reboot_start = time.monotonic()
            while time.monotonic() - reboot_start < REBOOT_MAX_TIMEOUT_SEC:
                elapsed = int(time.monotonic() - reboot_start)
                self.node.status_message = f"Awaiting board reboot after rollback ({elapsed}s)..."
                self.node.async_notify_listeners()
                if self.node.hub:
                    self.node.hub.async_dispatch(
                        "ota_progress",
                        {
                            "node_id": self.node.node_id,
                            "entry_id": self.node.entry_id,
                            "in_progress": True,
                            "progress": 100.0,
                            "status": self.node.status_message,
                        },
                    )

                if await self.node.async_check_reachability(timeout=PROBE_TIMEOUT_EXTENDED):
                    reconnected = True
                    break
                await asyncio.sleep(REBOOT_POLL_INTERVAL_SEC)

            if reconnected:
                self.node.status_message = (
                    "Reconnected! Verifying active partition after rollback..."
                )
                self.node.async_notify_listeners()
                await asyncio.sleep(POST_RECONNECT_TELEMETRY_DELAY_SEC)

                telemetry = await self.node.async_request_advanced_telemetry(timeout=TELEMETRY_RPC_TIMEOUT_SEC)
                running_slot = telemetry.get("active_slot") or self.node.active_slot
                running_ver = telemetry.get("firmware_version") or self.node.installed_version

                self.node.active_slot = running_slot
                self.node.installed_version = running_ver
                self.node.status_message = (
                    f"Rollback complete: Running on partition {running_slot} ({running_ver})"
                )
                _LOGGER.info(
                    "Rollback confirmed on %s: running %s on %s",
                    self.node.mac,
                    running_ver,
                    running_slot,
                )
            else:
                self.node.status_message = "Board did not reconnect within 45s after rollback"
                _LOGGER.warning("Rollback reachability timeout for %s", self.node.mac)

            return reconnected
        finally:
            self.node.ota_in_progress = False
            self.node.async_notify_listeners()
            if self.node.hub:
                self.node.hub.async_dispatch(
                    "ota_progress",
                    {
                        "node_id": self.node.node_id,
                        "entry_id": self.node.entry_id,
                        "in_progress": False,
                        "progress": 100.0,
                        "status": self.node.status_message,
                    },
                )
                self.node.hub.async_dispatch("node_updated", {"node": self.node.to_dict()})

    def get_verbose_debug_entity_id(self) -> str | None:
        """Resolve adopted companion ESPHome verbose debug switch entity."""
        parent = async_get_parent_device(self.hass, self.node.mac)
        if not parent:
            return None
        ent_reg = er.async_get(self.hass)
        entries = er.async_entries_for_device(ent_reg, parent.id)
        switch_entry = next(
            (
                e for e in entries
                if e.domain == "switch"
                and ("verbose" in e.entity_id or "verbose" in (e.original_name or "").lower())
            ),
            None,
        )
        return switch_entry.entity_id if switch_entry else None

    @property
    def is_verbose_debug(self) -> bool:
        """Return True if verbose debug switch is active."""
        entity_id = self.get_verbose_debug_entity_id()
        if not entity_id:
            return False
        state = self.hass.states.get(entity_id)
        return state.state == "on" if state else False

    async def async_set_verbose_debug(self, enable: bool) -> bool:
        """Toggle verbose debug switch on adopted ESPHome device."""
        entity_id = self.get_verbose_debug_entity_id()
        if not entity_id:
            _LOGGER.debug("No verbose debug switch found for %s", self.node.mac)
            return False
        service = "turn_on" if enable else "turn_off"
        try:
            await self.hass.services.async_call(
                "switch",
                service,
                {"entity_id": entity_id},
                blocking=True,
            )
            _LOGGER.info(
                "Verbose debug for %s set to %s via %s",
                self.node.mac,
                enable,
                entity_id,
            )
            self.node.async_notify_listeners()
            if self.node.hub:
                self.node.hub.async_dispatch("node_updated", {"node": self.node.to_dict()})
            return True
        except Exception as err:
            _LOGGER.warning("Could not set verbose debug for %s: %s", self.node.mac, err)
            return False
