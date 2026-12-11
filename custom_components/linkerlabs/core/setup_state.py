"""Setup state of a board (contract v3): the vocabulary and the pure parsing, nothing else.

The board keeps one durable, advisory bit: `virgin` (never onboarded, or sent back) or `configured`. It never blocks
the HVAC driver. The integration reads it from `device_boot.setup_state` (the source of truth) and from the
`setup_state_changed` event (an acknowledgement). The onboarding itself lives in `node_setup.py`.
"""

from __future__ import annotations

from dataclasses import dataclass
from enum import StrEnum
from typing import Any

from .wire import as_bool


class SetupState(StrEnum):
    """`device_boot.setup_state`, `system.setup_state`, `setup_state_changed.state`."""

    VIRGIN = "virgin"
    CONFIGURED = "configured"


class SetupSource(StrEnum):
    """`setup_state_changed.source`: what caused the change."""

    COMPLETE = "complete"
    RESET_SETUP = "reset_setup"
    RESET_FULL = "reset_full"


@dataclass(frozen=True, slots=True)
class SetupStateChange:
    """One `setup_state_changed` event, typed."""

    state: SetupState
    source: SetupSource
    changed: bool
    persisted: bool


def parse_setup_state(value: Any) -> SetupState | None:
    """The state from a board value; anything outside the contract is not guessed at."""
    try:
        return SetupState(str(value).strip().lower())
    except ValueError:
        return None


def parse_setup_change(data: dict[str, Any]) -> SetupStateChange | None:
    """A `setup_state_changed` payload (every value is a string on the wire); None when it is not a valid one."""
    try:
        state = SetupState(str(data.get("state") or "").strip().lower())
        source = SetupSource(str(data.get("source") or "").strip().lower())
    except ValueError:
        return None
    changed = as_bool(data.get("changed"))
    persisted = as_bool(data.get("persisted"))
    if changed is None or persisted is None:
        return None
    return SetupStateChange(state=state, source=source, changed=changed, persisted=persisted)


def setup_state_of(telemetry: dict[str, Any]) -> SetupState | None:
    """The board's stated setup bit; None while it has not stated one (not booted yet)."""
    return parse_setup_state(telemetry.get("setup_state"))


def setup_due(state: SetupState | None, last_change: Any, trial_active: bool) -> bool:
    """The board is `virgin`, its running image came from a brand switch and that image is committed.

    `last_change` is `device_boot.kind`: a rolled-back image reports `rollback`, so it never matches.
    """
    return state is SetupState.VIRGIN and str(last_change or "") == "brand_switch" and not trial_active
