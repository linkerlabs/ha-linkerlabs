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
