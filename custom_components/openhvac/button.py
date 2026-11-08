"""Button platform for LinkerLabs OpenHVAC commands."""

from __future__ import annotations

import logging
from homeassistant.components.button import ButtonEntity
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
    """Set up OpenHVAC buttons."""
    coordinator: OpenHVACCoordinator = hass.data[DOMAIN][entry.entry_id]
    async_add_entities([
        OpenHVACCheckUpdatesButton(coordinator),
    ])


class OpenHVACCheckUpdatesButton(OpenHVACEntity, ButtonEntity):
    """Button to force a refresh of GitHub firmware releases."""

    _attr_entity_category = EntityCategory.CONFIG
    _attr_icon = "mdi:update"

    def __init__(self, coordinator: OpenHVACCoordinator) -> None:
        """Initialize update check button."""
        super().__init__(coordinator, "check_updates")
        self._attr_name = "Check for Firmware Updates"

    async def async_press(self) -> None:
        """Force fetch latest releases from GitHub."""
        _LOGGER.info("Forcing GitHub release catalog refresh for OpenHVAC")
        await self.coordinator.async_refresh_releases(force_refresh=True)
