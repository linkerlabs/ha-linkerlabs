"""Node Hardware Maintenance Actions Manager for OpenHVAC."""

from __future__ import annotations

import asyncio
from enum import StrEnum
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


class ActionState(StrEnum):
    """Discrete operational states of hardware maintenance actions."""

    IDLE = "idle"
    RESTARTING = "restarting"
    ROLLING_BACK = "rolling_back"
    REBOOTING = "rebooting"
    VERIFYING = "verifying"
    COMPLETED = "completed"
    FAILED = "failed"


class NodeActionsManager:
    """Manages physical board maintenance commands (restart, partition rollback) via Home Assistant services."""

    def __init__(self, hass: HomeAssistant, node: OpenHVACNodeController) -> None:
        """Initialize the actions manager."""
        self.hass = hass
        self.node = node
        self._state: ActionState = ActionState.IDLE
        self.action_progress_percentage: float = 0.0
        self.status_message: str = "Idle"
        self._action_lock = asyncio.Lock()

    @property
    def state(self) -> ActionState:
        """Return the current action state."""
        return self._state

    @property
    def action_in_progress(self) -> bool:
        """Return True if a maintenance action is running."""
        return self._state not in (ActionState.IDLE, ActionState.COMPLETED, ActionState.FAILED)

    def dispatch_progress(
        self,
        state: ActionState | bool,
        progress: float,
        status: str,
    ) -> None:
        """Broadcast live action progress through the node and hub."""
        if isinstance(state, bool):
            if state:
                new_state = ActionState.ROLLING_BACK
            else:
                lower = status.lower()
                if "failed" in lower or "error" in lower:
                    new_state = ActionState.FAILED
                elif progress >= 100.0:
                    new_state = ActionState.COMPLETED
                else:
                    new_state = ActionState.IDLE
        else:
            new_state = state

        self._state = new_state
        self.action_progress_percentage = progress
        self.status_message = status
        self.node.async_notify_listeners()
        if self.node.hub:
            self.node.hub.async_dispatch(
                "action_progress",
                {
                    "node_id": self.node.node_id,
                    "entry_id": self.node.entry_id,
                    "in_progress": self.action_in_progress,
                    "state": self._state.value,
                    "progress": progress,
                    "status": status,
                },
            )

    async def async_restart(self) -> bool:
        """Trigger controller restart over ESPHome Native API or child restart button."""
        _LOGGER.info(
            "Restart requested for OpenHVAC node %s (%s)", self.node.node_id, self.node.host
        )
        self.dispatch_progress(ActionState.RESTARTING, 0.0, "Initiating controller reboot...")
        button_pressed = False
        parent = async_get_parent_device(self.hass, self.node.mac)
        if parent:
            ent_reg = er.async_get(self.hass)
            device_entries = er.async_entries_for_device(ent_reg, parent.id)
            for entry in device_entries:
                if entry.domain == "button" and "restart" in entry.entity_id and entry.platform != "linkerlabs":
                    try:
                        await self.hass.services.async_call(
                            "button",
                            "press",
                            {"entity_id": entry.entity_id},
                            blocking=True,
                        )
                        _LOGGER.info("Restart triggered via ESPHome button %s", entry.entity_id)
                        button_pressed = True
                        break
                    except Exception as err:
                        _LOGGER.debug(
                            "Could not trigger restart via button %s: %s",
                            entry.entity_id,
                            err,
                        )

        if not button_pressed:
            _LOGGER.warning("No valid restart button found for node %s (%s)", self.node.node_id, self.node.host)
            self.dispatch_progress(ActionState.FAILED, 0.0, "No restart button found")
            return False

        reconnected = False
        try:
            await asyncio.sleep(REBOOT_INITIAL_SETTLE_SEC)
            reboot_start = time.monotonic()
            while time.monotonic() - reboot_start < REBOOT_MAX_TIMEOUT_SEC:
                elapsed = int(time.monotonic() - reboot_start)
                self.dispatch_progress(
                    ActionState.REBOOTING,
                    100.0,
                    f"Awaiting controller reboot ({elapsed}s)...",
                )
                if await self.node.async_check_reachability(timeout=PROBE_TIMEOUT_EXTENDED):
                    reconnected = True
                    break
                await asyncio.sleep(REBOOT_POLL_INTERVAL_SEC)
        except asyncio.CancelledError:
            self.dispatch_progress(ActionState.FAILED, 0.0, "Restart cancelled")
            raise
        except Exception as err:
            _LOGGER.warning("Error waiting for restart on %s: %s", self.node.mac, err)

        final_state = ActionState.COMPLETED if reconnected else ActionState.FAILED
        self.dispatch_progress(
            final_state,
            100.0 if reconnected else 0.0,
            "Controller online" if reconnected else "Restart timeout",
        )
        return reconnected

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
                self.dispatch_progress(
                    ActionState.ROLLING_BACK,
                    100.0,
                    f"Executing guarded slot swap ({old_slot} -> {target_slot})...",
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
                self.dispatch_progress(ActionState.FAILED, 0.0, f"Rollback failed: {err}")
                return False
        else:
            _LOGGER.warning("Rollback button not found on adopted device for %s", self.node.mac)
            self.dispatch_progress(
                ActionState.FAILED,
                0.0,
                "No rollback button found on device",
            )
            return False

        # Wait for board reboot and verify slot switch
        reconnected = False
        is_verified = False
        final_status = "Rollback in progress..."
        try:
            await asyncio.sleep(REBOOT_INITIAL_SETTLE_SEC)
            reboot_start = time.monotonic()
            while time.monotonic() - reboot_start < REBOOT_MAX_TIMEOUT_SEC:
                elapsed = int(time.monotonic() - reboot_start)
                self.dispatch_progress(
                    ActionState.REBOOTING,
                    100.0,
                    f"Awaiting board reboot after rollback ({elapsed}s)...",
                )

                if await self.node.async_check_reachability(timeout=PROBE_TIMEOUT_EXTENDED):
                    reconnected = True
                    break
                await asyncio.sleep(REBOOT_POLL_INTERVAL_SEC)

            if reconnected:
                self.dispatch_progress(
                    ActionState.VERIFYING,
                    100.0,
                    "Reconnected! Verifying active partition after rollback...",
                )
                await asyncio.sleep(POST_RECONNECT_TELEMETRY_DELAY_SEC)

                telemetry = await self.node.async_request_advanced_telemetry(timeout=TELEMETRY_RPC_TIMEOUT_SEC)
                running_slot = telemetry.get("running_slot") or telemetry.get("active_slot") or self.node.active_slot
                running_ver = telemetry.get("firmware_version") or self.node.installed_version

                if running_slot == target_slot:
                    is_verified = True
                    self.node.async_persist_firmware_state(
                        firmware_version=running_ver,
                        active_slot=running_slot,
                    )
                    final_status = f"Rollback complete: Running on partition {running_slot} ({running_ver})"
                    _LOGGER.info(
                        "Rollback confirmed on %s: running %s on %s",
                        self.node.mac,
                        running_ver,
                        running_slot,
                    )
                else:
                    is_verified = False
                    final_status = f"Rollback slot swap failed: Board still running on {running_slot}"
                    _LOGGER.warning(
                        "Rollback verification failed on %s: expected %s, got %s",
                        self.node.mac,
                        target_slot,
                        running_slot,
                    )
            else:
                final_status = "Board did not reconnect within 45s after rollback"
                _LOGGER.warning("Rollback reachability timeout for %s", self.node.mac)

            return reconnected and is_verified
        finally:
            final_state = ActionState.COMPLETED if (reconnected and is_verified) else ActionState.FAILED
            self.dispatch_progress(final_state, 100.0 if (reconnected and is_verified) else 0.0, final_status)
            if self.node.hub:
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
