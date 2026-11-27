"""DataUpdateCoordinator for LinkerLabs OpenHVAC.

The node controller (`core/node.py`) owns all device state. This coordinator does two things:
refresh the firmware release catalog on a schedule, and re-publish node changes to the entities
attached to it. Entities read state from `coordinator.node`.
"""

from __future__ import annotations

from datetime import timedelta
import logging

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator

from .const import GITHUB_UPDATE_CHECK_INTERVAL_HOURS
from .core.node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)


class OpenHVACCoordinator(DataUpdateCoordinator[None]):
    """Release-catalog refresh and entity push for one OpenHVAC node."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, node: OpenHVACNodeController) -> None:
        """Bind the coordinator to its node and forward node changes to entity listeners."""
        self.entry = entry
        self.node = node
        super().__init__(
            hass,
            _LOGGER,
            name=f"LinkerLabs Supervisor ({node.host})",
            update_interval=timedelta(hours=GITHUB_UPDATE_CHECK_INTERVAL_HOURS),
        )
        entry.async_on_unload(node.async_add_listener(self.async_update_listeners))

    async def _async_update_data(self) -> None:
        """Periodic background refresh of the release catalog."""
        await self.node.async_refresh_releases()
