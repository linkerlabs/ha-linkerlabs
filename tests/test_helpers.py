"""Tests for LinkerLabs helper utilities and data models."""

from __future__ import annotations

from pathlib import Path

import pytest

from custom_components.linkerlabs.core.helpers import (
    async_get_unmanaged_openhvac_candidates,
    clean_mac,
    format_mac_address,
    infer_brand_from_text,
    is_flow_in_progress_or_configured,
    is_openhvac_device_or_entry,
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
    assert infer_brand_from_text("Generic ESP32 HVAC") is None
    assert infer_brand_from_text("openhvac-974b30") is None
    assert infer_brand_from_text("openhvac-daikin-123456") == "daikin"
    assert infer_brand_from_text("974B30 - OpenHVAC") is None
    assert infer_brand_from_text("Generic ESP32 HVAC", default="mitsubishi") == "mitsubishi"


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
        "diag_port": 8888,
        "api_port": 6053,
    }

    config = LinkerLabsConfigData.from_dict(data)
    assert config.host == "192.168.3.214"
    assert config.mac == "a0:a3:b3:97:4b:30"
    assert config.brand == "mitsubishi"
    assert config.ota_port == 3232
    assert config.diag_port == 8888
    assert config.api_port == 6053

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
    assert candidate.display_name == "OpenHVAC Living Room (192.168.3.214 - 74B30)"


@pytest.mark.asyncio
async def test_entity_single_device_attachment():
    """Test that OpenHVACEntity attaches to parent ESPHome device with device_info=None."""
    from unittest.mock import MagicMock

    from custom_components.linkerlabs.entity import OpenHVACEntity

    # 1. Test case when parent ESPHome device exists
    mock_hass = MagicMock()
    mock_node = MagicMock()
    mock_node.hass = mock_hass
    mock_node.mac = "a0:a3:b3:97:4b:30"
    mock_node.clean_mac = "a0a3b3974b30"
    mock_node.device_info = MagicMock()
    mock_coordinator = MagicMock(node=mock_node)

    mock_parent = MagicMock()
    mock_parent.id = "esphome_device_id_123"

    # 1. When parent ESPHome device exists: entity binds directly to parent with device_info = None
    with pytest.MonkeyPatch.context() as mp:
        mp.setattr("custom_components.linkerlabs.entity.async_get_parent_device", lambda hass, mac: mock_parent)
        entity = OpenHVACEntity(mock_coordinator, "firmware_update")
        assert entity._attr_device_info is None
        assert entity.device_entry == mock_parent

    # 2. When no parent ESPHome device exists: entity falls back to node.device_info
    with pytest.MonkeyPatch.context() as mp:
        mp.setattr("custom_components.linkerlabs.entity.async_get_parent_device", lambda hass, mac: None)
        entity_fallback = OpenHVACEntity(mock_coordinator, "firmware_update")
        assert entity_fallback._attr_device_info == mock_node.device_info


def test_reconcile_device_attachment():
    """Test that async_reconcile_device_attachment links companion via_device_id to parent ESPHome device."""
    from unittest.mock import MagicMock

    from custom_components.linkerlabs.core.helpers import async_reconcile_device_attachment

    mock_hass = MagicMock()
    mock_parent = MagicMock()
    mock_parent.id = "parent_esphome_id"

    # Companion device
    mock_dev_companion = MagicMock(id="linkerlabs_companion_id", via_device_id=None)
    mock_dev_reg = MagicMock()

    mock_ent_reg = MagicMock()
    mock_ent_reg.async_entries_for_config_entry.return_value = []

    mock_er_module = MagicMock()
    mock_er_module.async_get.return_value = mock_ent_reg

    mock_dr_module = MagicMock()
    mock_dr_module.async_get.return_value = mock_dev_reg
    mock_dr_module.async_entries_for_config_entry.return_value = [mock_dev_companion]

    with pytest.MonkeyPatch.context() as mp:
        mp.setattr("custom_components.linkerlabs.core.device_registry.async_get_parent_device", lambda hass, mac: mock_parent)
        mp.setattr("custom_components.linkerlabs.core.device_registry.er", mock_er_module)
        mp.setattr("custom_components.linkerlabs.core.device_registry.dr", mock_dr_module)

        result = async_reconcile_device_attachment(mock_hass, "entry_123", "a0:a3:b3:97:4b:30")
        assert result == mock_parent

        # Verify companion device was linked via via_device_id
        mock_dev_reg.async_update_device.assert_any_call("linkerlabs_companion_id", via_device_id="parent_esphome_id")
        # ESPHome's device name is never rewritten (ESPHome would put its own back at the next connect)
        assert all("name" not in call.kwargs for call in mock_dev_reg.async_update_device.call_args_list)


def test_reconcile_device_attachment_purges_legacy_select_and_update():
    """Test that async_reconcile_device_attachment purges obsolete select and update entities."""
    from unittest.mock import MagicMock

    from custom_components.linkerlabs.core.helpers import async_reconcile_device_attachment

    mock_hass = MagicMock()
    mock_parent = MagicMock()
    mock_parent.id = "parent_esphome_id"

    mock_select = MagicMock(
        domain="select",
        entity_id="select.openhvac_target_brand",
        unique_id="openhvac_a0a3b3974b30_target_brand",
    )
    mock_update = MagicMock(
        domain="update",
        entity_id="update.openhvac_firmware",
        unique_id="openhvac_a0a3b3974b30_firmware_update",
    )
    mock_sensor = MagicMock(
        domain="sensor",
        entity_id="sensor.openhvac_voltage",
        unique_id="openhvac_a0a3b3974b30_voltage",
        device_id="parent_esphome_id",
    )
    mock_ent_reg = MagicMock()
    mock_ent_reg.async_entries_for_config_entry.return_value = [mock_select, mock_update, mock_sensor]

    mock_dev_reg = MagicMock()
    mock_dev_reg.async_entries_for_config_entry.return_value = []

    mock_er_module = MagicMock()
    mock_er_module.async_get.return_value = mock_ent_reg
    mock_er_module.async_entries_for_config_entry.return_value = [mock_select, mock_update, mock_sensor]

    mock_dr_module = MagicMock()
    mock_dr_module.async_get.return_value = mock_dev_reg
    mock_dr_module.async_entries_for_config_entry.return_value = []

    with pytest.MonkeyPatch.context() as mp:
        mp.setattr("custom_components.linkerlabs.core.device_registry.async_get_parent_device", lambda hass, mac: mock_parent)
        mp.setattr("custom_components.linkerlabs.core.device_registry.er", mock_er_module)
        mp.setattr("custom_components.linkerlabs.core.device_registry.dr", mock_dr_module)

        result = async_reconcile_device_attachment(mock_hass, "entry_123", "a0:a3:b3:97:4b:30")
        assert result == mock_parent

        # Verify legacy select and update entities were purged
        mock_ent_reg.async_remove.assert_any_call("select.openhvac_target_brand")
        mock_ent_reg.async_remove.assert_any_call("update.openhvac_firmware")


def test_reconcile_device_attachment_purges_legacy_diagnostic_sensors():
    """Test that async_reconcile_device_attachment purges legacy orphaned diagnostic sensors.

    Per strict 3-tier plane separation, template diagnostic entities
    (*_firmware_version, *_ip_address, *_mac_address, *_connected_ssid)
    from previous firmware must be unlinked from the registry to avoid database recorder bloat.
    """
    from unittest.mock import MagicMock

    from custom_components.linkerlabs.core.helpers import async_reconcile_device_attachment

    mock_hass = MagicMock()
    mock_parent = MagicMock()
    mock_parent.id = "parent_esphome_id"

    # Legacy diagnostic sensors
    mock_fw_sensor = MagicMock(
        domain="sensor",
        entity_id="sensor.openhvac_firmware_version",
        unique_id="openhvac_a0a3b3974b30_firmware_version",
    )
    mock_ip_sensor = MagicMock(
        domain="sensor",
        entity_id="sensor.openhvac_ip_address",
        unique_id="openhvac_a0a3b3974b30_ip_address",
    )
    mock_mac_sensor = MagicMock(
        domain="sensor",
        entity_id="sensor.openhvac_mac_address",
        unique_id="openhvac_a0a3b3974b30_mac_address",
    )
    mock_ssid_sensor = MagicMock(
        domain="sensor",
        entity_id="sensor.openhvac_connected_ssid",
        unique_id="openhvac_a0a3b3974b30_connected_ssid",
    )
    # Legitimate non-legacy sensor (should NOT be purged)
    mock_valid_sensor = MagicMock(
        domain="sensor",
        entity_id="sensor.openhvac_active_slot",
        unique_id="openhvac_a0a3b3974b30_active_slot",
    )

    mock_ent_reg = MagicMock()
    mock_ent_reg.async_entries_for_config_entry.return_value = [
        mock_fw_sensor,
        mock_ip_sensor,
        mock_mac_sensor,
        mock_ssid_sensor,
        mock_valid_sensor,
    ]

    mock_dev_reg = MagicMock()
    mock_dev_reg.async_entries_for_config_entry.return_value = []

    mock_er_module = MagicMock()
    mock_er_module.async_get.return_value = mock_ent_reg
    mock_er_module.async_entries_for_config_entry.return_value = [
        mock_fw_sensor,
        mock_ip_sensor,
        mock_mac_sensor,
        mock_ssid_sensor,
        mock_valid_sensor,
    ]
    mock_er_module.async_entries_for_device.return_value = []

    mock_dr_module = MagicMock()
    mock_dr_module.async_get.return_value = mock_dev_reg
    mock_dr_module.async_entries_for_config_entry.return_value = []

    with pytest.MonkeyPatch.context() as mp:
        mp.setattr("custom_components.linkerlabs.core.device_registry.async_get_parent_device", lambda hass, mac: mock_parent)
        mp.setattr("custom_components.linkerlabs.core.device_registry.er", mock_er_module)
        mp.setattr("custom_components.linkerlabs.core.device_registry.dr", mock_dr_module)

        result = async_reconcile_device_attachment(mock_hass, "entry_123", "a0:a3:b3:97:4b:30")
        assert result == mock_parent

        # Verify all 4 legacy diagnostic sensors were permanently purged
        mock_ent_reg.async_remove.assert_any_call("sensor.openhvac_firmware_version")
        mock_ent_reg.async_remove.assert_any_call("sensor.openhvac_ip_address")
        mock_ent_reg.async_remove.assert_any_call("sensor.openhvac_mac_address")
        mock_ent_reg.async_remove.assert_any_call("sensor.openhvac_connected_ssid")

        # Verify valid sensors were NOT purged
        removed_ids = [call.args[0] for call in mock_ent_reg.async_remove.call_args_list]
        assert "sensor.openhvac_active_slot" not in removed_ids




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
        "rollback_alert": {},
    }
    inv = NodeInventoryData.from_dict(raw)
    assert inv.custom_notes == "Main server room AC"
    assert inv.indoor_model == "MSZ-GL12NA"
    assert inv.outdoor_model == "MUZ-GL12NA"
    assert inv.location_tag == "Bldg 3 Floor 2"
    assert inv.to_dict() == {**raw, "boot": {}, "restarts": {}, "release_channel": None}

    # Defaults on empty dict
    empty = NodeInventoryData.from_dict({})
    assert empty.custom_notes == ""
    assert empty.indoor_model == ""
    assert empty.outdoor_model == ""
    assert empty.location_tag == ""


def test_is_openhvac_device_or_entry():
    """Our boards are recognised by manufacturer + model or by hostname, never by a name that can change."""
    from unittest.mock import MagicMock

    # ESPHome derives manufacturer and model from the project name `linkerlabs.openhvac`
    board = MagicMock(manufacturer="linkerlabs", model="openhvac", name="Hisense - OpenHVAC", name_by_user=None)
    assert is_openhvac_device_or_entry(device=board) is True
    # our own model text on the device ("OPENHVAC Rev 1.0") still matches, whatever the case
    assert is_openhvac_device_or_entry(device=MagicMock(manufacturer="LinkerLabs", model="OPENHVAC Rev 1.0")) is True
    # the hostname on the ESPHome entry
    assert is_openhvac_device_or_entry(entry=MagicMock(title="x", data={"device_name": "openhvac-974b30"})) is True

    # a renamed board still matches; a plug named like one does not
    renamed = MagicMock(manufacturer="linkerlabs", model="openhvac", name="Living room AC", name_by_user="Attic")
    assert is_openhvac_device_or_entry(device=renamed) is True
    named_like_us = MagicMock(manufacturer="Sonoff", model="S31", name="OpenHVAC lamp", name_by_user="OpenHVAC")
    assert is_openhvac_device_or_entry(device=named_like_us) is False
    assert is_openhvac_device_or_entry(entry=MagicMock(title="OpenHVAC plug", data={"device_name": "plug-1"})) is False
    # another LinkerLabs product is not an OpenHVAC board
    assert is_openhvac_device_or_entry(device=MagicMock(manufacturer="linkerlabs", model="gate-controller")) is False

    generic_dev = MagicMock(manufacturer="Sonoff", model="S31", name="Living Room Lamp", name_by_user=None)
    generic_entry = MagicMock(title="Sonoff Plug", data={"device_name": "living-room-plug", "host": "192.168.1.50"})
    assert is_openhvac_device_or_entry(device=generic_dev, entry=generic_entry) is False
    assert is_openhvac_device_or_entry(device=None, entry=None) is False


def test_is_flow_in_progress_or_configured():
    """Test deduplication logic for active flows and configured entries."""
    from unittest.mock import MagicMock

    from custom_components.linkerlabs.const import CONF_HOST, CONF_MAC

    mock_hass = MagicMock()

    # Case 1: Already configured by MAC
    configured_entry = MagicMock()
    configured_entry.data = {CONF_MAC: "a0:a3:b3:97:4b:30", CONF_HOST: "192.168.3.214"}
    mock_hass.config_entries.async_entries.return_value = [configured_entry]
    mock_hass.config_entries.flow.async_progress_by_handler.return_value = []

    assert is_flow_in_progress_or_configured(mock_hass, "a0:a3:b3:97:4b:30") is True
    assert is_flow_in_progress_or_configured(mock_hass, "11:22:33:44:55:66", host="192.168.3.214") is True
    assert is_flow_in_progress_or_configured(mock_hass, "11:22:33:44:55:66", host="192.168.3.99") is False

    # Case 2: In-flight config flow by unique_id
    mock_hass.config_entries.async_entries.return_value = []
    in_flight_flow = {
        "context": {"unique_id": "a0:a3:b3:97:4b:30"},
        "data": {},
    }
    mock_hass.config_entries.flow.async_progress_by_handler.return_value = [in_flight_flow]
    assert is_flow_in_progress_or_configured(mock_hass, "a0:a3:b3:97:4b:30") is True
    assert is_flow_in_progress_or_configured(mock_hass, "11:22:33:44:55:66") is False


def test_async_get_unmanaged_openhvac_candidates_filtering():
    """Test that candidate scanning includes OpenHVAC devices and excludes generic ESPHome devices."""
    from unittest.mock import MagicMock

    from custom_components.linkerlabs.const import DOMAIN

    mock_hass = MagicMock()

    # 1. Existing LinkerLabs entries (none)
    mock_hass.config_entries.async_entries.side_effect = lambda domain: (
        [] if domain == DOMAIN else [
            # OpenHVAC entry (should be candidate)
            MagicMock(
                entry_id="esphome_openhvac",
                title="OpenHVAC Living Room",
                unique_id="a0:a3:b3:97:4b:30",
                data={"host": "192.168.3.214", "device_name": "openhvac-mitsubishi"},
            ),
            # Generic ESPHome smart plug (MUST BE IGNORED)
            MagicMock(
                entry_id="esphome_plug",
                title="Kitchen Coffee Maker",
                unique_id="11:22:33:44:55:66",
                data={"host": "192.168.3.50", "device_name": "kitchen-plug"},
            ),
        ]
    )

    with pytest.MonkeyPatch.context() as mp:
        mp.setattr(
            "custom_components.linkerlabs.core.discovery_fsm.async_get_parent_device",
            lambda hass, mac: None,
        )
        candidates = async_get_unmanaged_openhvac_candidates(mock_hass)

    assert len(candidates) == 1
    assert candidates[0].entry_id == "esphome_openhvac"
    assert candidates[0].mac == "a0:a3:b3:97:4b:30"
    assert candidates[0].brand == "mitsubishi"


class _StrictDeviceRegistry:
    """Device registry with HA's real lookup signature: a call shaped like a removed/changed API raises."""

    def __init__(self, finder):
        self._finder = finder

    def async_get_devices(self, *, identifiers=None, connections=None, config_entry_id=None):
        return self._finder(connections)


def test_async_get_parent_device_lookup():
    """Test async_get_parent_device resolves the device owning the MAC connection and requires an ESPHome entry."""
    from unittest.mock import MagicMock

    from custom_components.linkerlabs.const import ESPHOME_DOMAIN
    from custom_components.linkerlabs.core.helpers import async_get_parent_device

    mock_hass = MagicMock()
    mock_dev_reg = MagicMock()

    # A MAC connection belongs to exactly one device; it is the parent only if an ESPHome entry owns it
    dev_esphome = MagicMock(config_entry_id="entry_esphome")
    dev_other = MagicMock(config_entry_id="entry_other")
    owner = {"device": dev_esphome}
    mock_dev_reg = _StrictDeviceRegistry(lambda connections: [owner["device"]])

    mock_entry_esphome = MagicMock(domain=ESPHOME_DOMAIN)
    mock_entry_other = MagicMock(domain="other_domain")

    mock_hass.config_entries.async_get_entry.side_effect = lambda eid: (
        mock_entry_esphome if eid == "entry_esphome" else mock_entry_other
    )

    with pytest.MonkeyPatch.context() as mp:
        mp.setattr("homeassistant.helpers.device_registry.async_get", lambda hass: mock_dev_reg)
        result = async_get_parent_device(mock_hass, "a0:a3:b3:97:4b:30")

    assert result is dev_esphome

    owner["device"] = dev_other
    with pytest.MonkeyPatch.context() as mp:
        mp.setattr("homeassistant.helpers.device_registry.async_get", lambda hass: mock_dev_reg)
        assert async_get_parent_device(mock_hass, "a0:a3:b3:97:4b:30") is None


def test_async_reconcile_device_leaves_parent_untouched_and_links_via_device():
    """Test async_reconcile_device_attachment leaves ESPHome parent pristine and links companion via_device."""
    from unittest.mock import MagicMock

    from custom_components.linkerlabs.core.device_registry import async_reconcile_device_attachment

    mock_hass = MagicMock()
    mock_dev_reg = MagicMock()
    mock_ent_reg = MagicMock()

    mock_ent_reg.async_entries_for_config_entry.return_value = []

    # Parent ESPHome device
    parent_dev = MagicMock(
        id="parent_dev_123",
        name="Living Room AC",
        config_entry_id="esphome_entry_1",
    )

    # Companion device belonging to LinkerLabs config entry
    companion_dev = MagicMock(
        id="linkerlabs_companion_dev",
        via_device_id=None,
    )
    mock_dev_reg.async_entries_for_config_entry.return_value = [companion_dev]

    with pytest.MonkeyPatch.context() as mp:
        mp.setattr(
            "custom_components.linkerlabs.core.device_registry.async_get_parent_device",
            lambda hass, mac: parent_dev,
        )
        mp.setattr("custom_components.linkerlabs.core.device_registry.dr.async_get", lambda hass: mock_dev_reg)
        mp.setattr(
            "custom_components.linkerlabs.core.device_registry.dr.async_entries_for_config_entry",
            lambda dev_reg, cfg_id: [companion_dev],
        )
        mp.setattr("custom_components.linkerlabs.core.device_registry.er.async_get", lambda hass: mock_ent_reg)

        result = async_reconcile_device_attachment(mock_hass, "linkerlabs_cfg", "a0:a3:b3:97:4b:30")

    assert result is parent_dev
    # Verify async_update_device was called on the COMPANION device with via_device_id pointing to parent
    mock_dev_reg.async_update_device.assert_any_call("linkerlabs_companion_dev", via_device_id="parent_dev_123")
    assert all("name" not in call.kwargs for call in mock_dev_reg.async_update_device.call_args_list)
    # The ESPHome config entry (its title) is never touched
    mock_hass.config_entries.async_update_entry.assert_not_called()


def test_the_device_link_sets_the_panel_url_and_serial_but_never_the_name():
    from unittest.mock import MagicMock

    from custom_components.linkerlabs.const import URL_PANEL_NAVIGATE
    from custom_components.linkerlabs.core.device_registry import async_link_device_to_panel

    mock_hass = MagicMock()
    mock_dev_reg = MagicMock()
    parent_dev = MagicMock(id="parent_dev_123", configuration_url=None, serial_number=None)
    parent_dev.name = "openhvac-974b30"

    with pytest.MonkeyPatch.context() as mp:
        mp.setattr("custom_components.linkerlabs.core.device_registry.dr.async_get", lambda hass: mock_dev_reg)
        async_link_device_to_panel(mock_hass, parent_dev, "a0:a3:b3:97:4b:30")

    mock_dev_reg.async_update_device.assert_called_once_with(
        "parent_dev_123", configuration_url=URL_PANEL_NAVIGATE, serial_number="LL-OH10-74B30"
    )
    mock_hass.config_entries.async_update_entry.assert_not_called()  # the ESPHome entry title stays ESPHome's


def test_the_device_link_writes_nothing_when_it_is_already_there():
    from unittest.mock import MagicMock

    from custom_components.linkerlabs.const import URL_PANEL_NAVIGATE
    from custom_components.linkerlabs.core.device_registry import async_link_device_to_panel

    mock_dev_reg = MagicMock()
    parent_dev = MagicMock(id="p", configuration_url=URL_PANEL_NAVIGATE, serial_number="LL-OH10-74B30")
    with pytest.MonkeyPatch.context() as mp:
        mp.setattr("custom_components.linkerlabs.core.device_registry.dr.async_get", lambda hass: mock_dev_reg)
        async_link_device_to_panel(MagicMock(), parent_dev, "a0:a3:b3:97:4b:30")
    mock_dev_reg.async_update_device.assert_not_called()


def test_async_get_parent_device_strictly_requires_adopted_esphome():
    """Verify async_get_parent_device returns None if a matching device has no adopted ESPHome config entry."""
    from unittest.mock import MagicMock

    from homeassistant.helpers.device_registry import CONNECTION_NETWORK_MAC

    from custom_components.linkerlabs.const import ESPHOME_DOMAIN
    from custom_components.linkerlabs.core.device_registry import async_get_parent_device

    mock_hass = MagicMock()
    mock_dev_reg = MagicMock()

    mac = "a0:a3:b3:97:4b:30"
    conn = (CONNECTION_NETWORK_MAC, mac)

    # 1. Device exists in registry (e.g. from Zeroconf / DHCP stub), but has no adopted ESPHome entry
    unadopted_dev = MagicMock(
        id="unadopted_dev_1",
        connections={conn},
        config_entry_id="some_other_domain_entry",
    )
    mock_dev_reg = _StrictDeviceRegistry(lambda connections: [unadopted_dev])

    mock_other_entry = MagicMock(domain="other_domain")
    mock_hass.config_entries.async_get_entry.return_value = mock_other_entry

    with pytest.MonkeyPatch.context() as mp:
        mp.setattr("custom_components.linkerlabs.core.device_registry.dr.async_get", lambda h: mock_dev_reg)
        parent = async_get_parent_device(mock_hass, mac)
        assert parent is None

    # 2. When ESPHome is adopted, async_get_parent_device successfully returns the parent device
    adopted_dev = MagicMock(
        id="adopted_esphome_dev",
        connections={conn},
        config_entry_id="esphome_entry_123",
    )
    mock_dev_reg = _StrictDeviceRegistry(lambda connections: [adopted_dev])
    mock_esphome_entry = MagicMock(domain=ESPHOME_DOMAIN)
    mock_hass.config_entries.async_get_entry.return_value = mock_esphome_entry

    with pytest.MonkeyPatch.context() as mp:
        mp.setattr("custom_components.linkerlabs.core.device_registry.dr.async_get", lambda h: mock_dev_reg)
        parent = async_get_parent_device(mock_hass, mac)
        assert parent is adopted_dev


def test_format_serial():
    """Test the serial number formatting helper."""
    from custom_components.linkerlabs.core.helpers import format_openhvac_serial

    assert format_openhvac_serial("A0:B1:C2:D3:E4:F5") == "LL-OH10-3E4F5"


def test_async_get_entry_coordinator():
    """Test resolving the coordinator from runtime_data only (no hub fallback)."""
    from unittest.mock import MagicMock

    from custom_components.linkerlabs.core.helpers import async_get_entry_coordinator
    mock_hass = MagicMock()
    mock_coord = MagicMock()

    # Case 1: modern HA Core runtime_data
    entry_with_runtime = MagicMock(runtime_data=MagicMock(coordinator=mock_coord))
    assert async_get_entry_coordinator(mock_hass, entry_with_runtime) is mock_coord

    # Case 2: before setup completes there is no runtime_data -> no coordinator
    entry_without_runtime = MagicMock(runtime_data=None, entry_id="entry_123")
    assert async_get_entry_coordinator(mock_hass, entry_without_runtime) is None


@pytest.mark.asyncio
async def test_async_io_helpers(tmp_path: Path):
    """Test non-blocking JSON and binary file I/O helpers."""
    from unittest.mock import MagicMock

    from custom_components.linkerlabs.core.helpers import (
        async_read_json_file,
        async_write_bytes_file,
        async_write_json_file,
    )

    mock_hass = MagicMock()

    async def _mock_exec(fn, *args, **kwargs):
        return fn(*args, **kwargs)

    mock_hass.async_add_executor_job = _mock_exec

    test_json_path = tmp_path / "sub" / "data.json"
    payload = {"brand": "mitsubishi", "version": "v1.0.0"}

    # Write and read JSON
    await async_write_json_file(mock_hass, test_json_path, payload)
    read_data = await async_read_json_file(mock_hass, test_json_path)
    assert read_data == payload

    # Read non-existent
    assert await async_read_json_file(mock_hass, tmp_path / "non_existent.json") is None

    # Write binary
    test_bin_path = tmp_path / "sub" / "firmware.bin"
    bin_content = b"\x00\x01\x02\x03\x04"
    await async_write_bytes_file(mock_hass, test_bin_path, bin_content)
    assert test_bin_path.read_bytes() == bin_content


@pytest.mark.asyncio
async def test_node_serializer_and_release_manager():
    """Test NodeReleaseManager and serialize_fleet_node in isolation."""
    from unittest.mock import AsyncMock, MagicMock

    from custom_components.linkerlabs.core.helpers import (
        NodeReleaseManager,
        serialize_fleet_node,
    )
    from custom_components.linkerlabs.net.github_client import (
        BrandChannelData,
        ChannelRelease,
        ChannelsCatalog,
    )

    # 2. NodeReleaseManager
    mock_node = MagicMock()
    mock_node.brand = "mitsubishi"
    mock_node.installed_version = "v1.2.0"
    mock_node.target_brand = "mitsubishi"
    mock_node.entry = MagicMock(options={})
    mock_node.github_manager = MagicMock()

    catalog = ChannelsCatalog(
        schema_version=1,
        generated_at="2026-11-16T12:00:00Z",
        brands={
            "mitsubishi": BrandChannelData(
                brand="mitsubishi",
                brand_name="Mitsubishi Electric",
                display_name="Mitsubishi Electric CN105",
                protocol_port="CN105",
                stable=ChannelRelease(
                    tag="v1.2.3",
                    version="v1.2.3",
                    channel="stable",
                    release_url="http://example.com/rel",
                    ota_url="http://example.com/fw.bin",
                    sha256="abc123",
                    size_bytes=1024,
                ),
                prerelease=None,
                history=[
                    ChannelRelease(
                        tag="v1.2.3",
                        version="v1.2.3",
                        channel="stable",
                        release_url="http://example.com/rel",
                        ota_url="http://example.com/fw.bin",
                        sha256="abc123",
                        size_bytes=1024,
                    ),
                    ChannelRelease(
                        tag="v1.2.2",
                        version="v1.2.2",
                        channel="stable",
                        release_url="http://example.com/rel-old",
                        ota_url="http://example.com/fw-old.bin",
                        sha256="def456",
                        size_bytes=1024,
                    ),
                ],
            )
        },
    )
    mock_node.github_manager.async_get_channels = AsyncMock(return_value=catalog)

    rel_mgr = NodeReleaseManager(mock_node)
    await rel_mgr.async_refresh_releases()

    assert rel_mgr.latest_version == "v1.2.3"
    assert rel_mgr.latest_stable_version == "v1.2.3"
    assert "v1.2.3" in rel_mgr.available_releases
    assert "v1.2.2" in rel_mgr.available_releases
    assert rel_mgr.available_brands == ["mitsubishi"]
    assert rel_mgr.target_firmware_version == "v1.2.3"

    # 3. serialize_fleet_node
    from custom_components.linkerlabs.core.node_actions import ActionState
    from custom_components.linkerlabs.core.node_ota import OtaState
    from custom_components.linkerlabs.core.node_presence import PresenceState
    from custom_components.linkerlabs.core.node_telemetry import TelemetryState

    mock_node.hass = MagicMock()
    mock_node.hass.states.get.return_value = None
    mock_node.entry_id = "test_entry"
    mock_node.node_id = "openhvac_a0a3b3974b30"
    mock_node.mac = "A0:A3:B3:97:4B:30"
    mock_node.clean_mac = "a0a3b3974b30"
    mock_node.formatted_mac = "a0:a3:b3:97:4b:30"
    mock_node.host = "192.168.3.214"
    mock_node.ota_port = 3232
    mock_node.model = "openhvac"
    mock_node.board_rev = "1.0"
    mock_node.is_online = True
    mock_node.last_seen = None
    mock_node.presence_state = PresenceState.ONLINE
    mock_node.telemetry_state = TelemetryState.OFF
    mock_node.is_focused = False
    mock_node.effective_interval_s = 30.0
    mock_node.ota_in_progress = False
    mock_node.ota_state = OtaState.IDLE
    mock_node.ota_progress_percentage = 0.0
    mock_node.action_in_progress = False
    mock_node.action_state = ActionState.IDLE
    mock_node.status_message = "Ready"
    mock_node.is_verbose_debug = False
    mock_node.advanced_telemetry = {}
    mock_node.last_telemetry_snapshot = {}
    mock_node.custom_notes = ""
    mock_node.indoor_model = ""
    mock_node.outdoor_model = ""
    mock_node.location_tag = ""
    mock_node.active_slot = "ota_0"
    mock_node.available_brands = ["mitsubishi"]
    mock_node.available_brand_descriptors = []
    mock_node.available_releases = ["v1.2.3"]

    serialized = serialize_fleet_node(mock_node)
    assert serialized["node_id"] == "openhvac_a0a3b3974b30"
    assert serialized["clean_mac"] == "a0a3b3974b30"
    assert "device_id" in serialized  # the panel links to the ESPHome device page with it
    assert serialized["brand"] == "mitsubishi"
    assert serialized["has_security_key"] is False  # no ESPHome entry holds one; the key itself is never serialized
    assert serialized["presence_state"] == "online"
    assert serialized["ota_state"] == "idle"
    assert serialized["is_online"] is True
    assert serialized["last_seen"] is not None


def test_sync_hardware_from_telemetry_board_identity_and_canonicalization():
    """Verify NodeIdentitySync.sync_from_telemetry ingests board_name, board_rev, and triggers canonicalization on brand discovery."""
    from unittest.mock import MagicMock, patch

    from custom_components.linkerlabs.core.node import OpenHVACNodeController

    mock_hass = MagicMock()
    mock_entry = MagicMock()
    mock_entry.data = {}
    mock_entry.options = {}
    mock_entry.entry_id = "test_entry_id"

    with patch.object(OpenHVACNodeController, "async_setup_state_tracking"):
        node = OpenHVACNodeController(mock_hass, mock_entry)

    # Initial unpopulated state
    assert node.model is None
    assert node.board_rev is None

    # Ingest observational telemetry payload
    telemetry_payload = {
        "board_name": "openhvac",
        "board_rev": "1.0",
        "brand": "hisense",
        "running_slot": "ota_0",
        "firmware_version": "0.1.0-alpha.6",
    }

    with patch("custom_components.linkerlabs.core.node_identity.async_get_parent_device") as mock_get_parent:
        mock_parent = MagicMock()
        mock_get_parent.return_value = mock_parent

        node._identity.sync_from_telemetry(telemetry_payload)

        assert node.model == "openhvac"
        assert node.board_rev == "1.0"
        assert node.brand == "hisense"
        assert node.clean_model == "OPENHVAC Rev 1.0"

        # A brand change never rewrites an entry title (ESPHome's or ours)
        assert all("title" not in call.kwargs for call in mock_hass.config_entries.async_update_entry.call_args_list)











# ------------------------------------------------------- single-owner devices


class _DeprecatedAccessRaises:
    """A device that, like Core 2026.10, refuses the old multi-entry properties."""

    def __init__(self, config_entry_id):
        self.config_entry_id = config_entry_id

    @property
    def config_entries(self):
        raise AssertionError("DeviceEntry.config_entries is deprecated")

    @property
    def primary_config_entry(self):
        raise AssertionError("DeviceEntry.primary_config_entry is deprecated")


def test_the_owner_is_the_single_config_entry_id_and_nothing_deprecated_is_read():
    from custom_components.linkerlabs.core.device_registry import get_device_owner_entry_id

    assert get_device_owner_entry_id(_DeprecatedAccessRaises("esphome_entry_1")) == "esphome_entry_1"


def test_a_device_without_an_owner_has_none():
    from unittest.mock import MagicMock

    from custom_components.linkerlabs.core.device_registry import get_device_owner_entry_id

    assert get_device_owner_entry_id(None) is None
    assert get_device_owner_entry_id(_DeprecatedAccessRaises(None)) is None
    assert get_device_owner_entry_id(MagicMock()) is None  # an attribute that is not an id string
