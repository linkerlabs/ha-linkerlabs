"""Base entity class for LinkerLabs OpenHVAC integration."""

from __future__ import annotations

from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .coordinator import OpenHVACCoordinator


class OpenHVACEntity(CoordinatorEntity[OpenHVACCoordinator]):
    """Base entity providing canonical unique IDs and unified DeviceInfo."""

    _attr_has_entity_name = True

    def __init__(self, coordinator: OpenHVACCoordinator, entity_key: str) -> None:
        """Initialize the base entity."""
        super().__init__(coordinator)
        self.coordinator = coordinator
        self._entity_key = entity_key
        self._attr_unique_id = f"openhvac_{coordinator.clean_mac}_{entity_key}"
        self._attr_device_info = coordinator.device_info
