"""Real Home Assistant (pytest-homeassistant-custom-component). Run with `python scripts/run_ha_tests.py`.

These tests load the integration into a real HA core, so a changed API, a registry rule or a decorator HA insists on fails here
instead of on the rig. The stubbed tests in `tests/` cannot see those.
"""

from __future__ import annotations

from datetime import timedelta
from unittest.mock import patch

import pytest
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_fire_time_changed

from custom_components.linkerlabs.const import (
    CONF_ENTRY_KIND,
    CONF_ESPHOME_ENTRY_ID,
    CONF_HOST,
    CONF_MAC,
    DOMAIN,
    ENTRY_KIND_HUB,
)


@pytest.fixture(autouse=True)
def _auto_enable_custom_integrations(enable_custom_integrations):
    """Let HA load custom_components/linkerlabs from the repository."""
    yield


MAC = "88:f1:55:92:c2:d4"
OTHER_MAC = "88:f1:55:93:4f:c8"


async def add_board(hass: HomeAssistant, mac: str = MAC, *, with_esphome: bool = True, paired: bool = True):
    """A board as the rig has it: an ESPHome entry + device, and our entry for the same MAC. Returns (ours, esphome, device)."""
    esphome = MockConfigEntry(
        domain="esphome", unique_id=mac, title=f"openhvac-{mac[-8:].replace(':', '')}", data={CONF_HOST: "192.0.2.10"}
    )
    device = None
    if with_esphome:
        esphome.add_to_hass(hass)
        device = dr.async_get(hass).async_get_or_create(
            config_entry_id=esphome.entry_id,
            connections={(dr.CONNECTION_NETWORK_MAC, mac)},
            identifiers={("esphome", mac)},
            manufacturer="linkerlabs",
            model="openhvac",
            name="Hisense - OpenHVAC",
        )
    data = {CONF_HOST: "192.0.2.10", CONF_MAC: mac}
    if paired and with_esphome:
        data[CONF_ESPHOME_ENTRY_ID] = esphome.entry_id
    ours = MockConfigEntry(domain=DOMAIN, unique_id=mac.replace(":", ""), title="Board", data=data)
    ours.add_to_hass(hass)
    return ours, esphome, device


async def add_companion(hass: HomeAssistant) -> ConfigEntry:
    hub = MockConfigEntry(domain=DOMAIN, unique_id="hub", data={CONF_ENTRY_KIND: ENTRY_KIND_HUB})
    hub.add_to_hass(hass)
    return hub


async def advance(hass: HomeAssistant, seconds: float) -> None:
    """Move Home Assistant's clock forward so timers (the 5 s orphan check) fire."""
    async_fire_time_changed(hass, dt_util.utcnow() + timedelta(seconds=seconds))
    await hass.async_block_till_done()


@pytest.fixture
def quiet_node():
    """A board's own start-up work (probing the network, polling) does nothing: these tests are about Home Assistant."""
    from custom_components.linkerlabs.core.node import OpenHVACNodeController

    async def _setup(self) -> None:
        self.async_setup_state_tracking()

    with patch.object(OpenHVACNodeController, "async_setup", _setup):
        yield
