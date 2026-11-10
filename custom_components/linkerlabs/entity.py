"""Base entity class for LinkerLabs OpenHVAC integration."""

from __future__ import annotations

import logging

from homeassistant.helpers.update_coordinator import CoordinatorEntity

from typing import Any

from .const import DOMAIN
from .coordinator import OpenHVACCoordinator
from .core.helpers import (
    async_get_parent_device,
    async_reconcile_device_attachment,
)

_LOGGER = logging.getLogger(__name__)


class OpenHVACEntity(CoordinatorEntity[OpenHVACCoordinator]):
    """Base entity providing canonical unique IDs and single unified device attachment."""

    _attr_has_entity_name = True

    def __init__(self, coordinator: OpenHVACCoordinator, entity_key: str) -> None:
        """Initialize the base entity."""
        super().__init__(coordinator)
        self.coordinator = coordinator
        self._entity_key = entity_key
        self._attr_unique_id = f"openhvac_{coordinator.clean_mac}_{entity_key}"

        # Single Device UX: If the primary ESPHome OpenHVAC device already exists
        # in Home Assistant, attach directly to it via self.device_entry with
        # self._attr_device_info = None. This prevents Home Assistant's EntityPlatform
        # from creating a duplicate or child device in Settings > Devices.
        parent = async_get_parent_device(coordinator.hass, coordinator.mac)
        if parent:
            self._attr_device_info = None
            self.device_entry = parent
        else:
            self._attr_device_info = coordinator.device_info

    @property
    def available(self) -> bool:
        """Return True if physical device is online and coordinator update succeeded."""
        return self.coordinator.is_online and super().available

    async def async_added_to_hass(self) -> None:
        """Reconcile entity registry and device registry on attachment."""
        await super().async_added_to_hass()
        if hasattr(self.coordinator, "config_entry") and self.coordinator.config_entry:
            async_reconcile_device_attachment(
                self.hass,
                self.coordinator.config_entry.entry_id,
                self.coordinator.mac,
            )
