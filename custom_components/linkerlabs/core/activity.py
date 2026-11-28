"""A bounded, payload-free trail of what the integration did, per device and for the fleet.

Home Assistant's own debug log is the wrong place to learn what happened to one adapter: turning it on
also prints ESPHome's client traffic (every service call and every full telemetry JSON, per board, every
few seconds). This keeps a short trail of the integration's own decisions instead, always on, in memory,
readable in the panel, the support report and the downloaded diagnostics.

* One-line records: a source, an event name and a few scalar fields. Payloads and exception text are never
  stored (`scalars()` drops anything that is not a short scalar).
* A repeat of a recent record (the same slice read again, the same OTA phase) is counted, not appended,
  so a steady state costs one line, not one per poll.
* Each new record is also mirrored to the `custom_components.linkerlabs.activity` logger at debug, so
  enabling that one logger gives the same clean stream in Home Assistant's log.
"""

from __future__ import annotations

import logging
from collections import deque
from datetime import UTC, datetime
from enum import StrEnum
from typing import Any

_LOGGER = logging.getLogger(f"{__package__.rsplit('.', 1)[0]}.activity")

MAX_ENTRIES = 300
MAX_TEXT = 80
REPEAT_WINDOW = 8  # how far back a repeat is still folded into its earlier record


class ActivitySource(StrEnum):
    """Where a record comes from (1:1 with `ActivitySource` in the panel)."""

    PRESENCE = "presence"  # online / offline transitions
    TELEMETRY = "telemetry"  # slices read from the board, and reads that failed
    FIRMWARE = "firmware"  # lifecycle events the board sent (trial, seal, rollback, ...)
    OTA = "ota"  # install phases
    FAILURE = "failure"  # a process failed (typed code only)
    ADOPT = "adopt"  # adding a discovered board


def scalars(fields: dict[str, Any]) -> dict[str, str | int | float | bool]:
    """Keep short scalar values only: no payloads, no nested data, no long text."""
    kept: dict[str, str | int | float | bool] = {}
    for key, value in fields.items():
        if isinstance(value, bool | int | float):
            kept[key] = value
        elif isinstance(value, str):
            kept[key] = value if len(value) <= MAX_TEXT else value[: MAX_TEXT - 1] + "…"
    return kept


class ActivityLog:
    """Ring buffer of activity records for one device (or the fleet)."""

    def __init__(self, label: str, max_entries: int = MAX_ENTRIES) -> None:
        self._label = label
        self._entries: deque[dict[str, Any]] = deque(maxlen=max_entries)

    def record(self, source: ActivitySource, event: str, **fields: Any) -> None:
        """Append a record, or count it against the previous one when nothing changed."""
        kept = scalars(fields)
        now = datetime.now(UTC).isoformat()
        # A repeat of a recent record (the poller interleaves a few slices) is counted, not appended.
        for previous in list(self._entries)[-REPEAT_WINDOW:]:
            if previous["source"] == source.value and previous["event"] == event and previous["fields"] == kept:
                previous["count"] += 1
                previous["at"] = now
                return
        self._entries.append(
            {"first_at": now, "at": now, "count": 1, "source": source.value, "event": event, "fields": kept}
        )
        if _LOGGER.isEnabledFor(logging.DEBUG):
            detail = " ".join(f"{k}={v}" for k, v in kept.items())
            _LOGGER.debug("%s %s %s %s", self._label, source.value, event, detail)

    def entries(self, source: ActivitySource | None = None, limit: int | None = None) -> list[dict[str, Any]]:
        """Newest last; optionally one source and only the latest `limit`."""
        rows = [dict(e) for e in self._entries if source is None or e["source"] == source.value]
        return rows[-limit:] if limit else rows

    def clear(self) -> None:
        self._entries.clear()
