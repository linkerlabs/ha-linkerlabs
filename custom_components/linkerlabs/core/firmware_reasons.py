"""Wording for why the firmware rolled back (pure: no Home Assistant imports).

The board names the cause (`ota_rollback.reason`, `ota.fail_reason`). This is the one place those
codes become text, shared by the Repairs issue, the OTA status line and the logbook. A reason the
firmware adds later is shown as the raw string the board sent, never guessed at.
"""

from __future__ import annotations

from typing import Final

_HEALTH_CHECK = "Health check failed"

ROLLBACK_REASONS: Final[dict[str, str]] = {
    # The new image was reset before it was sealed; not necessarily a firmware bug.
    "reset_during_trial": "Reset before it was verified (power cut, crash or restart)",
    "wifi_cannot_associate": "Could not join your Wi-Fi although the network is in range",
    # Qualification (health check) failures
    "ota_component_failed": f"{_HEALTH_CHECK} (OTA component)",
    "scheduler_starvation": f"{_HEALTH_CHECK} (scheduler starved)",
    "dram_starvation": f"{_HEALTH_CHECK} (out of memory)",
    "dram_fragmentation": f"{_HEALTH_CHECK} (memory fragmented)",
    "stack_headroom_low": f"{_HEALTH_CHECK} (stack headroom too low)",
    # Crashes and resets
    "panic_crash": "Software crash (panic or exception)",
    "interrupt_watchdog": "Interrupt watchdog timeout (ISR hang)",
    "task_watchdog": "Task watchdog timeout (FreeRTOS lockup)",
    "other_watchdog": "Hardware watchdog reset",
    "supply_brownout": "Power supply voltage dip (brownout)",
    "bootloop_detected": "Consecutive crash threshold exceeded",
    # Not a board verdict: set by HA or by older bookkeeping values the slice still reports
    "manual_rollback": "User-requested rollback",
    "ota_rollback_triggered": "Trial qualification rollback",
    "power_fault": "Power fault",
    "brownout_reset": "Power supply voltage dip (brownout)",
}

_NO_REASON = frozenset({"", "none", "unknown"})


def rollback_reason_text(reason: str | None) -> str:
    """Text for a rollback cause; an unlisted reason is returned as the board sent it."""
    clean = str(reason or "").strip()
    if clean.lower() in _NO_REASON:
        return "Unknown fault"
    return ROLLBACK_REASONS.get(clean.lower(), clean)
