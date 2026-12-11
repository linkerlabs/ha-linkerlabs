"""Behaviour that only a real Home Assistant can confirm: registries, config entries, timers, Repairs."""

from __future__ import annotations

from unittest.mock import patch

from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.helpers import device_registry as dr, issue_registry as ir
from homeassistant.setup import async_setup_component

from custom_components.linkerlabs.const import DOMAIN
from custom_components.linkerlabs.core.registry_events import async_registry_events

from .conftest import MAC, OTHER_MAC, add_board, add_companion, advance


async def _start(hass: HomeAssistant, *_entries) -> None:
    """Set the integration up: Home Assistant then sets up every entry of the domain that was added before."""
    assert await async_setup_component(hass, DOMAIN, {})
    await hass.async_block_till_done()


# ------------------------------------------------------------------ a board on the ESPHome device


async def test_a_board_loads_and_never_renames_the_esphome_device(hass: HomeAssistant, quiet_node) -> None:
    ours, esphome, device = await add_board(hass)
    await _start(hass, await add_companion(hass), ours)

    assert ours.state is ConfigEntryState.LOADED
    after = dr.async_get(hass).async_get(device.id)
    assert after.name == "Hisense - OpenHVAC"  # ESPHome's name stays ESPHome's
    assert after.config_entry_id == esphome.entry_id  # one owner: ESPHome
    assert after.serial_number and after.configuration_url  # what we do set, once
    assert hass.config_entries.async_get_entry(esphome.entry_id).title.startswith("openhvac-")  # entry title untouched


async def test_two_boards_load_side_by_side(hass: HomeAssistant, quiet_node) -> None:
    a, _, _ = await add_board(hass, MAC)
    b, _, _ = await add_board(hass, OTHER_MAC)
    await _start(hass, await add_companion(hass), a, b)
    assert {a.state, b.state} == {ConfigEntryState.LOADED}
    hub = hass.data[DOMAIN]
    assert hub.get_node(MAC).entry_id == a.entry_id
    assert hub.get_node(OTHER_MAC).entry_id == b.entry_id
    assert hub.get_node("92c2d4") is None  # no guessing by the tail


async def test_unloading_a_board_leaves_the_esphome_device_alone(hass: HomeAssistant, quiet_node) -> None:
    ours, _, device = await add_board(hass)
    await _start(hass, await add_companion(hass), ours)
    assert await hass.config_entries.async_unload(ours.entry_id)
    await hass.async_block_till_done()
    assert ours.state is ConfigEntryState.NOT_LOADED
    assert dr.async_get(hass).async_get(device.id) is not None
    assert hass.data[DOMAIN].get_node(ours.entry_id) is None


# ------------------------------------------------------------------ the board leaves with its ESPHome entry


async def test_removing_the_esphome_entry_removes_ours_after_the_settle_delay(hass: HomeAssistant, quiet_node) -> None:
    ours, esphome, _ = await add_board(hass)
    await _start(hass, await add_companion(hass), ours)
    await advance(hass, 6)  # the start-up check: nothing to remove
    assert hass.config_entries.async_get_entry(ours.entry_id) is not None

    await hass.config_entries.async_remove(esphome.entry_id)
    await hass.async_block_till_done()
    assert hass.config_entries.async_get_entry(ours.entry_id) is not None  # not at once: HA is still clearing devices

    await advance(hass, 6)
    assert hass.config_entries.async_get_entry(ours.entry_id) is None
    assert hass.data[DOMAIN].get_node(ours.entry_id) is None


async def test_a_hand_added_board_without_pairing_is_never_auto_removed(hass: HomeAssistant, quiet_node) -> None:
    ours, _, _ = await add_board(hass, with_esphome=False)
    await _start(hass, await add_companion(hass), ours)
    await advance(hass, 6)
    assert hass.config_entries.async_get_entry(ours.entry_id) is not None


# ------------------------------------------------------------------ one registry listener


async def test_the_integration_uses_one_device_registry_dispatcher(hass: HomeAssistant, quiet_node) -> None:
    a, _, _ = await add_board(hass, MAC)
    b, _, _ = await add_board(hass, OTHER_MAC)
    await _start(hass, await add_companion(hass), a, b)
    dispatcher = async_registry_events(hass)
    assert dispatcher.subscribers >= 4  # hub, discovery, orphan watch, one per board: all behind one bus listener
    assert dispatcher is async_registry_events(hass)

    seen: list[str] = []
    unsub = dispatcher.subscribe(lambda event: seen.append(event.data["action"]), ("update",))
    dev = dr.async_get(hass)
    (device,) = dev.async_get_devices(connections={(dr.CONNECTION_NETWORK_MAC, MAC)})
    dev.async_update_device(device.id, name_by_user="Attic")
    await hass.async_block_till_done()
    unsub()
    assert seen == ["update"]


# ------------------------------------------------------------------ a board that fails to start


async def test_a_board_that_fails_to_start_raises_a_repairs_issue_and_stays_loaded(hass: HomeAssistant) -> None:
    ours, _, _ = await add_board(hass)
    with patch(
        "custom_components.linkerlabs.core.node.OpenHVACNodeController.async_setup",
        side_effect=TimeoutError("board did not answer"),
    ):
        await _start(hass, await add_companion(hass), ours)

    assert ours.state is ConfigEntryState.LOADED
    issues = [i for i in ir.async_get(hass).issues.values() if i.domain == DOMAIN]
    assert [i.translation_key for i in issues] == ["node_setup_failed"]
    assert issues[0].translation_placeholders["error"] == "TimeoutError"


async def test_a_bug_while_starting_fails_the_entry_and_leaves_no_card(hass: HomeAssistant) -> None:
    ours, _, _ = await add_board(hass)
    with patch(
        "custom_components.linkerlabs.core.node.OpenHVACNodeController.async_setup",
        side_effect=AttributeError("typo"),
    ):
        await _start(hass, await add_companion(hass), ours)
    assert ours.state is ConfigEntryState.SETUP_ERROR
    assert hass.data[DOMAIN].get_node(ours.entry_id) is None


# ------------------------------------------------------------------ options


async def test_changing_options_reloads_the_entry_exactly_once(hass: HomeAssistant, quiet_node) -> None:
    """`OptionsFlowWithReload` reloads on finish; our own update listener used to reload a second time."""
    ours, _, _ = await add_board(hass)
    await _start(hass, await add_companion(hass), ours)

    from custom_components.linkerlabs import async_setup_entry as real_setup

    loads = 0

    async def counting_setup(h, e):
        nonlocal loads
        loads += 1
        return await real_setup(h, e)

    flow = await hass.config_entries.options.async_init(ours.entry_id)
    assert flow["type"] is FlowResultType.FORM
    with patch("custom_components.linkerlabs.async_setup_entry", counting_setup):
        done = await hass.config_entries.options.async_configure(
            flow["flow_id"], {"target_brand": "mitsubishi", "firmware_version": "v1.0.0", "max_focused_nodes": 2}
        )
        await hass.async_block_till_done()
    assert done["type"] is FlowResultType.CREATE_ENTRY
    assert ours.options["max_focused_nodes"] == 2
    assert loads == 1
    assert ours.state is ConfigEntryState.LOADED


# ------------------------------------------------------------------ Safe Recovery with the HVAC library off


async def test_hvac_disabled_is_an_error_in_repairs_and_ends_with_the_restart(hass: HomeAssistant, quiet_node) -> None:
    """The air conditioner is not controlled: a real Repairs error (not a warning) that nothing clears but a restart."""
    ours, _, _ = await add_board(hass)
    await _start(hass, await add_companion(hass), ours)
    node = hass.data[DOMAIN].get_node(MAC)

    node._events._on_safe_recovery_entered(
        {"slot": "ota_0", "unstable_boots": "3", "reset_reason": "Software Crash (Panic)", "hvac_disabled": "true"}
    )
    await hass.async_block_till_done()
    issues = [i for i in ir.async_get(hass).issues.values() if i.domain == DOMAIN]
    assert [i.translation_key for i in issues] == ["hvac_disabled"]
    assert issues[0].severity is ir.IssueSeverity.ERROR
    assert issues[0].is_fixable is False

    node._events.reconcile_safe_recovery({"unstable_boots": 3})  # still crashing: a count above zero never clears it
    assert [i.translation_key for i in ir.async_get(hass).issues.values() if i.domain == DOMAIN] == ["hvac_disabled"]

    node._events.reconcile_safe_recovery({"unstable_boots": 0})  # the restarted board reports a clean count
    await hass.async_block_till_done()
    assert [i for i in ir.async_get(hass).issues.values() if i.domain == DOMAIN] == []


# ------------------------------------------------------------------ rename


async def test_the_users_name_sticks_when_esphome_rewrites_its_own_name(hass: HomeAssistant, quiet_node) -> None:
    """The reason rename uses `name_by_user`: ESPHome puts the firmware's name back on every connect, but never this one."""
    from custom_components.linkerlabs.core.device_registry import async_set_user_name

    ours, esphome, device = await add_board(hass)
    await _start(hass, await add_companion(hass), ours)

    assert async_set_user_name(hass, MAC, "  Attic AC ")
    registry = dr.async_get(hass)
    assert registry.async_get(device.id).name_by_user == "Attic AC"

    # what ESPHome does at the next connect
    registry.async_get_or_create(
        config_entry_id=esphome.entry_id,
        connections={(dr.CONNECTION_NETWORK_MAC, MAC)},
        identifiers={("esphome", MAC)},
        manufacturer="linkerlabs",
        model="openhvac",
        name="Hisense - OpenHVAC",
    )
    after = registry.async_get(device.id)
    assert after.name == "Hisense - OpenHVAC" and after.name_by_user == "Attic AC"

    # the panel's name follows, and a blank name hands the device back to the default
    assert hass.data[DOMAIN].get_node(MAC).to_dict()["name"] == "Attic AC"
    assert hass.data[DOMAIN].get_node(MAC).to_dict()["custom_name"] == "Attic AC"
    assert async_set_user_name(hass, MAC, "")
    assert registry.async_get(device.id).name_by_user is None
    assert hass.data[DOMAIN].get_node(MAC).to_dict()["custom_name"] is None


async def test_the_rename_command_needs_an_admin_and_changes_the_device(hass: HomeAssistant, hass_ws_client, quiet_node) -> None:
    ours, _, device = await add_board(hass)
    await _start(hass, await add_companion(hass), ours)

    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "linkerlabs/fleet/rename_node", "entry_id": ours.entry_id, "name": "Garage"})
    reply = await client.receive_json()
    assert reply["success"], reply
    assert dr.async_get(hass).async_get(device.id).name_by_user == "Garage"

    await client.send_json_auto_id({"type": "linkerlabs/fleet/rename_node", "entry_id": "no-such-entry", "name": "x"})
    assert not (await client.receive_json())["success"]


# ------------------------------------------------------------------ Configure on the companion entry


async def test_configure_on_the_companion_entry_points_at_the_panel_and_the_walkthrough(hass: HomeAssistant) -> None:
    hub = await add_companion(hass)
    await _start(hass, hub)

    flow = await hass.config_entries.options.async_init(hub.entry_id)
    assert flow["type"] is FlowResultType.FORM and flow["step_id"] == "hub"
    assert flow["description_placeholders"] == {"panel_url": "/openhvac", "add_url": "/openhvac?add=1"}

    done = await hass.config_entries.options.async_configure(flow["flow_id"], {})
    assert done["type"] is FlowResultType.ABORT and done["reason"] == "closed"
    assert hub.state is ConfigEntryState.LOADED  # closing changed nothing, so nothing reloaded
