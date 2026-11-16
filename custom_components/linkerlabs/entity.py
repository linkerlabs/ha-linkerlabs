"""Base entity class for LinkerLabs OpenHVAC integration."""

from __future__ import annotations

import logging

from homeassistant.helpers.update_coordinator import CoordinatorEntity

from typing import Any

from .const import DOMAIN
from .coordinator import OpenHVACCoordinator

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
        self._attr_device_info = coordinator.device_info

    @property
    def available(self) -> bool:
        """Return True if physical device is online and coordinator update succeeded."""
        return self.coordinator.is_online and super().available
