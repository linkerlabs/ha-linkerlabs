"""Firmware trial (probation) status of one node.

After an OTA the new slot runs a probation window; the board then seals it (`verified`) or rolls
back. The status comes from two sources, last writer wins:

* lifecycle events and the OTA qualification watcher (instant, event-driven), and
* the board's own telemetry (authoritative whenever it reports these keys).

It is deliberately kept out of the raw telemetry dict, so `advanced_telemetry` only ever holds what
the board reported.
"""

from __future__ import annotations

import asyncio
from dataclasses import dataclass, field
from enum import StrEnum
from typing import Any


class FlashStatus(StrEnum):
    """Flash qualification status. Mirrors `FlashStatus` in frontend/src/features/fleet/types.ts."""

    VERIFIED = "verified"
    VERIFYING = "verifying"
    ROLLED_BACK = "rolled_back"
    DEGRADED = "degraded"


_NO_FAILURE = {"", "none", "unknown"}


def _as_int(value: Any) -> int | None:
    try:
        return int(value) if value is not None else None
    except (TypeError, ValueError):
        return None


class TrialStatus:
    """Current flash qualification status, remaining probation and last failure reason.

    `trial_active` is the flag the panel gates controls on: the running image is on probation and not
    yet sealed. It is set instantly by lifecycle events and confirmed by the board's `ota` slice.
    """

    def __init__(self) -> None:
        self.flash_status: FlashStatus | None = None
        self.trial_active: bool = False
        self.trial_remaining_s: int | None = None
        self.fail_reason: str | None = None
        self.seal_reason: str | None = None

    # ------------------------------------------------------------------ events

    def verifying(self, probation_s: int) -> None:
        self.flash_status = FlashStatus.VERIFYING
        self.trial_active = True
        self.trial_remaining_s = probation_s
        self.seal_reason = None

    def verified(self, reason: str | None = None) -> None:
        self.flash_status = FlashStatus.VERIFIED
        self.trial_active = False
        self.trial_remaining_s = 0
        if reason:
            self.seal_reason = reason

    def rolled_back(self, reason: str | None) -> None:
        self.flash_status = FlashStatus.ROLLED_BACK
        self.trial_active = False
        self.trial_remaining_s = 0
        self.fail_reason = reason

    # ------------------------------------------------------------------ board telemetry

    def sync_from_board(self, payload: dict[str, Any]) -> None:
        """Adopt a fresh board payload (never the merged snapshot).

        A payload carrying `flash_status` is a complete `ota` slice, so a key it leaves out means "not
        applicable" (`trial_remaining_s` only exists while the countdown runs): it is cleared, not kept.
        """
        if "flash_status" in payload:
            try:
                self.flash_status = FlashStatus(str(payload["flash_status"]))
            except ValueError:
                self.flash_status = None
            self.trial_active = payload.get("trial_active") is True
            self.trial_remaining_s = _as_int(payload.get("trial_remaining_s"))
            self.seal_reason = str(payload["seal_reason"]) if payload.get("seal_reason") else None

        if "fail_reason" in payload:
            reason = str(payload["fail_reason"] or "").strip()
            self.fail_reason = None if reason.lower() in _NO_FAILURE else reason


@dataclass
class TrialObservation:
    """What the OTA manager has seen of the current trial, fed by lifecycle events.

    The OTA flow waits on `event` and reads the other fields to decide whether the new image
    booted, sealed or rolled back. `reset()` clears everything before a new flash.
    """

    event: asyncio.Event = field(default_factory=asyncio.Event)
    started: bool = False
    sealed: bool = False
    rollback_reason: str | None = None
    slot: str | None = None
    version: str | None = None

    def reset(self) -> None:
        self.event.clear()
        self.started = False
        self.sealed = False
        self.rollback_reason = None
        self.slot = None
        self.version = None

    @property
    def decided(self) -> bool:
        """True once the board has said anything about the new image (started, sealed or rolled back)."""
        return self.started or self.sealed or self.rollback_reason is not None
