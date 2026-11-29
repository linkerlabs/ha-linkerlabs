"""Firmware trial (probation) status of one node.

After an OTA the new slot runs a probation window; the board then seals it (`verified`) or rolls
back. The status comes from push, last writer wins:

* lifecycle events (`ota_trial_started`, `trial_extended`, `flash_stability_sealed`, `ota_rollback`),
* `device_boot` (a complete restatement after every API connect, so an HA restart mid-trial resyncs), and
* an on-demand `ota` slice (diagnostics, or the 5 s poll while the trial is extended).

The countdown is local: the board announces the probation length once (`probation_s`) or the remaining
seconds (`device_boot.trial_remaining_s`) and HA counts down from there without asking again.

It is deliberately kept out of the raw telemetry dict, so `advanced_telemetry` only ever holds what
the board reported.
"""

from __future__ import annotations

import asyncio
import math
import time
from collections.abc import Callable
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
    yet sealed. `extended` means the 30 s probation passed without a commit and the board waits for Wi-Fi
    (up to 300 s): there is no countdown any more, only a verdict event to wait for.
    """

    def __init__(self, clock: Callable[[], float] = time.monotonic) -> None:
        self._clock = clock
        self.flash_status: FlashStatus | None = None
        self.trial_active: bool = False
        self.extended: bool = False
        self.fail_reason: str | None = None
        self.seal_reason: str | None = None
        self.wifi_gate: str | None = None
        # None = nothing counts down (idle, or extended); a number is "seconds left" when it was stated.
        self._deadline: float | None = None
        self._ended_remaining: int | None = None

    @property
    def trial_remaining_s(self) -> int | None:
        """Seconds of probation left, counted locally from the last stated value; None when not counting."""
        if self._deadline is not None:
            return max(0, math.ceil(self._deadline - self._clock()))
        return self._ended_remaining

    def _count_from(self, seconds: int | None) -> None:
        self._deadline = None if seconds is None else self._clock() + seconds
        self._ended_remaining = None

    def _stop_counting(self, remaining: int | None = 0) -> None:
        self._deadline = None
        self._ended_remaining = remaining

    # ------------------------------------------------------------------ events

    def verifying(self, probation_s: int) -> None:
        self.flash_status = FlashStatus.VERIFYING
        self.trial_active = True
        self.extended = False
        self.wifi_gate = None
        self._count_from(probation_s)
        self.seal_reason = None

    def extend(self, wifi_gate: str | None = None) -> None:
        """`trial_extended`: the probation ran out without a commit; wait for the verdict event."""
        self.flash_status = FlashStatus.VERIFYING
        self.trial_active = True
        self.extended = True
        self.wifi_gate = wifi_gate
        self._stop_counting(None)

    def verified(self, reason: str | None = None) -> None:
        self.flash_status = FlashStatus.VERIFIED
        self.trial_active = False
        self.extended = False
        self._stop_counting(0)
        if reason:
            self.seal_reason = reason

    def rolled_back(self, reason: str | None) -> None:
        self.flash_status = FlashStatus.ROLLED_BACK
        self.trial_active = False
        self.extended = False
        self._stop_counting(0)
        self.fail_reason = reason

    # ------------------------------------------------------------------ board statements

    def replace_from_boot(self, state: dict[str, Any]) -> None:
        """Adopt the trial state of a `device_boot` (already coerced): replace everything, merge nothing.

        A trial that is active without `trial_remaining_s` is the extended probation (the key is absent
        at 0 and while the board waits for Wi-Fi).
        """
        self._set_flash_status(state.get("flash_status"))
        self.trial_active = state.get("trial_active") is True
        remaining = _as_int(state.get("trial_remaining_s"))
        self.extended = self.trial_active and remaining is None
        self._count_from(remaining if self.trial_active else None)
        if not self.trial_active:
            self._ended_remaining = None
        self.seal_reason = str(state["seal_reason"]) if state.get("seal_reason") else None
        self.wifi_gate = str(state["wifi_gate"]) if state.get("wifi_gate") else None
        if self.flash_status is not FlashStatus.ROLLED_BACK:
            self.fail_reason = None  # `ota_rollback` (latched, follows) names the cause of a rollback

    def sync_from_board(self, payload: dict[str, Any]) -> None:
        """Adopt a fresh `ota` slice (never the merged snapshot).

        A payload carrying `flash_status` is a complete `ota` slice, so a key it leaves out means "not
        applicable" (`trial_remaining_s` only exists while the countdown runs): it is cleared, not kept.
        """
        if "flash_status" in payload:
            self._set_flash_status(payload["flash_status"])
            self.trial_active = payload.get("trial_active") is True
            remaining = _as_int(payload.get("trial_remaining_s"))
            self._count_from(remaining)
            self.extended = self.trial_active and remaining is None
            self.seal_reason = str(payload["seal_reason"]) if payload.get("seal_reason") else None
            self.wifi_gate = str(payload["wifi_gate"]) if payload.get("wifi_gate") else None

        if "fail_reason" in payload:
            reason = str(payload["fail_reason"] or "").strip()
            self.fail_reason = None if reason.lower() in _NO_FAILURE else reason

    def _set_flash_status(self, value: Any) -> None:
        try:
            self.flash_status = FlashStatus(str(value))
        except ValueError:
            self.flash_status = None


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
    # `trial_extended`: the probation outlives the usual window; the watcher waits for a verdict event up to
    # `ceiling_s` instead of giving up after the usual window.
    extended: bool = False
    ceiling_s: float | None = None

    def reset(self) -> None:
        self.event.clear()
        self.started = False
        self.sealed = False
        self.rollback_reason = None
        self.slot = None
        self.version = None
        self.extended = False
        self.ceiling_s = None

    @property
    def decided(self) -> bool:
        """True once the board has said anything about the new image (started, sealed or rolled back)."""
        return self.started or self.sealed or self.rollback_reason is not None
