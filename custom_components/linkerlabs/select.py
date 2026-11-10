"""Select platform for LinkerLabs OpenHVAC target brand and version selection."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.components.select import SelectEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN
from .coordinator import OpenHVACCoordinator
from .entity import OpenHVACEntity
from .github_client import normalize_brand, normalize_version

_LOGGER = logging.getLogger(__name__)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up OpenHVAC Select entities."""
    if hasattr(entry, "runtime_data") and getattr(entry, "runtime_data", None) is not None:
        coordinator: OpenHVACCoordinator = entry.runtime_data.coordinator
    else:
        coordinator = hass.data[DOMAIN][entry.entry_id]

    async_add_entities([
        OpenHVACTargetBrandSelect(coordinator),
        OpenHVACTargetVersionSelect(coordinator),
    ])


class OpenHVACTargetBrandSelect(OpenHVACEntity, SelectEntity):
    """Dropdown entity to select target HVAC communication protocol/brand to flash."""

    _attr_entity_category = EntityCategory.CONFIG

    def __init__(self, coordinator: OpenHVACCoordinator) -> None:
        """Initialize the target brand selector."""
        super().__init__(coordinator, "target_brand")
        self._attr_name = "Target Brand"

    @property
    def options(self) -> list[str]:
        """Return available brand choices."""
        return self.coordinator.available_brands or [self.coordinator.brand]

    @property
    def current_option(self) -> str | None:
        """Return current selected target brand."""
        return self.coordinator.target_brand

    async def async_select_option(self, option: str) -> None:
        """Update selected target brand."""
        self.coordinator.target_brand = normalize_brand(option)
        self.coordinator.async_update_listeners()


class OpenHVACTargetVersionSelect(OpenHVACEntity, SelectEntity):
    """Dropdown entity to select target firmware version to flash."""

    _attr_entity_category = EntityCategory.CONFIG

    def __init__(self, coordinator: OpenHVACCoordinator) -> None:
        """Initialize the target version selector."""
        super().__init__(coordinator, "target_version")
        self._attr_name = "Target Version"

    @property
    def options(self) -> list[str]:
        """Return available version choices."""
        return self.coordinator.available_releases or [self.coordinator.installed_version]

    @property
    def current_option(self) -> str | None:
        """Return current selected target version."""
        return self.coordinator.target_firmware_version or self.coordinator.installed_version

    async def async_select_option(self, option: str) -> None:
        """Update selected target version."""
        self.coordinator.target_firmware_version = normalize_version(option)
        self.coordinator.async_update_listeners()
