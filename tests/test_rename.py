"""Rename: the user's own name for an adapter, written as Home Assistant's `name_by_user` (never an entity id)."""

from __future__ import annotations

from types import SimpleNamespace
from unittest.mock import AsyncMock, MagicMock

import pytest

from custom_components.linkerlabs.core import device_registry as devreg
from custom_components.linkerlabs.core.device_registry import MAX_USER_NAME_LEN, normalize_user_name
from custom_components.linkerlabs.core.display_name import device_display_name
from custom_components.linkerlabs.websocket.handlers import candidates

MAC = "88:f1:55:92:c2:d4"


@pytest.mark.parametrize(
    ("typed", "stored"),
    [
        ("Living room AC", "Living room AC"),
        ("  Attic  ", "Attic"),
        ("", None),
        ("   ", None),
        (None, None),
        ("Bad\x00\x07 name\n", "Bad name"),
        ("x" * 200, "x" * MAX_USER_NAME_LEN),
        ("Küche Klima ❄", "Küche Klima ❄"),
    ],
)
def test_the_typed_name_is_cleaned(typed, stored):
    assert normalize_user_name(typed) == stored


def _registry(monkeypatch, *, parent, standalone=None):
    dev_reg = MagicMock()
    dev_reg.async_get_devices.return_value = [standalone] if standalone else []
    monkeypatch.setattr(devreg.dr, "async_get", lambda _hass: dev_reg)
    monkeypatch.setattr(devreg, "async_get_parent_device", lambda _hass, _mac: parent)
    return dev_reg


def test_the_name_goes_on_the_esphome_device_and_never_touches_entities(monkeypatch):
    parent = SimpleNamespace(id="esphome-dev", name_by_user=None)
    dev_reg = _registry(monkeypatch, parent=parent)
    assert devreg.async_set_user_name(MagicMock(), MAC, "  Attic AC ") is True
    dev_reg.async_update_device.assert_called_once_with("esphome-dev", name_by_user="Attic AC")


def test_a_blank_name_takes_the_users_name_back(monkeypatch):
    parent = SimpleNamespace(id="d", name_by_user="Attic AC")
    dev_reg = _registry(monkeypatch, parent=parent)
    assert devreg.async_set_user_name(MagicMock(), MAC, "  ") is True
    dev_reg.async_update_device.assert_called_once_with("d", name_by_user=None)


def test_the_same_name_is_not_written_again(monkeypatch):
    parent = SimpleNamespace(id="d", name_by_user="Attic AC")
    dev_reg = _registry(monkeypatch, parent=parent)
    assert devreg.async_set_user_name(MagicMock(), MAC, "Attic AC") is True
    dev_reg.async_update_device.assert_not_called()


def test_a_board_without_an_esphome_device_uses_its_own_device(monkeypatch):
    own = SimpleNamespace(id="own", name_by_user=None)
    dev_reg = _registry(monkeypatch, parent=None, standalone=own)
    assert devreg.async_set_user_name(MagicMock(), MAC, "Garage") is True
    dev_reg.async_update_device.assert_called_once_with("own", name_by_user="Garage")


def test_a_board_with_no_device_at_all_reports_it(monkeypatch):
    dev_reg = _registry(monkeypatch, parent=None)
    assert devreg.async_set_user_name(MagicMock(), MAC, "Garage") is False
    dev_reg.async_update_device.assert_not_called()


def test_the_panel_shows_the_users_name_exactly():
    assert device_display_name("Attic AC", "Hisense - OpenHVAC", MAC) == "Attic AC"


@pytest.mark.asyncio
async def test_the_command_renames_and_refreshes_the_card(monkeypatch):
    node = MagicMock(mac=MAC)
    monkeypatch.setattr(candidates, "resolve_target_node", lambda *_a: (MagicMock(), node))
    called = {}
    monkeypatch.setattr(candidates, "async_set_user_name", lambda _h, mac, name: called.update(mac=mac, name=name) or True)
    connection = MagicMock()
    await candidates.ws_rename_node(MagicMock(), connection, {"id": 7, "entry_id": "e1", "name": "Attic"})
    assert called == {"mac": MAC, "name": "Attic"}
    node.publish_state.assert_called_once()
    connection.send_result.assert_called_once_with(7, {"renamed": True})


@pytest.mark.asyncio
async def test_the_command_says_so_when_there_is_no_device(monkeypatch):
    node = MagicMock(mac=MAC)
    monkeypatch.setattr(candidates, "resolve_target_node", lambda *_a: (MagicMock(), node))
    monkeypatch.setattr(candidates, "async_set_user_name", lambda *_a: False)
    connection = MagicMock()
    await candidates.ws_rename_node(MagicMock(), connection, {"id": 8, "entry_id": "e1", "name": "x"})
    connection.send_error.assert_called_once()
    assert connection.send_error.call_args.args[:2] == (8, "no_device")
    node.publish_state.assert_not_called()


@pytest.mark.asyncio
async def test_the_command_stops_when_the_board_is_unknown(monkeypatch):
    monkeypatch.setattr(candidates, "resolve_target_node", lambda *_a: (None, None))
    monkeypatch.setattr(candidates, "async_set_user_name", AsyncMock(side_effect=AssertionError("must not run")))
    await candidates.ws_rename_node(MagicMock(), MagicMock(), {"id": 9, "entry_id": "nope", "name": "x"})


def test_the_deep_link_in_the_options_flow_is_the_one_the_panel_opens():
    """`Configure` links to /openhvac?add=1; the panel reads that same address (walkthrough.ts). They must not drift."""
    import re
    from pathlib import Path

    from custom_components.linkerlabs import options_flow

    ts = (Path(__file__).resolve().parents[1] / "frontend/src/features/devices/addAdapter/walkthrough.ts").read_text(encoding="utf-8")
    assert re.search(r'ADD_DEEP_LINK = "([^"]+)"', ts).group(1) == options_flow.PANEL_ADD_URL
