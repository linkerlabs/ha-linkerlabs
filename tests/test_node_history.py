# ruff: noqa: F811  (the shared fixtures are imported, then used by name as test arguments)
"""Firmware history: the `PreviousFirmware` view and the firmware_changed / recipe_cleared handling."""

from __future__ import annotations

import asyncio
from typing import Any
from unittest.mock import AsyncMock, MagicMock, patch

import pytest

from custom_components.linkerlabs.const import EVENT_FIRMWARE_CHANGED, EVENT_RECIPE_CLEARED
from custom_components.linkerlabs.core.firmware_log import describe_event
from custom_components.linkerlabs.core.node_history import (
    FirmwareChangeKind,
    PreviousFirmware,
    PrevSlotStatus,
)
from custom_components.linkerlabs.core.telemetry_pipeline import (
    TelemetrySubpath,
    get_slice_ttl,
    validate_telemetry_subpath,
)
from tests.test_event_driven import event_bus, mock_hass, node  # noqa: F401  (fixtures)

HISTORY = {
    "prev_slot": "ota_1",
    "prev_status": "bootable",
    "prev_brand": "Hisense",
    "prev_version": "0.3.1",
    "prev_commit": "abc1234",
    "prev_sha": "0123456789abcdef",
    "prev_built": 1_790_000_000,
    "prev_official": True,
    "last_change": "brand_switch",
    "changed_from_brand": "hisense",
    "changed_from_version": "0.3.1",
    "changed_from_commit": "abc1234",
    "changed_from_sha": "0123456789abcdef",
    "recipe_cleared": False,
}


def test_history_is_a_known_subpath() -> None:
    assert validate_telemetry_subpath("history") is TelemetrySubpath.HISTORY
    assert get_slice_ttl(TelemetrySubpath.HISTORY) == float("inf")


def test_absent_without_history_slice() -> None:
    assert PreviousFirmware.from_telemetry({"brand": "mitsubishi"}) is None


def test_parses_full_slice() -> None:
    prev = PreviousFirmware.from_telemetry(HISTORY)
    assert prev is not None
    assert prev.status is PrevSlotStatus.BOOTABLE
    assert prev.brand == "hisense"
    assert prev.version == "v0.3.1"
    assert prev.last_change is FirmwareChangeKind.BRAND_SWITCH
    assert prev.can_revert is True
    assert prev.as_dict("mitsubishi")["revert_changes_brand"] is True
    assert prev.as_dict("hisense")["revert_changes_brand"] is False


def test_empty_slot_has_no_image_fields_and_cannot_revert() -> None:
    prev = PreviousFirmware.from_telemetry(
        {"prev_slot": "ota_0", "prev_status": "empty", "last_change": "first_install", "recipe_cleared": False}
    )
    assert prev is not None
    assert prev.brand is None and prev.version is None and prev.built is None
    assert prev.can_revert is False
    assert prev.as_dict("mitsubishi")["revert_changes_brand"] is None


@pytest.mark.parametrize("status", ["pending", "invalid", "condemned"])
def test_only_bootable_can_revert(status: str) -> None:
    prev = PreviousFirmware.from_telemetry({"prev_slot": "ota_1", "prev_status": status, "last_change": "none"})
    assert prev is not None and prev.can_revert is False


def test_unknown_values_are_not_guessed() -> None:
    prev = PreviousFirmware.from_telemetry({"prev_status": "weird", "last_change": "teleport", "prev_official": "yes"})
    assert prev is not None
    assert prev.status is None and prev.last_change is None and prev.official is None
    assert prev.can_revert is False


@pytest.mark.parametrize("kind", [k.value for k in FirmwareChangeKind])
def test_every_contract_kind_parses(kind: str) -> None:
    prev = PreviousFirmware.from_telemetry({"prev_status": "empty", "last_change": kind})
    assert prev is not None and prev.last_change == kind


@pytest.mark.asyncio
async def test_node_serializes_previous_firmware(node: Any) -> None:  # noqa: F811
    assert node.previous_firmware is None
    node.telemetry.advanced_telemetry.update(HISTORY)
    prev = node.previous_firmware
    assert prev is not None and prev.brand == "hisense"


@pytest.mark.asyncio
async def test_firmware_changed_refetches_boot_baseline(mock_hass: Any, node: Any) -> None:  # noqa: F811
    node.async_hydrate_telemetry = AsyncMock()  # setup hydration is not what this test is about
    await node.async_setup()
    node.telemetry.async_fetch_boot_baseline = AsyncMock(return_value={})
    node._events._fire_log_event = MagicMock()
    await mock_hass.bus.async_fire(
        "esphome.openhvac_event",
        {"mac": "A0:A3:B3:97:4B:30", "event": "firmware_changed", "kind": "brand_switch", "slot": "ota_1"},
    )
    await asyncio.sleep(0.01)
    node.telemetry.async_fetch_boot_baseline.assert_awaited_once()
    await node.async_teardown()


@pytest.mark.asyncio
async def test_recipe_cleared_refreshes_bus_and_history(mock_hass: Any, node: Any) -> None:  # noqa: F811
    await node.async_setup()
    node.telemetry.async_request_advanced_telemetry = AsyncMock(return_value={})
    node.telemetry.async_fetch_history = AsyncMock(return_value={})
    node._events._fire_log_event = MagicMock()
    await mock_hass.bus.async_fire(
        "esphome.openhvac_event",
        {"mac": "A0:A3:B3:97:4B:30", "event": "recipe_cleared", "brand": "mitsubishi", "reason": "brand_switch"},
    )
    await asyncio.sleep(0.01)
    subpaths = [c.kwargs["subpath"] for c in node.telemetry.async_request_advanced_telemetry.await_args_list]
    assert TelemetrySubpath.BUS in subpaths  # setup hydration may also have run; the handler's call must be there
    node.telemetry.async_fetch_history.assert_awaited()
    await node.async_teardown()


@pytest.mark.asyncio
async def test_brand_change_resets_target_and_refreshes_releases(node: Any) -> None:  # noqa: F811
    node.brand = "hisense"
    node.target_brand = "mitsubishi"  # a pending "change brand" request
    node.target_firmware_version = "v9.9.9"
    node.async_refresh_releases = AsyncMock()
    node._identity.sync_from_telemetry({"brand": "mitsubishi"})
    await asyncio.sleep(0.01)
    assert node.brand == "mitsubishi"
    assert node.target_brand == "mitsubishi"
    assert node.target_firmware_version is None
    node.async_refresh_releases.assert_awaited_once()


# --------------------------------------------------------------------------- logbook wording

@pytest.mark.parametrize(
    ("data", "text"),
    [
        ({"kind": "rollback", "from_version": "v0.4.0", "version": "v0.3.1"},
         "Firmware v0.4.0 failed its trial; rolled back to v0.3.1"),
        ({"kind": "revert", "from_brand": "hisense", "from_version": "v0.3.1", "brand": "mitsubishi", "version": "v0.4.0"},
         "Reverted from Hisense v0.3.1 to Mitsubishi v0.4.0"),
        ({"kind": "first_install", "version": "v0.4.0"}, "Firmware v0.4.0 installed"),
        ({"kind": "brand_switch", "from_brand": "hisense", "brand": "mitsubishi"},
         "AC brand changed from Hisense to Mitsubishi"),
        ({"kind": "update", "from_version": "v0.3.1", "version": "v0.4.0"}, "Updated from v0.3.1 to v0.4.0"),
        ({"kind": "downgrade", "from_version": "v0.4.0", "version": "v0.3.1"}, "Downgraded from v0.4.0 to v0.3.1"),
        ({"kind": "rebuild", "version": "v0.4.0", "from_commit": "aaa", "commit": "bbb"},
         "Rebuilt v0.4.0 (aaa → bbb)"),
    ],
)
def test_logbook_text_per_kind(data: dict[str, Any], text: str) -> None:
    assert describe_event(EVENT_FIRMWARE_CHANGED, data) == text


def test_logbook_text_leaves_out_what_the_board_did_not_report() -> None:
    assert describe_event(EVENT_FIRMWARE_CHANGED, {"kind": "brand_switch", "from_brand": "hisense"}) == "AC brand changed"
    assert describe_event(EVENT_FIRMWARE_CHANGED, {"kind": "update"}) == "Updated"
    assert describe_event(EVENT_FIRMWARE_CHANGED, {"kind": "revert"}) == "Reverted to the previous firmware"
    assert describe_event(EVENT_FIRMWARE_CHANGED, {"kind": "none"}) is None
    assert describe_event(EVENT_FIRMWARE_CHANGED, {}) is None


def test_logbook_text_for_recipe_cleared() -> None:
    assert "recipe" in (describe_event(EVENT_RECIPE_CLEARED, {}) or "")


@pytest.mark.asyncio
async def test_firmware_changed_logs_what_the_board_confirmed(mock_hass: Any, node: Any) -> None:  # noqa: F811
    await node.async_setup()
    node.brand, node.installed_version = "mitsubishi", "v0.4.0"
    node.telemetry.async_fetch_boot_baseline = AsyncMock(return_value={"commit": "bbb"})
    fired = MagicMock()
    with patch.object(mock_hass.bus, "async_fire", fired):
        node._events._on_bus_event(
            MagicMock(data={"mac": "A0:A3:B3:97:4B:30", "event": "firmware_changed", "kind": "brand_switch",
                            "slot": "ota_1", "from_brand": "hisense", "from_version": "v0.3.1"})
        )
        await asyncio.sleep(0.05)
    event_type, payload = fired.call_args.args
    assert event_type == EVENT_FIRMWARE_CHANGED
    assert payload["brand"] == "mitsubishi" and payload["from_brand"] == "hisense" and payload["commit"] == "bbb"
    await node.async_teardown()


@pytest.mark.asyncio
async def test_firmware_changed_without_fresh_telemetry_omits_current_firmware(mock_hass: Any, node: Any) -> None:  # noqa: F811
    await node.async_setup()
    node.telemetry.async_fetch_boot_baseline = AsyncMock(return_value={"_cached": True})
    fired = MagicMock()
    with patch.object(mock_hass.bus, "async_fire", fired):
        node._events._on_bus_event(
            MagicMock(data={"mac": "A0:A3:B3:97:4B:30", "event": "firmware_changed", "kind": "update"})
        )
        await asyncio.sleep(0.05)
    payload = fired.call_args.args[1]
    assert "brand" not in payload and "version" not in payload
    await node.async_teardown()
