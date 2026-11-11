"""Sensor platform for LinkerLabs OpenHVAC diagnostic sensors."""

from __future__ import annotations

from dataclasses import dataclass
import logging
from typing import Any, Callable

from homeassistant.components.sensor import SensorEntity, SensorEntityDescription
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN
from .coordinator import OpenHVACCoordinator
from .entity import OpenHVACEntity

_LOGGER = logging.getLogger(__name__)


@dataclass(frozen=True, kw_only=True)
class OpenHVACSensorEntityDescription(SensorEntityDescription):
    """Describes OpenHVAC sensor entity."""

    value_fn: Callable[[OpenHVACCoordinator], Any]
    extra_attrs_fn: Callable[[OpenHVACCoordinator], dict[str, Any]] | None = None


SENSOR_DESCRIPTIONS: tuple[OpenHVACSensorEntityDescription, ...] = (
    OpenHVACSensorEntityDescription(
        key="active_partition",
        name="Active Partition",
        entity_category=EntityCategory.DIAGNOSTIC,
        value_fn=lambda coord: coord.active_slot,
        extra_attrs_fn=lambda coord: {
            "factory_partition": "0xf000 (factory_cal protected)",
            "alternate_partition": "ota_1" if coord.active_slot == "ota_0" else "ota_0",
        },
    ),
    OpenHVACSensorEntityDescription(
        key="firmware_brand",
        name="Active Engine",
        entity_category=EntityCategory.DIAGNOSTIC,
        value_fn=lambda coord: coord.brand.title(),
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up OpenHVAC Sensor entities via entity descriptions."""
    if hasattr(entry, "runtime_data") and getattr(entry, "runtime_data", None) is not None:
        coordinator: OpenHVACCoordinator = entry.runtime_data.coordinator
    else:
        hub = hass.data.get(DOMAIN)
        coordinator = hub.get_node(entry.entry_id) if hub else None

    if not coordinator:
        return

    async_add_entities(
        OpenHVACSensorEntity(coordinator, description)
        for description in SENSOR_DESCRIPTIONS
    )


class OpenHVACSensorEntity(OpenHVACEntity, SensorEntity):
    """OpenHVAC diagnostic sensor driven by EntityDescription."""

    entity_description: OpenHVACSensorEntityDescription

    def __init__(
        self,
        coordinator: OpenHVACCoordinator,
        description: OpenHVACSensorEntityDescription,
    ) -> None:
        """Initialize sensor with descriptor."""
        super().__init__(coordinator, description.key)
        self.entity_description = description
        self._attr_name = description.name

    @property
    def native_value(self) -> Any:
        """Return native sensor value via descriptor."""
        return self.entity_description.value_fn(self.coordinator)

    @property
    def extra_state_attributes(self) -> dict[str, Any] | None:
        """Return extra state attributes if configured."""
        if self.entity_description.extra_attrs_fn:
            return self.entity_description.extra_attrs_fn(self.coordinator)
        return None


# Backward-compatibility aliases
OpenHVACActivePartitionSensor = OpenHVACSensorEntity
OpenHVACFirmwareBrandSensor = OpenHVACSensorEntity
