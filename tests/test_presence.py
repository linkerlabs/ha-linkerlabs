"""Unit tests for OpenHVAC presence detection and availability handling."""

from __future__ import annotations

import asyncio
from unittest.mock import AsyncMock, MagicMock, patch
import pytest

from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.helpers.update_coordinator import UpdateFailed

from custom_components.linkerlabs.const import DOMAIN
from custom_components.linkerlabs.coordinator import OpenHVACCoordinator
from custom_components.linkerlabs.entity import OpenHVACEntity


@pytest.fixture
def mock_hass():
    """Create a mock HomeAssistant instance."""
    hass = MagicMock()
    hass.states = {}
    hass.data = {}
    return hass


@pytest.fixture
def mock_entry():
    """Create a mock ConfigEntry."""
    entry = MagicMock()
    entry.entry_id = "test_entry_456"
    entry.data = {
        "host": "192.168.3.214",
        "mac": "a0:a3:b3:97:4b:30",
        "model": "openhvac",
        "board_rev": "1.0",
        "brand": "mitsubishi",
        "ota_port": 3232,
    }
    entry.options = {}
    return entry


@pytest.mark.asyncio
async def test_coordinator_handles_state_change_probe(mock_hass, mock_entry):
    """Test that entity state change triggers reachability check and updates is_online."""
    coord = OpenHVACCoordinator(mock_hass, mock_entry)
    coord.is_online = False
    coord.async_update_listeners = MagicMock()

    mock_reader = MagicMock()
    mock_writer = MagicMock()
    mock_writer.wait_closed = AsyncMock()

    with patch("asyncio.open_connection", AsyncMock(return_value=(mock_reader, mock_writer))):
        await coord._async_handle_state_change()
        assert coord.is_online is True
        coord.async_update_listeners.assert_called_once()

    # Now verify disconnect transition
    with patch("asyncio.open_connection", AsyncMock(side_effect=OSError("Connection refused"))):
        await coord._async_handle_state_change()
        assert coord.is_online is False
        assert coord.async_update_listeners.call_count == 2


def test_coordinator_evaluates_online_with_active_child_entities(mock_hass, mock_entry):
    """Test device is online when at least one adopted ESPHome entity has a valid state."""
    with patch("custom_components.linkerlabs.coordinator.async_get_parent_device") as mock_get_parent, \
         patch("custom_components.linkerlabs.coordinator.er.async_get") as mock_er_get:

        parent_dev = MagicMock()
        parent_dev.id = "parent_device_123"
        mock_get_parent.return_value = parent_dev

        ent1 = MagicMock()
        ent1.entity_id = "climate.living_room_ac"
        ent1.platform = "esphome"

        ent2 = MagicMock()
        ent2.entity_id = "sensor.living_room_wifi"
        ent2.platform = "esphome"

        mock_ent_reg = MagicMock()
        mock_ent_reg.entities = {}
        mock_er_get.return_value = mock_ent_reg

        with patch("custom_components.linkerlabs.coordinator.er.async_entries_for_device", return_value=[ent1, ent2]):
            mock_hass.states = {
                "climate.living_room_ac": MagicMock(state="cool"),
                "sensor.living_room_wifi": MagicMock(state=STATE_UNAVAILABLE),
            }

            coord = OpenHVACCoordinator(mock_hass, mock_entry)
            assert coord.evaluate_is_online() is True


def test_coordinator_evaluates_offline_when_all_child_entities_unavailable(mock_hass, mock_entry):
    """Test device transitions to offline when all adopted child entities are unavailable."""
    with patch("custom_components.linkerlabs.coordinator.async_get_parent_device") as mock_get_parent, \
         patch("custom_components.linkerlabs.coordinator.er.async_get") as mock_er_get:

        parent_dev = MagicMock()
        parent_dev.id = "parent_device_123"
        mock_get_parent.return_value = parent_dev

        ent1 = MagicMock()
        ent1.entity_id = "climate.living_room_ac"
        ent1.platform = "esphome"

        ent2 = MagicMock()
        ent2.entity_id = "sensor.living_room_wifi"
        ent2.platform = "esphome"

        mock_ent_reg = MagicMock()
        mock_ent_reg.entities = {}
        mock_er_get.return_value = mock_ent_reg

        with patch("custom_components.linkerlabs.coordinator.er.async_entries_for_device", return_value=[ent1, ent2]):
            mock_hass.states = {
                "climate.living_room_ac": MagicMock(state=STATE_UNAVAILABLE),
                "sensor.living_room_wifi": MagicMock(state=STATE_UNAVAILABLE),
            }

            coord = OpenHVACCoordinator(mock_hass, mock_entry)
            assert coord.evaluate_is_online() is False


@pytest.mark.asyncio
async def test_coordinator_socket_reachability_probe(mock_hass, mock_entry):
    """Test fallback TCP socket probe when running standalone without adopted entities."""
    coord = OpenHVACCoordinator(mock_hass, mock_entry)

    # 1. Simulating successful TCP connection
    mock_reader = MagicMock()
    mock_writer = MagicMock()
    mock_writer.wait_closed = AsyncMock()

    with patch("asyncio.open_connection", AsyncMock(return_value=(mock_reader, mock_writer))):
        reachable = await coord.async_check_reachability(timeout=0.1)
        assert reachable is True
        assert coord.is_online is True

    # 2. Simulating timeout / connection refused
    with patch("asyncio.open_connection", AsyncMock(side_effect=OSError("Connection refused"))):
        reachable = await coord.async_check_reachability(timeout=0.1)
        assert reachable is False
        assert coord.is_online is False


def test_openhvac_entity_available_reflects_presence(mock_hass, mock_entry):
    """Test that OpenHVACEntity.available reflects coordinator.is_online."""
    coord = OpenHVACCoordinator(mock_hass, mock_entry)
    coord.last_update_success = True
    coord.data = {"installed_version": "1.0.0"}

    with patch("custom_components.linkerlabs.entity.async_get_parent_device", return_value=None):
        entity = OpenHVACEntity(coord, "firmware")

        coord.is_online = True
        assert entity.available is True

        coord.is_online = False
        assert entity.available is False


@pytest.mark.asyncio
async def test_flash_rejected_when_offline(mock_hass, mock_entry):
    """Test that flashing is rejected early when device is offline."""
    coord = OpenHVACCoordinator(mock_hass, mock_entry)
    coord.evaluate_is_online = MagicMock(return_value=False)

    with pytest.raises(UpdateFailed) as exc_info:
        await coord.async_flash_target_firmware(brand="mitsubishi", version="1.0.0")

    assert "offline / unreachable" in str(exc_info.value)
