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
from .helpers import (
    async_get_parent_device,
    clean_mac,
    format_mac_address,
)
from .node import OpenHVACNodeController

if TYPE_CHECKING:
    from .hub import OpenHVACFleetHub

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

    # Hardware & Network Identifiers
    @property
    def host(self) -> str:
        return getattr(self, "_host", None) or (self.node.host if hasattr(self, "node") else "")

    @host.setter
    def host(self, val: str) -> None:
        self._host = val
        if hasattr(self, "node"):
            self.node.host = val

    @property
    def ota_port(self) -> int:
        return getattr(self, "_ota_port", None) or (self.node.ota_port if hasattr(self, "node") else 3232)

    @ota_port.setter
    def ota_port(self, val: int) -> None:
        self._ota_port = val
        if hasattr(self, "node"):
            self.node.ota_port = val

    @property
    def password(self) -> str | None:
        return getattr(self, "_password", None) or (self.node.password if hasattr(self, "node") else None)

    @password.setter
    def password(self, val: str | None) -> None:
        self._password = val
        if hasattr(self, "node"):
            self.node.password = val

    @property
    def mac(self) -> str:
        return getattr(self, "_mac", None) or (self.node.mac if hasattr(self, "node") else "")

    @mac.setter
    def mac(self, val: str) -> None:
        self._mac = val
        if hasattr(self, "node"):
            self.node.mac = val

    @property
    def clean_mac(self) -> str:
        return clean_mac(self.mac)

    @property
    def formatted_mac(self) -> str:
        return format_mac_address(self.mac)

    @property
    def model(self) -> str:
        return getattr(self, "_model", None) or (self.node.model if hasattr(self, "node") else "openhvac")

    @model.setter
    def model(self, val: str) -> None:
        self._model = val
        if hasattr(self, "node"):
            self.node.model = val

    @property
    def board_rev(self) -> str:
        return getattr(self, "_board_rev", None) or (self.node.board_rev if hasattr(self, "node") else "1.0")

    @board_rev.setter
    def board_rev(self, val: str) -> None:
        self._board_rev = val
        if hasattr(self, "node"):
            self.node.board_rev = val

    # Firmware & Partition State
    @property
    def brand(self) -> str:
        return getattr(self, "_brand", None) or (self.node.brand if hasattr(self, "node") else "mitsubishi")

    @brand.setter
    def brand(self, val: str) -> None:
        self._brand = val
        if hasattr(self, "node"):
            self.node.brand = val

    @property
    def target_brand(self) -> str:
        return getattr(self, "_target_brand", None) or (self.node.target_brand if hasattr(self, "node") else self.brand)

    @target_brand.setter
    def target_brand(self, val: str) -> None:
        self._target_brand = val
        if hasattr(self, "node"):
            self.node.target_brand = val

    @property
    def installed_version(self) -> str:
        return getattr(self, "_installed_version", None) or (self.node.installed_version if hasattr(self, "node") else "1.0.0")

    @installed_version.setter
    def installed_version(self, val: str) -> None:
        self._installed_version = val
        if hasattr(self, "node"):
            self.node.installed_version = val

    @property
    def target_firmware_version(self) -> str | None:
        return getattr(self, "_target_firmware_version", None) or (self.node.target_firmware_version if hasattr(self, "node") else None)

    @target_firmware_version.setter
    def target_firmware_version(self, val: str | None) -> None:
        self._target_firmware_version = val
        if hasattr(self, "node"):
            self.node.target_firmware_version = val

    @property
    def active_slot(self) -> str:
        return getattr(self, "_active_slot", None) or (self.node.active_slot if hasattr(self, "node") else "ota_0")

    @active_slot.setter
    def active_slot(self, val: str) -> None:
        self._active_slot = val
        if hasattr(self, "node"):
            self.node.active_slot = val

    @property
    def available_releases(self) -> list[str]:
        return getattr(self, "_available_releases", None) or (self.node.available_releases if hasattr(self, "node") else [])

    @available_releases.setter
    def available_releases(self, val: list[str]) -> None:
        self._available_releases = val
        if hasattr(self, "node"):
            self.node.available_releases = val

    @property
    def available_brands(self) -> list[str]:
        return getattr(self, "_available_brands", None) or (self.node.available_brands if hasattr(self, "node") else [self.brand])

    @available_brands.setter
    def available_brands(self, val: list[str]) -> None:
        self._available_brands = val
        if hasattr(self, "node"):
            self.node.available_brands = val

    # Presence & Status
    @property
    def is_online(self) -> bool:
        if hasattr(self, "_is_online"):
            return self._is_online
        return self.node.is_online if hasattr(self, "node") else True

    @is_online.setter
    def is_online(self, val: bool) -> None:
        self._is_online = val
        if hasattr(self, "node"):
            self.node.is_online = val

    @property
    def last_seen(self) -> str | None:
        return getattr(self, "_last_seen", None) or (self.node.last_seen if hasattr(self, "node") else None)

    @last_seen.setter
    def last_seen(self, val: str | None) -> None:
        self._last_seen = val
        if hasattr(self, "node"):
            self.node.last_seen = val

    @property
    def ota_in_progress(self) -> bool:
        return getattr(self, "_ota_in_progress", None) or (self.node.ota_in_progress if hasattr(self, "node") else False)

    @ota_in_progress.setter
    def ota_in_progress(self, val: bool) -> None:
        self._ota_in_progress = val
        if hasattr(self, "node"):
            self.node.ota_in_progress = val

    @property
    def ota_progress_percentage(self) -> float:
        return getattr(self, "_ota_progress_percentage", None) or (self.node.ota_progress_percentage if hasattr(self, "node") else 0.0)

    @ota_progress_percentage.setter
    def ota_progress_percentage(self, val: float) -> None:
        self._ota_progress_percentage = val
        if hasattr(self, "node"):
            self.node.ota_progress_percentage = val

    @property
    def status_message(self) -> str:
        return getattr(self, "_status_message", None) or (self.node.status_message if hasattr(self, "node") else "Idle")

    @status_message.setter
    def status_message(self, val: str) -> None:
        self._status_message = val
        if hasattr(self, "node"):
            self.node.status_message = val

    @property
    def device_info(self) -> DeviceInfo | None:
        return self.node.device_info if hasattr(self, "node") else None

    def evaluate_is_online(self) -> bool:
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
        if hasattr(self, "node"):
            self.node.async_setup_state_tracking()

    async def _async_handle_state_change(self) -> None:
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
        if hasattr(self, "node"):
            return self.node.to_dict()
        return {}

    async def async_setup(self) -> None:
        if hasattr(self, "node"):
            await self.node.async_setup()

    async def async_disconnect(self) -> None:
        if hasattr(self, "node"):
            await self.node.async_teardown()

    async def async_refresh_releases(self, force_refresh: bool = False) -> None:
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
        }

    async def async_flash_target_firmware(
        self, brand: str | None = None, version: str | None = None
    ) -> bool:
        if not self.evaluate_is_online():
            raise UpdateFailed(
                f"Device at {self.host} is offline / unreachable. Please check power and Wi-Fi."
            )
        if hasattr(self, "node"):
            return await self.node.async_flash_target_firmware(brand=brand, version=version)
        return True

    async def async_restart(self) -> bool:
        if hasattr(self, "node"):
            return await self.node.async_restart()
        return True

    async def async_rollback(self) -> bool:
        if hasattr(self, "node"):
            return await self.node.async_rollback()
        return True

    async def async_cancel_flash(self) -> bool:
        if hasattr(self, "node"):
            return await self.node.async_cancel_flash()
        return False
