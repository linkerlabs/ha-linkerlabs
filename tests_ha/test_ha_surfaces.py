"""The places most likely to break with a new Home Assistant: ESPHome's internals, the panel, Lovelace and discovery.

The integration degrades quietly there (returns "unknown", logs, carries on), so these tests assert that the thing happened,
using Home Assistant's own classes rather than look-alikes.
"""

from __future__ import annotations

from ipaddress import ip_address
from unittest.mock import MagicMock

from homeassistant.components.esphome.const import CONF_NOISE_PSK, DOMAIN as REAL_ESPHOME_DOMAIN
from homeassistant.components.esphome.entry_data import RuntimeEntryData
from homeassistant.config_entries import SOURCE_DHCP, SOURCE_ZEROCONF
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers.service_info.dhcp import DhcpServiceInfo
from homeassistant.helpers.service_info.zeroconf import ZeroconfServiceInfo
from homeassistant.setup import async_setup_component
from pytest_homeassistant.common import MockConfigEntry

from custom_components.linkerlabs import async_remove_legacy_lovelace_resource
from custom_components.linkerlabs.const import (
    CONF_HOST,
    CONF_MAC,
    DOMAIN,
    ESPHOME_CONF_NOISE_PSK,
    ESPHOME_DOMAIN,
    LEGACY_CARD_FILE,
    URL_BASE,
)
from custom_components.linkerlabs.core.esphome_bridge import esphome_connected

from .conftest import MAC, add_board, add_companion

NEW_HOST = "192.0.2.77"


def _zeroconf(mac: str = MAC, host: str = "192.0.2.10") -> ZeroconfServiceInfo:
    return ZeroconfServiceInfo(
        ip_address=ip_address(host),
        ip_addresses=[ip_address(host)],
        hostname="openhvac-92c2d4.local.",
        name="openhvac-92c2d4._linkerlabs._tcp.local.",
        port=3232,
        type="_linkerlabs._tcp.local.",
        properties={"mac": mac, "brand": "hisense"},
    )


async def _discover(hass: HomeAssistant, source: str, data: object) -> dict:
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": source}, data=data)
    await hass.async_block_till_done()
    return result


async def _start(hass: HomeAssistant) -> None:
    assert await async_setup_component(hass, DOMAIN, {})
    await hass.async_block_till_done()


# ------------------------------------------------------------------ ESPHome


def test_the_esphome_names_we_copy_are_still_esphomes() -> None:
    assert ESPHOME_DOMAIN == REAL_ESPHOME_DOMAIN
    assert ESPHOME_CONF_NOISE_PSK == CONF_NOISE_PSK


async def test_the_connection_state_is_read_from_esphomes_own_runtime_data(hass: HomeAssistant) -> None:
    runtime = RuntimeEntryData(entry_id="e", title="board", client=MagicMock(), store=MagicMock())
    entry = MagicMock(runtime_data=runtime)
    assert esphome_connected(entry) is False  # not None: None would mean we can no longer read it
    runtime.available = True
    assert esphome_connected(entry) is True


# ------------------------------------------------------------------ panel and Lovelace


async def test_the_sidebar_panel_is_registered(hass: HomeAssistant) -> None:
    hub = await add_companion(hass)
    await _start(hass)
    assert hub.entry_id
    assert "openhvac" in hass.data["frontend_panels"]


async def test_the_retired_lovelace_card_resource_is_removed_and_others_stay(hass: HomeAssistant) -> None:
    assert await async_setup_component(hass, "lovelace", {})
    resources = hass.data["lovelace"].resources
    await resources.async_load()
    resources.loaded = True
    await resources.async_create_item({"res_type": "module", "url": f"{URL_BASE}/{LEGACY_CARD_FILE}?v=1"})
    await resources.async_create_item({"res_type": "module", "url": "/local/someone-elses-card.js"})

    await async_remove_legacy_lovelace_resource(hass)

    assert [item["url"] for item in resources.async_items()] == ["/local/someone-elses-card.js"]


# ------------------------------------------------------------------ discovery


async def test_the_first_board_heard_offers_the_companion(hass: HomeAssistant) -> None:
    result = await _discover(hass, SOURCE_ZEROCONF, _zeroconf())
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "hub_confirm"


async def test_a_board_not_yet_in_esphome_gets_no_card_of_its_own(hass: HomeAssistant) -> None:
    await add_companion(hass)
    await _start(hass)
    result = await _discover(hass, SOURCE_ZEROCONF, _zeroconf())
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "esphome_not_adopted"


async def test_a_board_adopted_in_esphome_is_offered_and_can_be_added(hass: HomeAssistant, quiet_node) -> None:
    await add_companion(hass)
    await _start(hass)
    esphome = MockConfigEntry(domain="esphome", unique_id=MAC, data={CONF_HOST: "192.0.2.10"})
    esphome.add_to_hass(hass)
    dr.async_get(hass).async_get_or_create(
        config_entry_id=esphome.entry_id,
        connections={(dr.CONNECTION_NETWORK_MAC, MAC)},
        identifiers={("esphome", MAC)},
        manufacturer="linkerlabs",
        model="openhvac",
        name="OpenHVAC",
    )
    await hass.async_block_till_done()

    # Whichever saw it first, the companion watcher or mDNS, there is one card for the board.
    await _discover(hass, SOURCE_ZEROCONF, _zeroconf())
    flows = hass.config_entries.flow.async_progress_by_handler(DOMAIN)
    assert [flow["step_id"] for flow in flows] == ["zeroconf_confirm"]

    result = await hass.config_entries.flow.async_configure(flows[0]["flow_id"], {})
    await hass.async_block_till_done()
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["data"][CONF_MAC] == MAC


async def test_dhcp_moves_a_configured_board_to_its_new_address(hass: HomeAssistant, quiet_node) -> None:
    ours, _, _ = await add_board(hass)
    await add_companion(hass)
    await _start(hass)

    result = await _discover(
        hass, SOURCE_DHCP, DhcpServiceInfo(ip=NEW_HOST, hostname="openhvac-92c2d4", macaddress=MAC.replace(":", ""))
    )

    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "already_configured"
    assert ours.data[CONF_HOST] == NEW_HOST
