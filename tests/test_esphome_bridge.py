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
