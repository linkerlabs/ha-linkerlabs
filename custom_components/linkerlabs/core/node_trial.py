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


class TrialStatus:
    """Current flash qualification status, remaining probation and last failure reason."""

    def __init__(self) -> None:
        self.flash_status: FlashStatus | None = None
        self.trial_remaining_s: int | None = None
        self.fail_reason: str | None = None

    # ------------------------------------------------------------------ events

    def verifying(self, probation_s: int) -> None:
        self.flash_status = FlashStatus.VERIFYING
        self.trial_remaining_s = probation_s

    def verified(self) -> None:
        self.flash_status = FlashStatus.VERIFIED
        self.trial_remaining_s = 0

    def rolled_back(self, reason: str | None) -> None:
        self.flash_status = FlashStatus.ROLLED_BACK
        self.trial_remaining_s = 0
        self.fail_reason = reason

    # ------------------------------------------------------------------ board telemetry

    def sync_from_board(self, payload: dict[str, Any]) -> None:
        """Adopt the keys present in a fresh board telemetry payload (not the merged snapshot)."""
        status = payload.get("flash_status")
        if status is not None:
            try:
                self.flash_status = FlashStatus(str(status))
            except ValueError:
                self.flash_status = None

        remaining = payload.get("trial_remaining_s")
        if remaining is not None:
            try:
                self.trial_remaining_s = int(remaining)
            except (TypeError, ValueError):
                self.trial_remaining_s = None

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
