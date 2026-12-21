"""core/esphome_bridge.py: the only code that reads another integration's entries and runtime data."""

from __future__ import annotations

from pathlib import Path
from types import SimpleNamespace
from unittest.mock import MagicMock

import pytest

from custom_components.linkerlabs.core import esphome_bridge as bridge

PKG = Path(bridge.__file__).resolve().parents[1]


def _hass(*entries):
    hass = MagicMock()
    hass.config_entries.async_entries.return_value = list(entries)
    return hass


def _entry(unique_id, source="zeroconf", **data):
    return SimpleNamespace(unique_id=unique_id, source=source, data=data)


def test_the_entry_is_found_by_mac_in_any_notation():
    e = _entry("88:F1:55:92:C2:D4", host="10.0.0.5")
    assert bridge.esphome_entry(_hass(e), "88f15592c2d4") is e
    assert bridge.esphome_entry(_hass(e), "") is None
    assert bridge.esphome_entry(_hass(e), "aa:bb:cc:dd:ee:ff") is None


def test_an_ignored_discovery_is_not_a_board_in_use_unless_asked_for():
    ignored = _entry("88f15592c2d4", source="ignore")
    assert bridge.esphome_entry(_hass(ignored), "88:f1:55:92:c2:d4") is None
    assert bridge.esphome_entry(_hass(ignored), "88:f1:55:92:c2:d4", include_ignored=True) is ignored


def test_host_and_host_lookup():
    e = _entry("88f15592c2d4", host="Board.local")
    assert bridge.esphome_host(_hass(e), "88:f1:55:92:c2:d4") == "Board.local"
    assert bridge.esphome_host(_hass(), "88:f1:55:92:c2:d4") == ""
    assert bridge.esphome_entry_by_host(_hass(e), "board.LOCAL") is e
    assert bridge.esphome_entry_by_host(_hass(e), "") is None


def test_the_key_is_returned_only_when_there_is_one():
    assert bridge.esphome_noise_psk(_hass(_entry("88f15592c2d4", noise_psk="k")), "88f15592c2d4") == "k"
    assert bridge.esphome_noise_psk(_hass(_entry("88f15592c2d4")), "88f15592c2d4") is None
    assert bridge.esphome_noise_psk(_hass(), "88f15592c2d4") is None


@pytest.mark.parametrize(
    ("runtime_data", "expected"),
    [
        (None, None),
        (SimpleNamespace(available=True), True),
        (SimpleNamespace(available=False), False),
        (SimpleNamespace(client=SimpleNamespace(is_connected=True)), True),
        (SimpleNamespace(client=SimpleNamespace(is_connected=False)), False),
        (SimpleNamespace(client=SimpleNamespace()), None),
        (SimpleNamespace(), None),
    ],
)
def test_connection_state_degrades_to_unknown_when_esphome_changes_shape(runtime_data, expected):
    assert bridge.esphome_connected(SimpleNamespace(runtime_data=runtime_data)) is expected
    assert bridge.esphome_connected(SimpleNamespace()) is None


def test_nothing_else_reads_esphomes_runtime_data():
    """The rule this module exists for: ESPHome internals are read in one place."""
    offenders = [
        p.relative_to(PKG).as_posix()
        for p in PKG.rglob("*.py")
        if p.name != "esphome_bridge.py"
        and any(token in p.read_text(encoding="utf-8") for token in ('hass.data.get(ESPHOME_DOMAIN', "runtime_data.client", "runtime_data.available"))
    ]
    assert offenders == []


# --- esphome_request_rediscovery: hand ESPHome a DHCP discovery, never write its entry -------------------------------------


def _with_runtime(entry, available):
    entry.runtime_data = None if available is None else SimpleNamespace(available=available)
    return entry


@pytest.fixture
def created(monkeypatch):
    calls = []
    monkeypatch.setattr(bridge.discovery_flow, "async_create_flow", lambda *a, **k: calls.append((a, k)), raising=False)
    return calls


def test_a_new_address_for_a_disconnected_entry_starts_one_esphome_dhcp_discovery(created):
    e = _with_runtime(_entry("88:f1:55:92:c2:d4", host="192.168.3.230", device_name="openhvac-92c2d4"), False)
    hass = _hass(e)
    assert bridge.esphome_request_rediscovery(hass, "88:F1:55:92:C2:D4", "192.168.3.233") is True
    (args, _), = created
    assert args[0] is hass and args[1] == "esphome" and args[2] == {"source": "dhcp"}
    info = args[3]
    assert (info.ip, info.macaddress, info.hostname) == ("192.168.3.233", "88f15592c2d4", "openhvac-92c2d4")
    assert e.data["host"] == "192.168.3.230"  # never written here


@pytest.mark.parametrize("available", [False, None])
def test_an_unknown_or_down_connection_is_handed_over(created, available):
    e = _with_runtime(_entry("88f15592c2d4", host="10.0.0.5"), available)
    assert bridge.esphome_request_rediscovery(_hass(e), "88f15592c2d4", "10.0.0.6") is True
    assert created[0][0][3].hostname == "openhvac-92c2d4"


def test_nothing_is_handed_over_while_esphome_is_connected(created):
    e = _with_runtime(_entry("88f15592c2d4", host="10.0.0.5"), True)
    assert bridge.esphome_request_rediscovery(_hass(e), "88f15592c2d4", "10.0.0.6") is False
    assert created == []


@pytest.mark.parametrize(
    ("mac", "host", "entries"),
    [
        ("88f15592c2d4", "10.0.0.5", [_entry("88f15592c2d4", host="10.0.0.5")]),  # same address
        ("88f15592c2d4", "10.0.0.5", [_entry("88f15592c2d4", host="10.0.0.5".upper())]),
        ("88f15592c2d4", "", [_entry("88f15592c2d4", host="10.0.0.5")]),  # no address known
        ("", "10.0.0.6", [_entry("88f15592c2d4", host="10.0.0.5")]),  # no MAC
        ("88f15592c2d4", "10.0.0.6", []),  # no ESPHome entry
        ("88f15592c2d4", "10.0.0.6", [_entry("88f15592c2d4", source="ignore", host="10.0.0.5")]),  # ignored
    ],
)
def test_no_discovery_when_there_is_nothing_to_heal(created, mac, host, entries):
    assert bridge.esphome_request_rediscovery(_hass(*entries), mac, host) is False
    assert created == []
