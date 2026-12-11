"""The restarts of one adapter, kept in Home Assistant's storage: longer than the recorder, across HA restarts.

One entry per new boot the board announces (`device_boot.boot_id`), nothing per reconnect. The first boot ever seen is only
the starting point. The list is capped, and identical unexpected restarts in quick succession are one line with a count, so
a boot loop cannot push the older history out.

"Unexpected" means Home Assistant did not ask for it and it did not bring a new firmware (a rollback is always
unexpected). The board cannot tell a power cut from a pulled plug: both are its "Power On".

No Home Assistant imports; the caller supplies how the data is loaded and saved.
"""

from __future__ import annotations

import copy
import time
from collections.abc import Callable
from datetime import UTC, datetime, timedelta
from enum import StrEnum
from typing import Any, Final

from .node_history import FirmwareChangeKind

MAX_ENTRIES: Final = 200
COLLAPSE_WINDOW: Final = timedelta(minutes=10)
EXPECT_SEC: Final = 600.0  # an asked-for restart that has not happened by then explains nothing any more
SAMPLE_SAVE_SEC: Final = 900.0  # how often the latest reading is written to storage; it is current in memory


class RestartCause(StrEnum):
    """Why Home Assistant expects a restart (1:1 with `RestartCause` in the panel)."""

    RESTART = "restart"
    UPDATE = "update"
    REVERT = "revert"
    FACTORY_RESET = "factory_reset"


# Boot changes that are someone installing firmware (HA or not); a rollback is the board giving up on one.
_INSTALL_KINDS: Final = frozenset(
    k.value for k in FirmwareChangeKind if k not in (FirmwareChangeKind.NONE, FirmwareChangeKind.ROLLBACK)
)


def _int(value: Any) -> int | None:
    return int(value) if isinstance(value, int | float) and not isinstance(value, bool) else None


class RestartHistory:
    """`load()` returns the stored dict; `save(data, write)` keeps it and, with `write`, schedules it for storage."""

    def __init__(
        self,
        load: Callable[[], dict[str, Any]],
        save: Callable[[dict[str, Any], bool], None],
        now: Callable[[], datetime] = lambda: datetime.now(UTC),
        clock: Callable[[], float] = time.monotonic,
    ) -> None:
        self._load = load
        self._save = save
        self._now = now
        self._clock = clock
        self._expected: tuple[RestartCause, float] | None = None
        self._sample_written: float | None = None

    def snapshot(self) -> dict[str, Any]:
        """`{"since": iso | None, "entries": [...]}`, newest last."""
        data = self._load()
        return {"since": data.get("since"), "entries": copy.deepcopy(data.get("entries") or [])}

    def expect(self, cause: RestartCause) -> None:
        """Home Assistant is about to make the adapter restart: the next new boot is that restart."""
        self._expected = (cause, self._clock() + EXPECT_SEC)

    def forget(self) -> None:
        """The board declined: no restart is coming."""
        self._expected = None

    def start(self, state: dict[str, Any]) -> None:
        """Begin recording from the boot that is already running (nothing is added to the list)."""
        if not self._load().get("since"):
            self.new_boot(state, change=None, first=True)

    def observe(self, payload: dict[str, Any]) -> None:
        """Remember the latest reading of the running boot: what is known about it once it is gone."""
        uptime = _int(payload.get("uptime_s"))
        if uptime is None:
            return
        data = copy.deepcopy(self._load())
        sample = data.get("sample") or {}
        if uptime < (_int(sample.get("uptime_s")) or 0):
            return  # already the next boot; its `device_boot` closes this one
        sample["uptime_s"] = uptime
        for key in ("min_heap_kb", "wifi_rssi"):
            if (value := _int(payload.get(key))) is not None:
                sample[key] = value
        data["sample"] = sample
        write = self._sample_written is None or self._clock() - self._sample_written >= SAMPLE_SAVE_SEC
        if write:
            self._sample_written = self._clock()
        self._save(data, write)

    def new_boot(self, state: dict[str, Any], *, change: str | None, first: bool) -> dict[str, Any] | None:
        """Record a new boot. `change` is a firmware change reported for the first time. Returns the entry when it added
        a line (None for the starting point and for a restart folded into the previous line).
        """
        data = copy.deepcopy(self._load())
        now = self._now()
        expected, self._expected = self._expected, None
        count = _int(state.get("boot_count"))
        previous_count = _int(data.get("boot_count"))
        sample = data.pop("sample", None) or {}
        self._sample_written = None
        data["boot_count"] = count
        data.setdefault("since", now.isoformat())
        if first:
            self._save(data, True)
            return None

        rolled_back = change == FirmwareChangeKind.ROLLBACK.value
        cause = expected[0].value if expected and self._clock() <= expected[1] and not rolled_back else None
        entry = {
            "at": now.isoformat(),
            "last_at": now.isoformat(),
            "count": 1,
            "reason": str(state.get("reset_reason") or "") or None,
            "cause": cause,
            "change": change,
            "unexpected": cause is None and change not in _INSTALL_KINDS,
            "version": str(state.get("firmware_version") or "") or None,
            "boot_count": count,
            "missed": max(count - previous_count - 1, 0) if count is not None and previous_count is not None else 0,
            "ran_for_s": _int(sample.get("uptime_s")),
            "min_heap_kb": _int(sample.get("min_heap_kb")),
            "wifi_rssi": _int(sample.get("wifi_rssi")),
        }
        entries = data.get("entries") or []
        folded = bool(entries) and self._fold(entries[-1], entry, now)
        if not folded:
            entries.append(entry)
        data["entries"] = entries[-MAX_ENTRIES:]
        self._save(data, True)
        return None if folded else dict(entry)

    @staticmethod
    def _fold(last: dict[str, Any], entry: dict[str, Any], now: datetime) -> bool:
        """Count `entry` on `last` when it is the same unexpected restart again, soon after."""
        same = entry["unexpected"] and last.get("unexpected") and not entry["change"]
        if not same or any(last.get(k) != entry[k] for k in ("reason", "version")):
            return False
        try:
            if now - datetime.fromisoformat(last["last_at"]) > COLLAPSE_WINDOW:
                return False
        except (KeyError, TypeError, ValueError):
            return False
        last["count"] = int(last.get("count") or 1) + 1
        last["last_at"] = entry["last_at"]
        last["boot_count"] = entry["boot_count"]
        last["missed"] = int(last.get("missed") or 0) + entry["missed"]
        heaps = [h for h in (last.get("min_heap_kb"), entry["min_heap_kb"]) if h is not None]
        last["min_heap_kb"] = min(heaps) if heaps else None
        return True
