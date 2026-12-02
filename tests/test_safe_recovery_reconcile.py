# ruff: noqa: F811  (the shared fixtures are imported, then used by name as test arguments)
"""A Repairs `safe_recovery` issue follows the board's own state, not only the event that ends it."""

from __future__ import annotations

from typing import Any
from unittest.mock import patch

from tests.test_event_driven import event_bus, mock_hass, node  # noqa: F401  (fixtures)

EVENTS = "custom_components.linkerlabs.core.node_events"


def _reconcile(node: Any, payload: dict[str, Any], *, open_issue: bool) -> Any:
    with (
        patch(f"{EVENTS}.async_node_issue_open", return_value=open_issue),
        patch(f"{EVENTS}.async_clear_node_issue") as cleared,
    ):
        node._events.reconcile_safe_recovery(payload)
    return cleared


def test_a_stale_issue_is_cleared_when_the_board_reports_no_unstable_boots(node: Any) -> None:  # noqa: F811
    cleared = _reconcile(node, {"unstable_boots": 0}, open_issue=True)
    cleared.assert_called_once()
    assert cleared.call_args.args[2].value == "safe_recovery"


def test_the_string_zero_of_a_wire_value_counts_too(node: Any) -> None:  # noqa: F811
    _reconcile(node, {"unstable_boots": "0"}, open_issue=True).assert_called_once()


def test_a_board_still_in_safe_recovery_keeps_its_issue(node: Any) -> None:  # noqa: F811
    for unstable in (3, "3", 1):
        _reconcile(node, {"unstable_boots": unstable}, open_issue=True).assert_not_called()


def test_no_reading_means_no_decision(node: Any) -> None:  # noqa: F811
    for payload in ({}, {"unstable_boots": None}, {"unstable_boots": "?"}, {"brand": "mitsubishi"}):
        _reconcile(node, payload, open_issue=True).assert_not_called()


def test_nothing_is_cleared_when_there_is_no_issue_and_no_stale_state(node: Any) -> None:  # noqa: F811
    _reconcile(node, {"unstable_boots": 0}, open_issue=False).assert_not_called()


def test_a_stale_flag_is_cleared_even_when_the_issue_is_already_gone(node: Any) -> None:  # noqa: F811
    node.telemetry.set_live(safe_recovery=True, bus_status="safe_recovery")
    _reconcile(node, {"unstable_boots": 0}, open_issue=False).assert_called_once()
    assert node.effective_telemetry["safe_recovery"] is False
    assert node.effective_telemetry.get("bus_status") != "safe_recovery"


def test_a_stale_flag_stays_while_the_board_still_counts_unstable_boots(node: Any) -> None:  # noqa: F811
    node.telemetry.set_live(safe_recovery=True)
    _reconcile(node, {"unstable_boots": 3}, open_issue=False).assert_not_called()
    assert node.effective_telemetry["safe_recovery"] is True


def test_a_fresh_board_payload_reaches_the_reconcile(node: Any) -> None:  # noqa: F811
    with patch.object(node._events, "reconcile_safe_recovery") as reconcile:
        node._on_board_payload({"unstable_boots": 0})
    reconcile.assert_called_once_with({"unstable_boots": 0})
