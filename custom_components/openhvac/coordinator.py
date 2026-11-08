"""DataUpdateCoordinator for LinkerLabs OpenHVAC firmware management."""

from __future__ import annotations

import logging
from datetime import timedelta
from typing import Any

import aioesphomeapi
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_HOST, CONF_PORT
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import (
    CONNECTION_NETWORK_MAC,
    DeviceInfo,
    format_mac,
)
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed

from .const import (
    CONF_BOARD_REV,
    CONF_BRAND,
    CONF_ESPHOME_ENTRY_ID,
    CONF_FIRMWARE_VERSION,
    CONF_MAC,
    CONF_NOISE_PSK,
    CONF_OTA_PORT,
    DEFAULT_API_PORT,
    DEFAULT_OTA_PORT,
    DOMAIN,
    GITHUB_UPDATE_CHECK_INTERVAL_HOURS,
    MANUFACTURER,
)
from .github_client import GitHubReleaseManager
from .ota_client import OpenHVACOTAClient

_LOGGER = logging.getLogger(__name__)


class OpenHVACCoordinator(DataUpdateCoordinator[dict[str, Any]]):
    """Coordinates firmware releases, target selection, and OTA flashing for an OpenHVAC device."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        """Initialize the OpenHVAC coordinator."""
        super().__init__(
            hass,
            _LOGGER,
            name=f"OpenHVAC Firmware ({entry.data[CONF_HOST]})",
            update_interval=timedelta(hours=GITHUB_UPDATE_CHECK_INTERVAL_HOURS),
        )
        self.entry = entry
        self.host: str = entry.data[CONF_HOST]
        self.port: int = entry.data.get(CONF_PORT, DEFAULT_API_PORT)
        self.ota_port: int = entry.data.get(CONF_OTA_PORT, DEFAULT_OTA_PORT)
        self.mac: str = entry.data[CONF_MAC]
        self.brand: str = entry.data.get(CONF_BRAND, "mitsubishi")
        self.board_rev: str = entry.data.get(CONF_BOARD_REV, "1.0")
        self.installed_version: str = entry.data.get(CONF_FIRMWARE_VERSION, "1.0.0")
        self.esphome_entry_id: str | None = entry.data.get(CONF_ESPHOME_ENTRY_ID)

        self.noise_psk: str | None = entry.data.get(CONF_NOISE_PSK)
        self.api_client: aioesphomeapi.APIClient = aioesphomeapi.APIClient(
            address=self.host,
            port=self.port,
            password="",
            noise_psk=self.noise_psk,
        )

        self.github_manager: GitHubReleaseManager = GitHubReleaseManager(hass)
        self.ota_client: OpenHVACOTAClient = OpenHVACOTAClient(self.host, self.ota_port)

        self.available_releases: list[str] = []
        self.target_firmware_version: str | None = None
        self.ota_in_progress: bool = False
        self.ota_progress_percentage: float = 0.0

    @property
    def clean_mac(self) -> str:
        """Return sanitized lower-case MAC address without colons or dashes."""
        return self.mac.lower().replace(":", "").replace("-", "")

    @property
    def formatted_mac(self) -> str:
        """Return canonical colon-delimited lower-case MAC address."""
        return format_mac(self.mac)

    @property
    def device_info(self) -> DeviceInfo:
        """Return canonical Home Assistant device registry information for LinkerLabs OpenHVAC."""
        return DeviceInfo(
            connections={(CONNECTION_NETWORK_MAC, self.formatted_mac)},
            identifiers={(DOMAIN, self.clean_mac)},
            name=f"LinkerLabs OpenHVAC ({self.brand.title()})",
            manufacturer=MANUFACTURER,
            model=f"OpenHVAC Rev {self.board_rev} ({self.brand.title()})",
            sw_version=self.installed_version,
            configuration_url="https://linkerlabs.io",
        )

    async def async_setup(self) -> None:
        """Initialize GitHub manager, fetch releases, and query board runtime version."""
        # Synchronize live IP address from parent ESPHome entry if available
        if self.esphome_entry_id:
            esphome_entry = self.hass.config_entries.async_get_entry(self.esphome_entry_id)
            if esphome_entry and esphome_entry.data.get(CONF_HOST):
                live_host = esphome_entry.data[CONF_HOST]
                if live_host != self.host:
                    _LOGGER.info(
                        "Updating OpenHVAC IP from ESPHome entry: %s -> %s",
                        self.host,
                        live_host,
                    )
                    self.host = live_host
                    self.api_client.address = self.host
                    self.ota_client.host = self.host

        await self.github_manager.async_init()
        await self.async_refresh_releases()

        # Connect to Native API to read runtime version
        try:
            await self.api_client.connect(login=True)
            device_info = await self.api_client.device_info()
            if device_info.project_version:
                self.installed_version = device_info.project_version
            if "." in device_info.project_name:
                self.brand = device_info.project_name.split(".", 1)[1]
            _LOGGER.info(
                "Connected to OpenHVAC %s running firmware %s (%s)",
                self.host,
                self.installed_version,
                self.brand,
            )
        except Exception as err:
            _LOGGER.warning("Could not query OpenHVAC Native API (offline or firewalled): %s", err)

    async def async_refresh_releases(self, force_refresh: bool = False) -> None:
        """Fetch latest available releases from GitHub with local cache fallback."""
        releases = await self.github_manager.async_get_releases(force_refresh=force_refresh)
        tags = [r["tag_name"] for r in releases if "tag_name" in r]

        # If GitHub is unavailable or has no releases, check local cache directory
        if not tags:
            local_manifest = self.github_manager._cache_dir / "release_manifest.json"
            if local_manifest.exists():
                try:
                    import json
                    manifest_data = json.loads(local_manifest.read_text(encoding="utf-8"))
                    brand_info = manifest_data.get("brands", {}).get(self.brand, {})
                    local_version = brand_info.get("firmware_version")
                    if local_version:
                        tags = [f"v{local_version}" if not local_version.startswith("v") else local_version]
                except Exception as err:
                    _LOGGER.debug("Could not parse local fallback manifest: %s", err)

        self.available_releases = tags
        if self.available_releases and not self.target_firmware_version:
            self.target_firmware_version = self.available_releases[0]
        self.async_update_listeners()

    async def _async_update_data(self) -> dict[str, Any]:
        """Periodic background update (checks GitHub for new firmware releases)."""
        await self.async_refresh_releases()
        return {
            "installed_version": self.installed_version,
            "target_version": self.target_firmware_version,
            "available_releases": self.available_releases,
        }

    async def async_flash_target_firmware(self) -> bool:
        """Download and flash the selected target firmware version."""
        if not self.target_firmware_version:
            raise UpdateFailed("No target firmware version selected")

        self.ota_in_progress = True
        self.ota_progress_percentage = 0.0
        self.async_update_listeners()

        def _on_progress(pct: float) -> None:
            self.ota_progress_percentage = pct
            self.async_update_listeners()

        try:
            # 1. Download & verify SHA-256
            binary_path, _ = await self.github_manager.async_download_binary(
                self.target_firmware_version, self.brand, self.board_rev
            )
            if not binary_path:
                raise UpdateFailed(
                    f"Failed to resolve and download firmware for brand {self.brand} from release {self.target_firmware_version}"
                )

            # 2. Push over LAN port 3232
            await self.ota_client.async_flash_binary(
                binary_path, progress_callback=_on_progress
            )
            self.installed_version = self.target_firmware_version
            return True
        finally:
            self.ota_in_progress = False
            self.async_update_listeners()

    async def async_restart_board(self) -> None:
        """Reboot board via ESPHome Native API button command."""
        try:
            if not self.api_client.is_connected:
                await self.api_client.connect(login=True)
            
            entities, services = await self.api_client.list_entities_services()
            restart_key: int | None = None
            for entity in entities:
                name = getattr(entity, "name", "").lower()
                if "restart" in name or "reboot" in name:
                    restart_key = entity.key
                    break

            if restart_key is not None:
                _LOGGER.info("Sending restart button command (key: %s) to OpenHVAC %s", restart_key, self.host)
                self.api_client.button_command(restart_key)
            else:
                _LOGGER.warning("No restart button found on OpenHVAC device at %s", self.host)
        except Exception as err:
            _LOGGER.error("Restart signal failed on %s: %s", self.host, err)

    async def async_disconnect(self) -> None:
        """Disconnect native API client."""
        await self.api_client.disconnect()
