"""The activity trail: short, payload-free, bounded (core/activity.py)."""

from __future__ import annotations

import logging
from unittest.mock import MagicMock

import pytest

from custom_components.linkerlabs.core.activity import (
    MAX_ENTRIES,
    ActivityLog,
    ActivitySource,
    scalars,
)
from custom_components.linkerlabs.core.node_events import ACTIVITY_FIELDS
from custom_components.linkerlabs.failures import FailureCode, ProcessFailures, ProcessKind


def test_a_record_keeps_only_short_scalars():
    kept = scalars({"keys": 25, "name": "live", "ok": True, "payload": {"a": 1}, "rows": [1, 2], "text": "x" * 500})
    assert set(kept) == {"keys", "name", "ok", "text"}  # no dicts, no lists
    assert len(kept["text"]) <= 80


def test_a_repeat_is_counted_not_appended():
    log = ActivityLog("t")
    for _ in range(50):
        log.record(ActivitySource.TELEMETRY, "slice", name="live", keys=25)
    (entry,) = log.entries()
    assert entry["count"] == 50


def test_a_repeat_is_folded_even_when_other_slices_interleave():
    log = ActivityLog("t")
    for _ in range(10):
        log.record(ActivitySource.TELEMETRY, "slice", name="live", keys=25)
        log.record(ActivitySource.TELEMETRY, "slice", name="bus", keys=8)
    assert [e["count"] for e in log.entries()] == [10, 10]


def test_a_change_is_a_new_record():
    log = ActivityLog("t")
    log.record(ActivitySource.TELEMETRY, "slice", name="live", keys=25)
    log.record(ActivitySource.TELEMETRY, "slice", name="live", keys=24)
    assert len(log.entries()) == 2


def test_the_trail_is_bounded():
    log = ActivityLog("t")
    for i in range(MAX_ENTRIES + 50):
        log.record(ActivitySource.OTA, "state", n=i)
    assert len(log.entries()) == MAX_ENTRIES


def test_entries_can_be_filtered_and_limited():
    log = ActivityLog("t")
    log.record(ActivitySource.PRESENCE, "offline")
    log.record(ActivitySource.OTA, "state", state="flashing")
    log.record(ActivitySource.OTA, "state", state="rebooting")
    assert [e["fields"]["state"] for e in log.entries(ActivitySource.OTA)] == ["flashing", "rebooting"]
    assert [e["event"] for e in log.entries(limit=1)] == ["state"]


def test_only_new_records_reach_the_debug_logger(caplog):
    log = ActivityLog("aa11")
    with caplog.at_level(logging.DEBUG, logger="custom_components.linkerlabs.activity"):
        for _ in range(20):
            log.record(ActivitySource.TELEMETRY, "slice", name="live", keys=25)
    assert [r.getMessage() for r in caplog.records] == ["aa11 telemetry slice name=live keys=25"]


def test_a_failure_lands_in_the_trail_with_its_code_only():
    log = ActivityLog("t")
    failures = ProcessFailures(
        "aa11",
        on_report=lambda f: log.record(ActivitySource.FAILURE, "failed", process=f.process.value, code=f.code.value),
    )
    failures.report(ProcessKind.OTA, FailureCode.TIMEOUT, detail="could not reach 192.168.3.128")
    (entry,) = log.entries()
    assert entry["fields"] == {"process": "ota", "code": "timeout"}


def test_event_fields_kept_in_the_trail_are_short_scalar_names():
    assert "mac" not in ACTIVITY_FIELDS and "host" not in ACTIVITY_FIELDS
    assert all(isinstance(f, str) for f in ACTIVITY_FIELDS)


# --------------------------------------------------------------------------- WebSocket


@pytest.fixture
def ws(monkeypatch):
    from custom_components.linkerlabs.websocket.handlers import activity as handler

    node_log = ActivityLog("node")
    node_log.record(ActivitySource.PRESENCE, "online")
    fleet_log = ActivityLog("fleet")
    fleet_log.record(ActivitySource.ADOPT, "start", stage="ready")

    node = MagicMock(activity=node_log)
    hub = MagicMock(activity=fleet_log)
    hub.get_node.side_effect = lambda entry_id: node if entry_id == "e1" else None
    monkeypatch.setattr(handler, "get_hub", lambda _hass: hub)
    monkeypatch.setattr(
        "custom_components.linkerlabs.websocket.handlers.common.get_hub", lambda _hass: hub
    )
    return handler


def _call(handler, **msg):
    connection = MagicMock()
    connection.send_result = MagicMock()
    fn = handler.ws_get_activity
    fn = getattr(fn, "__wrapped__", fn)
    return connection, fn(MagicMock(), connection, {"id": 1, **msg})


async def test_ws_returns_a_devices_trail(ws):
    connection, coro = _call(ws, entry_id="e1")
    await coro
    entries = connection.send_result.call_args.args[1]["entries"]
    assert [e["event"] for e in entries] == ["online"]


async def test_ws_returns_the_fleet_trail_without_an_entry(ws):
    connection, coro = _call(ws)
    await coro
    entries = connection.send_result.call_args.args[1]["entries"]
    assert [e["source"] for e in entries] == ["adopt"]


async def test_ws_filters_by_source(ws):
    connection, coro = _call(ws, entry_id="e1", source="ota")
    await coro
    assert connection.send_result.call_args.args[1]["entries"] == []

