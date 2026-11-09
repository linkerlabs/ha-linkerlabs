"""Constants for the LinkerLabs Firmware Manager integration."""

from __future__ import annotations

from typing import Final

try:
    from homeassistant.const import Platform
except ImportError:
    from enum import StrEnum

    class Platform(StrEnum):
        SELECT = "select"
        UPDATE = "update"
        BUTTON = "button"
        SENSOR = "sensor"

DOMAIN: Final = "linkerlabs"
MANUFACTURER: Final = "LinkerLabs"

# Network Ports
DEFAULT_API_PORT: Final = 6053
DEFAULT_OTA_PORT: Final = 3232

# Configuration Keys
CONF_HOST: Final = "host"
CONF_PORT: Final = "port"
CONF_OTA_PORT: Final = "ota_port"
CONF_MAC: Final = "mac"
CONF_MODEL: Final = "model"
CONF_BRAND: Final = "brand"
CONF_BOARD_REV: Final = "board_rev"
CONF_FIRMWARE_VERSION: Final = "firmware_version"
CONF_ACTIVE_SLOT: Final = "active_slot"
CONF_TARGET_BRAND: Final = "target_brand"

# Frontend Assets & URLs
URL_BASE: Final = "/linkerlabs_dist"
FRONTEND_FILE: Final = "openhvac-card.js"

# Services
SERVICE_FLASH_FIRMWARE: Final = "flash_firmware"

# GitHub Releases & OTA Management
GITHUB_FIRMWARE_REPO: Final = "LinkerLabs/openhvac-firmware"
GITHUB_API_RELEASES_URL: Final = (
    f"https://api.github.com/repos/{GITHUB_FIRMWARE_REPO}/releases"
)
MANIFEST_FILENAME: Final = "release_manifest.json"

# Supported Platforms for the Supervisor
PLATFORMS: Final = [
    Platform.UPDATE,
    Platform.BUTTON,
    Platform.SENSOR,
]

# Update Cadences
GITHUB_UPDATE_CHECK_INTERVAL_HOURS: Final = 6
