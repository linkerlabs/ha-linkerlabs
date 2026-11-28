"""What the firmware's lifecycle events mean for one node, beyond keeping state in step.

`NodeEventRouter` attributes and throttles bus events and keeps node state current. The parts that
are about *telling the user and verifying the result* live here, so the router does not grow with
every event the firmware adds:

* the logbook entry per event (written once the board has confirmed what it runs),
* de-duplicating a rollback the firmware sends again until it is delivered,
* the AC handshake after a firmware start HA did not drive itself (revert, rollback, brand switch),
* refreshing the `ota` slice when a trial ends, so the panel never shows a stale trial.
"""

from __future__ import annotations

import logging
from typing import TYPE_CHECKING, Any

from ..const import (
    EVENT_FIRMWARE_CHANGED,
    EVENT_FIRMWARE_ROLLED_BACK,
    EVENT_FIRMWARE_VERIFIED,
    EVENT_RECIPE_CLEARED,
    EVENT_SLOT_SWAP_REFUSED,
)
from .helpers import async_get_parent_device, mac_suffix
from .node_history import FirmwareChangeKind
from .telemetry_pipeline import TelemetrySubpath

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)

# Starting these changes how the AC is driven, so the AC handshake is repeated for them.
AC_VERDICT_KINDS = frozenset(
    {FirmwareChangeKind.REVERT, FirmwareChangeKind.ROLLBACK, FirmwareChangeKind.BRAND_SWITCH}
)

# Keys of `firmware_changed` carried into the logbook event (the new firmware is added from telemetry).
_CHANGE_KEYS = ("kind", "slot", "from_brand", "from_version", "from_commit", "from_sha")


class FirmwareLifecycle:
    """Logbook, de-duplication and verification around the firmware's lifecycle events."""

    def __init__(self, node: OpenHVACNodeController) -> None:
        self.node = node
        # (slot, version) of the images already logged as verified: a seal repeated for the same
        # image (e.g. `ota_started` after `probation_passed`) is not announced twice.
        self._verified: set[tuple[str | None, str | None]] = set()

    # ------------------------------------------------------------------ firmware_changed / recipe_cleared

    def on_firmware_changed(self, data: dict[str, Any]) -> None:
        """A new image booted. The event names the old firmware, not the new brand, so ask the board.

        The boot baseline carries the running brand; identity sync adopts it, clears the pending
        target brand and re-resolves releases. Nothing is inferred from the event.
        """
        node = self.node
        _LOGGER.info("Node %s firmware changed (%s) on %s", node.mac, data.get("kind"), data.get("slot"))
        node.telemetry.forget_boot_state()
        node.telemetry.trigger_wake()
        node.hass.async_create_task(self._async_after_firmware_changed(data))
        node.publish_state()

    async def _async_after_firmware_changed(self, data: dict[str, Any]) -> None:
        node = self.node
        kind = str(data.get("kind") or "")
        verify_ac = kind in AC_VERDICT_KINDS and not node.ota.ota_in_progress  # an HA install verifies itself
        if verify_ac:
            node.ac_verdict.pending()
            node.publish_state()

        baseline = await node.telemetry.async_fetch_boot_baseline()
        entry = {key: data[key] for key in _CHANGE_KEYS if data.get(key)}
        if not baseline.get("_cached"):  # a stale reply would describe the firmware that was replaced
            entry.update(brand=node.brand, version=node.installed_version, commit=baseline.get("commit"))
        self._fire_log_event(EVENT_FIRMWARE_CHANGED, entry)
        node.publish_state()

        if verify_ac:
            await node.ac_verdict.async_confirm(refresh=True)
            node.publish_state()

    def on_recipe_cleared(self, data: dict[str, Any]) -> None:
        """The new firmware erased a recipe saved for another brand: log it, re-read the bus and history."""
        self._fire_log_event(EVENT_RECIPE_CLEARED, {"brand": data.get("brand"), "reason": data.get("reason")})
        self.node.hass.async_create_task(self._async_after_recipe_cleared())
        self.node.async_notify_listeners()

    async def _async_after_recipe_cleared(self) -> None:
        telemetry = self.node.telemetry
        await telemetry.async_request_advanced_telemetry(subpath=TelemetrySubpath.BUS, force=True)
        await telemetry.async_fetch_history()
        self.node.publish_state()

    # ------------------------------------------------------------------ trial verdict

    def refresh_ota(self) -> None:
        """Read the `ota` slice now (a trial just ended or a swap was refused): never wait for the next poll."""
        self.node.hass.async_create_task(self.node.telemetry.async_fetch_ota())

    def on_sealed(self, data: dict[str, Any]) -> None:
        """The running image passed its trial: log it once per image."""
        node = self.node
        key = (data.get("slot") or node.active_slot, node.installed_version)
        if key not in self._verified:
            self._verified.add(key)
            self._fire_log_event(
                EVENT_FIRMWARE_VERIFIED,
                {
                    "version": node.installed_version,
                    "slot": key[0],
                    "reason": data.get("reason"),
                    "wifi_gate": data.get("wifi_gate"),
                },
            )
        self.refresh_ota()

    def is_duplicate_rollback(self, data: dict[str, Any]) -> bool:
        """The firmware re-sends an undelivered `ota_rollback`; one already handled (same count) is ignored."""
        count = data.get("rollback_count")
        return isinstance(count, int) and self.node.rollback_alert.get("rollback_count") == count

    def on_rollback(self, data: dict[str, Any]) -> None:
        """The new image failed its trial and the board went back: log it."""
        self._fire_log_event(
            EVENT_FIRMWARE_ROLLED_BACK,
            {
                "failed_ver": data.get("failed_ver") or data.get("failed_version"),
                "reason": data.get("reason") or data.get("fail_reason"),
                "reverted_slot": data.get("reverted_slot"),
            },
        )
        self.refresh_ota()

    def on_slot_swap_refused(self, data: dict[str, Any]) -> None:
        """The board declined a revert (trial still running, other slot not bootable)."""
        reason = data.get("reason")
        self.node.actions.handle_slot_swap_refused(reason)
        self._fire_log_event(EVENT_SLOT_SWAP_REFUSED, {"reason": reason})
        self.refresh_ota()

    # ------------------------------------------------------------------ helpers

    def _fire_log_event(self, event_type: str, payload: dict[str, Any]) -> None:
        """Fire a logbook-visible bus event attached to this node's device."""
        node = self.node
        parent = async_get_parent_device(node.hass, node.mac)
        node.hass.bus.async_fire(
            event_type,
            {
                "name": f"{node.clean_brand_title} ({mac_suffix(node.mac)})",
                "mac": node.clean_mac,
                **({"device_id": parent.id} if parent else {}),
                **{k: v for k, v in payload.items() if v is not None},
            },
        )
