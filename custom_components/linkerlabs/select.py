"""Select platform for LinkerLabs OpenHVAC target brand and version selection."""

from __future__ import annotations

from collections.abc import Coroutine
from dataclasses import dataclass
import logging
from typing import Any, Callable

from homeassistant.components.select import SelectEntity, SelectEntityDescription
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import CONF_FIRMWARE_VERSION, CONF_TARGET_BRAND, DOMAIN
from .coordinator import OpenHVACCoordinator
from .entity import OpenHVACEntity
from .net.github_client import normalize_brand, normalize_version

_LOGGER = logging.getLogger(__name__)


@dataclass(frozen=True, kw_only=True)
class OpenHVACSelectEntityDescription(SelectEntityDescription):
    """Describes OpenHVAC select entity."""

    options_fn: Callable[[OpenHVACCoordinator], list[str]]
    current_option_fn: Callable[[OpenHVACCoordinator], str | None]
    select_option_fn: Callable[[OpenHVACCoordinator, str], Coroutine[Any, Any, None]]


async def _select_brand(coord: OpenHVACCoordinator, option: str) -> None:
    brand = normalize_brand(option)
    coord.target_brand = brand
    coord.async_update_listeners()
    if coord.entry and hasattr(coord.hass.config_entries, "async_update_entry"):
        options = dict(coord.entry.options or {})
        options[CONF_TARGET_BRAND] = brand
        coord.hass.config_entries.async_update_entry(coord.entry, options=options)


async def _select_version(coord: OpenHVACCoordinator, option: str) -> None:
    ver = normalize_version(option)
    coord.target_firmware_version = ver
    coord.async_update_listeners()
    if coord.entry and hasattr(coord.hass.config_entries, "async_update_entry"):
        options = dict(coord.entry.options or {})
        options[CONF_FIRMWARE_VERSION] = ver
        coord.hass.config_entries.async_update_entry(coord.entry, options=options)


SELECT_DESCRIPTIONS: tuple[OpenHVACSelectEntityDescription, ...] = (
    OpenHVACSelectEntityDescription(
        key="target_brand",
        name="Target Brand",
        entity_category=EntityCategory.CONFIG,
        options_fn=lambda coord: coord.available_brands or [coord.brand],
        current_option_fn=lambda coord: coord.target_brand,
        select_option_fn=_select_brand,
    ),
    OpenHVACSelectEntityDescription(
        key="target_version",
        name="Target Version",
        entity_category=EntityCategory.CONFIG,
        options_fn=lambda coord: coord.available_releases or [coord.installed_version],
        current_option_fn=lambda coord: coord.target_firmware_version or coord.installed_version,
        select_option_fn=_select_version,
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up OpenHVAC Select entities via entity descriptions."""
    if hasattr(entry, "runtime_data") and getattr(entry, "runtime_data", None) is not None:
        coordinator: OpenHVACCoordinator = entry.runtime_data.coordinator
    else:
        hub = hass.data.get(DOMAIN)
        coordinator = hub.get_node(entry.entry_id) if hub else None

    if not coordinator:
        return

    async_add_entities(
        OpenHVACSelectEntity(coordinator, description)
        for description in SELECT_DESCRIPTIONS
    )


class OpenHVACSelectEntity(OpenHVACEntity, SelectEntity):
    """OpenHVAC dropdown select driven by EntityDescription."""

    entity_description: OpenHVACSelectEntityDescription

    def __init__(
        self,
        coordinator: OpenHVACCoordinator,
        description: OpenHVACSelectEntityDescription,
    ) -> None:
        """Initialize select entity."""
        super().__init__(coordinator, description.key)
        self.entity_description = description
        self._attr_name = description.name

    @property
    def options(self) -> list[str]:
        """Return available options via descriptor."""
        return self.entity_description.options_fn(self.coordinator)

    @property
    def current_option(self) -> str | None:
        """Return currently selected option via descriptor."""
        return self.entity_description.current_option_fn(self.coordinator)

    async def async_select_option(self, option: str) -> None:
        """Handle option selection via descriptor."""
        await self.entity_description.select_option_fn(self.coordinator, option)


# Backward-compatibility aliases
OpenHVACTargetBrandSelect = OpenHVACSelectEntity
OpenHVACTargetVersionSelect = OpenHVACSelectEntity
