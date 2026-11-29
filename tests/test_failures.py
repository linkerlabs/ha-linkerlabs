"""The shared failure model: classification, the per-node store, and the wire shape."""

from __future__ import annotations

from unittest.mock import MagicMock, patch

import pytest

from custom_components.linkerlabs.core.node import OpenHVACNodeController
from custom_components.linkerlabs.core.node_actions import ActionState
from custom_components.linkerlabs.core.node_ota import OtaState
from custom_components.linkerlabs.failures import (
    FailureCode,
    ProcessFailureError,
    ProcessFailures,
    ProcessKind,
    classify,
)


def test_classify_prefers_the_typed_code_then_falls_back_by_exception_type() -> None:
    assert classify(ProcessFailureError("x", FailureCode.AUTH_FAILED, "handshake")) == (
        FailureCode.AUTH_FAILED,
        "handshake",
    )
    assert classify(TimeoutError()) == (FailureCode.TIMEOUT, None)
    assert classify(ConnectionResetError()) == (FailureCode.CONNECTION_LOST, None)
    assert classify(ValueError("boom")) == (FailureCode.UNKNOWN, None)
    assert classify(FailureCode.NO_RELEASE) == (FailureCode.NO_RELEASE, None)


def test_store_keeps_latest_per_process_and_notifies_only_on_change() -> None:
    changed = MagicMock()
    store = ProcessFailures("aa:bb", changed)

    store.report(ProcessKind.OTA, FailureCode.TIMEOUT, stage="transfer", progress=14.2)
    store.report(ProcessKind.ACTION, FailureCode.BOARD_UNREACHABLE)
    assert changed.call_count == 2
    assert set(store.as_dict()) == {"ota", "action"}

    assert store.clear(ProcessKind.OTA) is True
    assert store.clear(ProcessKind.OTA) is False  # nothing left: no spurious notification
    assert changed.call_count == 3
    assert store.clear() is True and store.as_dict() == {}


def test_wire_shape_carries_technical_detail_for_support_only() -> None:
    store = ProcessFailures("aa:bb")
    failure = store.report(
        ProcessKind.OTA,
        TimeoutError("Socket timed out waiting for chunk ack at 147456/1035280 on 192.168.3.150:3232"),
        stage="transfer",
        progress=14.2,
    )
    wire = store.as_dict()["ota"]

    assert "192.168.3.150" in failure.detail
    assert set(wire) == {"process", "code", "stage", "progress", "at", "reason", "detail"}
    assert wire["code"] == "timeout" and wire["stage"] == "transfer" and wire["progress"] == 14.2
    assert wire["detail"] == failure.detail  # for the support report; the panel renders per-code wording


def test_expected_failures_log_one_line_unknown_ones_log_a_traceback(
    caplog: pytest.LogCaptureFixture,
) -> None:
    store = ProcessFailures("aa:bb")
    with caplog.at_level("WARNING"):
        store.report(ProcessKind.OTA, TimeoutError("stalled"))
        store.report(ProcessKind.OTA, ValueError("surprise"))
    expected, unknown = caplog.records
    assert expected.exc_info is None
    assert unknown.exc_info is not None


@pytest.fixture
def node() -> OpenHVACNodeController:
    entry = MagicMock()
    entry.data = {"mac": "a0:a3:b3:97:4b:30", "host": "127.0.0.1", "brand": "mitsubishi"}
    entry.options = {}
    entry.entry_id = "e1"
    with patch.object(OpenHVACNodeController, "async_setup_state_tracking"):
        return OpenHVACNodeController(MagicMock(), entry)


async def test_ota_failure_is_recorded_typed_and_cleared_by_the_next_run(
    node: OpenHVACNodeController,
) -> None:
    ota = node.ota

    async def stalls() -> bool:
        ota.dispatch_progress(OtaState.FLASHING, 14.2, "Writing partition (14%)...")
        raise ProcessFailureError("ack timeout", FailureCode.TIMEOUT, "transfer")

    with pytest.raises(Exception, match="OTA update failed"):
        await ota._run_flash("OTA update", stalls)

    failure = node.failures.get(ProcessKind.OTA)
    assert failure is not None
    assert (failure.code, failure.stage, failure.progress) == (FailureCode.TIMEOUT, "transfer", 14.2)
    assert node.to_dict()["failures"]["ota"]["code"] == "timeout"
    assert ota.status_message == "Update failed"  # status text carries no exception text

    async def succeeds() -> bool:
        return True

    await ota._run_flash("OTA update", succeeds)
    assert node.failures.get(ProcessKind.OTA) is None


async def test_failure_is_pushed_to_fleet_subscribers(node: OpenHVACNodeController) -> None:
    node.hub = MagicMock()
    node.failures.report(ProcessKind.OTA, FailureCode.OFFLINE)
    events = [c.args[0] for c in node.hub.async_dispatch.call_args_list]
    assert "node_updated" in events


async def test_action_failures_are_typed_and_isolated_from_ota(node: OpenHVACNodeController) -> None:
    node.actions._fail(FailureCode.BOARD_UNREACHABLE)

    failure = node.failures.get(ProcessKind.ACTION)
    assert failure is not None and failure.code == FailureCode.BOARD_UNREACHABLE
    assert node.failures.get(ProcessKind.OTA) is None
    assert node.ota_in_progress is False
    assert node.actions.state == ActionState.IDLE
