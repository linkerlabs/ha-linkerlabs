"""Base entity class for LinkerLabs OpenHVAC integration."""

from __future__ import annotations

import logging

from homeassistant.helpers.update_coordinator import CoordinatorEntity

from typing import Any

from .const import DOMAIN
from .coordinator import OpenHVACCoordinator
from .core.helpers import async_get_parent_device

_LOGGER = logging.getLogger(__name__)


class OpenHVACEntity(CoordinatorEntity[OpenHVACCoordinator]):
    """Base entity providing canonical unique IDs and single unified device attachment."""

    _attr_has_entity_name = True

    def __init__(self, coordinator: OpenHVACCoordinator, entity_key: str) -> None:
        """Initialize the base entity."""
        super().__init__(coordinator)
        self.coordinator = coordinator
        self._entity_key = entity_key
        self.node = coordinator.node
        self._attr_unique_id = f"openhvac_{self.node.clean_mac}_{entity_key}"

        # ==============================================================================
        # ARCHITECTURAL DECISION — DO NOT REMOVE OR REFACTOR (COMPANION OVERLAY PATTERN)
        # ==============================================================================
        # LinkerLabs is an authentic Companion Integration overlaying the primary ESPHome device.
        # In Home Assistant Core (homeassistant.helpers.entity_platform.EntityPlatform._async_get_entity_device):
        #
        #     if (device_info := entity.device_info) is None:
        #         return entity.device_entry
        #
        # Core's official contract explicitly states that when an entity provides no DeviceInfo,
        # it natively binds directly to the DeviceEntry set on self.device_entry.
        #
        # If we instead return a non-empty DeviceInfo (even with via_device_id), Home Assistant
        # creates a SECOND standalone device in the Device Registry, polluting Settings -> Devices
        # and popping up an annoying, redundant "Name and assign (Area/Room)" modal on onboarding.
        #
        # By setting _attr_device_info = None and self.device_entry = parent when parent exists:
        # 1. Zero duplicate device cards in Settings -> Devices.
        # 2. Zero redundant room/area assignment dialogs during companion onboarding.
        # 3. All LinkerLabs firmware & maintenance entities appear directly on the thermostat card.
        # 4. Zero post-hoc registry surgery: Home Assistant Core natively binds the entity at setup.
        # ==============================================================================
        parent = async_get_parent_device(self.node.hass, self.node.mac)
        if parent:
            self._attr_device_info = None
            self.device_entry = parent
        else:
            self._attr_device_info = self.node.device_info

    @property
    def available(self) -> bool:
        """Return True if physical device is online and coordinator update succeeded."""
        return self.node.is_online and super().available
