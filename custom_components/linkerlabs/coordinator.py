"""DataUpdateCoordinator adapter for LinkerLabs Firmware Manager."""

from __future__ import annotations

from datetime import timedelta
import logging
from typing import TYPE_CHECKING, Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_HOST
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed

from .const import (
    DEFAULT_OTA_PORT,
    GITHUB_UPDATE_CHECK_INTERVAL_HOURS,
    PROBE_TIMEOUT_DEFAULT,
)
from .core.helpers import clean_mac
from .core.node import OpenHVACNodeController

if TYPE_CHECKING:
    from .core.hub import OpenHVACFleetHub

_LOGGER = logging.getLogger(__name__)


class OpenHVACCoordinator(DataUpdateCoordinator[dict[str, Any]]):
    """Adapter coordinating firmware releases, state tracking, and OTA updates via OpenHVACNodeController."""

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConfigEntry,
        node: OpenHVACNodeController | None = None,
        hub: OpenHVACFleetHub | None = None,
    ) -> None:
        """Initialize the LinkerLabs coordinator adapter."""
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

    # --- Strongly Typed Entity Attributes (Proxied from Node) ---

    @property
    def clean_mac(self) -> str:
        """Return sanitized MAC address."""
        return self.node.clean_mac

    @property
    def host(self) -> str:
        """Return node network host or IP."""
        return self.node.host

    @property
    def ota_port(self) -> int:
        """Return node OTA port."""
        return getattr(self.node, "ota_port", 3232)

    @ota_port.setter
    def ota_port(self, val: int) -> None:
        self.node.ota_port = val

    @property
    def diag_port(self) -> int:
        """Return node DiagStream port."""
        return getattr(self.node, "diag_port", 8888)

    @diag_port.setter
    def diag_port(self, val: int) -> None:
        self.node.diag_port = val

    @property
    def api_port(self) -> int:
        """Return node Native API port."""
        return getattr(self.node, "api_port", 6053)

    @api_port.setter
    def api_port(self, val: int) -> None:
        self.node.api_port = val

    @property
    def is_online(self) -> bool:
        """Return device presence status."""
        return self.node.is_online

    @is_online.setter
    def is_online(self, val: bool) -> None:
        self.node.is_online = val

    @property
    def brand(self) -> str:
        """Active HVAC engine/brand."""
        return self.node.brand

    @property
    def target_brand(self) -> str:
        """Target HVAC brand selected for flashing."""
        return self.node.target_brand

    @target_brand.setter
    def target_brand(self, val: str) -> None:
        self.node.target_brand = val

    @property
    def installed_version(self) -> str:
        """Currently installed firmware version."""
        return self.node.installed_version

    @installed_version.setter
    def installed_version(self, val: str) -> None:
        self.node.installed_version = val

    @property
    def target_firmware_version(self) -> str:
        """Target firmware version selected for flashing."""
        return self.node.target_firmware_version

    @target_firmware_version.setter
    def target_firmware_version(self, val: str) -> None:
        self.node.target_firmware_version = val

    @property
    def active_slot(self) -> str:
        """Currently running flash partition slot."""
        return self.node.active_slot

    @property
    def board_rev(self) -> str:
        """Hardware board revision."""
        return self.node.board_rev

    @property
    def model(self) -> str:
        """Device hardware model."""
        return self.node.model

    @property
    def ota_in_progress(self) -> bool:
        """True if an OTA update is currently streaming."""
        return self.node.ota_in_progress

    @property
    def ota_progress_percentage(self) -> float:
        """OTA progress (0-100%)."""
        return self.node.ota_progress_percentage

    @property
    def action_in_progress(self) -> bool:
        """True if a maintenance action is running."""
        return self.node.action_in_progress

    @property
    def action_progress_percentage(self) -> float:
        """Maintenance action progress (0-100%)."""
        return self.node.action_progress_percentage

    @property
    def status_message(self) -> str:
        """Human-readable status summary."""
        return self.node.status_message

    @property
    def advanced_telemetry(self) -> dict[str, Any]:
        """Hardware and diagnostic telemetry snapshot."""
        return getattr(self.node, "advanced_telemetry", {}) or {}

    @property
    def available_brands(self) -> list[str]:
        """List of available HVAC brands from firmware catalog."""
        return self.node.available_brands

    @property
    def available_releases(self) -> list[str]:
        """List of available firmware release tags."""
        return self.node.available_releases

    @property
    def available_brand_descriptors(self) -> list[dict[str, Any]]:
        """List of brand descriptor metadata."""
        return self.node.available_brand_descriptors

    @property
    def device_info(self) -> DeviceInfo:
        """Return canonical Home Assistant DeviceInfo from node."""
        return self.node.device_info

    # --- Dynamic Fallback for Test Fixtures & Node Delegation ---

    def __getattr__(self, item: str) -> Any:
        """Dynamically delegate attribute access to the underlying OpenHVACNodeController."""
        node = self.__dict__.get("node")
        if node is not None and hasattr(node, item):
            return getattr(node, item)
        if f"_{item}" in self.__dict__:
            return self.__dict__[f"_{item}"]

        # Fallbacks for mock objects in test fixtures
        if item == "clean_mac":
            return clean_mac(getattr(self, "mac", ""))
        if item == "host":
            if getattr(self, "entry", None) and self.entry.data.get(CONF_HOST):
                return str(self.entry.data[CONF_HOST])
            return ""
        if item == "ota_port":
            return DEFAULT_OTA_PORT
        if item in ("is_online", "ota_in_progress"):
            return False
        if item == "ota_progress_percentage":
            return 0.0
        if item == "status_message":
            return "Idle"
        if item in ("brand", "target_brand", "installed_version", "active_slot", "model", "board_rev"):
            return ""
        if item in ("available_releases", "available_brands", "available_brand_descriptors"):
            return []

        raise AttributeError(f"'{type(self).__name__}' object has no attribute '{item}'")

    def __setattr__(self, item: str, value: Any) -> None:
        """Delegate attribute mutations to the underlying node controller if owned by node."""
        if item in (
            "hass",
            "entry",
            "node",
            "logger",
            "_listeners",
            "data",
            "_update_interval",
            "name",
            "_unsub_refresh",
            "update_interval",
            "config_entry",
        ):
            super().__setattr__(item, value)
            return

        node = self.__dict__.get("node")
        if node is not None and hasattr(node, item):
            setattr(node, item, value)
            return

        super().__setattr__(item, value)

    # --- Hardware & Lifecycle Delegations ---

    def evaluate_is_online(self) -> bool:
        """Evaluate online state delegating to node controller."""
        return self.node.evaluate_is_online()

    def async_setup_state_tracking(self) -> None:
        """Start tracking state changes of adopted parent entities."""
        self.node.async_setup_state_tracking()

    async def _async_handle_state_change(self) -> None:
        """Handle state change event for adopted entities delegating to node."""
        await self.node._async_handle_state_change()

    async def async_check_reachability(self, timeout: float = PROBE_TIMEOUT_DEFAULT) -> bool:
        """Probe TCP ports to check device reachability over LAN delegating to node."""
        return await self.node.async_check_reachability(timeout=timeout)

    def to_fleet_node_dict(self) -> dict[str, Any]:
        """Serialize controller state for Fleet management WebSocket."""
        return self.node.to_dict()

    async def async_setup(self) -> None:
        """Set up node tracking and hardware connectivity."""
        await self.node.async_setup()

    async def async_disconnect(self) -> None:
        """Disconnect and teardown hardware tracking."""
        await self.node.async_teardown()

    async def async_refresh_releases(self, force_refresh: bool = False) -> None:
        """Refresh release catalog."""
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
        return await self.node.async_flash_target_firmware(brand=brand, version=version)

    async def async_restart(self) -> bool:
        """Restart device controller."""
        return await self.node.async_restart()

    async def async_rollback(self) -> bool:
        """Roll back to previous firmware partition."""
        return await self.node.async_rollback()

    async def async_cancel_flash(self) -> bool:
        """Cancel ongoing flash task."""
        return await self.node.async_cancel_flash()
