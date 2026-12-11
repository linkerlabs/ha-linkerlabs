"""Button platform for LinkerLabs OpenHVAC."""

from __future__ import annotations

import logging
from collections.abc import Callable, Coroutine
from dataclasses import dataclass
from typing import TYPE_CHECKING, Any

from homeassistant.components.button import (
    ButtonDeviceClass,
    ButtonEntity,
    ButtonEntityDescription,
)
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .coordinator import OpenHVACCoordinator
from .core.helpers import async_get_entry_coordinator
from .entity import OpenHVACEntity

if TYPE_CHECKING:
    from . import OpenHVACConfigEntry
    from .core.node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)

# Entities are pushed by the coordinator; no per-platform update throttling needed.
PARALLEL_UPDATES = 0


@dataclass(frozen=True, kw_only=True)
class OpenHVACButtonEntityDescription(ButtonEntityDescription):
    """Describes OpenHVAC button entity."""

    press_fn: Callable[[OpenHVACNodeController], Coroutine[Any, Any, None]]


BUTTON_DESCRIPTIONS: tuple[OpenHVACButtonEntityDescription, ...] = (
    OpenHVACButtonEntityDescription(
        key="restart",
        translation_key="restart",
        device_class=ButtonDeviceClass.RESTART,
        entity_category=EntityCategory.CONFIG,
        press_fn=lambda node: node.async_restart(),
    ),
    OpenHVACButtonEntityDescription(
        key="check_updates",
        translation_key="check_updates",
        device_class=ButtonDeviceClass.UPDATE,
        entity_category=EntityCategory.DIAGNOSTIC,
        press_fn=lambda node: node.async_refresh_releases(force_refresh=True),
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: OpenHVACConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up OpenHVAC Button entities via entity descriptions."""
    coordinator: OpenHVACCoordinator | None = async_get_entry_coordinator(hass, entry)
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

    async def async_press(self) -> None:
        """Execute press function via descriptor."""
        await self.entity_description.press_fn(self.node)
