"""Tests for LinkerLabs helper utilities and data models."""

from __future__ import annotations

from pathlib import Path
import sys

_COMPONENT_PATH = Path(__file__).parents[1] / "custom_components" / "linkerlabs"
if str(_COMPONENT_PATH) not in sys.path:
    sys.path.insert(0, str(_COMPONENT_PATH))

import pytest

from helpers import (
    clean_mac,
    format_mac_address,
    infer_brand_from_text,
    mac_suffix,
)
from models import (
    LinkerLabsConfigData,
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
