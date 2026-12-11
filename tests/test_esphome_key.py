"""The ESPHome API key is read from the adapter's ESPHome entry, fresh every time."""

from __future__ import annotations

import logging
from types import SimpleNamespace
from typing import Any

import pytest

from custom_components.linkerlabs.core import esphome_key
from custom_components.linkerlabs.core.esphome_bridge import esphome_noise_psk
from custom_components.linkerlabs.core.esphome_key import async_watch_esphome_key

MAC = "a0:a3:b3:97:4b:30"


def _hass(*entries: Any) -> Any:
    def async_entries(domain: str) -> list[Any]:
        assert domain == "esphome"
        return list(entries)

    return SimpleNamespace(config_entries=SimpleNamespace(async_entries=async_entries))


def _entry(unique_id: str | None, **data: Any) -> Any:
    return SimpleNamespace(unique_id=unique_id, data=data)


def test_the_key_comes_from_the_entry_with_the_same_mac_however_it_is_written() -> None:
    hass = _hass(_entry("11:22:33:44:55:66", noise_psk="other="), _entry("A0-A3-B3-97-4B-30", noise_psk="mine="))
    assert esphome_noise_psk(hass, MAC) == "mine="


def test_no_entry_no_key_and_an_empty_key_all_mean_none() -> None:
    assert esphome_noise_psk(_hass(), MAC) is None
    assert esphome_noise_psk(_hass(_entry(MAC)), MAC) is None
    assert esphome_noise_psk(_hass(_entry(MAC, noise_psk="")), MAC) is None
    assert esphome_noise_psk(_hass(_entry(None, noise_psk="x=")), "") is None


def test_a_changed_key_is_seen_on_the_next_read() -> None:
    entry = _entry(MAC, noise_psk="first=")
    hass = _hass(entry)
    assert esphome_noise_psk(hass, MAC) == "first="
    entry.data = {"noise_psk": "second="}
    assert esphome_noise_psk(hass, MAC) == "second="


def test_a_key_appearing_changing_and_going_away_is_logged_once_each_and_never_printed(
    monkeypatch: pytest.MonkeyPatch, caplog: pytest.LogCaptureFixture
) -> None:
    listeners: list[Any] = []
    monkeypatch.setattr(
        esphome_key, "async_dispatcher_connect", lambda hass, signal, target: listeners.append(target) or (lambda: None)
    )
    entry = SimpleNamespace(domain="esphome", unique_id=MAC, data={})
    other = SimpleNamespace(domain="esphome", unique_id="11:22:33:44:55:66", data={"noise_psk": "other-secret="})

    with caplog.at_level(logging.INFO, logger="custom_components.linkerlabs"):
        async_watch_esphome_key(_hass(entry, other), MAC)
        for data in ({}, {"noise_psk": "first-secret="}, {"noise_psk": "first-secret="}, {"noise_psk": "second-secret="}, {}):
            entry.data = data
            listeners[0]("updated", entry)
            listeners[0]("updated", other)

    said = [(r.levelname, r.getMessage().removeprefix(f"{MAC}: ")) for r in caplog.records]
    assert said == [
        ("INFO", "ESPHome holds no security key for this adapter, updates are sent unencrypted"),
        ("INFO", "ESPHome stored a security key for this adapter, updates are sent encrypted"),
        ("INFO", "ESPHome changed the security key for this adapter, updates are sent encrypted"),
        ("WARNING", "ESPHome no longer holds a security key for this adapter, updates are sent unencrypted"),
    ]
    assert "secret" not in caplog.text
