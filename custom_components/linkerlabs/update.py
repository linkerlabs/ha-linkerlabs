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
from .net.github_client import normalize_version
from .core.helpers import (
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
    if hasattr(entry, "runtime_data") and getattr(entry, "runtime_data", None) is not None:
        coordinator: OpenHVACCoordinator = entry.runtime_data.coordinator
    else:
        hub = hass.data.get(DOMAIN)
        coordinator = hub.get_node(entry.entry_id) if hub else None

    if not coordinator:
        return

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
        """Return currently running firmware version on the board."""
        ver = self.coordinator.installed_version
        return normalize_version(ver) if ver else None

    @property
    def latest_version(self) -> str | None:
        """Return target or latest version available for this brand."""
        node = getattr(self.coordinator, "node", None)
        ver = (
            self.coordinator.target_firmware_version
            or getattr(node, "latest_version", None)
            or self.coordinator.installed_version
        )
        return normalize_version(ver) if ver else None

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

    async def async_release_notes(self) -> str | None:
        """Return release notes/changelog for target version."""
        version = self.coordinator.target_firmware_version or self.coordinator.installed_version
        if hasattr(self.coordinator, "node") and hasattr(self.coordinator.node, "github_manager"):
            return await self.coordinator.node.github_manager.async_get_release_notes(version)
        return None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return device state attributes for the LinkerLabs card."""
        active_slot = self.coordinator.active_slot
        suffix = mac_suffix(self.coordinator.mac)
        parent = async_get_parent_device(self.hass, self.coordinator.mac)
        friendly_name = parent.name if parent and parent.name else f"OpenHVAC ({suffix})"
        node = getattr(self.coordinator, "node", None)
        latest_rel_info = getattr(node, "latest_release_info", None) if node else None
        latest_ver = getattr(node, "latest_version", None) or (
            self.coordinator.available_releases[0]
            if self.coordinator.available_releases
            else self.coordinator.installed_version
        )
        return {
            "current_brand": self.coordinator.brand,
            "target_brand": self.coordinator.target_brand,
            "hw_revision": f"Rev {self.coordinator.board_rev}",
            "active_partition": active_slot,
            "available_brands": self.coordinator.available_brands,
            "available_brand_descriptors": getattr(self.coordinator, "available_brand_descriptors", []),
            "available_versions": self.coordinator.available_releases,
            "brand_available_versions": getattr(self.coordinator, "brand_available_versions", {}),
            "in_progress": self.coordinator.ota_in_progress,
            "update_percentage": int(self.coordinator.ota_progress_percentage),
            "status_message": self.coordinator.status_message,
            "installed_version": self.coordinator.installed_version,
            "latest_version": latest_ver,
            "latest_release_info": latest_rel_info,
            "release_scope": latest_rel_info.get("scope") if latest_rel_info else "global",
            "is_prerelease": latest_rel_info.get("is_prerelease") if latest_rel_info else False,
            "serial_number": f"LL-OH10-{suffix}",
            "mac_suffix": suffix,
            "mac_address": self.coordinator.formatted_mac,
            "ip_address": self.coordinator.host,
            "device_name": friendly_name,
        }

    async def async_install(
        self, version: str | None = None, backup: bool = False, **kwargs: Any
    ) -> None:
        """Flash target firmware over port 3232."""
        await self.coordinator.async_flash_target_firmware(version=version)
