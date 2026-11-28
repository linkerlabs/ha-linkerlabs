"""Hardware lifecycle event router for one OpenHVAC node.

The firmware announces lifecycle changes (trial started, stability sealed, rollback, safe recovery,
bus link changes) as `openhvac_event` bus events. This router owns everything between the bus and
the node: attributing an event to this MAC, throttling floods, confirming presence, then applying
the event to the node and its managers.
"""

from __future__ import annotations

import asyncio
import logging
import time
from collections.abc import Callable
from typing import TYPE_CHECKING, Any

from homeassistant.core import callback

from ..const import EVENT_FIRMWARE_CHANGED, EVENT_RECIPE_CLEARED
from ..net.github_client import normalize_version
from .helpers import async_get_parent_device, clean_mac, mac_suffix
from .node_ota import OtaState
from .node_presence import PresenceSignal
from .repairs import OpenHVACIssue, async_clear_node_issue, async_raise_node_issue
from .telemetry_pipeline import TelemetrySubpath

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)

EVENT_NAMES = ("esphome.openhvac_event", "openhvac_event")

# Lifecycle and safety events bypass flood throttling so they are always delivered.
PRIORITY_LIFECYCLE_EVENTS = frozenset(
    {
        "ota_trial_started",
        "flash_stability_sealed",
        "ota_rollback",
        "safe_recovery_entered",
        "safe_recovery_cleared",
        "ota_slot_swap_initiated",
        "firmware_changed",
        "recipe_cleared",
    }
)

THROTTLE_WINDOW_SEC = 1.0
THROTTLE_MAX_EVENTS = 4

# Static build telemetry from the previous firmware session; stale once a new trial starts.
STALE_BUILD_KEYS = ("commit", "git_commit", "build_time", "compile_time", "compilation_time")


class NodeEventRouter:
    """Routes `openhvac_event` bus events to one node."""

    def __init__(self, node: OpenHVACNodeController) -> None:
        self.node = node
        self._timestamps: list[float] = []
        self._unsubs: list[Callable[[], None]] = []
        self._handlers: dict[str, Callable[[dict[str, Any]], None]] = {
            "ota_trial_started": self._on_trial_started,
            "flash_stability_sealed": self._on_stability_sealed,
            "ota_rollback": self._on_rollback,
            "safe_recovery_entered": self._on_safe_recovery_entered,
            "safe_recovery_cleared": self._on_safe_recovery_cleared,
            "ota_slot_swap_initiated": self._on_slot_swap_initiated,
            "firmware_changed": self._on_firmware_changed,
            "recipe_cleared": self._on_recipe_cleared,
            "profile_mismatch": self._on_profile_mismatch,
            "hardware_profile_mismatch": self._on_profile_mismatch,
            "profile_matched": self._on_profile_matched,
            "bus_disconnected": self._on_bus_disconnected,
            "bus_connected": self._on_bus_connected,
            "bus_link": self._on_bus_connected,
        }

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
        self.node.async_notify_listeners()
        if self.node.hub:
            self.node.hub.async_dispatch("node_updated", {"node": self.node.to_dict()})

    def _device_name(self) -> str:
        return f"{self.node.clean_brand_title} ({mac_suffix(self.node.mac)})"

    # ------------------------------------------------------------------ handlers

    def _on_trial_started(self, data: dict[str, Any]) -> None:
        node = self.node
        running_slot = data.get("slot") or data.get("running_slot") or "ota_1"
        version = data.get("version") or data.get("installed_version") or "unknown"
        node.active_slot = running_slot
        telemetry = node.telemetry.advanced_telemetry

        if version != "unknown":
            node.installed_version = normalize_version(version)
            node.async_persist_firmware_state(active_slot=running_slot, firmware_version=node.installed_version)

        # Invalidate stale static build/commit telemetry from the previous firmware session.
        for stale_key in STALE_BUILD_KEYS:
            telemetry.pop(stale_key, None)
        node.telemetry.rpc.invalidate_slice()

        node.actions.handle_trial_started(running_slot, version)

        # Wake the poller and eagerly fetch the authentic static baseline of the new firmware.
        node.telemetry.trigger_wake()
        node.hass.async_create_task(node.telemetry.async_fetch_boot_baseline())

        # An update made outside HA (Web UI / CLI) still gets a probation qualification watcher.
        if not node.ota.ota_in_progress:
            node.ota.dispatch_progress(
                OtaState.VERIFYING_SLOT,
                100.0,
                f"Probation: Qualifying stability on {running_slot} ({version})...",
            )
            node.hass.async_create_task(
                node.ota.async_watch_trial_qualification(
                    target_slot=running_slot,
                    expected_version=version,
                    brand=node.brand or "openhvac",
                )
            )
        self._notify_and_broadcast()

    def _on_stability_sealed(self, data: dict[str, Any]) -> None:
        node = self.node
        slot = data.get("slot")
        if slot:
            node.active_slot = slot
            node.async_persist_firmware_state(active_slot=slot)
        node.hass.async_create_task(node.async_clear_rollback_alert())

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
        node = self.node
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
        self._notify_and_broadcast()

    def _on_safe_recovery_entered(self, data: dict[str, Any]) -> None:
        unstable_boots = str(data.get("unstable_boots", "3"))
        reset_reason = str(data.get("reset_reason") or "Repeated Crashes")
        self.node.telemetry.set_live(
            safe_recovery=True,
            bus_status="safe_recovery",
            unstable_boots=unstable_boots,
            reset_reason=reset_reason,
        )

        async_raise_node_issue(
            self.node.hass,
            self.node,
            OpenHVACIssue.SAFE_RECOVERY,
            placeholders={
                "device_name": self._device_name(),
                "reason": reset_reason,
                "unstable_boots": unstable_boots,
            },
        )
        self._notify_and_broadcast()

    def _on_safe_recovery_cleared(self, data: dict[str, Any]) -> None:
        async_clear_node_issue(self.node.hass, self.node, OpenHVACIssue.SAFE_RECOVERY)
        telemetry = self.node.telemetry
        telemetry.set_live(safe_recovery=False)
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

    def _on_firmware_changed(self, data: dict[str, Any]) -> None:
        """A new image booted. The event names the old firmware, not the new brand, so ask the board.

        The boot baseline (static + history) carries the running brand; identity sync adopts it,
        clears the pending target brand and re-resolves releases. Nothing is inferred from the event.
        """
        node = self.node
        _LOGGER.info("Node %s firmware changed (%s) on %s", node.mac, data.get("kind"), data.get("slot"))
        node.telemetry.rpc.invalidate_slice()
        node.telemetry.trigger_wake()
        node.hass.async_create_task(self._async_refresh_after_firmware_changed(data))
        self._notify_and_broadcast()

    async def _async_refresh_after_firmware_changed(self, data: dict[str, Any]) -> None:
        """Read what the board runs now, then write the logbook entry (only with facts the board confirmed)."""
        node = self.node
        baseline = await node.telemetry.async_fetch_boot_baseline()
        entry: dict[str, Any] = {
            key: data[key]
            for key in ("kind", "slot", "from_brand", "from_version", "from_commit", "from_sha")
            if data.get(key)
        }
        if not baseline.get("_cached"):  # a stale reply would describe the firmware that was replaced
            entry.update(brand=node.brand, version=node.installed_version, commit=baseline.get("commit"))
        self._fire_log_event(EVENT_FIRMWARE_CHANGED, entry)
        self._notify_and_broadcast()

    def _fire_log_event(self, event_type: str, payload: dict[str, Any]) -> None:
        """Fire a logbook-visible bus event attached to this node's device."""
        node = self.node
        parent = async_get_parent_device(node.hass, node.mac)
        node.hass.bus.async_fire(
            event_type,
            {
                "name": self._device_name(),
                "mac": node.clean_mac,
                **({"device_id": parent.id} if parent else {}),
                **payload,
            },
        )

    def _on_recipe_cleared(self, data: dict[str, Any]) -> None:
        """The new firmware erased a recipe saved for another brand: log it, re-read the bus slice and history."""
        node = self.node
        self._fire_log_event(EVENT_RECIPE_CLEARED, {"brand": data.get("brand"), "reason": data.get("reason")})
        node.hass.async_create_task(self._async_refresh_after_recipe_cleared())
        self._notify()

    async def _async_refresh_after_recipe_cleared(self) -> None:
        telemetry = self.node.telemetry
        await telemetry.async_request_advanced_telemetry(subpath=TelemetrySubpath.BUS, force=True)
        await telemetry.async_fetch_history()
        self._notify_and_broadcast()

    def _on_profile_mismatch(self, data: dict[str, Any]) -> None:
        async_raise_node_issue(
            self.node.hass,
            self.node,
            OpenHVACIssue.HARDWARE_PROFILE_MISMATCH,
            placeholders={
                "device_name": self._device_name(),
                "flashed_profile": data.get("profile") or self.node.brand,
            },
        )

    def _on_profile_matched(self, data: dict[str, Any]) -> None:
        async_clear_node_issue(self.node.hass, self.node, OpenHVACIssue.HARDWARE_PROFILE_MISMATCH)

    def _on_bus_disconnected(self, data: dict[str, Any]) -> None:
        self.node.telemetry.set_live(
            bus_status=data.get("bus_status") or data.get("reason") or "cable_disconnected",
        )
        async_raise_node_issue(
            self.node.hass,
            self.node,
            OpenHVACIssue.BUS_DISCONNECTED,
            placeholders={"device_name": self._device_name()},
        )
        self._notify()

    def _on_bus_connected(self, data: dict[str, Any]) -> None:
        async_clear_node_issue(self.node.hass, self.node, OpenHVACIssue.BUS_DISCONNECTED)
        if (
            str(data.get("polarity_inverted", "")).lower() in ("true", "1")
            or data.get("reason") == "polarity_inverted"
        ):
            bus_status = "polarity_inverted"
        else:
            bus_status = data.get("bus_status") or "synced"
        self.node.telemetry.set_live(bus_status=bus_status, cable_disconnected=False)
        self._notify()
