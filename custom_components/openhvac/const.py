"""Constants for the LinkerLabs OpenHVAC companion integration."""

from __future__ import annotations

from typing import Final
from homeassistant.const import Platform

DOMAIN: Final = "openhvac"
MANUFACTURER: Final = "LinkerLabs"

# Network Ports
DEFAULT_API_PORT: Final = 6053
DEFAULT_OTA_PORT: Final = 3232

# Configuration Keys
CONF_HOST: Final = "host"
CONF_PORT: Final = "port"
CONF_OTA_PORT: Final = "ota_port"
CONF_NOISE_PSK: Final = "noise_psk"
CONF_MAC: Final = "mac"
CONF_BRAND: Final = "brand"
CONF_BOARD_REV: Final = "board_rev"
CONF_FIRMWARE_VERSION: Final = "firmware_version"
CONF_ESPHOME_ENTRY_ID: Final = "esphome_entry_id"
CONF_TARGET_BRAND: Final = "target_brand"

# GitHub Releases & OTA Management
GITHUB_FIRMWARE_REPO: Final = "LinkerLabs/openhvac-firmware"
GITHUB_API_RELEASES_URL: Final = (
    f"https://api.github.com/repos/{GITHUB_FIRMWARE_REPO}/releases"
)
MANIFEST_FILENAME: Final = "release_manifest.json"

# Supported Platforms (Lean Companion Architecture)
PLATFORMS: Final = [
    Platform.SELECT,
    Platform.UPDATE,
    Platform.BUTTON,
    Platform.SENSOR,
]

# Update Cadences
GITHUB_UPDATE_CHECK_INTERVAL_HOURS: Final = 6
