"""Unit tests for LinkerLabs ConfigFlow and OptionsFlow."""

from __future__ import annotations

from unittest.mock import MagicMock
import pytest

from custom_components.linkerlabs.config_flow import (
    LinkerLabsConfigFlow,
    LinkerLabsOptionsFlowHandler,
)
from custom_components.linkerlabs.const import (
    CHANNEL_PRERELEASE,
    CHANNEL_STABLE,
    CONF_FIRMWARE_VERSION,
    CONF_GITHUB_REPO,
    CONF_GITHUB_TOKEN,
    CONF_RELEASE_CHANNEL,
    CONF_TARGET_BRAND,
    CONF_TELEMETRY_MODE,
    DOMAIN,
    GITHUB_FIRMWARE_REPO,
    TELEMETRY_MODE_ECO,
    TELEMETRY_MODE_RESPONSIVE,
)


@pytest.fixture
def mock_hass():
    """Create a mock HomeAssistant instance."""
    hass = MagicMock()
    hass.states = {}
    hass.data = {}
    return hass


@pytest.fixture
def mock_config_entry():
    """Create a mock ConfigEntry."""
    entry = MagicMock()
    entry.entry_id = "test_entry_options_123"
    entry.data = {
        "host": "192.168.3.150",
        "mac": "a0:a3:b3:97:4b:30",
        "model": "openhvac",
        "brand": "mitsubishi",
        "firmware_version": "1.0.0",
    }
    entry.options = {}
    return entry


@pytest.mark.asyncio
async def test_options_flow_init_form(mock_hass, mock_config_entry):
    """Test options flow shows form with default values and schema."""
    mock_coord = MagicMock()
    mock_coord.brand = "mitsubishi"
    mock_coord.installed_version = "1.0.0"
    mock_coord.target_brand = "mitsubishi"
    mock_coord.target_firmware_version = "1.0.0"
    mock_coord.available_brands = ["mitsubishi", "daikin"]
    mock_coord.available_releases = ["1.0.0", "1.0.1"]

    runtime_data = MagicMock()
    runtime_data.coordinator = mock_coord
    mock_config_entry.runtime_data = runtime_data

    flow = LinkerLabsOptionsFlowHandler()
    flow.hass = mock_hass
    flow.config_entry = mock_config_entry

    result = await flow.async_step_init()
    assert result["type"] == "form"
    assert result["step_id"] == "init"
    assert result["data_schema"] is not None


@pytest.mark.asyncio
async def test_options_flow_save_options(mock_hass, mock_config_entry):
    """Test options flow saves release channel, telemetry mode, token, and repo."""
    mock_coord = MagicMock()
    mock_coord.brand = "mitsubishi"
    mock_coord.installed_version = "1.0.0"
    runtime_data = MagicMock()
    runtime_data.coordinator = mock_coord
    mock_config_entry.runtime_data = runtime_data

    flow = LinkerLabsOptionsFlowHandler()
    flow.hass = mock_hass
    flow.config_entry = mock_config_entry

    user_input = {
        CONF_TARGET_BRAND: "daikin",
        CONF_FIRMWARE_VERSION: "v1.0.1",
        CONF_RELEASE_CHANNEL: CHANNEL_PRERELEASE,
        CONF_TELEMETRY_MODE: TELEMETRY_MODE_ECO,
        CONF_GITHUB_TOKEN: "ghp_mocktoken123",
        CONF_GITHUB_REPO: "CustomFork/openhvac-firmware",
    }

    result = await flow.async_step_init(user_input)
    assert result["type"] == "create_entry"
    assert result["data"][CONF_TARGET_BRAND] == "daikin"
    assert result["data"][CONF_FIRMWARE_VERSION] == "v1.0.1"
    assert result["data"][CONF_RELEASE_CHANNEL] == CHANNEL_PRERELEASE
    assert result["data"][CONF_TELEMETRY_MODE] == TELEMETRY_MODE_ECO
    assert result["data"][CONF_GITHUB_TOKEN] == "ghp_mocktoken123"
    assert result["data"][CONF_GITHUB_REPO] == "CustomFork/openhvac-firmware"
    assert mock_coord.target_brand == "daikin"
    assert mock_coord.target_firmware_version == "v1.0.1"


def test_async_get_options_flow(mock_config_entry):
    """Test config flow handler returns options flow handler."""
    flow = LinkerLabsConfigFlow.async_get_options_flow(mock_config_entry)
    assert isinstance(flow, LinkerLabsOptionsFlowHandler)


@pytest.mark.asyncio
async def test_integration_discovery_flow(mock_hass):
    """Test companion discovery initiated by Device Registry watcher."""
    from unittest.mock import AsyncMock
    from custom_components.linkerlabs.const import CONF_HOST, CONF_MAC

    flow = LinkerLabsConfigFlow()
    flow.hass = mock_hass
    flow.context = {}
    flow.async_set_unique_id = AsyncMock()
    flow._abort_if_unique_id_configured = MagicMock()

    discovery_data = {
        CONF_HOST: "192.168.3.214",
        CONF_MAC: "a0:a3:b3:97:4b:30",
        "brand": "mitsubishi",
    }

    result = await flow.async_step_integration_discovery(discovery_data)
    assert result["type"] == "form"
    assert result["step_id"] == "zeroconf_confirm"
    flow.async_set_unique_id.assert_called_once_with("a0:a3:b3:97:4b:30")
    flow._abort_if_unique_id_configured.assert_called_once()

    # Confirm step creates entry
    confirm_result = await flow.async_step_zeroconf_confirm(user_input={})
    assert confirm_result["type"] == "create_entry"
    assert "OPENHVAC" in confirm_result["title"]
    assert confirm_result["data"][CONF_HOST] == "192.168.3.214"


@pytest.mark.asyncio
async def test_dhcp_discovery_flow(mock_hass):
    """Test that DHCP discovery suppresses popup until ESPHome is adopted, then presents confirmation form."""
    from unittest.mock import AsyncMock, MagicMock

    flow = LinkerLabsConfigFlow()
    flow.hass = mock_hass
    flow.context = {}
    flow.async_set_unique_id = AsyncMock()
    flow._abort_if_unique_id_configured = MagicMock()

    discovery_info = MagicMock()
    discovery_info.macaddress = "a0a3b3974b30"
    discovery_info.ip = "192.168.3.214"
    discovery_info.hostname = "openhvac-974b30"

    # 1. When ESPHome is NOT adopted, DHCP flow must be suppressed to avoid competing cards
    with pytest.MonkeyPatch.context() as mp:
        mp.setattr(
            "custom_components.linkerlabs.core.discovery_fsm.async_get_parent_device",
            lambda hass, mac: None,
        )
        result_unadopted = await flow.async_step_dhcp(discovery_info)
        assert result_unadopted["type"] == "abort"
        assert result_unadopted["reason"] == "esphome_not_adopted"

    # 2. When ESPHome IS adopted, DHCP discovery presents the confirmation form
    mock_parent = MagicMock(id="parent_esphome_id")
    with pytest.MonkeyPatch.context() as mp:
        mp.setattr(
            "custom_components.linkerlabs.core.discovery_fsm.async_get_parent_device",
            lambda hass, mac: mock_parent,
        )
        result_adopted = await flow.async_step_dhcp(discovery_info)
        assert result_adopted["type"] == "form"
        assert result_adopted["step_id"] == "zeroconf_confirm"



@pytest.mark.asyncio
async def test_device_registry_companion_watcher():
    """Test that Device Registry watcher triggers companion flow on OpenHVAC device creation."""
    from unittest.mock import AsyncMock, MagicMock
    from homeassistant.helpers.device_registry import (
        CONNECTION_NETWORK_MAC,
        EVENT_DEVICE_REGISTRY_UPDATED,
    )
    from custom_components.linkerlabs import async_setup
    from custom_components.linkerlabs.const import DOMAIN, ESPHOME_DOMAIN

    mock_hass = MagicMock()
    mock_hass.states = {}
    mock_hass.data = {}
    mock_hass.http = MagicMock()
    mock_hass.http.async_register_static_paths = AsyncMock()
    mock_hass.services.has_service.return_value = False
    mock_hass.is_running = True
    mock_hass.config_entries.async_entries.return_value = []
    mock_hass.config_entries.flow.async_progress_by_handler.return_value = []

    bus_listeners = {}

    def mock_async_listen(event_type, callback_fn):
        bus_listeners[event_type] = callback_fn
        return MagicMock()

    mock_hass.bus.async_listen = mock_async_listen

    tasks_created = []

    def mock_async_create_task(coro):
        tasks_created.append(coro)
        return MagicMock()

    mock_hass.async_create_task = mock_async_create_task

    mock_dev_reg = MagicMock()
    mock_dev_reg.devices = {}

    # 1. Non-OpenHVAC ESPHome device (e.g. smart plug)
    dev_plug = MagicMock(
        id="dev_plug_id",
        identifiers={(ESPHOME_DOMAIN, "11:22:33:44:55:66")},
        connections={(CONNECTION_NETWORK_MAC, "11:22:33:44:55:66")},
        manufacturer="Sonoff",
        model="S31",
        config_entries=["entry_plug"],
    )
    dev_plug.name = "Living Room Lamp"
    dev_plug.name_by_user = None
    entry_plug = MagicMock(
        domain=ESPHOME_DOMAIN,
        title="Living Room Lamp",
        data={"host": "192.168.1.10", "device_name": "living-room-lamp"},
    )

    # 2. OpenHVAC ESPHome device
    dev_openhvac = MagicMock(
        id="dev_openhvac_id",
        identifiers={(ESPHOME_DOMAIN, "a0:a3:b3:97:4b:30")},
        connections={(CONNECTION_NETWORK_MAC, "a0:a3:b3:97:4b:30")},
        manufacturer="LinkerLabs",
        model="OpenHVAC-Rev1.0",
        config_entries=["entry_openhvac"],
    )
    dev_openhvac.name = "openhvac-mitsubishi"
    dev_openhvac.name_by_user = None
    entry_openhvac = MagicMock(
        domain=ESPHOME_DOMAIN,
        title="OpenHVAC Living Room",
        data={"host": "192.168.3.214", "device_name": "openhvac-mitsubishi"},
    )

    def mock_get_entry(entry_id):
        if entry_id == "entry_plug":
            return entry_plug
        if entry_id == "entry_openhvac":
            return entry_openhvac
        return None

    mock_hass.config_entries.async_get_entry = mock_get_entry

    def mock_dev_reg_get(dev_id):
        if dev_id == "dev_plug_id":
            return dev_plug
        if dev_id == "dev_openhvac_id":
            return dev_openhvac
        return None

    mock_dev_reg.async_get = mock_dev_reg_get

    with pytest.MonkeyPatch.context() as mp:
        mp.setattr("custom_components.linkerlabs.core.device_registry.dr.async_get", lambda hass: mock_dev_reg)
        mp.setattr("custom_components.linkerlabs.dr.async_get", lambda hass: mock_dev_reg)
        mp.setattr("custom_components.linkerlabs.async_register_panel", AsyncMock())
        mp.setattr("custom_components.linkerlabs.async_setup_websocket", MagicMock())
        result = await async_setup(mock_hass, {})
        assert result is True

    # Check that listener was registered for EVENT_DEVICE_REGISTRY_UPDATED
    assert EVENT_DEVICE_REGISTRY_UPDATED in bus_listeners
    listener_cb = bus_listeners[EVENT_DEVICE_REGISTRY_UPDATED]

    # Event 1: Generic smart plug created -> Should NOT trigger discovery
    mock_hass.config_entries.flow.async_init = MagicMock()
    event_plug = MagicMock(data={"action": "create", "device_id": "dev_plug_id"})
    listener_cb(event_plug)
    mock_hass.config_entries.flow.async_init.assert_not_called()

    # Event 2: OpenHVAC device created -> MUST trigger companion discovery
    event_openhvac = MagicMock(data={"action": "create", "device_id": "dev_openhvac_id"})
    listener_cb(event_openhvac)
    mock_hass.config_entries.flow.async_init.assert_called_once()
    call_args = mock_hass.config_entries.flow.async_init.call_args
    assert call_args[0][0] == DOMAIN
    assert call_args[1]["context"]["source"] == "integration_discovery"
    assert call_args[1]["data"]["host"] == "192.168.3.214"
    assert call_args[1]["data"]["mac"] == "a0:a3:b3:97:4b:30"
    assert call_args[1]["data"]["brand"] == "mitsubishi"


