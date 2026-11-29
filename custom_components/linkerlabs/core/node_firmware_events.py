"""What the firmware's lifecycle events mean for one node, beyond keeping state in step.

`NodeEventRouter` attributes and throttles bus events and keeps node state current; `BootHandler` applies
`device_boot`. The parts that are about *telling the user and verifying the result* live here, so neither
grows with every event the firmware adds:

* the logbook entry per event (a firmware change is logged once, see `BootHandler` for the dedupe),
* de-duplicating a rollback the firmware sends again until it is delivered,
* the AC handshake after a firmware start HA did not drive itself (revert, rollback, brand switch).

Push-first: nothing here reads a telemetry slice. The board states its new state in `device_boot` and the events.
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
from .node_boot import as_int
from .node_history import FirmwareChangeKind, PrevSlotStatus

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)

# Starting these changes how the AC is driven, so the AC handshake is repeated for them.
AC_VERDICT_KINDS = frozenset(
    {FirmwareChangeKind.REVERT, FirmwareChangeKind.ROLLBACK, FirmwareChangeKind.BRAND_SWITCH}
)

# `slot_swap_refused.reason` that means the other slot's image is damaged: it is no longer revertible.
IMAGE_VERIFY_FAILED = "image_verify_failed"


class FirmwareLifecycle:
    """Logbook, de-duplication and verification around the firmware's lifecycle events."""

    def __init__(self, node: OpenHVACNodeController) -> None:
        self.node = node
        # (slot, version) of the images already logged as verified: a seal repeated for the same
        # image (e.g. `ota_started` after `probation_passed`) is not announced twice.
        self._verified: set[tuple[str | None, str | None]] = set()

    # ------------------------------------------------------------------ device_boot change / brand switch

    def on_boot_change(self, boot: dict[str, Any]) -> None:
        """A firmware change `device_boot` reported for the first time (the caller de-duplicated it).

        The event carries both sides (`from_*` and the running image), so the logbook line needs no read.
        """
        node = self.node
        kind = str(boot.get("kind") or "")
        _LOGGER.info("Node %s firmware changed (%s) on %s", node.mac, kind, boot.get("slot"))
        entry = {
            "kind": kind,
            "slot": boot.get("slot"),
            "from_brand": boot.get("from_brand"),
            "from_version": boot.get("from_version"),
            "from_commit": boot.get("from_commit"),
            "from_sha": boot.get("from_sha"),
            "brand": boot.get("brand"),
            "version": boot.get("firmware_version"),
            "commit": boot.get("commit"),
        }
        self._fire_log_event(EVENT_FIRMWARE_CHANGED, {k: v for k, v in entry.items() if v})
        # An HA-driven install verifies the AC itself; here the start was a revert/rollback/brand switch.
        if kind in AC_VERDICT_KINDS and not node.ota.ota_in_progress:
            node.ac_verdict.pending()
            node.hass.async_create_task(self._async_ac_verdict())

    async def _async_ac_verdict(self) -> None:
        """Wait (locally, on the pushed bus verdict) for the AC to answer on the firmware that started last."""
        await self.node.ac_verdict.async_confirm()
        self.node.publish_state()

    def on_recipe_brand_switch(self, data: dict[str, Any]) -> None:
        """`recipe_changed source=brand_switch`: the old brand's saved recipe was erased at the commit (informational)."""
        self._fire_log_event(EVENT_RECIPE_CLEARED, {"reason": "brand_switch"})

    # ------------------------------------------------------------------ trial verdict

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

    def is_duplicate_rollback(self, data: dict[str, Any]) -> bool:
        """The firmware re-sends an undelivered `ota_rollback`; one already handled (same count) is ignored.

        `rollback_count` counts EVERY rollback since power-on, each exactly once, so the count identifies it.
        """
        count = as_int(data.get("rollback_count"))
        return count is not None and as_int(self.node.rollback_alert.get("rollback_count")) == count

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

    def on_slot_swap_refused(self, data: dict[str, Any]) -> None:
        """The board declined a revert: end the attempt with the reason. A damaged other slot is marked invalid."""
        node = self.node
        reason = data.get("reason")
        node.actions.handle_slot_swap_refused(reason)
        if reason == IMAGE_VERIFY_FAILED:
            # The board does not repeat `history` after this: the other slot cannot be reverted to any more.
            node.telemetry.apply_pushed({"prev_status": PrevSlotStatus.INVALID.value})
        self._fire_log_event(EVENT_SLOT_SWAP_REFUSED, {"reason": reason})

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
