# ruff: noqa: F811  (the shared fixtures are imported, then used by name as test arguments)
"""Event contract v2, HA side: `device_boot` on every connect, push-first state, the 16 handoff test rows.

The numbers in the test names are the rows of `docs/identity_and_events_handoff.md` section 1b.7. Nothing here
talks to a board or to Home Assistant: payloads are replayed straight into the node's event router.
"""

from __future__ import annotations

import asyncio
from typing import Any
from unittest.mock import AsyncMock, MagicMock, patch

import pytest
from homeassistant.helpers.issue_registry import IssueSeverity

from custom_components.linkerlabs.const import (
    CONTRACT_VERSION,
    EVENT_FIRMWARE_CHANGED,
    EVENT_FIRMWARE_ROLLED_BACK,
    EVENT_RECIPE_CLEARED,
)
from custom_components.linkerlabs.core.firmware_log import describe_event
from custom_components.linkerlabs.core.firmware_reasons import ROLLBACK_REASONS
from custom_components.linkerlabs.core.node_actions import SLOT_SWAP_REFUSALS
from custom_components.linkerlabs.core.node_boot import boot_to_telemetry, change_key
from custom_components.linkerlabs.core.node_events import PRIORITY_LIFECYCLE_EVENTS
from custom_components.linkerlabs.core.node_history import (
    FirmwareChangeKind,
    PreviousFirmware,
    PrevSlotStatus,
)
from custom_components.linkerlabs.core.node_trial import FlashStatus
from custom_components.linkerlabs.core.repairs import OpenHVACIssue
from custom_components.linkerlabs.core.telemetry_pipeline import TelemetrySubpath
from custom_components.linkerlabs.failures import FailureCode, ProcessFailureError, ProcessKind
from tests.contract_samples import MAC, boot, load_contract
from tests.test_event_driven import event_bus, mock_hass, node  # noqa: F401  (fixtures)
from tests.test_trial_awareness import _event, _fire_spy, _fired, _real_tasks

NODE_EVENTS = "custom_components.linkerlabs.core.node_events"
NODE_BOOT = "custom_components.linkerlabs.core.node_boot"


def _fresh_node(node: Any) -> Any:
    """A second controller for the same board, as after an HA restart (nothing in memory, inventory hydrated)."""
    second = type(node)(node.hass, node.entry)
    second.hydrate_metadata({"boot": dict(node.inventory.boot)})
    return second


def _asked(node: Any) -> set[Any]:
    """Subpaths requested from the board since `async_request_advanced_telemetry` was replaced by a mock."""
    return {c.kwargs.get("subpath") for c in node.telemetry.async_request_advanced_telemetry.await_args_list}


@pytest.fixture
def quiet(node: Any) -> Any:  # noqa: F811
    """A node whose board is never asked (any read shows up in `_asked`)."""
    node.telemetry.async_request_advanced_telemetry = AsyncMock(return_value={})
    return node


# --------------------------------------------------------------------------- contract basics


def test_the_contract_copy_is_version_3_and_the_integration_speaks_it() -> None:
    assert load_contract()["contract_version"] == CONTRACT_VERSION == 3


def test_every_contract_event_has_a_handler_and_removed_events_have_none(node: Any) -> None:  # noqa: F811
    handlers = node.events._handlers if hasattr(node, "events") else node._events._handlers
    contract_events = set(load_contract()["events"]["types"])
    assert contract_events <= set(handlers), contract_events - set(handlers)
    assert contract_events <= PRIORITY_LIFECYCLE_EVENTS
    for removed in ("firmware_changed", "bus_connected", "bus_disconnected", "recipe_cleared", "bus_link"):
        assert removed not in handlers


def test_device_boot_keys_all_map_to_telemetry_or_are_boot_bookkeeping() -> None:
    keys = load_contract()["events"]["types"]["device_boot"]["keys"]
    mapped = boot_to_telemetry({**dict.fromkeys(keys, "1"), "setup_state": "virgin"})
    # every contract key reaches the state (renamed where the slices name it differently), none is silently dropped
    renamed = {"slot", "kind", "from_brand", "from_version", "from_commit", "from_sha"}
    for key in keys:
        assert key in mapped or key in renamed, key


def test_boot_values_get_their_types_even_when_the_event_delivers_strings() -> None:
    out = boot_to_telemetry(
        {"trial_active": "true", "trial_remaining_s": "17", "official_build": "false", "boot_count": "5",
         "verbose_debug": "False", "baud": "2400", "kind": "update", "slot": "ota_1"}
    )
    assert out["trial_active"] is True and out["trial_remaining_s"] == 17 and out["official_build"] is False
    assert out["boot_count"] == 5 and out["verbose_debug"] is False and out["baud"] == 2400
    assert out["last_change"] == "update" and out["running_slot"] == "ota_1"


def test_every_listed_value_has_text_and_an_unknown_one_never_raises() -> None:
    """The `values` lists of the contract against HA's mapping tables (the firmware test fails the other way)."""
    types = load_contract()["events"]["types"]
    for reason in types["ota_rollback"]["values"]["reason"]:
        assert reason in ROLLBACK_REASONS, reason
    for reason in types["slot_swap_refused"]["values"]["reason"]:
        assert reason in SLOT_SWAP_REFUSALS, reason
        assert describe_event("linkerlabs_slot_swap_refused", {"reason": reason}) != "Revert refused by the adapter"
    for reason in types["flash_stability_sealed"]["values"]["reason"]:
        assert describe_event("linkerlabs_firmware_verified", {"reason": reason})
    for kind in types["device_boot"]["values"]["kind"]:
        FirmwareChangeKind(kind)
        text = describe_event(EVENT_FIRMWARE_CHANGED, {"kind": kind})
        assert (text is None) == (kind == "none"), kind
    for status in types["device_boot"]["values"]["prev_status"]:
        PrevSlotStatus(status)
    for status in types["device_boot"]["values"]["flash_status"]:
        FlashStatus(status)
    # unknown values: shown raw / not guessed, never an exception
    assert describe_event("linkerlabs_firmware_rolled_back", {"reason": "brand_new_reason"}).endswith("brand_new_reason")
    assert describe_event(EVENT_FIRMWARE_CHANGED, {"kind": "teleport"}) is None
    prev = PreviousFirmware.from_telemetry({"prev_status": "weird", "last_change": "teleport"})
    assert prev is not None and prev.status is None and prev.last_change is None


# --------------------------------------------------------------------------- rows 1 to 6: device_boot dedupe


@pytest.mark.asyncio
async def test_row1_a_new_boot_with_a_change_logs_one_entry_and_stores_the_boot_id(mock_hass: Any, node: Any) -> None:  # noqa: F811
    await node.async_setup()
    spy = _fire_spy(mock_hass)
    await _event(mock_hass, "device_boot", **boot(kind="update", from_version="v1.0.0", from_sha="aa11", boot_id="A"))
    logged = _fired(spy, EVENT_FIRMWARE_CHANGED)
    assert len(logged) == 1
    assert logged[0]["kind"] == "update" and logged[0]["from_version"] == "v1.0.0" and logged[0]["version"] == "v1.1.0"
    assert describe_event(EVENT_FIRMWARE_CHANGED, logged[0]) == "Updated from v1.0.0 to v1.1.0"
    assert node.inventory.boot["boot_id"] == "A"
    await node.async_teardown()


@pytest.mark.asyncio
async def test_row2_a_reconnect_repeats_the_boot_and_only_refreshes_live_state(mock_hass: Any, node: Any) -> None:  # noqa: F811
    await node.async_setup()
    spy = _fire_spy(mock_hass)
    first = boot(kind="update", from_version="v1.0.0", from_sha="aa11", boot_id="A", verbose_debug=False)
    await _event(mock_hass, "device_boot", **first)
    await _event(mock_hass, "device_boot", **{**first, "verbose_debug": True, "bus_status": "noisy"})
    assert len(_fired(spy, EVENT_FIRMWARE_CHANGED)) == 1
    assert node.is_verbose_debug is True  # the repeat still replaced the live state
    assert node.effective_telemetry["bus_status"] == "noisy"
    await node.async_teardown()


@pytest.mark.asyncio
async def test_row3_an_ha_restart_rebuilds_everything_from_device_boot_without_any_slice_read(mock_hass: Any, node: Any) -> None:  # noqa: F811
    await node.async_setup()
    spy = _fire_spy(mock_hass)
    same_boot = boot(kind="update", from_sha="aa11", boot_id="A", trial_active=True, trial_remaining_s=17,
                     flash_status="verifying", seal_reason=None, wifi_gate="connected")
    await _event(mock_hass, "device_boot", **same_boot)
    await node.async_teardown()

    restarted = _fresh_node(node)  # HA restarted: nothing in memory, the persisted boot_id survived
    restarted.telemetry.async_request_advanced_telemetry = AsyncMock(return_value={})
    await restarted.async_setup()
    await asyncio.sleep(0.05)
    restarted.telemetry.async_request_advanced_telemetry.reset_mock()  # setup's live read is not what is tested
    await _event(mock_hass, "device_boot", **same_boot)
    await restarted.telemetry._async_retry_baseline()

    assert len(_fired(spy, EVENT_FIRMWARE_CHANGED)) == 1  # no second logbook entry for the same boot
    assert restarted.installed_version == "v1.1.0" and restarted.brand == "mitsubishi"
    assert restarted.previous_firmware is not None and restarted.previous_firmware.can_revert is True
    assert restarted.telemetry.baseline_read is True
    assert not ({TelemetrySubpath.STATIC, TelemetrySubpath.OTA, TelemetrySubpath.HISTORY} & _asked(restarted))
    await restarted.async_teardown()


@pytest.mark.asyncio
async def test_row4_one_real_change_under_two_boot_ids_is_one_logbook_entry(mock_hass: Any, node: Any) -> None:  # noqa: F811
    await node.async_setup()
    spy = _fire_spy(mock_hass)
    change = {"kind": "update", "from_sha": "aa11", "commit": "bbb2222", "from_version": "v1.0.0"}
    await _event(mock_hass, "device_boot", **boot(**change, boot_id="A"))
    await _event(mock_hass, "device_boot", **boot(**change, boot_id="B"))  # reset before delivery: same change
    assert len(_fired(spy, EVENT_FIRMWARE_CHANGED)) == 1
    assert node.inventory.boot["boot_id"] == "B"
    await _event(mock_hass, "device_boot", **boot(**{**change, "from_sha": "cc33"}, boot_id="C"))  # a different change
    assert len(_fired(spy, EVENT_FIRMWARE_CHANGED)) == 2
    assert change_key(boot(**change)) == ("update", "aa11", "bbb2222")
    await node.async_teardown()


@pytest.mark.asyncio
async def test_row5_an_undelivered_rollback_is_one_notification_across_boot_ids(mock_hass: Any, node: Any) -> None:  # noqa: F811
    await node.async_setup()
    spy = _fire_spy(mock_hass)
    node.ac_verdict.async_confirm = AsyncMock(return_value=True)
    rb = {"kind": "rollback", "from_sha": "bad9", "from_version": "v2.0.0", "commit": "bbb2222"}
    rollback = {"failed_slot": "ota_1", "failed_ver": "v2.0.0", "reverted_slot": "ota_0",
                "reason": "reset_during_trial", "rollback_count": 1}
    await _event(mock_hass, "device_boot", **boot(**rb, boot_id="A"))
    await _event(mock_hass, "device_boot", **boot(**rb, boot_id="B"))  # reset before delivery: same change
    await _event(mock_hass, "ota_rollback", **rollback)  # delivered once, now
    assert len(_fired(spy, EVENT_FIRMWARE_CHANGED)) == 1
    assert len(_fired(spy, EVENT_FIRMWARE_ROLLED_BACK)) == 1
    assert node.has_rollback_alert is True and node.rollback_alert["boot_id"] == "B"
    assert node.ac_verdict.async_confirm.await_count == 1  # one AC handshake for one rollback
    await node.async_teardown()


@pytest.mark.asyncio
async def test_row6_kind_none_on_every_connect_logs_nothing(mock_hass: Any, node: Any) -> None:  # noqa: F811
    await node.async_setup()
    spy = _fire_spy(mock_hass)
    await _event(mock_hass, "device_boot", **boot(boot_id="A"))
    await _event(mock_hass, "device_boot", **boot(boot_id="A"))
    await _event(mock_hass, "device_boot", **boot(boot_id="B"))
    assert _fired(spy, EVENT_FIRMWARE_CHANGED) == []
    await node.async_teardown()


# --------------------------------------------------------------------------- rows 7 to 9: the trial


@pytest.mark.asyncio
async def test_row7_a_trial_after_an_ha_restart_counts_down_locally_without_any_ota_poll(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    await asyncio.sleep(0.05)
    node.telemetry.async_request_advanced_telemetry.reset_mock()
    await _event(mock_hass, "device_boot", **boot(flash_status="verifying", trial_active=True, trial_remaining_s=17,
                                                  seal_reason=None, wifi_gate="connected"))
    assert node.trial_active is True and node.ota.trial.extended is False
    assert node.ota.trial.trial_remaining_s in (16, 17)
    assert node.ota.state.value == "verifying_slot"  # the panel shows the trial, with its countdown
    assert node.trial_poller.running is False
    assert TelemetrySubpath.OTA not in _asked(node)
    await node.async_teardown()


@pytest.mark.asyncio
async def test_row8_a_trial_without_remaining_seconds_waits_for_wifi_and_for_a_verdict(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    _real_tasks(node)
    await node.async_setup()
    await _event(mock_hass, "device_boot", **boot(flash_status="verifying", trial_active=True, seal_reason=None,
                                                  wifi_gate="no_evidence"))
    trial = node.ota.trial
    assert trial.trial_active and trial.extended and trial.wifi_gate == "no_evidence"
    assert trial.trial_remaining_s is None  # nothing counts down
    assert node.ota._watch_limit_s() > 300  # the passive watcher waits for the verdict, not 45 s
    await node.async_teardown()


@pytest.mark.asyncio
async def test_row9_trial_extended_then_sealed_leaves_the_waiting_state(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    _real_tasks(node)
    node.is_online = True
    await node.async_setup()
    await _event(mock_hass, "ota_trial_started", slot="ota_1", version="v1.1.0", probation_s=30)
    assert node.trial_poller.running is False  # a normal trial is never polled
    await _event(mock_hass, "trial_extended", slot="ota_1", reason="wifi_waiting", wifi_gate="no_evidence", ceiling_s=300)
    assert node.ota.trial.extended is True and node.trial_active is True
    assert "Wi-Fi" in node.ota.status_message
    assert node.trial_poller.running is True  # the one state where `ota` is read (every 5 s)

    node.telemetry.async_fetch_ota = AsyncMock(return_value={})
    await _event(mock_hass, "flash_stability_sealed", slot="ota_1", reason="router_absent", wifi_gate="router_absent")
    assert node.ota.trial.extended is False and node.trial_active is False
    assert node.ota.trial.flash_status is FlashStatus.VERIFIED
    assert node.ota.state.value != "verifying_slot"
    await asyncio.sleep(0.05)
    assert node.trial_poller.running is False
    await node.async_teardown()


@pytest.mark.asyncio
async def test_the_panel_payload_carries_the_extended_trial(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    await _event(mock_hass, "trial_extended", slot="ota_1", reason="wifi_waiting", wifi_gate="no_evidence", ceiling_s=300)
    with patch("custom_components.linkerlabs.core.node_serializer.async_get_parent_device", return_value=None):
        payload = node.to_dict()
    assert payload["trial_extended"] is True and payload["wifi_gate"] == "no_evidence"
    assert payload["trial_remaining_s"] is None and payload["trial_active"] is True
    await node.async_teardown()


# --------------------------------------------------------------------------- state is replaced, never merged


@pytest.mark.asyncio
async def test_state_replace_a_new_boot_drops_what_it_does_not_carry(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    await _event(mock_hass, "device_boot", **boot(
        boot_id="A", kind="update", from_sha="aa", from_version="v1.0.0", flash_status="verifying", trial_active=True,
        trial_remaining_s=12, seal_reason=None, wifi_gate="connected", verbose_debug=True,
    ))
    t = node.telemetry.advanced_telemetry
    assert t["trial_remaining_s"] == 12 and t["changed_from_version"] == "v1.0.0" and t["verbose_debug"] is True

    await _event(mock_hass, "device_boot", **boot(
        boot_id="B", prev_status="empty", prev_brand=None, prev_version=None, prev_commit=None, prev_sha=None,
        prev_built=None, prev_official=None,
    ))
    t = node.telemetry.advanced_telemetry
    for gone in ("trial_remaining_s", "wifi_gate", "changed_from_version", "changed_from_sha", "prev_brand", "prev_version"):
        assert gone not in t, gone
    assert t["verbose_debug"] is False and t["prev_status"] == "empty" and t["trial_active"] is False
    assert node.ota.trial.trial_active is False and not node.ota.trial.trial_remaining_s  # nothing counts down
    assert node.previous_firmware is not None and node.previous_firmware.can_revert is False
    await node.async_teardown()


def test_a_complete_slice_replaces_what_it_covers() -> None:
    from custom_components.linkerlabs.core.node_telemetry import NodeTelemetryManager

    t = NodeTelemetryManager(MagicMock(), MAC)
    t.handle_telemetry_event({"flash_status": "verifying", "trial_active": True, "trial_remaining_s": 25}, TelemetrySubpath.OTA)
    t.handle_telemetry_event({"flash_status": "verified", "trial_active": False, "seal_reason": "probation_passed"}, TelemetrySubpath.OTA)
    assert "trial_remaining_s" not in t.advanced_telemetry
    t.handle_telemetry_event({"prev_status": "bootable", "last_change": "update", "changed_from_commit": "x"}, TelemetrySubpath.HISTORY)
    t.handle_telemetry_event({"prev_status": "bootable", "last_change": "none"}, TelemetrySubpath.HISTORY)
    assert "changed_from_commit" not in t.advanced_telemetry


@pytest.mark.asyncio
async def test_identity_keys_of_a_later_firmware_are_accepted_and_never_required(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    await _event(mock_hass, "device_boot", **boot(boot_id="A"))  # no identity keys at all: fine
    assert "hw_sku_name" not in node.telemetry.advanced_telemetry and node.installed_version == "v1.1.0"
    await _event(mock_hass, "device_boot", **boot(boot_id="B", hw_sku_name="OpenHVAC 1.0", identity_source_name="Jig",
                                                  id_block="ab" * 48, key_id="3", id_source="1", board_rev="1.0"))
    t = node.telemetry.advanced_telemetry
    assert t["hw_sku_name"] == "OpenHVAC 1.0" and t["identity_source_name"] == "Jig" and t["key_id"] == 3  # an integer on the wire (contract wire_types)
    await _event(mock_hass, "device_boot", **boot(boot_id="C"))  # a boot without them keeps what static told us
    assert node.telemetry.advanced_telemetry["hw_sku_name"] == "OpenHVAC 1.0"
    await node.async_teardown()


# --------------------------------------------------------------------------- contract version gate


@pytest.mark.asyncio
async def test_a_board_with_another_contract_version_gets_a_repair_issue_and_is_not_interpreted(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    with patch(f"{NODE_BOOT}.async_raise_node_issue") as raised:
        await _event(mock_hass, "device_boot", **boot(contract_version=1, boot_id="old"))
    raised.assert_called_once()
    assert raised.call_args.args[2] == OpenHVACIssue.CONTRACT_VERSION
    placeholders = raised.call_args.kwargs["placeholders"]
    assert placeholders["board_version"] == "1" and placeholders["supported_version"] == "3"
    assert "firmware_version" not in node.telemetry.advanced_telemetry  # no legacy support: nothing applied
    assert node.inventory.boot == {}

    with patch(f"{NODE_BOOT}.async_clear_node_issue") as cleared:
        await _event(mock_hass, "device_boot", **boot(boot_id="new"))
    cleared.assert_any_call(node.hass, node, OpenHVACIssue.CONTRACT_VERSION)
    assert node.installed_version == "v1.1.0"
    await node.async_teardown()


def test_the_static_slice_is_checked_against_the_contract_version_too(node: Any) -> None:  # noqa: F811
    with patch(f"{NODE_BOOT}.async_raise_node_issue") as raised:
        node._on_board_payload({"contract_version": 1, "brand": "mitsubishi"})
    raised.assert_called_once()
    with patch(f"{NODE_BOOT}.async_clear_node_issue") as cleared:
        node._on_board_payload({"contract_version": 3})
    cleared.assert_called_once()
    with patch(f"{NODE_BOOT}.async_raise_node_issue") as raised:
        node._on_board_payload({"supply_voltage": 3.3})  # a slice without the key says nothing
    raised.assert_not_called()


def test_contract_version_issue_has_text() -> None:
    import json
    from pathlib import Path

    strings = json.loads(
        (Path(__file__).parents[1] / "custom_components" / "linkerlabs" / "strings.json").read_text(encoding="utf-8")
    )
    issue = strings["issues"]["contract_version"]
    assert "{board_version}" in issue["description"] and "{supported_version}" in issue["description"]
    assert "{newest_known}" in strings["issues"]["hardware_profile_mismatch"]["description"]


# --------------------------------------------------------------------------- rows 10 to 16: events


@pytest.mark.asyncio
async def test_row10_bus_status_changed_updates_the_verdict_each_time_including_ac_link_only(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    await _event(mock_hass, "bus_status_changed", status="synced", previous="boot_grace", hvac_online=True, latency_ms=40)
    assert node.effective_telemetry["bus_status"] == "synced" and node.effective_telemetry["hvac_online"] is True
    await _event(mock_hass, "bus_status_changed", status="synced", previous="synced", hvac_online=False, latency_ms=0)
    assert node.effective_telemetry["bus_status"] == "synced" and node.effective_telemetry["hvac_online"] is False
    assert TelemetrySubpath.BUS not in _asked(node)  # pushed, never polled
    await node.async_teardown()


@pytest.mark.asyncio
async def test_row11_recipe_changed_service_not_persisted_is_applied_but_flagged(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    await _event(mock_hass, "recipe_changed", source="service", recipe="AS-12UW4RYDTV02", recipe_src="nvs",
                 recipe_ovr=24, uart_cfg=3, baud=9600, persisted=False)
    t = node.telemetry.advanced_telemetry
    assert t["recipe"] == "AS-12UW4RYDTV02" and t["recipe_src"] == "nvs" and t["recipe_ovr"] == 24
    assert node.recipe.persisted is False and node.recipe.as_dict()["persisted"] is False
    assert node.recipe.active is not None and node.recipe.active.id == "AS-12UW4RYDTV02"
    assert TelemetrySubpath.BUS not in _asked(node)
    await node.async_teardown()


@pytest.mark.asyncio
async def test_row11b_recipe_apply_is_confirmed_by_the_event_and_the_ac_by_the_pushed_bus_status(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    node.evaluate_is_online = lambda: True
    await _event(mock_hass, "device_boot", **boot(boot_id="A", recipe_caps=3))
    node.hass.services.async_call = AsyncMock()
    node.telemetry.rpc.resolve_esphome_service_name = MagicMock(return_value="openhvac_reset_hvac_config")

    async def board_resets(*_a: Any, **_k: Any) -> None:
        await _event(mock_hass, "recipe_changed", source="reset", recipe="", recipe_src="compiled", recipe_ovr=0,
                     uart_cfg=0, baud=2400, persisted=True)
        await _event(mock_hass, "bus_status_changed", status="synced", previous="synced", hvac_online=True, latency_ms=30)

    node.hass.services.async_call.side_effect = board_resets
    clock = [1000.0]

    async def tick(seconds: float) -> None:
        clock[0] += seconds

    with patch("custom_components.linkerlabs.core.node_recipe.asyncio.sleep", tick), patch(
        "custom_components.linkerlabs.core.node_recipe.time.monotonic", lambda: clock[0]
    ):
        assert await node.recipe.async_use_brand_default() is True
    assert node.recipe.ac_response == "ok"
    assert TelemetrySubpath.BUS not in _asked(node)  # no `bus` polling
    await node.async_teardown()


@pytest.mark.asyncio
async def test_row12_recipe_changed_brand_switch_is_an_informational_note_only(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    spy = _fire_spy(mock_hass)
    await _event(mock_hass, "device_boot", **boot(boot_id="A", recipe="AS-12", recipe_src="nvs", recipe_ovr=24, uart_cfg=3))
    before = {k: node.telemetry.advanced_telemetry.get(k) for k in ("recipe", "recipe_src", "recipe_ovr", "uart_cfg")}
    await _event(mock_hass, "recipe_changed", source="brand_switch", recipe="", recipe_src="compiled",
                 recipe_ovr=0, uart_cfg=0, baud=2400, persisted=True)
    assert {k: node.telemetry.advanced_telemetry.get(k) for k in before} == before  # state untouched
    note = _fired(spy, EVENT_RECIPE_CLEARED)
    assert len(note) == 1 and "discarded" in describe_event(EVENT_RECIPE_CLEARED, note[0])  # type: ignore[operator]
    await node.async_teardown()


@pytest.mark.asyncio
async def test_row12b_recipe_cleared_follows_the_brand_switch_event_and_resets_with_a_new_boot(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    """Bench audit 2026-11-30: `previous_firmware.recipe_cleared` stayed null because only a (never requested) history read set it."""
    node = quiet
    await node.async_setup()
    await _event(mock_hass, "device_boot", **boot(boot_id="A"))
    assert node.previous_firmware is not None and node.previous_firmware.recipe_cleared is False  # before the commit
    await _event(mock_hass, "recipe_changed", source="brand_switch", recipe="", recipe_src="compiled", recipe_ovr=0,
                 uart_cfg=0, baud=2400, persisted=True)
    assert node.previous_firmware.recipe_cleared is True
    await _event(mock_hass, "device_boot", **boot(boot_id="A"))  # HA reconnect inside the same boot: still true
    assert node.previous_firmware.recipe_cleared is True
    await _event(mock_hass, "device_boot", **boot(boot_id="B"))  # the board rebooted: nothing cleared in this boot yet
    assert node.previous_firmware.recipe_cleared is False
    await node.async_teardown()


@pytest.mark.asyncio
async def test_row13_the_poll_rate_follows_the_boards_verbose_state(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    woken: list[bool] = []
    node.telemetry.trigger_wake = lambda: woken.append(True)
    await _event(mock_hass, "verbose_debug_changed", enabled=True)
    assert node.is_verbose_debug is True and woken
    await _event(mock_hass, "device_boot", **boot(boot_id="A", verbose_debug=False))  # the board rebooted: RAM state is gone
    assert node.is_verbose_debug is False
    await _event(mock_hass, "verbose_debug_changed", enabled="true")  # ESPHome may deliver strings
    assert node.is_verbose_debug is True
    await node.async_teardown()


@pytest.mark.asyncio
async def test_row14_unknown_enumerated_values_never_raise(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    await _event(mock_hass, "device_boot", **boot(boot_id="A", kind="teleport", prev_status="weird",
                                                  flash_status="exploded", bus_status="new_status", seal_reason="new_seal",
                                                  wifi_gate="new_gate", reset_reason="Cosmic Ray"))
    await _event(mock_hass, "bus_status_changed", status="new_status", previous="synced", hvac_online=True, reason="new")
    await _event(mock_hass, "ota_failed", stage="teleport", reason="new_reason")
    await _event(mock_hass, "ota_rejected", reason="new_reason", found_brand="x", running_brand="y", after_reboot="false")
    await _event(mock_hass, "slot_swap_refused", reason="brand_new_reason")
    assert node.effective_telemetry["bus_status"] == "new_status"
    assert node.previous_firmware is not None and node.previous_firmware.status is None
    assert node.ota.trial.flash_status is None  # an unknown flash status is not guessed
    await _event(mock_hass, "ota_rollback", reverted_slot="ota_0", reason="brand_new_reason", rollback_count=1)
    await node.async_teardown()


@pytest.mark.asyncio
async def test_row15_power_fault_raises_one_issue_and_a_lone_cleared_is_harmless(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    with patch(f"{NODE_EVENTS}.async_clear_node_issue") as cleared:
        await _event(mock_hass, "power_fault_cleared", dip_mv=0, supply_mv=5000, reason="nominal")  # cannot happen on 1b
    cleared.assert_called_once_with(node.hass, node, OpenHVACIssue.POWER_SUPPLY_FAULT)

    with patch(f"{NODE_EVENTS}.async_raise_node_issue") as raised:
        await _event(mock_hass, "power_fault_triggered", dip_mv=900, supply_mv=4100, reason="undervoltage")
    raised.assert_called_once()
    assert raised.call_args.args[2] == OpenHVACIssue.POWER_SUPPLY_FAULT
    assert raised.call_args.kwargs["placeholders"]["supply_mv"] == "4100"
    assert node.effective_telemetry["power_fault"] is True
    with patch(f"{NODE_EVENTS}.async_clear_node_issue") as cleared:
        await _event(mock_hass, "power_fault_cleared", dip_mv=0, supply_mv=5000, reason="nominal")
    cleared.assert_called_once()
    assert node.effective_telemetry["power_fault"] is False
    await node.async_teardown()


@pytest.mark.asyncio
async def test_row16_every_rollback_raises_the_alert_whatever_its_count(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    spy = _fire_spy(mock_hass)
    base = {"failed_slot": "ota_1", "failed_ver": "v2.0.0", "reverted_slot": "ota_0", "reason": "reset_during_trial"}
    # 1, 2, then 1 again: the count restarts after a power cut, whether or not HA heard of that boot.
    for index, count in enumerate(("1", 2, "1"), start=1):
        await _event(mock_hass, "device_boot", **boot(boot_id=f"B{index}", reset_reason="Software Reboot"))
        await _event(mock_hass, "ota_rollback", **base, rollback_count=count)
        assert node.has_rollback_alert is True and node.rollback_alert["boot_id"] == f"B{index}"
        assert len(_fired(spy, EVENT_FIRMWARE_ROLLED_BACK)) == index
        await node.async_clear_rollback_alert()
    await node.async_teardown()


# --------------------------------------------------------------------------- the rollback the telemetry reports


ROLLED_BACK_SLICE = {"flash_status": "rolled_back", "running_slot": "ota_0", "failed_ver": "v2.0.0",
                     "fail_reason": "reset_during_trial"}


@pytest.mark.asyncio
async def test_a_dismissed_rollback_stays_dismissed_for_the_rest_of_its_boot(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    await _event(mock_hass, "device_boot", **boot(boot_id="R", flash_status="rolled_back"))
    await _event(mock_hass, "ota_rollback", failed_ver="v2.0.0", reverted_slot="ota_0", reason="reset_during_trial")
    await node.async_clear_rollback_alert()
    await _event(mock_hass, "device_boot", **boot(boot_id="R", flash_status="rolled_back"))  # reconnect
    node.handle_telemetry_event(dict(ROLLED_BACK_SLICE))
    await asyncio.sleep(0.01)
    assert node.has_rollback_alert is False

    # After an HA restart the stored snapshot reports the same boot: still dismissed.
    second = type(node)(node.hass, node.entry)
    second.hydrate_metadata({
        "boot": dict(node.inventory.boot),
        "rollback_alert": dict(node.rollback_alert),
        "last_telemetry": {**ROLLED_BACK_SLICE, "boot_id": "R"},
    })
    await asyncio.sleep(0.01)
    assert second.has_rollback_alert is False
    await node.async_teardown()


@pytest.mark.asyncio
async def test_an_alert_dismissed_in_an_earlier_boot_does_not_hide_a_reported_rollback(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    node.inventory.rollback_alert = {"active": False, "boot_id": "OLD"}
    await _event(mock_hass, "device_boot", **boot(boot_id="NEW", flash_status="rolled_back"))
    node.handle_telemetry_event(dict(ROLLED_BACK_SLICE))
    await asyncio.sleep(0.01)
    assert node.has_rollback_alert is True and node.rollback_alert["boot_id"] == "NEW"
    await node.async_teardown()


@pytest.mark.asyncio
async def test_a_stored_active_alert_without_a_boot_id_survives_an_ha_restart(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    stored = {"active": True, "reverted_slot": "ota_0", "attempted_version": "v2.0.0",
              "reason": "reset_during_trial", "rollback_count": 1}
    with patch("custom_components.linkerlabs.core.node.async_raise_node_issue") as raised:
        quiet.hydrate_metadata({"rollback_alert": dict(stored)})
    assert quiet.has_rollback_alert is True
    assert raised.call_args.args[2] == OpenHVACIssue.OTA_ROLLBACK
    await quiet.async_setup()
    await quiet.async_clear_rollback_alert()
    await _event(mock_hass, "ota_rollback", failed_ver="v2.0.0", reverted_slot="ota_0",
                 reason="reset_during_trial", rollback_count=1)  # the identical payload of a new rollback
    assert quiet.has_rollback_alert is True
    await quiet.async_teardown()


# --------------------------------------------------------------------------- safe recovery across boots


ENTERED = {"slot": "ota_0", "unstable_boots": "3", "reset_reason": "Software Crash (Panic)", "bus_suppressed": "true"}


def _health_codes(node: Any) -> set[str]:
    return {str(r["code"]) for r in node.to_dict()["health_reasons"]}


@pytest.mark.asyncio
async def test_a_new_boot_ends_the_safe_recovery_of_the_previous_one(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    await _event(mock_hass, "device_boot", **boot(boot_id="CRASHED"))
    await _event(mock_hass, "safe_recovery_entered", **ENTERED)
    assert "safe_recovery" in _health_codes(node)

    with patch(f"{NODE_BOOT}.async_clear_node_issue") as cleared:
        await _event(mock_hass, "device_boot", **boot(boot_id="CRASHED"))  # reconnect of the same boot
        assert OpenHVACIssue.SAFE_RECOVERY not in {c.args[2] for c in cleared.call_args_list}
        assert node.effective_telemetry["safe_recovery"] is True
        assert node.effective_telemetry["unstable_boots"] == "3"
        assert "safe_recovery" in _health_codes(node)

        await _event(mock_hass, "device_boot", **boot(boot_id="RESCUED"))  # OTA rescue: no `safe_recovery_cleared`
        assert OpenHVACIssue.SAFE_RECOVERY in {c.args[2] for c in cleared.call_args_list}
    assert "safe_recovery" not in node.effective_telemetry and "unstable_boots" not in node.effective_telemetry
    assert "safe_recovery" not in _health_codes(node)
    await node.async_teardown()


@pytest.mark.asyncio
async def test_a_new_boot_still_in_safe_recovery_is_flagged_again(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    await _event(mock_hass, "device_boot", **boot(boot_id="ONE"))
    await _event(mock_hass, "safe_recovery_entered", **ENTERED)
    with patch(f"{NODE_EVENTS}.async_raise_node_issue") as raised:
        await _event(mock_hass, "device_boot", **boot(boot_id="TWO"))
        await _event(mock_hass, "safe_recovery_entered", **{**ENTERED, "unstable_boots": "4"})  # after `device_boot`
    assert raised.call_args.args[2] == OpenHVACIssue.SAFE_RECOVERY
    assert node.effective_telemetry["unstable_boots"] == "4"
    assert "safe_recovery" in _health_codes(node)
    await node.async_teardown()


# --------------------------------------------------------------------------- refusals and OTA errors


@pytest.mark.asyncio
async def test_a_failed_image_check_ends_a_revert_with_its_reason_never_board_unreachable(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    spy = _fire_spy(mock_hass)
    await _event(mock_hass, "device_boot", **boot(boot_id="A"))
    assert node.previous_firmware.can_revert is True  # type: ignore[union-attr]
    node.telemetry.rpc.resolve_esphome_service_name = MagicMock(return_value="openhvac_rollback_boot_slot")
    node.hass.services.async_call = AsyncMock()

    task = asyncio.ensure_future(node.async_rollback())
    await asyncio.sleep(0.05)  # waiting for the reboot
    await _event(mock_hass, "ota_slot_swap_initiated", from_slot="ota_1", target_slot="ota_0", target_version="v1.0.0")
    await _event(mock_hass, "slot_swap_refused", reason="image_verify_failed")
    assert await asyncio.wait_for(task, timeout=3) is False

    failure = node.failures.get(ProcessKind.ACTION)
    assert failure is not None and failure.code is FailureCode.IMAGE_VERIFY_FAILED
    assert failure.code is not FailureCode.BOARD_UNREACHABLE
    assert node.previous_firmware.status is PrevSlotStatus.INVALID and node.previous_firmware.can_revert is False  # type: ignore[union-attr]
    assert _fired(spy, "linkerlabs_slot_swap_refused")[0]["reason"] == "image_verify_failed"
    await node.async_teardown()


@pytest.mark.asyncio
async def test_ota_failed_from_any_client_is_shown_with_stage_reason_and_progress(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    await _event(mock_hass, "ota_failed", stage="write", reason="flash_write", progress_pct="42")
    failure = node.failures.get(ProcessKind.OTA)
    assert failure is not None and failure.code is FailureCode.BOARD_OTA_ERROR
    assert (failure.stage, failure.reason, failure.progress) == ("write", "flash_write", 42.0)
    wire = node.failures.as_dict()["ota"]
    assert wire["reason"] == "flash_write" and wire["code"] == "board_ota_error"

    await _event(mock_hass, "ota_failed", stage="auth", reason="auth_invalid")  # no progress_pct: none was received
    assert node.failures.get(ProcessKind.OTA).progress is None  # type: ignore[union-attr]
    await node.async_teardown()


@pytest.mark.asyncio
async def test_the_boards_own_ota_error_beats_the_generic_socket_error_of_an_ha_install(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()

    async def work() -> bool:
        await _event(mock_hass, "ota_failed", stage="verify", reason="md5_mismatch", progress_pct=99)
        raise ProcessFailureError("socket closed", FailureCode.CONNECTION_LOST)

    from homeassistant.helpers.update_coordinator import UpdateFailed

    with pytest.raises(UpdateFailed):
        await node.ota._run_flash("OTA update", work)
    failure = node.failures.get(ProcessKind.OTA)
    assert failure is not None and failure.code is FailureCode.BOARD_OTA_ERROR
    assert failure.reason == "md5_mismatch" and failure.stage == "verify"
    assert "socket closed" in failure.detail
    await node.async_teardown()


@pytest.mark.asyncio
async def test_ota_rejected_is_shown_as_the_end_of_the_attempt(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    await _event(mock_hass, "ota_rejected", reason="no_descriptor", found_brand="", running_brand="mitsubishi",
                 after_reboot="false")
    failure = node.failures.get(ProcessKind.OTA)
    assert failure is not None and failure.code is FailureCode.IMAGE_REJECTED and failure.reason == "no_descriptor"
    await node.async_teardown()


@pytest.mark.asyncio
async def test_a_repeated_bus_status_raises_the_repair_issue_only_once_per_transition(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    with patch(f"{NODE_EVENTS}.async_raise_node_issue") as raised, patch(f"{NODE_EVENTS}.async_clear_node_issue") as cleared:
        for prev, status in (("synced", "cable_disconnected"), ("cable_disconnected", "cable_disconnected"),
                             ("cable_disconnected", "synced"), ("synced", "synced")):
            await _event(mock_hass, "bus_status_changed", status=status, previous=prev, hvac_online=True)
    assert raised.call_count == 1 and cleared.call_count == 1
    await node.async_teardown()


@pytest.mark.asyncio
async def test_no_boot_event_after_the_grace_period_falls_back_to_reading_the_boot_slices_once(node: Any) -> None:  # noqa: F811
    """The event can be lost (sent before HA's listener existed): only then are the slices read, and only once."""
    t = node.telemetry
    t.async_request_advanced_telemetry = AsyncMock(return_value={"brand": "mitsubishi"})
    await t._async_retry_baseline()  # within the grace period: nothing
    assert t.async_request_advanced_telemetry.await_count == 0
    t._baseline_attempt_at = 0.0
    await t._async_retry_baseline()
    assert {TelemetrySubpath.STATIC, TelemetrySubpath.OTA, TelemetrySubpath.HISTORY} <= _asked(node)
    count = t.async_request_advanced_telemetry.await_count
    await t._async_retry_baseline()
    assert t.async_request_advanced_telemetry.await_count == count  # the answered static read ended the fallback


@pytest.mark.asyncio
async def test_row17_an_orphaned_rebooting_state_ends_with_the_next_boot_or_a_refused_swap(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    """Final validation audit 2026-11-30: `action_state: rebooting` / `health: maintenance` stayed on an online, committed node
    (the swap was started outside HA's own rollback flow, so nothing ever ended the state)."""
    node = quiet
    await node.async_setup()
    await _event(mock_hass, "device_boot", **boot(boot_id="A"))
    await _event(mock_hass, "ota_slot_swap_initiated", target_slot="ota_0", target_version="0.1.0-alpha.1")
    assert node.action_state.value == "rebooting" and node.action_in_progress  # the board said so; HA is not running the action itself
    await _event(mock_hass, "device_boot", **boot(boot_id="A"))  # HA reconnect inside the same boot: not a new boot, the state stays
    assert node.action_state.value == "rebooting"
    await _event(mock_hass, "device_boot", **boot(boot_id="B"))  # the board really rebooted
    assert node.action_state.value == "idle" and not node.action_in_progress

    await _event(mock_hass, "ota_slot_swap_initiated", target_slot="ota_0", target_version="0.1.0-alpha.1")
    assert node.action_state.value == "rebooting"
    await _event(mock_hass, "slot_swap_refused", reason="image_verify_failed")  # the swap did not happen
    assert node.action_state.value == "idle"
    await node.async_teardown()


@pytest.mark.asyncio
async def test_row17b_an_action_that_ha_runs_itself_is_not_reset_by_a_boot(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    await _event(mock_hass, "device_boot", **boot(boot_id="A"))
    await node.actions._action_lock.acquire()  # an HA-driven rollback is waiting for the board
    try:
        node.actions.handle_slot_swap_initiated("ota_0", "0.1.0-alpha.1")
        await _event(mock_hass, "device_boot", **boot(boot_id="B"))
        assert node.action_state.value == "rebooting"  # the flow ends its own state
    finally:
        node.actions._action_lock.release()
    await node.async_teardown()


# --------------------------------------------------------------------------- safe recovery with the HVAC library off

DISABLED = {**ENTERED, "hvac_disabled": "true"}


def _safe_recovery_reason(node: Any) -> dict[str, Any]:
    return next(r for r in node.to_dict()["health_reasons"] if r["code"] == "safe_recovery")


@pytest.mark.asyncio
async def test_safe_recovery_with_the_hvac_library_off_is_raised_as_an_error(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    """The air conditioner is then not controlled at all: an error in Repairs and a fault in the panel, not a pause."""
    node = quiet
    await node.async_setup()
    await _event(mock_hass, "device_boot", **boot(boot_id="CRASHED"))
    with patch(f"{NODE_EVENTS}.async_raise_node_issue") as raised:
        await _event(mock_hass, "safe_recovery_entered", **DISABLED)
    (call,) = raised.call_args_list
    assert call.args[2] == OpenHVACIssue.HVAC_DISABLED
    assert call.kwargs["severity"] == IssueSeverity.ERROR
    assert node.effective_telemetry["hvac_disabled"] is True
    reason = _safe_recovery_reason(node)
    assert reason["severity"] == "fault" and reason["params"]["hvac_disabled"] is True
    assert node.activity.entries()[-1]["event"] == "safe_recovery_entered"
    await node.async_teardown()


@pytest.mark.asyncio
async def test_safe_recovery_without_the_flag_stays_the_old_warning(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    """Firmware before the fail-safe change does not send `hvac_disabled`: the bus is isolated and the library runs on."""
    node = quiet
    await node.async_setup()
    await _event(mock_hass, "device_boot", **boot(boot_id="CRASHED"))
    with patch(f"{NODE_EVENTS}.async_raise_node_issue") as raised:
        await _event(mock_hass, "safe_recovery_entered", **ENTERED)
    assert raised.call_args.args[2] == OpenHVACIssue.SAFE_RECOVERY
    assert raised.call_args.kwargs["severity"] == IssueSeverity.WARNING
    assert _safe_recovery_reason(node)["severity"] == "warn"
    await node.async_teardown()


@pytest.mark.asyncio
async def test_a_new_boot_ends_the_hvac_disabled_notice_and_the_state(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    await _event(mock_hass, "device_boot", **boot(boot_id="CRASHED"))
    await _event(mock_hass, "safe_recovery_entered", **DISABLED)
    with patch(f"{NODE_BOOT}.async_clear_node_issue") as cleared:
        await _event(mock_hass, "device_boot", **boot(boot_id="CRASHED"))  # same boot reconnecting: still disabled
        assert OpenHVACIssue.HVAC_DISABLED not in {c.args[2] for c in cleared.call_args_list}
        await _event(mock_hass, "device_boot", **boot(boot_id="RESTARTED"))  # the requested restart
        assert OpenHVACIssue.HVAC_DISABLED in {c.args[2] for c in cleared.call_args_list}
    assert "hvac_disabled" not in node.effective_telemetry
    assert "safe_recovery" not in _health_codes(node)
    await node.async_teardown()
