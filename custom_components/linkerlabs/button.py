"""Button platform for LinkerLabs OpenHVAC."""

from __future__ import annotations

from collections.abc import Coroutine
from dataclasses import dataclass
import logging
from typing import Any, Callable

from homeassistant.components.button import (
    ButtonDeviceClass,
    ButtonEntity,
    ButtonEntityDescription,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN
from .coordinator import OpenHVACCoordinator
from .entity import OpenHVACEntity

_LOGGER = logging.getLogger(__name__)


@dataclass(frozen=True, kw_only=True)
class OpenHVACButtonEntityDescription(ButtonEntityDescription):
    """Describes OpenHVAC button entity."""

    press_fn: Callable[[OpenHVACCoordinator], Coroutine[Any, Any, None]]


BUTTON_DESCRIPTIONS: tuple[OpenHVACButtonEntityDescription, ...] = (
    OpenHVACButtonEntityDescription(
        key="restart",
        name="Restart Controller",
        device_class=ButtonDeviceClass.RESTART,
        entity_category=EntityCategory.CONFIG,
        press_fn=lambda coord: coord.async_restart(),
    ),
    OpenHVACButtonEntityDescription(
        key="check_updates",
        name="Check Firmware Updates",
        device_class=ButtonDeviceClass.UPDATE,
        entity_category=EntityCategory.DIAGNOSTIC,
        press_fn=lambda coord: coord.async_refresh_releases(force_refresh=True),
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up OpenHVAC Button entities via entity descriptions."""
    if hasattr(entry, "runtime_data") and getattr(entry, "runtime_data", None) is not None:
        coordinator: OpenHVACCoordinator = entry.runtime_data.coordinator
    else:
        hub = hass.data.get(DOMAIN)
        coordinator = hub.get_node(entry.entry_id) if hub else None

    if not coordinator:
        return

    async_add_entities(
        OpenHVACButtonEntity(coordinator, description)
        for description in BUTTON_DESCRIPTIONS
    )


class OpenHVACButtonEntity(OpenHVACEntity, ButtonEntity):
    """OpenHVAC action button driven by EntityDescription."""

    entity_description: OpenHVACButtonEntityDescription

    def __init__(
        self,
        coordinator: OpenHVACCoordinator,
        description: OpenHVACButtonEntityDescription,
    ) -> None:
        """Initialize button with descriptor."""
        super().__init__(coordinator, description.key)
        self.entity_description = description
        self._attr_name = description.name

    async def async_press(self) -> None:
        """Execute press function via descriptor."""
        await self.entity_description.press_fn(self.coordinator)


# Backward-compatibility aliases
OpenHVACRestartButton = OpenHVACButtonEntity
OpenHVACCheckUpdatesButton = OpenHVACButtonEntity
