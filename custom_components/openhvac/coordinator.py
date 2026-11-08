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
    CONF_TARGET_BRAND,
    DEFAULT_API_PORT,
    DEFAULT_OTA_PORT,
    DOMAIN,
    GITHUB_FIRMWARE_REPO,
    GITHUB_UPDATE_CHECK_INTERVAL_HOURS,
    MANUFACTURER,
)
from .github_client import GitHubReleaseManager, normalize_brand, normalize_version
from .hardware_telemetry import OpenHVACHardwareTelemetry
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
        self.brand: str = normalize_brand(entry.data.get(CONF_BRAND, "mitsubishi"))
        self.target_brand: str = normalize_brand(entry.options.get(CONF_TARGET_BRAND, self.brand))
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
        self.telemetry: OpenHVACHardwareTelemetry = OpenHVACHardwareTelemetry(
            hass, self._on_telemetry_update
        )

        self.available_releases: list[str] = []
        self.available_brands: list[str] = [self.brand]
        self.target_firmware_version: str | None = None
        self.ota_in_progress: bool = False
        self.ota_progress_percentage: float = 0.0

    def _on_telemetry_update(self) -> None:
        """Callback when live hardware telemetry arrives from ESPHome Native API."""
        if self.telemetry.firmware_version:
            self.installed_version = self.telemetry.firmware_version
        if self.telemetry.firmware_hvac:
            self.brand = normalize_brand(self.telemetry.firmware_hvac)
        self.async_update_listeners()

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
            hw_version=f"Rev {self.board_rev} (ESP32-WROOM-32UE)",
            serial_number=f"OH-{self.clean_mac[-6:].upper()}",
            configuration_url=f"https://github.com/{GITHUB_FIRMWARE_REPO}/releases",
        )

    @property
    def protocol_display_name(self) -> str:
        """Return human-readable protocol profile name."""
        profiles = {
            "mitsubishi": "Mitsubishi Electric (CN105)",
            "daikin": "Daikin (S21)",
            "midea": "Midea / Carrier / Pioneer (UART)",
            "panasonic": "Panasonic (CZ-TACG1 / CN-CNT)",
            "hisense": "Hisense / Hitachi (UART)",
        }
        return profiles.get(self.brand.lower(), f"{self.brand.title()} (Custom)")

    @property
    def protocol_specs(self) -> dict[str, Any]:
        """Return technical specs of the active physical HVAC interface."""
        specs = {
            "mitsubishi": {
                "hvac_brand": "Mitsubishi Electric",
                "connector": "CN105 (JST-PA 5-pin)",
                "baud_rate": "2400 baud",
                "framing": "8-E-1 (Even Parity)",
                "isolation": "Dual-channel Galvanic Optocoupler",
                "flow_control": "Half-Duplex Request/Response",
                "firmware_image": f"openhvac-mitsubishi-rev{self.board_rev.replace('.', '_')}-{self.installed_version}.ota.bin",
            },
            "daikin": {
                "hvac_brand": "Daikin",
                "connector": "S21 (JST-EH 5-pin)",
                "baud_rate": "2400 baud",
                "framing": "8-E-2 (Even Parity, 2 Stop Bits)",
                "isolation": "Dual-channel Galvanic Optocoupler",
                "flow_control": "Half-Duplex Request/Response",
                "firmware_image": f"openhvac-daikin-rev{self.board_rev.replace('.', '_')}-{self.installed_version}.ota.bin",
            },
            "midea": {
                "hvac_brand": "Midea / Carrier",
                "connector": "CN3 (4-pin Header)",
                "baud_rate": "9600 baud",
                "framing": "8-N-1 (No Parity)",
                "isolation": "Dual-channel Galvanic Optocoupler",
                "flow_control": "Full-Duplex",
                "firmware_image": f"openhvac-midea-rev{self.board_rev.replace('.', '_')}-{self.installed_version}.ota.bin",
            },
        }
        base = dict(specs.get(
            self.brand.lower(),
            {
                "hvac_brand": self.brand.title(),
                "connector": "HVAC Bus Header",
                "baud_rate": "2400 baud",
                "framing": "8-N-1",
                "isolation": "Galvanic Optocoupler",
                "flow_control": "Half-Duplex",
                "firmware_image": f"openhvac-{self.brand}-rev{self.board_rev.replace('.', '_')}-{self.installed_version}.ota.bin",
            },
        ))
        if self.telemetry.hvac_library:
            base["active_driver"] = self.telemetry.hvac_library
        if self.telemetry.hvac_protocol_port:
            base["connector"] = self.telemetry.hvac_protocol_port
        if self.telemetry.hardware_identity:
            base["hardware_identity"] = self.telemetry.hardware_identity
        if self.telemetry.supply_voltage is not None:
            base["supply_voltage"] = f"{self.telemetry.supply_voltage} V"
        return base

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

        # Connect to Native API to read runtime version and hardware telemetry
        try:
            await self.api_client.connect(login=True)
            device_info = await self.api_client.device_info()
            if device_info.project_version:
                self.installed_version = device_info.project_version
            if "." in device_info.project_name:
                self.brand = normalize_brand(device_info.project_name)

            # Enquire hardware telemetry entities and subscribe to live states
            await self.telemetry.async_attach_client(self.api_client)

            _LOGGER.info(
                "Connected to OpenHVAC %s running firmware %s (%s)",
                self.host,
                self.installed_version,
                self.brand,
            )
        except Exception as err:
            _LOGGER.warning("Could not query OpenHVAC Native API (offline or firewalled): %s", err)

        # Update device registry with hardware version, serial number, and GitHub release URL
        from homeassistant.helpers import device_registry as dr
        dev_reg = dr.async_get(self.hass)
        dev_reg.async_get_or_create(
            config_entry_id=self.entry.entry_id,
            connections={(CONNECTION_NETWORK_MAC, self.formatted_mac)},
            identifiers={(DOMAIN, self.clean_mac)},
            name=f"LinkerLabs OpenHVAC ({self.brand.title()})",
            manufacturer=MANUFACTURER,
            model=f"OpenHVAC Rev {self.board_rev} ({self.brand.title()})",
            sw_version=self.installed_version,
            hw_version=f"Rev {self.board_rev} (ESP32-WROOM-32UE)",
            serial_number=f"OH-{self.clean_mac[-6:].upper()}",
            configuration_url=f"https://github.com/{GITHUB_FIRMWARE_REPO}/releases",
        )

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

        self.available_brands = await self.github_manager.async_get_available_brands(
            self.target_firmware_version
        )
        if self.target_brand not in self.available_brands and self.available_brands:
            self.target_brand = (
                self.brand if self.brand in self.available_brands else self.available_brands[0]
            )

        self.async_update_listeners()

    async def _async_update_data(self) -> dict[str, Any]:
        """Periodic background update (checks GitHub for new firmware releases)."""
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
        self, target_brand: str | None = None, target_version: str | None = None
    ) -> bool:
        """Download and flash the selected target firmware version and brand profile."""
        brand_to_flash = normalize_brand(target_brand or self.target_brand or self.brand)
        version_to_flash = normalize_version(
            target_version or self.target_firmware_version or self.installed_version
        )

        self.ota_in_progress = True
        self.ota_progress_percentage = 0.0
        self.async_update_listeners()

        def _on_progress(pct: float) -> None:
            self.ota_progress_percentage = pct
            self.async_update_listeners()

        try:
            # 1. Download & verify SHA-256
            binary_path, _ = await self.github_manager.async_download_binary(
                version_to_flash, brand_to_flash, self.board_rev
            )
            if not binary_path:
                raise UpdateFailed(
                    f"Failed to resolve and download firmware for brand {brand_to_flash} from release {version_to_flash}"
                )

            # 2. Push over LAN port 3232
            await self.ota_client.async_flash_binary(
                binary_path, progress_callback=_on_progress
            )
            self.installed_version = version_to_flash
            self.brand = brand_to_flash
            self.target_brand = brand_to_flash

            # Persist updated brand & version in config entry
            new_data = dict(self.entry.data)
            new_data[CONF_BRAND] = brand_to_flash
            new_data[CONF_FIRMWARE_VERSION] = version_to_flash
            self.hass.config_entries.async_update_entry(self.entry, data=new_data)

            # Update Device Registry to reflect new brand
            from homeassistant.helpers import device_registry as dr
            dev_reg = dr.async_get(self.hass)
            device = dev_reg.async_get_device(identifiers={(DOMAIN, self.clean_mac)})
            if device:
                dev_reg.async_update_device(
                    device.id,
                    name=f"LinkerLabs OpenHVAC ({self.brand.title()})",
                    model=f"OpenHVAC Rev {self.board_rev} ({self.brand.title()})",
                    sw_version=self.installed_version,
                )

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
