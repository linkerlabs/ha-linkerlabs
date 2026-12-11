# ruff: noqa: F811  (the shared fixtures are imported, then used by name as test arguments)
"""OTA trial awareness: local countdown, extended-trial polling only, seal/rollback handling, refused swaps, AC verdict."""

from __future__ import annotations

import asyncio
from typing import Any
from unittest.mock import AsyncMock, MagicMock, patch

import pytest

from custom_components.linkerlabs.const import (
    EVENT_FIRMWARE_CHANGED,
    EVENT_FIRMWARE_ROLLED_BACK,
    EVENT_FIRMWARE_VERIFIED,
    EVENT_SLOT_SWAP_REFUSED,
)
from custom_components.linkerlabs.core.firmware_log import describe_event
from custom_components.linkerlabs.core.firmware_reasons import rollback_reason_text
from custom_components.linkerlabs.core.node_ac_verdict import AcVerdict
from custom_components.linkerlabs.core.node_health import HealthInputs, NodeHealth, resolve_health
from custom_components.linkerlabs.core.node_trial import FlashStatus, TrialStatus
from custom_components.linkerlabs.core.node_trial_poller import TrialPoller
from custom_components.linkerlabs.core.telemetry_pipeline import TRIAL_OTA_KEYS, TelemetrySubpath
from custom_components.linkerlabs.failures import FailureCode
from tests.contract_samples import boot
from tests.test_event_driven import event_bus, mock_hass, node  # noqa: F401  (fixtures)

MAC = "A0:A3:B3:97:4B:30"
OTA_SLICE_TRIAL = {
    "flash_status": "verifying",
    "running_slot": "ota_1",
    "trial_active": True,
    "trial_remaining_s": 25,
}
OTA_SLICE_SEALED = {"flash_status": "verified", "running_slot": "ota_1", "trial_active": False, "seal_reason": "probation_passed"}


def _real_tasks(node: Any) -> None:
    """The MagicMock hass swallows background tasks; run them for tests that need the loop to execute."""
    node.hass.async_create_background_task = lambda coro, name=None: asyncio.ensure_future(coro)


def _fire_spy(mock_hass: Any) -> MagicMock:
    """Capture bus events fired by the node (the test bus also delivers them, which is harmless)."""
    spy = MagicMock()
    mock_hass.bus.async_fire = spy
    return spy


def _fired(spy: MagicMock, event_type: str) -> list[dict[str, Any]]:
    return [c.args[1] for c in spy.call_args_list if c.args[0] == event_type]


async def _event(mock_hass: Any, event: str, **data: Any) -> None:
    node_bus = mock_hass.bus
    # Deliver straight to the router (the test bus is swapped for a spy in several tests).
    for listener in node_bus._listeners.get("esphome.openhvac_event", []):
        listener(MagicMock(data={"mac": MAC, "event": event, **data}))
    await asyncio.sleep(0.02)


# --------------------------------------------------------------------------- trial status


def test_complete_ota_slice_clears_what_it_leaves_out() -> None:
    trial = TrialStatus()
    trial.sync_from_board(OTA_SLICE_TRIAL)
    assert trial.trial_active is True and trial.trial_remaining_s == 25
    trial.sync_from_board(OTA_SLICE_SEALED)  # no trial_remaining_s any more: it must not stay at 25
    assert trial.trial_active is False
    assert trial.trial_remaining_s is None
    assert trial.flash_status is FlashStatus.VERIFIED
    assert trial.seal_reason == "probation_passed"


def test_other_slices_leave_the_trial_alone() -> None:
    trial = TrialStatus()
    trial.sync_from_board(OTA_SLICE_TRIAL)
    trial.sync_from_board({"supply_voltage": 3.3, "uptime_s": 5})  # live slice
    assert trial.trial_active is True and trial.trial_remaining_s == 25


def test_events_flip_the_trial_flag_at_once() -> None:
    trial = TrialStatus()
    trial.verifying(30)
    assert trial.trial_active and trial.flash_status is FlashStatus.VERIFYING
    trial.verified("ota_started")
    assert not trial.trial_active and trial.seal_reason == "ota_started"
    trial.verifying(30)
    assert trial.seal_reason is None
    trial.rolled_back("panic_crash")
    assert not trial.trial_active and trial.fail_reason == "panic_crash"


def test_a_trial_in_progress_is_verifying_whoever_started_it() -> None:
    base = {
        "is_online": True, "ota_in_progress": False, "ota_state": "idle", "action_in_progress": False,
        "brand": "mitsubishi", "has_rollback_alert": False, "rollback_alert": {},
        "telemetry": {"bus_status": "synced"}, "update_available": False,
    }
    assert resolve_health(HealthInputs(**base))[0] is NodeHealth.OK
    assert resolve_health(HealthInputs(**base, trial_active=True))[0] is NodeHealth.VERIFYING
    assert resolve_health(HealthInputs(**{**base, "is_online": False}, trial_active=True))[0] is NodeHealth.OFFLINE


# --------------------------------------------------------------------------- telemetry freshness


@pytest.mark.asyncio
async def test_forget_boot_state_drops_the_previous_boots_trial_keys(node: Any) -> None:  # noqa: F811
    t = node.telemetry
    t.advanced_telemetry.update({**dict.fromkeys(TRIAL_OTA_KEYS, "stale"), "commit": "old", "supply_voltage": 3.3})
    t.live["trial_active"] = True
    t.forget_boot_state()
    assert all(k not in t.advanced_telemetry for k in TRIAL_OTA_KEYS)
    assert "commit" not in t.advanced_telemetry and "trial_active" not in t.live
    assert t.advanced_telemetry["supply_voltage"] == 3.3  # live metrics are not boot state


@pytest.mark.asyncio
async def test_a_detected_reboot_never_keeps_the_old_running_slot(node: Any) -> None:  # noqa: F811
    t = node.telemetry
    t.advanced_telemetry.update({"running_slot": "ota_0", "uptime_s": 500, "boot_count": 3})
    t.async_fetch_boot_baseline = AsyncMock(return_value={})
    t.handle_telemetry_event({"uptime_s": 4, "boot_count": 4})  # live slice after the reboot
    assert "running_slot" not in t.advanced_telemetry


@pytest.mark.asyncio
async def test_boot_baseline_reads_static_ota_history_once_for_concurrent_callers(node: Any) -> None:  # noqa: F811
    t = node.telemetry
    asked: list[TelemetrySubpath] = []

    async def fake(subpath: Any = None, **_: Any) -> dict[str, Any]:
        asked.append(subpath)
        await asyncio.sleep(0.01)
        return {}

    t.async_request_advanced_telemetry = fake
    await asyncio.gather(t.async_fetch_boot_baseline(), t.async_fetch_boot_baseline(), t.async_fetch_boot_baseline())
    assert asked == [TelemetrySubpath.STATIC, TelemetrySubpath.OTA, TelemetrySubpath.HISTORY]


@pytest.mark.asyncio
async def test_identity_stays_unread_until_the_board_answers_and_the_poller_asks_again(node: Any) -> None:  # noqa: F811
    t = node.telemetry
    answers: list[dict[str, Any]] = [{"_cached": True, "x": 1}, {"brand": "hisense"}]

    async def fake(subpath: Any = None, **_: Any) -> dict[str, Any]:
        return answers[0] if subpath == TelemetrySubpath.STATIC and len(answers) > 1 else (
            answers[-1] if subpath == TelemetrySubpath.STATIC else {}
        )

    t.async_request_advanced_telemetry = fake
    await t.async_fetch_boot_baseline()
    assert t.baseline_read is False  # a cached answer is not the board speaking

    answers.pop(0)
    t._baseline_attempt_at = 0.0
    await t._async_retry_baseline()
    assert t.baseline_read is True

    t.forget_boot_state()  # a new image is running: identity must be read again
    assert t.baseline_read is False


# --------------------------------------------------------------------------- trial poller (extended trial only)


@pytest.mark.asyncio
async def test_poller_reads_ota_only_while_the_trial_is_extended_and_stops_at_the_verdict(node: Any) -> None:  # noqa: F811
    _real_tasks(node)
    node.is_online = True
    calls = 0

    async def fetch() -> dict[str, Any]:
        nonlocal calls
        calls += 1
        if calls == 3:
            node.ota.trial.verified()
        return {}

    node.telemetry.async_fetch_ota = fetch
    poller = TrialPoller(node, interval_s=0.01, max_duration_s=5)
    node.ota.trial.extend("no_evidence")
    poller.ensure_running()
    poller.ensure_running()  # a second start must not start a second loop
    await asyncio.sleep(0.2)
    assert calls == 3 and not poller.running


@pytest.mark.asyncio
async def test_a_normal_trial_is_never_polled(node: Any) -> None:  # noqa: F811
    _real_tasks(node)
    node.is_online = True
    node.telemetry.async_fetch_ota = AsyncMock(return_value={})
    poller = TrialPoller(node, interval_s=0.01, max_duration_s=5)
    node.ota.trial.verifying(30)  # counted down locally, ended by an event
    poller.ensure_running()
    await asyncio.sleep(0.05)
    assert not poller.running
    node.telemetry.async_fetch_ota.assert_not_awaited()


@pytest.mark.asyncio
async def test_poller_gives_up_when_the_node_goes_offline(node: Any) -> None:  # noqa: F811
    _real_tasks(node)
    node.is_online = False
    node.telemetry.async_fetch_ota = AsyncMock()
    node.ota.trial.extend()
    poller = TrialPoller(node, interval_s=0.01, max_duration_s=5)
    poller.ensure_running()
    await asyncio.sleep(0.05)
    node.telemetry.async_fetch_ota.assert_not_awaited()
    assert not poller.running


# --------------------------------------------------------------------------- events


@pytest.mark.asyncio
async def test_trial_started_counts_down_locally_and_asks_the_board_nothing(mock_hass: Any, node: Any) -> None:  # noqa: F811
    await node.async_setup()
    node.telemetry.advanced_telemetry["running_slot"] = "ota_0"
    node.telemetry.async_request_advanced_telemetry = AsyncMock(return_value={})
    await asyncio.sleep(0.05)  # setup hydration (live) settles
    node.telemetry.async_request_advanced_telemetry.reset_mock()
    await _event(mock_hass, "ota_trial_started", slot="ota_1", version="v2.0.0", probation_s=30)
    assert node.trial_active is True
    assert node.ota.trial.trial_remaining_s in (29, 30)  # counted locally from probation_s
    assert node.ota.state.value == "verifying_slot"
    assert node.trial_poller.running is False
    asked = {c.kwargs.get("subpath") for c in node.telemetry.async_request_advanced_telemetry.await_args_list}
    assert asked <= {TelemetrySubpath.LIVE}  # the live poll may run; no static / ota / history read
    await node.async_teardown()


@pytest.mark.asyncio
async def test_sealed_logs_once_per_image_without_reading_the_ota_slice(mock_hass: Any, node: Any) -> None:  # noqa: F811
    await node.async_setup()
    spy = _fire_spy(mock_hass)
    node.installed_version = "v2.0.0"
    node.telemetry.async_fetch_ota = AsyncMock(return_value={})
    await _event(mock_hass, "flash_stability_sealed", slot="ota_1", reason="ota_started")
    await _event(mock_hass, "flash_stability_sealed", slot="ota_1", reason="probation_passed")
    logged = _fired(spy, EVENT_FIRMWARE_VERIFIED)
    assert len(logged) == 1 and logged[0]["version"] == "v2.0.0"
    node.telemetry.async_fetch_ota.assert_not_awaited()  # push-first: the event is the verdict
    await node.async_teardown()


@pytest.mark.asyncio
async def test_a_rollback_after_a_dismissed_one_raises_again_even_with_an_identical_payload(mock_hass: Any, node: Any) -> None:  # noqa: F811
    await node.async_setup()
    spy = _fire_spy(mock_hass)
    node.telemetry.async_fetch_ota = AsyncMock(return_value={})
    rollback = {
        "failed_slot": "ota_1", "failed_ver": "v2.0.0", "reverted_slot": "ota_0",
        "reason": "reset_during_trial", "rollback_count": "1",
    }
    await _event(mock_hass, "device_boot", **boot(boot_id="R1"))
    await _event(mock_hass, "ota_rollback", **rollback)
    assert node.has_rollback_alert is True and node.rollback_alert["boot_id"] == "R1"
    await node.async_clear_rollback_alert()  # a later seal, or the user
    assert node.has_rollback_alert is False and node.rollback_alert["boot_id"] == "R1"
    await _event(mock_hass, "device_boot", **boot(boot_id="R2"))
    await _event(mock_hass, "ota_rollback", **rollback)  # a power cut in between restarted the board's count at 0
    assert node.has_rollback_alert is True and node.rollback_alert["boot_id"] == "R2"
    assert len(_fired(spy, EVENT_FIRMWARE_ROLLED_BACK)) == 2
    await node.async_teardown()


@pytest.mark.asyncio
async def test_refused_slot_swap_ends_a_waiting_rollback_with_the_reason(mock_hass: Any, node: Any) -> None:  # noqa: F811
    await node.async_setup()
    spy = _fire_spy(mock_hass)
    node.telemetry.async_fetch_ota = AsyncMock(return_value={})
    node.telemetry.rpc.resolve_esphome_service_name = MagicMock(return_value="openhvac_rollback_boot_slot")
    node.hass.services.async_call = AsyncMock()

    task = asyncio.ensure_future(node.async_rollback())
    await asyncio.sleep(0.05)  # the rollback is now waiting for the board to reboot
    await _event(mock_hass, "slot_swap_refused", reason="trial_active")
    assert await asyncio.wait_for(task, timeout=3) is False

    failure = node.failures.get(__import__("custom_components.linkerlabs.failures", fromlist=["ProcessKind"]).ProcessKind.ACTION)
    assert failure is not None and failure.code is FailureCode.TRIAL_ACTIVE
    assert _fired(spy, EVENT_SLOT_SWAP_REFUSED)[0]["reason"] == "trial_active"
    await node.async_teardown()


@pytest.mark.asyncio
async def test_a_revert_made_elsewhere_gets_its_own_ac_verdict(mock_hass: Any, node: Any) -> None:  # noqa: F811
    await node.async_setup()
    _fire_spy(mock_hass)
    node.ac_verdict.async_confirm = AsyncMock(return_value=True)
    await _event(mock_hass, "device_boot", **boot(kind="revert", boot_id="rev1", from_sha="aa", commit="bb"))
    node.ac_verdict.async_confirm.assert_awaited_once_with()
    await node.async_teardown()


@pytest.mark.asyncio
async def test_plain_updates_and_ha_driven_installs_do_not_repeat_the_ac_verdict(mock_hass: Any, node: Any) -> None:  # noqa: F811
    await node.async_setup()
    _fire_spy(mock_hass)
    node.ac_verdict.async_confirm = AsyncMock(return_value=True)
    await _event(mock_hass, "device_boot", **boot(kind="update", boot_id="u1", from_sha="aa", commit="bb"))
    with patch.object(type(node.ota), "ota_in_progress", True):  # HA's own flow runs the verdict
        await _event(mock_hass, "device_boot", **boot(kind="brand_switch", boot_id="b1", from_sha="bb", commit="cc"))
    node.ac_verdict.async_confirm.assert_not_awaited()
    await node.async_teardown()


# --------------------------------------------------------------------------- AC verdict


def _verdict_node(links: list[str]) -> Any:
    n = MagicMock()
    n.telemetry.async_request_advanced_telemetry = AsyncMock()
    n.telemetry.reset_bus_link = MagicMock()
    it = iter(links)
    type(n).effective_telemetry = property(lambda _s: {"bus_status": next(it, links[-1])})
    return n


@pytest.mark.asyncio
async def test_ac_verdict_ok_once_the_bus_syncs() -> None:
    verdict = AcVerdict(_verdict_node(["boot_grace", "synced"]))
    with patch("asyncio.sleep", AsyncMock()):
        assert await verdict.async_confirm() is True
    assert verdict.response == "ok"


@pytest.mark.asyncio
async def test_ac_verdict_none_for_a_bus_the_board_reports_silent() -> None:
    verdict = AcVerdict(_verdict_node(["cable_disconnected"]))
    waits: list[int] = []
    with patch("asyncio.sleep", AsyncMock()):
        assert await verdict.async_confirm(on_wait=lambda left, _t: waits.append(left)) is False
    assert verdict.response == "none" and waits  # progress was reported while waiting


@pytest.mark.asyncio
async def test_ac_verdict_reads_only_the_pushed_link_and_forgets_the_old_verdict() -> None:
    n = _verdict_node(["synced"])
    verdict = AcVerdict(n)
    verdict.response = "none"  # belongs to the firmware that was replaced
    verdict.pending()
    assert verdict.response is None
    await verdict.async_confirm()
    n.telemetry.async_request_advanced_telemetry.assert_not_awaited()  # nothing is asked of the board
    assert verdict.response == "ok"


# --------------------------------------------------------------------------- wording


@pytest.mark.parametrize(
    ("reason", "text"),
    [
        ("reset_during_trial", "Reset before it was verified (power cut, crash or restart)"),
        ("wifi_cannot_associate", "Could not join your Wi-Fi although the network is in range"),
        ("dram_fragmentation", "Health check failed (memory fragmented)"),
        ("panic_crash", "Software crash (panic or exception)"),
        ("something_new_from_firmware", "something_new_from_firmware"),  # unknown: the raw string
        ("none", "Unknown fault"),
        (None, "Unknown fault"),
    ],
)
def test_rollback_reason_wording(reason: str | None, text: str) -> None:
    assert rollback_reason_text(reason) == text


@pytest.mark.parametrize(
    ("data", "text"),
    [
        ({"version": "v2.0.0", "reason": "probation_passed"}, "New firmware v2.0.0 verified"),
        ({"version": "v2.0.0", "reason": "ota_started"}, "New firmware v2.0.0 verified"),
        ({"version": "v2.0.0", "reason": "router_absent"}, "Firmware verified without Wi-Fi: the router was not visible"),
        ({"reason": "credentials_changed"}, "Firmware verified; the Wi-Fi password seems to have changed, update it via the setup hotspot"),
        ({"version": "v2.0.0", "reason": "setup_ap_ok"}, "New firmware v2.0.0 verified. Updated through the setup hotspot; set up Wi-Fi to bring the device online."),
        ({}, "New firmware verified"),
    ],
)
def test_seal_wording(data: dict[str, Any], text: str) -> None:
    assert describe_event(EVENT_FIRMWARE_VERIFIED, data) == text


def test_rollback_and_refusal_wording() -> None:
    assert describe_event(
        EVENT_FIRMWARE_ROLLED_BACK, {"failed_ver": "v2.0.0", "reason": "reset_during_trial"}
    ) == "Firmware v2.0.0 was rolled back: Reset before it was verified (power cut, crash or restart)"
    assert describe_event(EVENT_SLOT_SWAP_REFUSED, {"reason": "trial_active"}) == (
        "Revert refused: the running firmware is still being verified, try again in a minute"
    )
    assert describe_event(EVENT_SLOT_SWAP_REFUSED, {"reason": "inactive_slot_invalid"}) == (
        "Revert refused: the other firmware slot is not bootable"
    )
    assert describe_event(EVENT_SLOT_SWAP_REFUSED, {"reason": "image_verify_failed"}) == (
        "Revert refused: the previous firmware on the adapter is damaged "
        "(an earlier update was interrupted) and cannot be started"
    )
    assert describe_event(EVENT_SLOT_SWAP_REFUSED, {}) == "Revert refused by the adapter"
    assert describe_event(EVENT_FIRMWARE_CHANGED, {"kind": "none"}) is None


@pytest.mark.asyncio
async def test_the_panel_receives_the_trial_flag_and_a_verifying_health(node: Any) -> None:
    node.ota.trial.verifying(30)
    with patch("custom_components.linkerlabs.core.node_serializer.async_get_parent_device", return_value=None):
        payload = node.to_dict()
    assert payload["trial_active"] is True
    assert payload["health"] == "verifying"
    assert payload["trial_remaining_s"] == 30
    node.ota.trial.verified()
    with patch("custom_components.linkerlabs.core.node_serializer.async_get_parent_device", return_value=None):
        assert node.to_dict()["trial_active"] is False
