"""TrialStatus: event-driven and board-reported flash qualification, kept out of raw telemetry."""

from __future__ import annotations

from custom_components.linkerlabs.core.node_trial import FlashStatus, TrialStatus


def test_events_drive_the_status() -> None:
    t = TrialStatus()
    t.verifying(30)
    assert (t.flash_status, t.trial_remaining_s) == (FlashStatus.VERIFYING, 30)
    t.verified()
    assert (t.flash_status, t.trial_remaining_s) == (FlashStatus.VERIFIED, 0)
    t.rolled_back("bootloop_detected")
    assert (t.flash_status, t.trial_remaining_s, t.fail_reason) == (FlashStatus.ROLLED_BACK, 0, "bootloop_detected")


def test_board_telemetry_overrides_with_only_the_keys_it_sent() -> None:
    t = TrialStatus()
    t.verifying(30)
    t.sync_from_board({"supply_voltage": 3.3})  # unrelated payload changes nothing
    assert (t.flash_status, t.trial_remaining_s) == (FlashStatus.VERIFYING, 30)

    t.sync_from_board({"flash_status": "verified", "trial_remaining_s": 0})
    assert (t.flash_status, t.trial_remaining_s) == (FlashStatus.VERIFIED, 0)


def test_board_reports_of_no_failure_are_not_a_failure_reason() -> None:
    t = TrialStatus()
    t.rolled_back("bootloop_detected")
    t.sync_from_board({"flash_status": "verified", "fail_reason": "none"})
    assert t.fail_reason is None


def test_unknown_or_malformed_board_values_are_not_guessed() -> None:
    t = TrialStatus()
    t.sync_from_board({"flash_status": "exploded", "trial_remaining_s": "soon"})
    assert t.flash_status is None
    assert t.trial_remaining_s is None


def test_node_payload_serves_trial_status_and_keeps_raw_telemetry_raw() -> None:
    from unittest.mock import MagicMock, patch

    from custom_components.linkerlabs.core.node import OpenHVACNodeController

    entry = MagicMock()
    entry.data = {}
    entry.options = {}
    entry.entry_id = "e1"
    with patch.object(OpenHVACNodeController, "async_setup_state_tracking"):
        node = OpenHVACNodeController(MagicMock(), entry)

    node.ota.trial.verifying(30)
    payload = node.to_dict()
    assert payload["flash_status"] == "verifying"
    assert payload["trial_remaining_s"] == 30
    # HA's own conclusions never leak into what the board reported.
    assert "flash_status" not in node.advanced_telemetry
    assert "trial_remaining_s" not in node.advanced_telemetry

    node.handle_telemetry_event({"flash_status": "verified", "trial_remaining_s": 0, "uptime_s": 10})
    payload = node.to_dict()
    assert payload["flash_status"] == "verified"
    assert node.advanced_telemetry["flash_status"] == "verified"  # the board's own report is kept as reported
