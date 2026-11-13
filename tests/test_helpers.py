"""Tests for LinkerLabs helper utilities and data models."""

from __future__ import annotations

from pathlib import Path
import sys

import pytest

from custom_components.linkerlabs.core.helpers import (
    clean_mac,
    format_mac_address,
    infer_brand_from_text,
    mac_suffix,
)
from custom_components.linkerlabs.core.models import (
    LinkerLabsConfigData,
    NodeInventoryData,
    OpenHVACDiscoveryCandidate,
)


def test_mac_helpers():
    """Test MAC address sanitization, canonical formatting, and suffixes."""
    raw = "A0:A3:B3:97:4B:30"
    assert clean_mac(raw) == "a0a3b3974b30"
    assert format_mac_address(raw) == "a0:a3:b3:97:4b:30"
    assert mac_suffix(raw, 6) == "974B30"
    assert mac_suffix(raw, 4) == "4B30"

    # Dash delimited
    dash_mac = "a0-a3-b3-97-4b-30"
    assert clean_mac(dash_mac) == "a0a3b3974b30"
    assert format_mac_address(dash_mac) == "a0:a3:b3:97:4b:30"

    # Short / Host fallback
    assert clean_mac("192.168.1.100") == "192.168.1.100"
    assert format_mac_address("192.168.1.100") == "192.168.1.100"
    assert mac_suffix("") == "DEV"


def test_infer_brand_from_text():
    """Test HVAC brand inference from metadata strings."""
    assert infer_brand_from_text("OpenHVAC Mitsubishi CN105") == "mitsubishi"
    assert infer_brand_from_text("Living Room Daikin S21") == "daikin"
    assert infer_brand_from_text("Panasonic AC Unit") == "panasonic"
    assert infer_brand_from_text("Hisense DruidBlack AC") == "hisense"
    assert infer_brand_from_text("Midea Smart Inverter") == "midea"
    assert infer_brand_from_text("Generic ESP32 HVAC") == "mitsubishi"


def test_linkerlabs_config_data_serialization():
    """Test LinkerLabsConfigData conversion to and from dictionary."""
    data = {
        "host": "192.168.3.214",
        "mac": "a0:a3:b3:97:4b:30",
        "model": "openhvac",
        "board_rev": "1.0",
        "brand": "mitsubishi",
        "firmware_version": "1.0.0",
        "active_slot": "ota_0",
        "ota_port": 3232,
    }

    config = LinkerLabsConfigData.from_dict(data)
    assert config.host == "192.168.3.214"
    assert config.mac == "a0:a3:b3:97:4b:30"
    assert config.brand == "mitsubishi"
    assert config.ota_port == 3232

    exported = config.to_dict()
    assert exported == data


def test_discovery_candidate_display_name():
    """Test OpenHVACDiscoveryCandidate friendly name formatting."""
    candidate = OpenHVACDiscoveryCandidate(
        entry_id="esphome_123",
        title="OpenHVAC Living Room",
        host="192.168.3.214",
        mac="a0:a3:b3:97:4b:30",
        brand="mitsubishi",
    )
    assert candidate.display_name == "OpenHVAC Living Room (192.168.3.214 - 4b:30)"


@pytest.mark.asyncio
async def test_entity_single_device_attachment():
    """Test that OpenHVACEntity attaches to parent ESPHome device with device_info=None."""
    from unittest.mock import MagicMock
    from custom_components.linkerlabs.entity import OpenHVACEntity

    # 1. Test case when parent ESPHome device exists
    mock_hass = MagicMock()
    mock_coordinator = MagicMock()
    mock_coordinator.hass = mock_hass
    mock_coordinator.mac = "a0:a3:b3:97:4b:30"
    mock_coordinator.clean_mac = "a0a3b3974b30"
    mock_coordinator.device_info = MagicMock()

    mock_parent = MagicMock()
    mock_parent.id = "esphome_device_id_123"

    with pytest.MonkeyPatch.context() as mp:
        mp.setattr("custom_components.linkerlabs.entity.async_get_parent_device", lambda hass, mac: mock_parent)
        entity = OpenHVACEntity(mock_coordinator, "firmware_update")
        assert entity._attr_device_info is None
        assert entity.device_entry == mock_parent

    # 2. Test fallback when no parent ESPHome device exists
    with pytest.MonkeyPatch.context() as mp:
        mp.setattr("custom_components.linkerlabs.entity.async_get_parent_device", lambda hass, mac: None)
        entity_fallback = OpenHVACEntity(mock_coordinator, "firmware_update")
        assert entity_fallback._attr_device_info == mock_coordinator.device_info


def test_reconcile_device_attachment():
    """Test that async_reconcile_device_attachment migrates entities and removes duplicate devices."""
    from unittest.mock import MagicMock
    from custom_components.linkerlabs.core.helpers import async_reconcile_device_attachment

    mock_hass = MagicMock()
    mock_parent = MagicMock()
    mock_parent.id = "parent_esphome_id"

    # Entities
    mock_ent1 = MagicMock(entity_id="update.test_firmware", device_id="old_duplicate_id")
    mock_ent2 = MagicMock(entity_id="sensor.test_sensor", device_id="parent_esphome_id")
    mock_ent_reg = MagicMock()
    mock_ent_reg.async_entries_for_config_entry.return_value = [mock_ent1, mock_ent2]

    # Duplicate device
    mock_dev_duplicate = MagicMock(id="old_duplicate_id")
    mock_dev_reg = MagicMock()
    mock_dev_reg.async_entries_for_config_entry.return_value = [mock_dev_duplicate]

    mock_er_module = MagicMock()
    mock_er_module.async_get.return_value = mock_ent_reg
    mock_er_module.async_entries_for_config_entry.return_value = [mock_ent1, mock_ent2]

    mock_dr_module = MagicMock()
    mock_dr_module.async_get.return_value = mock_dev_reg
    mock_dr_module.async_entries_for_config_entry.return_value = [mock_dev_duplicate]

    with pytest.MonkeyPatch.context() as mp:
        mp.setattr("custom_components.linkerlabs.core.helpers.async_get_parent_device", lambda hass, mac: mock_parent)
        mp.setattr("custom_components.linkerlabs.core.helpers.er", mock_er_module)
        mp.setattr("custom_components.linkerlabs.core.helpers.dr", mock_dr_module)

        result = async_reconcile_device_attachment(mock_hass, "entry_123", "a0:a3:b3:97:4b:30")
        assert result == mock_parent

        # Verify ent1 was updated to parent_esphome_id
        mock_ent_reg.async_update_entity.assert_called_once_with("update.test_firmware", device_id="parent_esphome_id")

        # Verify duplicate device was purged
        mock_dev_reg.async_remove_device.assert_called_once_with("old_duplicate_id")


def test_frontend_cache_key():
    """Test that frontend cache key is derived from content SHA-256."""
    from custom_components.linkerlabs import _sync_get_frontend_cache_key
    key = _sync_get_frontend_cache_key()
    assert isinstance(key, str)
    assert len(key) == 8


def test_node_inventory_data_model():
    """Test NodeInventoryData serialization and round-trip parsing."""
    raw = {
        "custom_notes": "Main server room AC",
        "indoor_model": "MSZ-GL12NA",
        "outdoor_model": "MUZ-GL12NA",
        "location_tag": "Bldg 3 Floor 2",
    }
    inv = NodeInventoryData.from_dict(raw)
    assert inv.custom_notes == "Main server room AC"
    assert inv.indoor_model == "MSZ-GL12NA"
    assert inv.outdoor_model == "MUZ-GL12NA"
    assert inv.location_tag == "Bldg 3 Floor 2"
    assert inv.to_dict() == raw

    # Defaults on empty dict
    empty = NodeInventoryData.from_dict({})
    assert empty.custom_notes == ""
    assert empty.indoor_model == ""
    assert empty.outdoor_model == ""
    assert empty.location_tag == ""



