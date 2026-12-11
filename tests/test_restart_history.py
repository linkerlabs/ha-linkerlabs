"""The stored restart history of one adapter (`core/restart_history.py`)."""

from __future__ import annotations

from datetime import UTC, datetime, timedelta
from typing import Any

from custom_components.linkerlabs.core.firmware_log import describe_event
from custom_components.linkerlabs.core.models import NodeInventoryData
from custom_components.linkerlabs.core.restart_history import (
    COLLAPSE_WINDOW,
    EXPECT_SEC,
    MAX_ENTRIES,
    SAMPLE_SAVE_SEC,
    RestartCause,
    RestartHistory,
)


class Rig:
    def __init__(self) -> None:
        self.data: dict[str, Any] = {}
        self.writes = 0
        self.time = datetime(2026, 12, 3, 12, tzinfo=UTC)
        self.mono = 1000.0
        self.history = RestartHistory(lambda: self.data, self._save, lambda: self.time, lambda: self.mono)

    def _save(self, data: dict[str, Any], write: bool) -> None:
        self.data = data
        self.writes += write

    def later(self, seconds: float) -> None:
        self.time += timedelta(seconds=seconds)
        self.mono += seconds

    def boot(self, count: int, reason: str = "Task Watchdog", change: str | None = None) -> dict[str, Any] | None:
        state = {"boot_count": count, "reset_reason": reason, "firmware_version": "0.1.0"}
        return self.history.new_boot(state, change=change, first=False)

    @property
    def entries(self) -> list[dict[str, Any]]:
        return self.history.snapshot()["entries"]


def test_the_first_boot_seen_is_only_the_starting_point() -> None:
    rig = Rig()
    assert rig.history.new_boot({"boot_count": 7}, change=None, first=True) is None
    assert rig.entries == [] and rig.history.snapshot()["since"]


def test_recording_starts_with_the_running_boot_and_a_refusal_expects_nothing() -> None:
    rig = Rig()
    rig.history.start({"boot_count": 4})
    since = rig.history.snapshot()["since"]
    rig.later(60)
    rig.history.start({"boot_count": 4})
    assert rig.history.snapshot()["since"] == since and rig.entries == []
    rig.history.expect(RestartCause.REVERT)
    rig.history.forget()
    assert rig.boot(5)["unexpected"]  # type: ignore[index]


def test_an_unexpected_restart_keeps_what_was_last_known_and_counts_unseen_ones() -> None:
    rig = Rig()
    rig.history.new_boot({"boot_count": 7}, change=None, first=True)
    rig.history.observe({"uptime_s": 5000, "min_heap_kb": 120, "wifi_rssi": -61})
    rig.history.observe({"uptime_s": 4})  # the next boot, read before its `device_boot`
    entry = rig.boot(10)
    assert entry is not None and entry["unexpected"]
    assert (entry["ran_for_s"], entry["min_heap_kb"], entry["wifi_rssi"], entry["missed"]) == (5000, 120, -61, 2)
    assert rig.boot(11, "Power On")["ran_for_s"] is None, "the sample belongs to the boot that ended"  # type: ignore[index]


def test_a_restart_home_assistant_asked_for_is_not_unexpected_and_is_used_up() -> None:
    rig = Rig()
    rig.history.expect(RestartCause.RESTART)
    asked = rig.boot(2, "Software Reboot")
    assert asked is not None and asked["cause"] == "restart" and not asked["unexpected"]
    assert rig.boot(3, "Software Reboot")["unexpected"]  # type: ignore[index]

    rig.history.expect(RestartCause.RESTART)
    rig.later(EXPECT_SEC + 1)
    assert rig.boot(4)["unexpected"]  # type: ignore[index]


def test_a_rollback_is_unexpected_even_during_an_update_and_an_install_elsewhere_is_not() -> None:
    rig = Rig()
    rig.history.expect(RestartCause.UPDATE)
    rolled = rig.boot(2, "Software Reboot", change="rollback")
    assert rolled is not None and rolled["unexpected"] and rolled["cause"] is None
    assert not rig.boot(3, "Software Reboot", change="update")["unexpected"]  # type: ignore[index]


def test_a_boot_loop_is_one_line() -> None:
    rig = Rig()
    assert rig.boot(2) is not None
    for count in range(3, 8):
        rig.later(30)
        assert rig.boot(count) is None
    assert len(rig.entries) == 1 and rig.entries[0]["count"] == 6 and rig.entries[0]["boot_count"] == 7
    rig.later(COLLAPSE_WINDOW.total_seconds() + 1)
    assert rig.boot(8) is not None and len(rig.entries) == 2


def test_the_list_is_capped() -> None:
    rig = Rig()
    for count in range(MAX_ENTRIES + 5):
        rig.boot(count, reason=f"r{count}")
    assert len(rig.entries) == MAX_ENTRIES and rig.entries[-1]["boot_count"] == MAX_ENTRIES + 4


def test_readings_are_written_seldom() -> None:
    rig = Rig()
    for second in range(0, 60, 5):
        rig.history.observe({"uptime_s": second})
    assert rig.writes == 1 and rig.data["sample"]["uptime_s"] == 55
    rig.later(SAMPLE_SAVE_SEC)
    rig.history.observe({"uptime_s": 1000})
    assert rig.writes == 2


def test_it_is_stored_with_the_adapter_and_worded_for_the_logbook() -> None:
    stored = NodeInventoryData.from_dict({"restarts": {"entries": [{"at": "x"}]}}).to_dict()
    assert stored["restarts"] == {"entries": [{"at": "x"}]}
    text = describe_event("linkerlabs_adapter_restarted", {"reason": "Task Watchdog", "missed": 2})
    assert text == "Adapter restarted unexpectedly: Task Watchdog (and 2 earlier restarts Home Assistant did not see)"
