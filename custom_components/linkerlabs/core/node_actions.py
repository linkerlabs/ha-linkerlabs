"""Node Hardware Maintenance Actions Manager for OpenHVAC."""

from __future__ import annotations

import asyncio
import logging
import time
from enum import StrEnum
from typing import TYPE_CHECKING

from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er

from ..const import (
    ESPHOME_DOMAIN,
    PROBE_TIMEOUT_EXTENDED,
    REBOOT_INITIAL_SETTLE_SEC,
    REBOOT_MAX_TIMEOUT_SEC,
    REBOOT_POLL_INTERVAL_SEC,
    SERVICE_SUFFIX_ROLLBACK_BOOT_SLOT,
    SERVICE_SUFFIX_SET_VERBOSE_DEBUG,
)
from ..failures import FailureCode, ProcessKind
from .helpers import async_get_parent_device
from .restart_history import RestartCause

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)


# `slot_swap_refused.reason` -> why the revert did not happen (the board refuses, HA reports it).
SLOT_SWAP_REFUSALS: dict[str, FailureCode] = {
    "trial_active": FailureCode.TRIAL_ACTIVE,
    "inactive_slot_invalid": FailureCode.SLOT_NOT_BOOTABLE,
    "image_verify_failed": FailureCode.IMAGE_VERIFY_FAILED,
}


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
        # Why the board refused the requested slot swap (event `slot_swap_refused`), if it did.
        self._refusal: FailureCode | None = None

    def handle_slot_swap_initiated(self, target_slot: str, target_version: str) -> None:
        """Handle pre-reboot slot swap acknowledgment from firmware."""
        self.dispatch_progress(
            ActionState.REBOOTING,
            100.0,
            f"Rebooting into partition {target_slot}...",
        )

    def handle_slot_swap_refused(self, reason: str | None) -> None:
        """The board refused the slot swap: end a waiting rollback right away with the reason."""
        self._refusal = SLOT_SWAP_REFUSALS.get(str(reason), FailureCode.BOARD_REJECTED)
        self.node.restarts.forget()
        self._action_event.set()
        self.reset_if_orphaned()  # `ota_slot_swap_initiated` may have set `rebooting`; the swap did not happen

    def reset_if_orphaned(self) -> None:
        """Back to idle when a board event proves a maintenance state is over and no HA-driven action is waiting for it.

        `ota_slot_swap_initiated` sets `rebooting`, and only HA's own restart/rollback flow ever ended it. A swap started outside
        that flow (the device button, the ESPHome service called directly) left `action_state: rebooting` and `health: maintenance`
        on an online, committed node until HA restarted (final validation audit 2026-11-30: 13 of 16 snapshots). A new `boot_id`
        or a refused swap ends it; while an HA-driven action holds the lock it ends the state itself.
        """
        if self._action_lock.locked():
            return
        if self._state in (ActionState.REBOOTING, ActionState.ROLLING_BACK, ActionState.VERIFYING, ActionState.RESTARTING):
            self.dispatch_progress(ActionState.IDLE, 0.0, "Idle")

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

    def _fail(self, cause: BaseException | FailureCode, detail: str | None = None) -> None:
        """Record why the running maintenance action failed (typed, see `failures.py`)."""
        self.node.failures.report(
            ProcessKind.ACTION,
            cause,
            stage=self._state.value,
            progress=self.action_progress_percentage,
            detail=detail,
        )

    async def async_restart(self) -> bool:
        """Trigger controller restart over ESPHome Native API or child restart button."""
        _LOGGER.info(
            "Restart requested for OpenHVAC node %s (%s)", self.node.node_id, self.node.host
        )
        self.node.failures.clear(ProcessKind.ACTION)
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
            self._fail(FailureCode.NOT_AVAILABLE, "No restart button found")
            self.dispatch_progress(ActionState.FAILED, 0.0, "Restart failed")
            return False

        self.node.restarts.expect(RestartCause.RESTART)
        reconnected = False
        restart_error: BaseException | None = None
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
        except Exception as err:  # noqa: BLE001 - recorded as the restart's failure below
            restart_error = err

        if not reconnected:
            self._fail(restart_error or FailureCode.BOARD_UNREACHABLE)
        self.dispatch_progress(
            ActionState.COMPLETED if reconnected else ActionState.FAILED,
            100.0 if reconnected else 0.0,
            "Controller online" if reconnected else "Restart failed",
        )
        return reconnected

    async def async_rollback(self) -> bool:
        """Trigger slot rollback on the ESP32 via its native API service, then verify the reboot."""
        _LOGGER.info(
            "Rollback requested for OpenHVAC node %s (%s)", self.node.node_id, self.node.host
        )
        self.node.failures.clear(ProcessKind.ACTION)
        old_slot = self.node.active_slot
        target_slot = "ota_1" if old_slot == "ota_0" else "ota_0"

        # 1. Resolve the native API service
        rpc = getattr(getattr(self.node, "telemetry", None), "rpc", None)
        native_service = (
            rpc.resolve_esphome_service_name(SERVICE_SUFFIX_ROLLBACK_BOOT_SLOT)
            if rpc
            else None
        )

        if not native_service:
            _LOGGER.warning("Native rollback service not found for %s", self.node.mac)
            self._fail(FailureCode.NOT_AVAILABLE, "Rollback service not found on device")
            self.dispatch_progress(ActionState.FAILED, 0.0, "Rollback failed")
            return False

        # Reset event latch before triggering service to capture connection-latched event upon reboot
        self._action_event.clear()
        self._confirmed_slot = None
        self._confirmed_version = None
        self._refusal = None

        try:
            self.dispatch_progress(
                ActionState.ROLLING_BACK,
                100.0,
                f"Executing guarded slot swap ({old_slot} -> {target_slot})...",
            )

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
        except Exception as err:  # noqa: BLE001 - recorded as the rollback's failure
            self._fail(err)
            self.dispatch_progress(ActionState.FAILED, 0.0, "Rollback failed")
            return False

        self.node.restarts.expect(RestartCause.REVERT)
        # Await maiden boot into alternate partition via Event Stream (Zero Polling)
        reconnected = False
        is_verified = False
        failure: FailureCode | None = None
        final_status = "Rollback in progress..."
        try:
            reboot_start = time.monotonic()
            while self._refusal is None and time.monotonic() - reboot_start < REBOOT_MAX_TIMEOUT_SEC:
                if self._confirmed_slot:
                    reconnected = True
                    break
                try:
                    await asyncio.wait_for(self._action_event.wait(), timeout=1.0)
                    if self._confirmed_slot:
                        reconnected = True
                        break
                except TimeoutError:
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
                    failure = FailureCode.VERIFICATION_FAILED
                    final_status = "Rollback failed"
                    _LOGGER.warning(
                        "Rollback verification failed on %s: expected %s, got %s",
                        self.node.mac,
                        target_slot,
                        running_slot,
                    )
            elif self._refusal is not None:
                failure = self._refusal
                final_status = "Rollback refused"
                _LOGGER.info("Board %s refused the slot swap: %s", self.node.mac, self._refusal.value)
            else:
                failure = FailureCode.BOARD_UNREACHABLE
                final_status = "Rollback failed"
                _LOGGER.warning("Rollback reachability timeout for %s", self.node.mac)

            return reconnected and is_verified
        finally:
            final_state = ActionState.COMPLETED if (reconnected and is_verified) else ActionState.FAILED
            if final_state is ActionState.FAILED and failure is not None:
                self._fail(failure)
            self.dispatch_progress(final_state, 100.0 if (reconnected and is_verified) else 0.0, final_status)
            if self.node.hub:
                self.node.hub.async_dispatch("node_updated", {"node": self.node.to_dict()})

    async def async_set_verbose_debug(self, enable: bool) -> bool:
        """Toggle verbose debug via the firmware's native API service.

        The new state is not remembered here: the board confirms it with `verbose_debug_changed`
        (and restates it in every `device_boot`), which is what the poll rate follows.
        """
        rpc = getattr(getattr(self.node, "telemetry", None), "rpc", None)
        native_service = (
            rpc.resolve_esphome_service_name(SERVICE_SUFFIX_SET_VERBOSE_DEBUG) if rpc else None
        )
        if not native_service:
            _LOGGER.debug("No verbose debug service found for %s", self.node.mac)
            return False
        try:
            await self.hass.services.async_call(
                ESPHOME_DOMAIN,
                native_service,
                {"enable": enable},
                blocking=True,
            )
        except Exception as err:  # noqa: BLE001 - reported to the caller as a False result
            _LOGGER.warning("Could not set verbose debug via native service for %s: %s", self.node.mac, err)
            return False
        _LOGGER.info("Verbose debug for %s requested %s via %s", self.node.mac, enable, native_service)
        return True
