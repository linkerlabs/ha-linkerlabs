"""Hardware lifecycle event router for one OpenHVAC node.

The firmware (event contract v2) states what it runs in `device_boot` on every API connect and announces
every change as an `openhvac_event` bus event (trial started or extended, stability sealed, rollback, safe
recovery, bus verdict, recipe, verbose debug, power fault, OTA errors). This router owns everything between
the bus and the node: attributing an event to this MAC, throttling floods, confirming presence, then applying
the event to the node and its managers. Nothing here asks the board anything: push-first.
"""

from __future__ import annotations

import asyncio
import logging
import time
from collections.abc import Callable
from typing import TYPE_CHECKING, Any

from homeassistant.core import callback
from homeassistant.helpers.issue_registry import IssueSeverity

from ..failures import FailureCode
from ..net.github_client import normalize_version
from .activity import ActivitySource
from .helpers import clean_mac
from .node_boot import boot_to_telemetry
from .node_firmware_events import FirmwareLifecycle
from .node_ota import OtaState
from .node_presence import PresenceSignal
from .repairs import (
    OpenHVACIssue,
    async_clear_node_issue,
    async_node_issue_open,
    async_raise_node_issue,
)
from .setup_state import parse_setup_change
from .wire import as_bool, as_int

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)

EVENT_NAMES = ("esphome.openhvac_event", "openhvac_event")

# Every event of the contract bypasses flood throttling (each is a state change the board sends once);
# only an event this integration does not know can be throttled.
PRIORITY_LIFECYCLE_EVENTS = frozenset(
    {
        "device_boot",
        "ota_trial_started",
        "trial_extended",
        "flash_stability_sealed",
        "ota_rollback",
        "safe_recovery_entered",
        "safe_recovery_cleared",
        "ota_slot_swap_initiated",
        "slot_swap_refused",
        "ota_rejected",
        "ota_failed",
        "profile_mismatch",
        "bus_status_changed",
        "recipe_changed",
        "setup_state_changed",
        "verbose_debug_changed",
        "power_fault_triggered",
        "power_fault_cleared",
    }
)

# The only event fields the activity trail keeps (short scalars that say what happened, never payloads).
ACTIVITY_FIELDS = (
    "slot",
    "running_slot",
    "target_slot",
    "previous_slot",
    "version",
    "installed_version",
    "attempted_version",
    "reason",
    "seal_reason",
    "count",
    "rollback_count",
    "verdict",
    "kind",
    "source",
    "status",
    "stage",
    "boot_id",
    "enabled",
    "progress_pct",
)

# What `recipe_changed` states (the effective recipe after the change); replaced as a whole.
RECIPE_KEYS = ("recipe", "recipe_src", "recipe_ovr", "uart_cfg", "baud")

THROTTLE_WINDOW_SEC = 1.0
THROTTLE_MAX_EVENTS = 4


class NodeEventRouter:
    """Routes `openhvac_event` bus events to one node."""

    def __init__(self, node: OpenHVACNodeController) -> None:
        self.node = node
        self._timestamps: list[float] = []
        self._unsubs: list[Callable[[], None]] = []
        self.firmware = FirmwareLifecycle(node)
        self._handlers: dict[str, Callable[[dict[str, Any]], None]] = {
            "device_boot": lambda data: node.boot.on_device_boot(data),
            "ota_trial_started": self._on_trial_started,
            "trial_extended": self._on_trial_extended,
            "flash_stability_sealed": self._on_stability_sealed,
            "ota_rollback": self._on_rollback,
            "safe_recovery_entered": self._on_safe_recovery_entered,
            "safe_recovery_cleared": self._on_safe_recovery_cleared,
            "ota_slot_swap_initiated": self._on_slot_swap_initiated,
            "slot_swap_refused": self._on_slot_swap_refused,
            "ota_rejected": self._on_ota_rejected,
            "ota_failed": self._on_ota_failed,
            "profile_mismatch": self._on_profile_mismatch,
            "bus_status_changed": self._on_bus_status_changed,
            "recipe_changed": self._on_recipe_changed,
            "setup_state_changed": self._on_setup_state_changed,
            "verbose_debug_changed": self._on_verbose_debug_changed,
            "power_fault_triggered": self._on_power_fault_triggered,
            "power_fault_cleared": self._on_power_fault_cleared,
        }
        self._bus_issue_raised = False

    # ------------------------------------------------------------------ lifecycle

    def start(self) -> None:
        """Subscribe to the firmware event names on the HA bus."""
        for name in EVENT_NAMES:
            self._unsubs.append(self.node.hass.bus.async_listen(name, self._on_bus_event))

    def stop(self) -> None:
        """Unsubscribe from the bus."""
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()

    # ------------------------------------------------------------------ intake

    def _targets_this_node(self, data: dict[str, Any]) -> bool:
        """Attribute an event by MAC, else by node id. Untargeted events cannot be attributed."""
        event_mac = data.get("mac") or data.get("device_id")
        if event_mac:
            return clean_mac(str(event_mac)) == self.node.clean_mac
        if data.get("node_id"):
            return str(data["node_id"]) == self.node.node_id
        return False

    def _throttled(self, evt_type: str) -> bool:
        """True if a non-priority event should be dropped (more than 4 per second)."""
        if evt_type in PRIORITY_LIFECYCLE_EVENTS:
            return False
        now = time.monotonic()
        self._timestamps[:] = [t for t in self._timestamps if now - t < THROTTLE_WINDOW_SEC]
        if len(self._timestamps) >= THROTTLE_MAX_EVENTS:
            _LOGGER.warning(
                "Throttling event flood from OpenHVAC node %s (%s events/sec)",
                self.node.clean_mac,
                len(self._timestamps),
            )
            return True
        self._timestamps.append(now)
        return False

    @callback
    def _on_bus_event(self, event: Any) -> None:
        data = getattr(event, "data", {})
        if not self._targets_this_node(data):
            return

        evt_type = (data.get("event") or data.get("event_type") or "").lower()
        if self._throttled(evt_type):
            return

        node = self.node
        fields = {k: data[k] for k in ACTIVITY_FIELDS if k in data}
        if "source" in fields:  # `source` is the record's own parameter; the event's one is the recipe origin
            fields["origin"] = fields.pop("source")
        node.activity.record(ActivitySource.FIRMWARE, evt_type or "event", **fields)
        # Any authentic hardware event from this MAC confirms the device is live and connected.
        node.presence.signal(PresenceSignal.HEARTBEAT)
        node.ota.handle_lifecycle_event(evt_type, data)

        handler = self._handlers.get(evt_type)
        if handler:
            handler(data)

    # ------------------------------------------------------------------ helpers

    def _notify(self) -> None:
        self.node.async_notify_listeners()

    def _notify_and_broadcast(self) -> None:
        self.node.publish_state()

    def _device_name(self) -> str:
        return self.node.display_name

    # ------------------------------------------------------------------ handlers

    def _on_trial_started(self, data: dict[str, Any]) -> None:
        """The new image booted on probation. `device_boot` (first on the connect) already replaced the state."""
        node = self.node
        running_slot = data.get("slot") or data.get("running_slot") or "ota_1"
        version = data.get("version") or data.get("installed_version") or "unknown"
        node.active_slot = running_slot

        if version != "unknown":
            node.installed_version = normalize_version(version)
            node.async_persist_firmware_state(active_slot=running_slot, firmware_version=node.installed_version)

        node.actions.handle_trial_started(running_slot, version)
        # An update made outside HA (Web UI / CLI) still gets a probation qualification watcher.
        node.ota.adopt_trial(
            active=True, extended=False, slot=running_slot, version=version, brand=node.brand or "openhvac"
        )
        self._notify_and_broadcast()

    def _on_trial_extended(self, data: dict[str, Any]) -> None:
        """The 30 s probation passed without a commit: wait for `flash_stability_sealed` or `ota_rollback`.

        This is the one state in which the `ota` slice is read (every 5 s) until the verdict arrives.
        """
        node = self.node
        node.ota.adopt_trial(
            active=True,
            extended=True,
            slot=data.get("slot") or node.active_slot,
            version=node.installed_version,
            brand=node.brand or "openhvac",
        )
        node.trial_poller.ensure_running()
        self._notify_and_broadcast()

    def _on_stability_sealed(self, data: dict[str, Any]) -> None:
        node = self.node
        slot = data.get("slot")
        if slot:
            node.active_slot = slot
            node.async_persist_firmware_state(active_slot=slot)
        node.hass.async_create_task(node.async_clear_rollback_alert())
        node.trial_poller.stop()  # the verdict arrived: the extended-trial read is over
        self.firmware.on_sealed(data)
        node.setup.evaluate()

        # If no flash task is managing progress, finish the OTA FSM here and settle back to idle.
        if not getattr(node.ota, "_active_flash_task", None) and (
            node.ota.ota_in_progress or node.ota.state == OtaState.VERIFYING_SLOT
        ):
            node.ota.dispatch_progress(
                OtaState.COMPLETED,
                100.0,
                f"Updated successfully to {node.clean_brand_title} {node.installed_version} ({node.active_slot}) [Sealed]",
            )
            node.hass.async_create_task(self._async_settle_to_idle())

        self._notify_and_broadcast()

    async def _async_settle_to_idle(self) -> None:
        await asyncio.sleep(5.0)
        node = self.node
        if node.ota.state == OtaState.COMPLETED:
            node.ota.dispatch_progress(OtaState.IDLE, 0.0, "Idle")
            if node.hub:
                node.hub.async_dispatch("node_updated", {"node": node.to_dict()})

    def _on_rollback(self, data: dict[str, Any]) -> None:
        """Every `ota_rollback` raises the alert: the firmware sends it again only while it was never delivered.

        Nothing in the payload tells two rollbacks apart (`rollback_count` restarts at 0 after a power cut, which HA
        need not hear of), so there is no dedupe: a rare repeat is shown twice rather than a real one lost.
        """
        node = self.node
        node.trial_poller.stop()
        reverted_slot = data.get("reverted_slot") or data.get("running_slot") or "ota_0"
        attempted_version = data.get("failed_ver") or data.get("failed_version") or "unknown"
        reason = data.get("reason") or data.get("fail_reason") or "bootloop_detected"
        node.active_slot = reverted_slot
        node.async_persist_firmware_state(active_slot=reverted_slot)
        node.hass.async_create_task(
            node.async_set_rollback_alert(
                reverted_slot=reverted_slot,
                attempted_version=attempted_version,
                reason=reason,
            )
        )
        self.firmware.on_rollback(data)
        self._notify_and_broadcast()

    def _on_safe_recovery_entered(self, data: dict[str, Any]) -> None:
        unstable_boots = str(data.get("unstable_boots", "3"))
        reset_reason = str(data.get("reset_reason") or "Repeated Crashes")
        # Newer firmware switches the HVAC library off here: nothing controls the air conditioner until a restart, a power
        # cycle or a new image. That is an error to raise, not a pause that heals itself.
        hvac_disabled = as_bool(data.get("hvac_disabled")) is True
        self.node.telemetry.set_live(
            safe_recovery=True,
            bus_status="safe_recovery",
            unstable_boots=unstable_boots,
            reset_reason=reset_reason,
            hvac_disabled=hvac_disabled,
        )

        async_raise_node_issue(
            self.node.hass,
            self.node,
            OpenHVACIssue.HVAC_DISABLED if hvac_disabled else OpenHVACIssue.SAFE_RECOVERY,
            severity=IssueSeverity.ERROR if hvac_disabled else IssueSeverity.WARNING,
            placeholders={
                "device_name": self._device_name(),
                "reason": reset_reason,
                "unstable_boots": unstable_boots,
            },
        )
        self.node.activity.record(
            ActivitySource.FIRMWARE, "safe_recovery_entered", hvac_disabled=hvac_disabled, unstable_boots=unstable_boots
        )
        self._notify_and_broadcast()

    def reconcile_safe_recovery(self, payload: dict[str, Any]) -> None:
        """The board's own state ends a safe recovery that no event ended (the `safe_recovery_cleared` was missed).

        `unstable_boots` is the board's count of boots in a row that did not become stable: safe recovery starts at three
        and the count is back at zero once it has ended. A fresh reading of zero therefore means the board is not in safe
        recovery, whatever the Repairs issue or the event-derived state still say.
        """
        if as_int(payload.get("unstable_boots")) != 0:
            return
        telemetry = self.node.telemetry
        flagged = telemetry.effective.get("safe_recovery") is True
        bus_flagged = telemetry.live.get("bus_status") == "safe_recovery"
        issue_open = any(
            async_node_issue_open(self.node.hass, self.node, issue)
            for issue in (OpenHVACIssue.SAFE_RECOVERY, OpenHVACIssue.HVAC_DISABLED)
        )
        if not (flagged or bus_flagged or issue_open):
            return
        async_clear_node_issue(self.node.hass, self.node, OpenHVACIssue.SAFE_RECOVERY)
        async_clear_node_issue(self.node.hass, self.node, OpenHVACIssue.HVAC_DISABLED)
        telemetry.set_live(safe_recovery=False, hvac_disabled=False)
        if bus_flagged:
            del telemetry.live["bus_status"]  # back to what the board itself reported
        self.node.activity.record(ActivitySource.FIRMWARE, "safe_recovery_reconciled")
        self._notify_and_broadcast()

    def _on_safe_recovery_cleared(self, data: dict[str, Any]) -> None:
        # Older firmware only: the newer one never ends Safe Recovery by itself and sends no such event.
        async_clear_node_issue(self.node.hass, self.node, OpenHVACIssue.SAFE_RECOVERY)
        async_clear_node_issue(self.node.hass, self.node, OpenHVACIssue.HVAC_DISABLED)
        telemetry = self.node.telemetry
        telemetry.set_live(safe_recovery=False, hvac_disabled=False)
        if telemetry.effective.get("bus_status") == "safe_recovery":
            telemetry.set_live(bus_status="synced")
        self._notify_and_broadcast()

    def _on_slot_swap_initiated(self, data: dict[str, Any]) -> None:
        node = self.node
        target_slot = data.get("target_slot") or "alternate partition"
        target_version = data.get("target_version") or ""
        _LOGGER.info(
            "Node %s acknowledged manual slot swap to %s (%s). Reboot in progress.",
            node.mac,
            target_slot,
            target_version,
        )
        node.actions.handle_slot_swap_initiated(target_slot, target_version)
        self._notify()

    def _on_slot_swap_refused(self, data: dict[str, Any]) -> None:
        self.firmware.on_slot_swap_refused(data)
        self._notify_and_broadcast()

    def _on_ota_rejected(self, data: dict[str, Any]) -> None:
        """The board refused an image it received (not OpenHVAC firmware, or the wrong brand)."""
        self.node.ota.report_board_refusal(
            FailureCode.IMAGE_REJECTED, reason=data.get("reason"), after_reboot=as_bool(data.get("after_reboot"))
        )
        self._notify_and_broadcast()

    def _on_ota_failed(self, data: dict[str, Any]) -> None:
        """The board's own OTA error (any client): the end of an install attempt, shown with its stage and reason."""
        self.node.ota.report_board_refusal(
            FailureCode.BOARD_OTA_ERROR,
            reason=data.get("reason"),
            stage=data.get("stage"),
            progress_pct=as_int(data.get("progress_pct")),
        )
        self._notify_and_broadcast()

    def _on_profile_mismatch(self, data: dict[str, Any]) -> None:
        """The board is a newer revision than the firmware knows; it runs the newest known profile (informational)."""
        async_raise_node_issue(
            self.node.hass,
            self.node,
            OpenHVACIssue.HARDWARE_PROFILE_MISMATCH,
            placeholders={
                "device_name": self._device_name(),
                "detected": str(data.get("detected") or "?"),
                "newest_known": str(data.get("newest_known") or "?"),
            },
        )

    def _on_bus_status_changed(self, data: dict[str, Any]) -> None:
        """One event per verdict change: the bus status and whether the AC answers, no polling."""
        status = str(data.get("status") or "").strip().lower()
        if not status:
            return
        values: dict[str, Any] = {
            "bus_status": status,
            "cable_disconnected": status == "cable_disconnected",
            "polarity_reversed": status == "polarity_inverted",
        }
        if (online := as_bool(data.get("hvac_online"))) is not None:
            values["hvac_online"] = online
        if (latency := as_int(data.get("latency_ms"))) is not None:
            values["latency_ms"] = latency
        self.node.telemetry.set_live(**values)

        disconnected = status == "cable_disconnected"
        if disconnected and not self._bus_issue_raised:
            self._bus_issue_raised = True
            async_raise_node_issue(
                self.node.hass,
                self.node,
                OpenHVACIssue.BUS_DISCONNECTED,
                placeholders={"device_name": self._device_name()},
            )
        elif not disconnected and self._bus_issue_raised:
            self._bus_issue_raised = False
            async_clear_node_issue(self.node.hass, self.node, OpenHVACIssue.BUS_DISCONNECTED)
        self._notify_and_broadcast()

    def _on_recipe_changed(self, data: dict[str, Any]) -> None:
        """The effective recipe changed (`service`, `reset`), or an old brand's saved recipe was discarded."""
        node = self.node
        source = str(data.get("source") or "").strip().lower()
        if source == "brand_switch":
            # The effective recipe does not change, but this boot's commit erased the old brand's saved recipe: the history slice
            # (cached for the whole boot, never re-read) cannot say so, this event is the only source (audit 2026-11-30).
            node.telemetry.apply_pushed({"recipe_cleared": True})
            self.firmware.on_recipe_brand_switch(data)
            self._notify()
            return
        state = {k: v for k, v in boot_to_telemetry(data).items() if k in RECIPE_KEYS}
        node.telemetry.apply_pushed(state, replace=RECIPE_KEYS)
        node.recipe.on_recipe_changed(source, persisted=as_bool(data.get("persisted")) is not False)
        self._notify_and_broadcast()

    def _on_setup_state_changed(self, data: dict[str, Any]) -> None:
        """The board acknowledges a change of its setup bit (`complete_setup`, `factory_reset`); `device_boot` stays the truth."""
        change = parse_setup_change(data)
        if change is None:
            return
        self.node.telemetry.apply_pushed({"setup_state": change.state.value})
        self.node.setup.on_change(change)
        self._notify_and_broadcast()

    def _on_verbose_debug_changed(self, data: dict[str, Any]) -> None:
        enabled = as_bool(data.get("enabled"))
        if enabled is None:
            return
        self.node.telemetry.set_live(verbose_debug=enabled)
        self.node.telemetry.trigger_wake()  # the poll rate follows the board's real state
        self._notify_and_broadcast()

    def _on_power_fault_triggered(self, data: dict[str, Any]) -> None:
        node = self.node
        reason = str(data.get("reason") or "unknown")
        node.telemetry.set_live(power_fault=True, power_status=reason)
        async_raise_node_issue(
            node.hass,
            node,
            OpenHVACIssue.POWER_SUPPLY_FAULT,
            placeholders={
                "device_name": self._device_name(),
                "reason": reason,
                "supply_mv": str(data.get("supply_mv") or "?"),
                "dip_mv": str(data.get("dip_mv") or "?"),
            },
        )
        self._notify_and_broadcast()

    def _on_power_fault_cleared(self, data: dict[str, Any]) -> None:
        node = self.node
        node.telemetry.set_live(power_fault=False, power_status=str(data.get("reason") or "nominal"))
        async_clear_node_issue(node.hass, node, OpenHVACIssue.POWER_SUPPLY_FAULT)
        self._notify_and_broadcast()
