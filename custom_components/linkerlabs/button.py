"""Button platform for LinkerLabs OpenHVAC."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.components.button import (
    ButtonDeviceClass,
    ButtonEntity,
)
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
    """Set up OpenHVAC Button entities."""
    if hasattr(entry, "runtime_data") and getattr(entry, "runtime_data", None) is not None:
        coordinator: OpenHVACCoordinator = entry.runtime_data.coordinator
    else:
        coordinator = hass.data[DOMAIN][entry.entry_id]

    async_add_entities([
        OpenHVACRestartButton(coordinator),
        OpenHVACCheckUpdatesButton(coordinator),
    ])


class OpenHVACRestartButton(OpenHVACEntity, ButtonEntity):
    """Button to trigger controller restart/reboot."""

    _attr_device_class = ButtonDeviceClass.RESTART
    _attr_entity_category = EntityCategory.CONFIG

    def __init__(self, coordinator: OpenHVACCoordinator) -> None:
        """Initialize restart button."""
        super().__init__(coordinator, "restart")
        self._attr_name = "Restart Controller"

    async def async_press(self) -> None:
        """Press the button to restart controller."""
        await self.coordinator.async_restart()


class OpenHVACCheckUpdatesButton(OpenHVACEntity, ButtonEntity):
    """Button to force check for latest firmware releases."""

    _attr_device_class = ButtonDeviceClass.UPDATE
    _attr_entity_category = EntityCategory.DIAGNOSTIC

    def __init__(self, coordinator: OpenHVACCoordinator) -> None:
        """Initialize check updates button."""
        super().__init__(coordinator, "check_updates")
        self._attr_name = "Check Firmware Updates"

    async def async_press(self) -> None:
        """Press the button to force refresh GitHub releases."""
        await self.coordinator.async_refresh_releases(force_refresh=True)
