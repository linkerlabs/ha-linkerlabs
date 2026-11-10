"""Sensor platform for LinkerLabs OpenHVAC diagnostic sensors."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.components.sensor import SensorEntity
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
    """Set up OpenHVAC Sensor entities."""
    if hasattr(entry, "runtime_data") and getattr(entry, "runtime_data", None) is not None:
        coordinator: OpenHVACCoordinator = entry.runtime_data.coordinator
    else:
        coordinator = hass.data[DOMAIN][entry.entry_id]

    async_add_entities([
        OpenHVACActivePartitionSensor(coordinator),
        OpenHVACFirmwareBrandSensor(coordinator),
    ])


class OpenHVACActivePartitionSensor(OpenHVACEntity, SensorEntity):
    """Diagnostic sensor reporting the currently booted ping-pong partition."""

    _attr_entity_category = EntityCategory.DIAGNOSTIC

    def __init__(self, coordinator: OpenHVACCoordinator) -> None:
        """Initialize partition sensor."""
        super().__init__(coordinator, "active_partition")
        self._attr_name = "Active Partition"

    @property
    def native_value(self) -> str:
        """Return active partition name (e.g. ota_0 or ota_1)."""
        return self.coordinator.active_slot

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return partition details."""
        return {
            "factory_partition": "0xf000 (factory_cal protected)",
            "alternate_partition": "ota_1" if self.coordinator.active_slot == "ota_0" else "ota_0",
        }


class OpenHVACFirmwareBrandSensor(OpenHVACEntity, SensorEntity):
    """Diagnostic sensor reporting the running brand HVAC engine."""

    _attr_entity_category = EntityCategory.DIAGNOSTIC

    def __init__(self, coordinator: OpenHVACCoordinator) -> None:
        """Initialize brand sensor."""
        super().__init__(coordinator, "firmware_brand")
        self._attr_name = "Active Engine"

    @property
    def native_value(self) -> str:
        """Return canonical brand name."""
        return self.coordinator.brand.title()
