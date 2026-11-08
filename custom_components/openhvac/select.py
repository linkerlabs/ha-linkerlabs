"""Select platform for LinkerLabs OpenHVAC firmware version management."""

from __future__ import annotations

import logging
from homeassistant.components.select import SelectEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN
from .coordinator import OpenHVACCoordinator
from .entity import OpenHVACEntity

_LOGGER = logging.getLogger(__name__)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up OpenHVAC Select entities."""
    coordinator: OpenHVACCoordinator = hass.data[DOMAIN][entry.entry_id]
    async_add_entities([OpenHVACFirmwareReleaseSelect(coordinator)])


class OpenHVACFirmwareReleaseSelect(OpenHVACEntity, SelectEntity):
    """Dropdown entity allowing the user to select an official GitHub firmware release."""

    _attr_entity_category = EntityCategory.CONFIG
    _attr_icon = "mdi:github"

    def __init__(self, coordinator: OpenHVACCoordinator) -> None:
        """Initialize the target firmware dropdown."""
        super().__init__(coordinator, "target_firmware")
        self._attr_name = "Target Firmware Release"

    @property
    def options(self) -> list[str]:
        """Return list of available official GitHub release versions."""
        return self.coordinator.available_releases or [self.coordinator.installed_version]

    @property
    def current_option(self) -> str | None:
        """Return currently selected target release."""
        return self.coordinator.target_firmware_version or self.coordinator.installed_version

    async def async_select_option(self, option: str) -> None:
        """Set the target release to prepare for OTA update."""
        _LOGGER.debug("Selected OpenHVAC firmware target: %s", option)
        self.coordinator.target_firmware_version = option
        self.async_write_ha_state()
        self.coordinator.async_update_listeners()
