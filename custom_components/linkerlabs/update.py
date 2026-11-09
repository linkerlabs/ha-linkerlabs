"""Update platform for LinkerLabs OpenHVAC firmware management."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.components.update import (
    UpdateDeviceClass,
    UpdateEntity,
    UpdateEntityFeature,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN, GITHUB_FIRMWARE_REPO
from .coordinator import OpenHVACCoordinator
from .entity import OpenHVACEntity
from .github_client import normalize_version
from .helpers import (
    async_get_device_area_name,
    async_get_parent_device,
    mac_suffix,
)

_LOGGER = logging.getLogger(__name__)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up OpenHVAC Update entity."""
    coordinator: OpenHVACCoordinator = hass.data[DOMAIN][entry.entry_id]
    async_add_entities([OpenHVACUpdateEntity(coordinator)])


class OpenHVACUpdateEntity(OpenHVACEntity, UpdateEntity):
    """Update entity managing Over-The-Air (OTA) firmware flashing."""

    _attr_device_class = UpdateDeviceClass.FIRMWARE
    _attr_supported_features = (
        UpdateEntityFeature.INSTALL
        | UpdateEntityFeature.PROGRESS
        | UpdateEntityFeature.RELEASE_NOTES
    )

    def __init__(self, coordinator: OpenHVACCoordinator) -> None:
        """Initialize the firmware update entity."""
        super().__init__(coordinator, "firmware_update")
        self._attr_name = "Firmware"

    @property
    def installed_version(self) -> str | None:
        """Return currently running firmware version and brand on the board."""
        return f"{self.coordinator.installed_version} ({self.coordinator.brand.title()})"

    @property
    def latest_version(self) -> str | None:
        """Return target or latest version and brand available from the dropdowns."""
        version = self.coordinator.target_firmware_version or self.coordinator.installed_version
        brand = self.coordinator.target_brand or self.coordinator.brand
        return f"{version} ({brand.title()})"

    @property
    def in_progress(self) -> bool:
        """Return whether an OTA flash is currently streaming over port 3232."""
        return self.coordinator.ota_in_progress

    @property
    def update_percentage(self) -> int | None:
        """Return live 0-100% flashing progress."""
        if not self.coordinator.ota_in_progress:
            return None
        return int(self.coordinator.ota_progress_percentage)

    @property
    def release_url(self) -> str | None:
        """Return URL to release notes on GitHub."""
        return f"https://github.com/{GITHUB_FIRMWARE_REPO}/releases"

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return device state attributes for the LinkerLabs card."""
        active_slot = self.coordinator.active_slot
        suffix = mac_suffix(self.coordinator.mac)
        parent = async_get_parent_device(self.hass, self.coordinator.mac)
        area_name = async_get_device_area_name(self.hass, parent) if parent else None
        friendly_name = parent.name if parent and parent.name else f"OpenHVAC ({suffix})"
        return {
            "current_brand": self.coordinator.brand,
            "target_brand": self.coordinator.target_brand,
            "hw_revision": f"Rev {self.coordinator.board_rev}",
            "active_partition": active_slot,
            "available_brands": self.coordinator.available_brands,
            "available_versions": self.coordinator.available_releases,
            "in_progress": self.coordinator.ota_in_progress,
            "update_percentage": int(self.coordinator.ota_progress_percentage),
            "status_message": getattr(self.coordinator, "status_message", "Idle"),
            "serial_number": f"LL-OH10-{suffix}",
            "mac_suffix": suffix,
            "mac_address": self.coordinator.formatted_mac,
            "ip_address": self.coordinator.host,
            "device_name": friendly_name,
            "area": area_name,
        }

    async def async_install(
        self, version: str | None, backup: bool, **kwargs: Any
    ) -> None:
        """Download binary from GitHub and push over LAN port 3232."""
        if version:
            self.coordinator.target_firmware_version = normalize_version(version)

        _LOGGER.info(
            "Triggering OTA update for brand %s (%s) on %s",
            self.coordinator.target_brand,
            self.coordinator.target_firmware_version,
            self.coordinator.host,
        )
        await self.coordinator.async_flash_target_firmware()

    async def async_release_notes(self) -> str | None:
        """Fetch release changelog markdown from GitHub."""
        target = self.coordinator.target_firmware_version or self.coordinator.installed_version
        releases = await self.coordinator.github_manager.async_get_releases()
        target_rel = next((r for r in releases if r.get("tag_name") == target), None)
        if target_rel:
            return target_rel.get("body")
        return f"Release {target} notes unavailable."
