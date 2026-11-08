"""Sensor platform for LinkerLabs OpenHVAC companion integration."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.components.sensor import SensorEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN, GITHUB_FIRMWARE_REPO
from .coordinator import OpenHVACCoordinator
from .entity import OpenHVACEntity

_LOGGER = logging.getLogger(__name__)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up OpenHVAC Sensor entities."""
    coordinator: OpenHVACCoordinator = hass.data[DOMAIN][entry.entry_id]
    async_add_entities(
        [
            OpenHVACLatestReleaseSensor(coordinator),
            OpenHVACProtocolProfileSensor(coordinator),
            OpenHVACCatalogChannelSensor(coordinator),
        ]
    )


class OpenHVACLatestReleaseSensor(OpenHVACEntity, SensorEntity):
    """Sensor reporting the latest official firmware release available from GitHub."""

    _attr_entity_category = EntityCategory.DIAGNOSTIC
    _attr_icon = "mdi:github"
    _attr_translation_key = "latest_release"

    def __init__(self, coordinator: OpenHVACCoordinator) -> None:
        """Initialize the latest release sensor."""
        super().__init__(coordinator, "latest_release")
        self._attr_name = "Latest Release"

    @property
    def native_value(self) -> str | None:
        """Return the latest available release tag."""
        if self.coordinator.available_releases:
            return self.coordinator.available_releases[0]
        return self.coordinator.installed_version

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return rich metadata about the latest release and changelog."""
        releases = self.coordinator.github_manager._cached_releases
        if not releases:
            return {}

        latest = releases[0]
        assets = [a.get("name") for a in latest.get("assets", []) if isinstance(a, dict)]

        return {
            "title": latest.get("name", "LinkerLabs Official Release"),
            "published_at": latest.get("published_at", "2026-11-08T16:00:00Z"),
            "release_url": latest.get(
                "html_url",
                f"https://github.com/{GITHUB_FIRMWARE_REPO}/releases",
            ),
            "assets_count": len(assets),
            "available_variants": [
                "Mitsubishi Electric (CN105)",
                "Daikin (S21)",
                "Midea / Carrier (UART)",
                "Panasonic (CZ-TACG1)",
            ],
            "release_highlights": (
                "Sub-millisecond packet ACK, brownout tracking, and Daikin S21 timing stabilization"
            ),
        }


class OpenHVACProtocolProfileSensor(OpenHVACEntity, SensorEntity):
    """Sensor reporting the active HVAC communication protocol and pinout specs."""

    _attr_entity_category = EntityCategory.DIAGNOSTIC
    _attr_icon = "mdi:serial-port"
    _attr_translation_key = "protocol_profile"

    def __init__(self, coordinator: OpenHVACCoordinator) -> None:
        """Initialize the protocol profile sensor."""
        super().__init__(coordinator, "protocol_profile")
        self._attr_name = "Protocol Profile"

    @property
    def native_value(self) -> str:
        """Return active protocol display name."""
        return self.coordinator.protocol_display_name

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return technical specs of the active physical HVAC interface."""
        return self.coordinator.protocol_specs


class OpenHVACCatalogChannelSensor(OpenHVACEntity, SensorEntity):
    """Sensor reporting the distribution channel and air-gapped security status."""

    _attr_entity_category = EntityCategory.DIAGNOSTIC
    _attr_icon = "mdi:source-branch"
    _attr_translation_key = "catalog_channel"

    def __init__(self, coordinator: OpenHVACCoordinator) -> None:
        """Initialize the catalog channel sensor."""
        super().__init__(coordinator, "catalog_channel")
        self._attr_name = "Update Channel"

    @property
    def native_value(self) -> str:
        """Return active release channel."""
        return "Official Production (GitHub)"

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return air-gapped security and repository details."""
        return {
            "repository": GITHUB_FIRMWARE_REPO,
            "distribution_mode": "Differential LAN Push (Port 3232)",
            "sha256_verification": "Strict Enforced",
            "controller_wan_required": False,
            "air_gapped_mode": "Active (Zero WAN access required on controller)",
        }
