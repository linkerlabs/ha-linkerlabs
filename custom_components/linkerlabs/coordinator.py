"""DataUpdateCoordinator for LinkerLabs Firmware Manager."""

from __future__ import annotations

import asyncio
from datetime import timedelta
import logging
from typing import TYPE_CHECKING, Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed

from .const import GITHUB_UPDATE_CHECK_INTERVAL_HOURS
from .core.helpers import (
    async_get_parent_device,
    clean_mac,
    format_mac_address,
)
from .core.node import OpenHVACNodeController

if TYPE_CHECKING:
    from .core.hub import OpenHVACFleetHub

_LOGGER = logging.getLogger(__name__)


class OpenHVACCoordinator(DataUpdateCoordinator[dict[str, Any]]):
    """Coordinates firmware releases, target selection, and OTA flashing for a LinkerLabs device."""

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConfigEntry,
        node: OpenHVACNodeController | None = None,
        hub: OpenHVACFleetHub | None = None,
    ) -> None:
        """Initialize the LinkerLabs coordinator."""
        self.entry = entry
        self.node = node or OpenHVACNodeController(hass, entry, hub)

        super().__init__(
            hass,
            _LOGGER,
            name=f"LinkerLabs Supervisor ({self.node.host})",
            update_interval=timedelta(hours=GITHUB_UPDATE_CHECK_INTERVAL_HOURS),
        )

        # Wire node changes to coordinator listeners dynamically
        self.node.async_add_listener(lambda: self.async_update_listeners())

    # --- Hardware & Network Identifiers ---

    @property
    def host(self) -> str:
        if hasattr(self, "node") and self.node is not None:
            return self.node.host
        if self.entry and self.entry.data.get(CONF_HOST):
            return str(self.entry.data[CONF_HOST])
        return getattr(self, "_host", "")

    @host.setter
    def host(self, val: str) -> None:
        if hasattr(self, "node"):
            self.node.host = val
        else:
            self._host = val

    @property
    def ota_port(self) -> int:
        if hasattr(self, "node"):
            return self.node.ota_port
        return getattr(self, "_ota_port", 3232)

    @ota_port.setter
    def ota_port(self, val: int) -> None:
        if hasattr(self, "node"):
            self.node.ota_port = val
        else:
            self._ota_port = val

    @property
    def password(self) -> str | None:
        if hasattr(self, "node"):
            return self.node.password
        return getattr(self, "_password", None)

    @password.setter
    def password(self, val: str | None) -> None:
        if hasattr(self, "node"):
            self.node.password = val
        else:
            self._password = val

    @property
    def mac(self) -> str:
        if hasattr(self, "node"):
            return self.node.mac
        return getattr(self, "_mac", "")

    @mac.setter
    def mac(self, val: str) -> None:
        if hasattr(self, "node"):
            self.node.mac = val
        else:
            self._mac = val

    @property
    def clean_mac(self) -> str:
        return clean_mac(self.mac)

    @property
    def formatted_mac(self) -> str:
        return format_mac_address(self.mac)

    @property
    def model(self) -> str:
        if hasattr(self, "node"):
            return self.node.model
        return getattr(self, "_model", "openhvac")

    @model.setter
    def model(self, val: str) -> None:
        if hasattr(self, "node"):
            self.node.model = val
        else:
            self._model = val

    @property
    def board_rev(self) -> str:
        if hasattr(self, "node"):
            return self.node.board_rev
        return getattr(self, "_board_rev", "1.0")

    @board_rev.setter
    def board_rev(self, val: str) -> None:
        if hasattr(self, "node"):
            self.node.board_rev = val
        else:
            self._board_rev = val

    # --- Firmware & Partition State ---

    @property
    def brand(self) -> str:
        if hasattr(self, "node"):
            return self.node.brand
        return getattr(self, "_brand", "mitsubishi")

    @brand.setter
    def brand(self, val: str) -> None:
        if hasattr(self, "node"):
            self.node.brand = val
        else:
            self._brand = val

    @property
    def target_brand(self) -> str:
        if hasattr(self, "node"):
            return self.node.target_brand
        return getattr(self, "_target_brand", self.brand)

    @target_brand.setter
    def target_brand(self, val: str) -> None:
        if hasattr(self, "node"):
            self.node.target_brand = val
        else:
            self._target_brand = val

    @property
    def installed_version(self) -> str:
        if hasattr(self, "node"):
            return self.node.installed_version
        return getattr(self, "_installed_version", "1.0.0")

    @installed_version.setter
    def installed_version(self, val: str) -> None:
        if hasattr(self, "node"):
            self.node.installed_version = val
        else:
            self._installed_version = val

    @property
    def target_firmware_version(self) -> str | None:
        if hasattr(self, "node"):
            return self.node.target_firmware_version
        return getattr(self, "_target_firmware_version", None)

    @target_firmware_version.setter
    def target_firmware_version(self, val: str | None) -> None:
        if hasattr(self, "node"):
            self.node.target_firmware_version = val
        else:
            self._target_firmware_version = val

    @property
    def active_slot(self) -> str:
        if hasattr(self, "node"):
            return self.node.active_slot
        return getattr(self, "_active_slot", "ota_0")

    @active_slot.setter
    def active_slot(self, val: str) -> None:
        if hasattr(self, "node"):
            self.node.active_slot = val
        else:
            self._active_slot = val

    @property
    def available_releases(self) -> list[str]:
        if hasattr(self, "node"):
            return self.node.available_releases
        return getattr(self, "_available_releases", [])

    @available_releases.setter
    def available_releases(self, val: list[str]) -> None:
        if hasattr(self, "node"):
            self.node.available_releases = val
        else:
            self._available_releases = val

    @property
    def available_brands(self) -> list[str]:
        if hasattr(self, "node"):
            return self.node.available_brands
        return getattr(self, "_available_brands", [self.brand])

    @available_brands.setter
    def available_brands(self, val: list[str]) -> None:
        if hasattr(self, "node"):
            self.node.available_brands = val
        else:
            self._available_brands = val

    @property
    def available_brand_descriptors(self) -> list[dict[str, Any]]:
        if hasattr(self, "node"):
            return self.node.available_brand_descriptors
        return getattr(self, "_available_brand_descriptors", [])

    @property
    def latest_version(self) -> str:
        if hasattr(self, "node"):
            return getattr(self.node, "latest_version", self.installed_version)
        return self.installed_version

    @property
    def latest_release_info(self) -> dict[str, Any] | None:
        if hasattr(self, "node"):
            return getattr(self.node, "latest_release_info", None)
        return None

    @property
    def brand_available_versions(self) -> dict[str, list[str]]:
        if hasattr(self, "node"):
            return getattr(self.node, "brand_available_versions", {})
        return {}

    # --- Presence & Status ---

    @property
    def is_online(self) -> bool:
        if hasattr(self, "node"):
            return self.node.is_online
        return getattr(self, "_is_online", True)

    @is_online.setter
    def is_online(self, val: bool) -> None:
        if hasattr(self, "node"):
            self.node.is_online = val
        else:
            self._is_online = val

    @property
    def last_seen(self) -> str | None:
        if hasattr(self, "node"):
            return self.node.last_seen
        return getattr(self, "_last_seen", None)

    @last_seen.setter
    def last_seen(self, val: str | None) -> None:
        if hasattr(self, "node"):
            self.node.last_seen = val
        else:
            self._last_seen = val

    @property
    def ota_in_progress(self) -> bool:
        if hasattr(self, "node"):
            return self.node.ota_in_progress
        return getattr(self, "_ota_in_progress", False)

    @ota_in_progress.setter
    def ota_in_progress(self, val: bool) -> None:
        if hasattr(self, "node"):
            self.node.ota_in_progress = val
        else:
            self._ota_in_progress = val

    @property
    def ota_progress_percentage(self) -> float:
        if hasattr(self, "node"):
            return self.node.ota_progress_percentage
        return getattr(self, "_ota_progress_percentage", 0.0)

    @ota_progress_percentage.setter
    def ota_progress_percentage(self, val: float) -> None:
        if hasattr(self, "node"):
            self.node.ota_progress_percentage = val
        else:
            self._ota_progress_percentage = val

    @property
    def status_message(self) -> str:
        if hasattr(self, "node"):
            return self.node.status_message
        return getattr(self, "_status_message", "Idle")

    @status_message.setter
    def status_message(self, val: str) -> None:
        if hasattr(self, "node"):
            self.node.status_message = val
        else:
            self._status_message = val

    @property
    def device_info(self) -> DeviceInfo | None:
        if hasattr(self, "node"):
            return self.node.device_info
        return None

    # --- Availability & Hardware Probe ---

    def evaluate_is_online(self) -> bool:
        """Evaluate online state based on adopted child entities or socket probe."""
        parent = async_get_parent_device(self.hass, self.mac)
        if parent:
            ent_reg = er.async_get(self.hass)
            entries = er.async_entries_for_device(ent_reg, parent.id)
            adopted_entries = [
                e
                for e in entries
                if e.platform != "linkerlabs" and not e.entity_id.startswith("linkerlabs.")
            ]
            if adopted_entries:
                for entry in adopted_entries:
                    state_obj = self.hass.states.get(entry.entity_id)
                    if state_obj and state_obj.state not in (STATE_UNAVAILABLE, STATE_UNKNOWN):
                        return True
                return False

        if hasattr(self, "node"):
            return self.node.evaluate_is_online()
        return self.is_online

    def async_setup_state_tracking(self) -> None:
        """Start tracking state changes of adopted parent entities."""
        if hasattr(self, "node"):
            self.node.async_setup_state_tracking()

    async def _async_handle_state_change(self) -> None:
        """Handle state change event for adopted entities or fallback to network probe."""
        old_online = self.is_online
        parent = async_get_parent_device(self.hass, self.mac)
        if parent:
            ent_reg = er.async_get(self.hass)
            entries = er.async_entries_for_device(ent_reg, parent.id)
            adopted_entries = [
                e
                for e in entries
                if e.platform != "linkerlabs" and not e.entity_id.startswith("linkerlabs.")
            ]
            if adopted_entries:
                for entry in adopted_entries:
                    state_obj = self.hass.states.get(entry.entity_id)
                    if state_obj and state_obj.state not in (STATE_UNAVAILABLE, STATE_UNKNOWN):
                        self.is_online = True
                        if not old_online:
                            self.async_update_listeners()
                        return

        new_online = await self.async_check_reachability(timeout=0.8)
        self.is_online = new_online
        if new_online != old_online or not old_online:
            self.async_update_listeners()

    async def async_check_reachability(self, timeout: float = 0.8) -> bool:
        """Probe TCP ports to check device reachability over LAN."""
        for port in (self.ota_port, 6053):
            try:
                reader, writer = await asyncio.wait_for(
                    asyncio.open_connection(self.host, port),
                    timeout=timeout,
                )
                writer.close()
                await writer.wait_closed()
                self.is_online = True
                return True
            except (OSError, asyncio.TimeoutError):
                continue

        self.is_online = False
        return False

    def to_fleet_node_dict(self) -> dict[str, Any]:
        """Serialize controller state for Fleet management WebSocket."""
        if hasattr(self, "node"):
            return self.node.to_dict()
        return {}

    async def async_setup(self) -> None:
        """Set up node tracking and hardware connectivity."""
        if hasattr(self, "node"):
            await self.node.async_setup()

    async def async_disconnect(self) -> None:
        """Disconnect and teardown hardware tracking."""
        if hasattr(self, "node"):
            await self.node.async_teardown()

    async def async_refresh_releases(self, force_refresh: bool = False) -> None:
        """Refresh release catalog."""
        if hasattr(self, "node"):
            await self.node.async_refresh_releases(force_refresh=force_refresh)

    async def _async_update_data(self) -> dict[str, Any]:
        """Periodic background update for release catalog."""
        await self.async_refresh_releases()
        return {
            "installed_version": self.installed_version,
            "target_version": self.target_firmware_version,
            "available_releases": self.available_releases,
            "brand": self.brand,
            "target_brand": self.target_brand,
            "available_brands": self.available_brands,
            "available_brand_descriptors": self.available_brand_descriptors,
        }

    async def async_flash_target_firmware(
        self, brand: str | None = None, version: str | None = None
    ) -> bool:
        """Flash target firmware binary to physical device over OTA port 3232."""
        if not self.evaluate_is_online():
            raise UpdateFailed(
                f"Device at {self.host} is offline / unreachable. Please check power and Wi-Fi."
            )
        if hasattr(self, "node"):
            return await self.node.async_flash_target_firmware(brand=brand, version=version)
        return True

    async def async_restart(self) -> bool:
        """Restart device controller."""
        if hasattr(self, "node"):
            return await self.node.async_restart()
        return True

    async def async_rollback(self) -> bool:
        """Roll back to previous firmware partition."""
        if hasattr(self, "node"):
            return await self.node.async_rollback()
        return True

    async def async_cancel_flash(self) -> bool:
        """Cancel ongoing flash task."""
        if hasattr(self, "node"):
            return await self.node.async_cancel_flash()
        return False
