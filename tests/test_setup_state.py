# ruff: noqa: F811  (the shared fixtures are imported, then used by name as test arguments)
"""Setup state (contract v3, firmware WP-SETUP-1): the vocabulary, `device_boot.setup_state` and `setup_state_changed`."""

from __future__ import annotations

from typing import Any
from unittest.mock import AsyncMock, MagicMock

import pytest

from custom_components.linkerlabs import const
from custom_components.linkerlabs.core.node_boot import boot_to_telemetry
from custom_components.linkerlabs.core.node_events import PRIORITY_LIFECYCLE_EVENTS
from custom_components.linkerlabs.core.setup_state import (
    SetupSource,
    SetupState,
    parse_setup_change,
    parse_setup_state,
    setup_due,
)
from custom_components.linkerlabs.core.telemetry_pipeline import (
    SLICE_CONDITIONAL_KEYS,
    TelemetrySubpath,
)
from tests.contract_samples import boot, load_contract
from tests.test_event_driven import event_bus, mock_hass, node  # noqa: F401  (fixtures)
from tests.test_trial_awareness import _event


def _change(**overrides: str) -> dict[str, str]:
    return {"state": "configured", "source": "complete", "changed": "true", "persisted": "true", **overrides}


def test_the_service_names_and_the_vocabulary_are_the_contracts() -> None:
    contract = load_contract()
    assert const.SERVICE_SUFFIX_COMPLETE_SETUP in contract["services"]
    assert const.SERVICE_SUFFIX_FACTORY_RESET in contract["services"]
    assert set(contract["services"]["factory_reset"]["variables"]) == {"confirm", "scope"}
    event = contract["events"]["types"]["setup_state_changed"]
    assert {s.value for s in SetupState} == set(event["values"]["state"])
    assert {s.value for s in SetupSource} == set(event["values"]["source"])
    assert set(event["keys"]) == {"state", "source", "changed", "persisted"}


def test_the_nvs_statistics_are_conditional_system_keys_of_the_contract() -> None:
    system = load_contract()["telemetry"]["system"]
    nvs = {"nvs_used", "nvs_free", "nvs_total", "nvs_ns"}
    assert nvs <= set(system["keys"]) and nvs <= set(system["conditional"])
    assert nvs <= SLICE_CONDITIONAL_KEYS[TelemetrySubpath.SYSTEM]


def test_a_setup_state_outside_the_contract_is_not_guessed_at() -> None:
    assert parse_setup_state(" Virgin ") is SetupState.VIRGIN
    assert parse_setup_state("configured") is SetupState.CONFIGURED
    assert parse_setup_state("done") is None and parse_setup_state(None) is None
    assert boot_to_telemetry({"setup_state": "done"}) == {}
    assert boot_to_telemetry({"setup_state": "virgin"}) == {"setup_state": "virgin"}


def test_a_change_event_is_typed_from_its_string_values() -> None:
    change = parse_setup_change(_change(state="virgin", source="reset_setup", persisted="false"))
    assert change is not None
    assert (change.state, change.source, change.changed, change.persisted) == (
        SetupState.VIRGIN,
        SetupSource.RESET_SETUP,
        True,
        False,
    )
    for bad in (_change(state="x"), _change(source="x"), _change(changed="maybe"), {"state": "virgin"}):
        assert parse_setup_change(bad) is None


def test_the_change_event_is_a_priority_lifecycle_event() -> None:
    assert "setup_state_changed" in PRIORITY_LIFECYCLE_EVENTS


@pytest.fixture
def quiet(node: Any) -> Any:  # noqa: F811
    node.telemetry.async_request_advanced_telemetry = AsyncMock(return_value={})
    return node


@pytest.mark.asyncio
async def test_device_boot_states_the_setup_bit_and_the_event_follows_it(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    await _event(mock_hass, "device_boot", **boot(setup_state="virgin"))
    assert node.telemetry.advanced_telemetry["setup_state"] == "virgin"

    await _event(mock_hass, "setup_state_changed", **_change())
    assert node.telemetry.advanced_telemetry["setup_state"] == "configured"

    # A failed write leaves the board virgin: the event says so and the state follows it.
    await _event(mock_hass, "setup_state_changed", **_change(state="virgin", changed="false", persisted="false"))
    assert node.telemetry.advanced_telemetry["setup_state"] == "virgin"

    # An event outside the contract changes nothing.
    await _event(mock_hass, "setup_state_changed", **_change(state="bogus"))
    assert node.telemetry.advanced_telemetry["setup_state"] == "virgin"
    await node.async_teardown()


@pytest.mark.asyncio
async def test_a_boot_without_the_key_replaces_the_state_it_does_not_keep_a_stale_bit(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    await _event(mock_hass, "device_boot", **boot(setup_state="virgin", boot_id="one"))
    await _event(mock_hass, "device_boot", **boot(setup_state=None, boot_id="two"))
    assert "setup_state" not in node.telemetry.advanced_telemetry
    await node.async_teardown()


def test_setup_is_due_only_for_a_virgin_board_on_a_committed_brand_switch() -> None:
    assert setup_due(SetupState.VIRGIN, "brand_switch", False) is True
    assert setup_due(SetupState.VIRGIN, "brand_switch", True) is False
    assert setup_due(SetupState.VIRGIN, "rollback", False) is False
    assert setup_due(SetupState.VIRGIN, "none", False) is False
    assert setup_due(SetupState.CONFIGURED, "brand_switch", False) is False
    assert setup_due(None, "brand_switch", False) is False


@pytest.mark.asyncio
async def test_every_device_boot_and_the_seal_evaluate_the_setup(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    node.setup.evaluate = MagicMock()
    await _event(mock_hass, "device_boot", **boot(setup_state="virgin", kind="brand_switch", trial_active=True))
    assert node.setup.evaluate.call_count == 1
    await _event(mock_hass, "device_boot", **boot(setup_state="virgin", kind="brand_switch", trial_active=True))
    assert node.setup.evaluate.call_count == 2  # a reconnect of the same boot (HA restart) is evaluated too
    await _event(mock_hass, "flash_stability_sealed", slot="ota_1", reason="probation_passed")
    assert node.setup.evaluate.call_count == 3
    await node.async_teardown()


@pytest.mark.asyncio
async def test_the_handled_boot_survives_a_restart_through_the_persisted_boot_record(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    await _event(mock_hass, "device_boot", **boot(boot_id="one"))
    node.boot.mark_setup_handled("one")
    assert node.inventory.boot["setup_handled"] == "one"
    assert node.inventory.boot["boot_id"] == "one"
    reloaded = type(node)(node.hass, node.entry)
    reloaded.hydrate_metadata({"boot": dict(node.inventory.boot)})
    assert reloaded.boot.setup_handled_boot == "one"
    await node.async_teardown()


@pytest.mark.asyncio
async def test_the_change_event_reaches_the_setup_engine(mock_hass: Any, quiet: Any) -> None:  # noqa: F811
    node = quiet
    await node.async_setup()
    node.setup.on_change = MagicMock()
    await _event(mock_hass, "setup_state_changed", **_change())
    node.setup.on_change.assert_called_once()
    assert node.setup.on_change.call_args.args[0].source is SetupSource.COMPLETE
    await node.async_teardown()
