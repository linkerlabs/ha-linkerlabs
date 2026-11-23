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
    ESPHOME_DOMAIN,
    PROBE_TIMEOUT_EXTENDED,
    REBOOT_INITIAL_SETTLE_SEC,
    REBOOT_MAX_TIMEOUT_SEC,
    REBOOT_POLL_INTERVAL_SEC,
    SERVICE_SUFFIX_RESET_HVAC_CONFIG,
    SERVICE_SUFFIX_ROLLBACK_BOOT_SLOT,
    SERVICE_SUFFIX_SET_HVAC_POLARITY,
    SERVICE_SUFFIX_SET_VERBOSE_DEBUG,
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
        self._action_event = asyncio.Event()
        self._confirmed_slot: str | None = None
        self._confirmed_version: str | None = None
        self._verbose_debug_enabled: bool = False

    def handle_slot_swap_initiated(self, target_slot: str, target_version: str) -> None:
        """Handle pre-reboot slot swap acknowledgment from firmware."""
        self.dispatch_progress(
            ActionState.REBOOTING,
            100.0,
            f"Rebooting into partition {target_slot}...",
        )

    def handle_trial_started(self, slot: str, version: str) -> None:
        """Handle maiden boot event to confirm partition activation."""
        self._confirmed_slot = slot
        self._confirmed_version = version
        self._action_event.set()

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

    def _find_rollback_button(self) -> str | None:
        """Find legacy rollback button on parent device if present."""
        parent = async_get_parent_device(self.hass, self.node.mac)
        if not parent:
            return None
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
                    return entry.entity_id
        return None

    async def async_rollback(self) -> bool:
        """Trigger slot rollback on ESP32 via native API service or legacy button, then verify reboot."""
        _LOGGER.info(
            "Rollback requested for OpenHVAC node %s (%s)", self.node.node_id, self.node.host
        )
        old_slot = self.node.active_slot
        target_slot = "ota_1" if old_slot == "ota_0" else "ota_0"

        # 1. Resolve Native API Service or Legacy Button
        rpc = getattr(getattr(self.node, "telemetry", None), "rpc", None)
        native_service = (
            rpc.resolve_esphome_service_name(SERVICE_SUFFIX_ROLLBACK_BOOT_SLOT)
            if rpc
            else None
        )
        rollback_btn_id = self._find_rollback_button()

        if not native_service and not rollback_btn_id:
            _LOGGER.warning("Neither native rollback service nor button found for %s", self.node.mac)
            self.dispatch_progress(
                ActionState.FAILED,
                0.0,
                "No rollback service or button found on device",
            )
            return False

        # Reset event latch before triggering service to capture connection-latched event upon reboot
        self._action_event.clear()
        self._confirmed_slot = None
        self._confirmed_version = None

        try:
            self.dispatch_progress(
                ActionState.ROLLING_BACK,
                100.0,
                f"Executing guarded slot swap ({old_slot} -> {target_slot})...",
            )

            if native_service:
                await self.hass.services.async_call(
                    ESPHOME_DOMAIN,
                    native_service,
                    blocking=True,
                )
                _LOGGER.info(
                    "Triggered slot rollback via native service %s.%s on %s",
                    ESPHOME_DOMAIN,
                    native_service,
                    self.node.mac,
                )
            else:
                await self.hass.services.async_call(
                    "button",
                    "press",
                    {"entity_id": rollback_btn_id},
                    blocking=True,
                )
                _LOGGER.info(
                    "Triggered slot rollback via legacy button %s on %s",
                    rollback_btn_id,
                    self.node.mac,
                )
        except Exception as err:
            _LOGGER.error(
                "Failed to trigger slot rollback on %s: %s",
                self.node.mac,
                err,
            )
            self.dispatch_progress(ActionState.FAILED, 0.0, f"Rollback failed: {err}")
            return False

        # Await maiden boot into alternate partition via Event Stream (Zero Polling)
        reconnected = False
        is_verified = False
        final_status = "Rollback in progress..."
        try:
            reboot_start = time.monotonic()
            while time.monotonic() - reboot_start < REBOOT_MAX_TIMEOUT_SEC:
                if self._confirmed_slot:
                    reconnected = True
                    break
                try:
                    await asyncio.wait_for(self._action_event.wait(), timeout=1.0)
                    if self._confirmed_slot:
                        reconnected = True
                        break
                except asyncio.TimeoutError:
                    pass

                elapsed = int(time.monotonic() - reboot_start)
                self.dispatch_progress(
                    ActionState.REBOOTING,
                    100.0,
                    f"Awaiting board reboot after rollback ({elapsed}s)...",
                )

            if reconnected:
                self.dispatch_progress(
                    ActionState.VERIFYING,
                    100.0,
                    "Reconnected! Verifying active partition after rollback...",
                )
                running_slot = self._confirmed_slot or self.node.active_slot
                running_ver = self._confirmed_version or self.node.installed_version

                if running_slot == target_slot:
                    is_verified = True
                    self.node.async_persist_firmware_state(
                        firmware_version=running_ver,
                        active_slot=running_slot,
                    )
                    final_status = f"Rollback complete: Running on partition {running_slot} ({running_ver})"
                    _LOGGER.info(
                        "Rollback confirmed on %s via event: running %s on %s",
                        self.node.mac,
                        running_ver,
                        running_slot,
                    )
                else:
                    is_verified = False
                    final_status = f"Rollback slot swap failed: Board booted on {running_slot}"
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
        """Resolve legacy companion ESPHome verbose debug switch entity if present."""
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
        """Return True if verbose debug is active on hardware."""
        entity_id = self.get_verbose_debug_entity_id()
        if entity_id:
            state = self.hass.states.get(entity_id)
            if state:
                return state.state == "on"
        return self._verbose_debug_enabled

    async def async_set_verbose_debug(self, enable: bool) -> bool:
        """Toggle verbose debug via native API service or legacy switch."""
        rpc = getattr(getattr(self.node, "telemetry", None), "rpc", None)
        native_service = (
            rpc.resolve_esphome_service_name(SERVICE_SUFFIX_SET_VERBOSE_DEBUG)
            if rpc
            else None
        )

        # 1. Native API Service Call (New Firmware)
        if native_service:
            try:
                await self.hass.services.async_call(
                    ESPHOME_DOMAIN,
                    native_service,
                    {"enable": enable},
                    blocking=True,
                )
                self._verbose_debug_enabled = enable
                _LOGGER.info(
                    "Verbose debug for %s set to %s via native service %s",
                    self.node.mac,
                    enable,
                    native_service,
                )
                self.node.async_notify_listeners()
                if self.node.hub:
                    self.node.hub.async_dispatch("node_updated", {"node": self.node.to_dict()})
                return True
            except Exception as err:
                _LOGGER.warning("Could not set verbose debug via native service for %s: %s", self.node.mac, err)
                return False

        # 2. Legacy Switch Fallback (Older Firmware)
        entity_id = self.get_verbose_debug_entity_id()
        if not entity_id:
            _LOGGER.debug("No verbose debug service or switch found for %s", self.node.mac)
            return False
        service = "turn_on" if enable else "turn_off"
        try:
            await self.hass.services.async_call(
                "switch",
                service,
                {"entity_id": entity_id},
                blocking=True,
            )
            self._verbose_debug_enabled = enable
            _LOGGER.info(
                "Verbose debug for %s set to %s via legacy switch %s",
                self.node.mac,
                enable,
                entity_id,
            )
            self.node.async_notify_listeners()
            if self.node.hub:
                self.node.hub.async_dispatch("node_updated", {"node": self.node.to_dict()})
            return True
        except Exception as err:
            _LOGGER.warning("Could not set verbose debug via switch for %s: %s", self.node.mac, err)
            return False

    async def async_reset_hvac_config(self) -> bool:
        """Reset HVAC configuration to defaults via native service or legacy button."""
        rpc = getattr(getattr(self.node, "telemetry", None), "rpc", None)
        native_service = (
            rpc.resolve_esphome_service_name(SERVICE_SUFFIX_RESET_HVAC_CONFIG)
            if rpc
            else None
        )
        if native_service:
            try:
                await self.hass.services.async_call(
                    ESPHOME_DOMAIN,
                    native_service,
                    blocking=True,
                )
                _LOGGER.info("Reset HVAC config via native service for %s", self.node.mac)
                return True
            except Exception as err:
                _LOGGER.warning("Failed to reset HVAC config via service for %s: %s", self.node.mac, err)
                return False

        # Fallback to legacy button
        parent = async_get_parent_device(self.hass, self.node.mac)
        if parent:
            ent_reg = er.async_get(self.hass)
            entries = er.async_entries_for_device(ent_reg, parent.id)
            btn = next(
                (e for e in entries if e.domain == "button" and "reset_hvac" in (e.original_name or e.entity_id).lower()),
                None,
            )
            if btn:
                try:
                    await self.hass.services.async_call("button", "press", {"entity_id": btn.entity_id}, blocking=True)
                    return True
                except Exception as err:
                    _LOGGER.warning("Failed to press reset button %s: %s", btn.entity_id, err)
        return False

    async def async_set_hvac_polarity(self, inv_rx: bool, inv_tx: bool) -> bool:
        """Set HVAC UART polarity via native service or toggle button."""
        rpc = getattr(getattr(self.node, "telemetry", None), "rpc", None)
        native_service = (
            rpc.resolve_esphome_service_name(SERVICE_SUFFIX_SET_HVAC_POLARITY)
            if rpc
            else None
        )
        if native_service:
            try:
                await self.hass.services.async_call(
                    ESPHOME_DOMAIN,
                    native_service,
                    {"inv_rx": inv_rx, "inv_tx": inv_tx},
                    blocking=True,
                )
                _LOGGER.info("Set HVAC polarity via native service for %s (rx=%s, tx=%s)", self.node.mac, inv_rx, inv_tx)
                return True
            except Exception as err:
                _LOGGER.warning("Failed to set HVAC polarity via service for %s: %s", self.node.mac, err)
                return False

        # Fallback to legacy toggle button
        parent = async_get_parent_device(self.hass, self.node.mac)
        if parent:
            ent_reg = er.async_get(self.hass)
            entries = er.async_entries_for_device(ent_reg, parent.id)
            btn = next(
                (e for e in entries if e.domain == "button" and "polarity" in (e.original_name or e.entity_id).lower()),
                None,
            )
            if btn:
                try:
                    await self.hass.services.async_call("button", "press", {"entity_id": btn.entity_id}, blocking=True)
                    return True
                except Exception as err:
                    _LOGGER.warning("Failed to press polarity button %s: %s", btn.entity_id, err)
        return False
