"""Unit tests for the LinkerLabs Discovery Finite State Machine (DiscoveryFSM)."""

from unittest.mock import AsyncMock, MagicMock
import pytest

from homeassistant.helpers.device_registry import (
    CONNECTION_NETWORK_MAC,
    EVENT_DEVICE_REGISTRY_UPDATED,
)
from custom_components.linkerlabs.const import (
    CONF_HOST,
    CONF_MAC,
    DOMAIN,
    ESPHOME_DOMAIN,
)
from custom_components.linkerlabs.core.discovery_fsm import (
    DiscoveryFSM,
    DiscoveryState,
    get_discovery_fsm,
)


@pytest.fixture
def mock_hass(monkeypatch):
    """Create a mock HomeAssistant instance."""
    hass = MagicMock()
    hass.states = {}
    hass.data = {}
    hass.config_entries.async_entries.return_value = []
    hass.config_entries.flow.async_progress_by_handler.return_value = []

    mock_dev_reg = MagicMock()
    mock_dev_reg.devices = {}
    mock_dev_reg.async_get_devices.return_value = []
    mock_dev_reg.async_get.return_value = None

    monkeypatch.setattr("custom_components.linkerlabs.core.helpers.dr.async_get", lambda h: mock_dev_reg)
    monkeypatch.setattr("custom_components.linkerlabs.core.discovery_fsm.dr.async_get", lambda h: mock_dev_reg)

    return hass


@pytest.mark.asyncio
async def test_discovery_fsm_sequential_workflow(mock_hass):
    """Test sequential companion discovery workflow:

    1. mDNS arrives before ESPHome adoption -> WAITING_ESPHOME
    2. ESPHome adopted -> ESPHOME_ADOPTED / FLOW_ACTIVE -> Triggers flow
    3. User confirms LinkerLabs -> CONFIGURED
    """
    fsm = DiscoveryFSM(mock_hass)
    fsm.async_setup()

    mac = "a0:a3:b3:97:4b:30"
    data = {
        CONF_HOST: "192.168.3.53",
        CONF_MAC: mac,
        "model": "openhvac",
        "brand": "mitsubishi",
    }

    # Step 1: Initial state is IDLE
    assert fsm.get_state(mac) == DiscoveryState.IDLE

    # Step 2: mDNS arrives, parent ESPHome device does NOT exist yet
    state = fsm.record_pending(mac=mac, data=data, source="zeroconf")
    assert state == DiscoveryState.WAITING_ESPHOME
    assert fsm.get_state(mac) == DiscoveryState.WAITING_ESPHOME

    pending = fsm.get_pending(mac)
    assert pending is not None
    assert pending.host == "192.168.3.53"
    assert pending.brand == "mitsubishi"

    # Step 3: ESPHome device is created in Device Registry
    dev_openhvac = MagicMock(
        id="dev_openhvac_id",
        identifiers={(ESPHOME_DOMAIN, mac)},
        connections={(CONNECTION_NETWORK_MAC, mac)},
        manufacturer="LinkerLabs",
        model="OpenHVAC-Rev1.0",
        config_entries=["entry_esphome"],
    )
    dev_openhvac.name = "openhvac-974b30"
    dev_openhvac.name_by_user = None

    entry_esphome = MagicMock(
        domain=ESPHOME_DOMAIN,
        title="Mitsubishi - OpenHVAC 974b30",
        data={"host": "192.168.3.53", "device_name": "openhvac-974b30"},
    )
    mock_hass.config_entries.async_get_entry.return_value = entry_esphome

    # Trigger inspection
    triggered = fsm.inspect_and_trigger(dev_openhvac)
    assert triggered is True
    assert fsm.get_state(mac) == DiscoveryState.FLOW_ACTIVE

    # Verify that flow was initiated
    mock_hass.async_create_task.assert_called()
    init_call = mock_hass.config_entries.flow.async_init.call_args
    assert init_call[0][0] == DOMAIN
    assert init_call[1]["context"]["source"] == "integration_discovery"
    assert init_call[1]["data"]["mac"] == mac
    assert init_call[1]["data"]["host"] == "192.168.3.53"

    # Step 4: User confirms LinkerLabs flow
    fsm.mark_configured(mac)
    assert fsm.get_state(mac) == DiscoveryState.CONFIGURED


@pytest.mark.asyncio
async def test_discovery_fsm_already_adopted_device(mock_hass):
    """Test that if ESPHome is already adopted, mDNS transitions directly to FLOW_ACTIVE."""
    fsm = DiscoveryFSM(mock_hass)
    fsm.async_setup()

    mac = "a0:a3:b3:97:4b:30"
    data = {CONF_HOST: "192.168.3.53", CONF_MAC: mac}

    # Mock parent device already existing in HA
    mock_parent = MagicMock()
    with pytest.MonkeyPatch.context() as mp:
        mp.setattr(
            "custom_components.linkerlabs.core.discovery_fsm.async_get_parent_device",
            lambda hass, m: mock_parent,
        )
        state = fsm.record_pending(mac=mac, data=data, source="zeroconf")
        assert state == DiscoveryState.FLOW_ACTIVE
        assert fsm.get_state(mac) == DiscoveryState.FLOW_ACTIVE


@pytest.mark.asyncio
async def test_discovery_fsm_ignores_generic_esphome(mock_hass):
    """Test that generic ESPHome devices (e.g. smart plugs) do NOT trigger LinkerLabs companion discovery."""
    fsm = DiscoveryFSM(mock_hass)
    fsm.async_setup()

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
    mock_hass.config_entries.async_get_entry.return_value = entry_plug

    triggered = fsm.inspect_and_trigger(dev_plug)
    assert triggered is False
    mock_hass.config_entries.flow.async_init.assert_not_called()
