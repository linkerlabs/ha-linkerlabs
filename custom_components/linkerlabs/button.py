"""Button platform for LinkerLabs OpenHVAC commands."""

from __future__ import annotations

import logging
from homeassistant.components.button import ButtonDeviceClass, ButtonEntity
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
        OpenHVACRestartButton(coordinator),
        OpenHVACFlashTargetButton(coordinator),
    ])


class OpenHVACRestartButton(OpenHVACEntity, ButtonEntity):
    """Button to reboot the OpenHVAC controller remotely."""

    _attr_entity_category = EntityCategory.CONFIG
    _attr_device_class = ButtonDeviceClass.RESTART
    _attr_icon = "mdi:restart"

    def __init__(self, coordinator: OpenHVACCoordinator) -> None:
        """Initialize restart button."""
        super().__init__(coordinator, "restart_controller")
        self._attr_name = "Restart Controller"

    async def async_press(self) -> None:
        """Send reboot signal to the controller."""
        _LOGGER.info("User requested restart of OpenHVAC controller")
        await self.coordinator.async_restart_board()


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


class OpenHVACFlashTargetButton(OpenHVACEntity, ButtonEntity):
    """Button to flash the selected target profile and firmware over LAN Port 3232."""

    _attr_entity_category = EntityCategory.CONFIG
    _attr_icon = "mdi:tray-arrow-down"
    _attr_translation_key = "flash_target"

    def __init__(self, coordinator: OpenHVACCoordinator) -> None:
        """Initialize the flash target button."""
        super().__init__(coordinator, "flash_target")
        self._attr_name = "Flash Selected Target"

    async def async_press(self) -> None:
        """Trigger OTA flashing of the selected target profile and firmware."""
        _LOGGER.info(
            "User pressed Flash Target: flashing %s (%s) to %s",
            self.coordinator.target_brand,
            self.coordinator.target_firmware_version,
            self.coordinator.host,
        )
        await self.coordinator.async_flash_target_firmware()
