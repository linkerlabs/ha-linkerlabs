"""Home Assistant's "Download diagnostics" file, built end to end: nothing secret, networked or identifying leaves."""

from __future__ import annotations

import json
from collections.abc import Mapping
from types import SimpleNamespace
from typing import Any

import pytest

from custom_components.linkerlabs import diagnostics

KEY = "q83vEjRWeJCrze8SNFZ4kKvN7xI0VniQq83vEjRWeJA="  # made up
MAC = "a0:a3:b3:97:4b:30"
FORBIDDEN = (KEY, MAC, "a0a3b3974b30", "192.168.3.150", "old-ota-password", "ghp_SECRETTOKEN")


def _redact(data: Any, to_redact: Any) -> Any:
    """What `homeassistant.components.diagnostics.async_redact_data` does (HA is not installed here)."""
    if isinstance(data, Mapping):
        return {
            k: "**REDACTED**" if k in to_redact and v not in (None, "") else _redact(v, to_redact) for k, v in data.items()
        }
    if isinstance(data, list):
        return [_redact(v, to_redact) for v in data]
    return data


def _node() -> Any:
    failure = {"ota": {"code": "wrong_key", "stage": "handshake", "detail": f"push to 192.168.3.150 for {MAC}"}}
    return SimpleNamespace(
        model="OpenHVAC",
        board_rev="rev1_0",
        active_slot="ota_0",
        clean_mac="a0a3b3974b30",
        installed_version="0.1.0",
        brand="mitsubishi",
        target_firmware_version="0.1.0",
        target_brand="mitsubishi",
        available_releases=["0.1.0"],
        available_brands=["mitsubishi"],
        ota_in_progress=False,
        ota_progress_percentage=0.0,
        status_message="Ready",
        failures=SimpleNamespace(as_dict=lambda: failure),
        activity=SimpleNamespace(entries=lambda: [{"event": "ota_failed"}]),
        restarts=SimpleNamespace(snapshot=lambda: {"since": None, "entries": []}),
    )


@pytest.fixture
def download(monkeypatch: pytest.MonkeyPatch) -> Any:
    monkeypatch.setattr(diagnostics, "async_redact_data", _redact)
    monkeypatch.setattr(diagnostics, "async_get_entry_node", lambda entry: _node())
    monkeypatch.setattr(diagnostics, "is_hub_entry", lambda entry: False)
    esphome = SimpleNamespace(unique_id=MAC, data={"noise_psk": KEY, "host": "192.168.3.150"})
    hass = SimpleNamespace(config_entries=SimpleNamespace(async_entries=lambda domain: [esphome]), data={})
    # `password` is what an entry made before the field was removed still holds; a copied key would be caught too.
    entry = SimpleNamespace(
        entry_id="e1",
        version=1,
        domain="linkerlabs",
        title="LinkerLabs Device (4B30)",
        data={"mac": MAC, "host": "192.168.3.150", "password": "old-ota-password", "noise_psk": KEY},
        options={"github_token": "ghp_SECRETTOKEN"},
    )
    device = SimpleNamespace(
        id="dev1",
        name="Mitsubishi - OpenHVAC",
        model="OpenHVAC",
        manufacturer="LinkerLabs",
        sw_version="0.1.0",
        hw_version="rev1_0",
        via_device_id=None,
        identifiers={("linkerlabs", "a0a3b3974b30")},
    )
    return SimpleNamespace(hass=hass, entry=entry, device=device)


@pytest.mark.asyncio
async def test_the_entry_download_holds_nothing_secret_networked_or_identifying(download: Any) -> None:
    result = await diagnostics.async_get_config_entry_diagnostics(download.hass, download.entry)
    text = json.dumps(result)
    for value in FORBIDDEN:
        assert value not in text, value
    assert result["failures"] == {"ota": {"code": "wrong_key", "stage": "handshake"}}


@pytest.mark.asyncio
async def test_the_device_download_does_not_print_the_mac_in_its_identifiers(download: Any) -> None:
    result = await diagnostics.async_get_device_diagnostics(download.hass, download.entry, download.device)
    text = json.dumps(result)
    for value in FORBIDDEN:
        assert value not in text, value
    assert result["device_registry"]["identifiers"] == [["linkerlabs", "**REDACTED**"]]
