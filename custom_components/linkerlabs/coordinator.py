"""DataUpdateCoordinator for LinkerLabs Firmware Manager."""

from __future__ import annotations

import asyncio
from datetime import datetime, timedelta
import logging
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_HOST, CONF_PASSWORD
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.device_registry import (
    CONNECTION_NETWORK_MAC,
    DeviceInfo,
    format_mac,
)
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed

from .const import (
    CONF_ACTIVE_SLOT,
    CONF_BOARD_REV,
    CONF_BRAND,
    CONF_FIRMWARE_VERSION,
    CONF_MAC,
    CONF_MODEL,
    CONF_OTA_PORT,
    CONF_TARGET_BRAND,
    DEFAULT_OTA_PORT,
    DOMAIN,
    GITHUB_FIRMWARE_REPO,
    GITHUB_UPDATE_CHECK_INTERVAL_HOURS,
    MANUFACTURER,
)
from .github_client import (
    GitHubReleaseManager,
    normalize_brand,
    normalize_version,
)
from .ota_client import OpenHVACOTAClient

_LOGGER = logging.getLogger(__name__)


class OpenHVACCoordinator(DataUpdateCoordinator[dict[str, Any]]):
    """Coordinates firmware releases, target selection, and OTA flashing for a LinkerLabs device."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        """Initialize the LinkerLabs coordinator."""
        host = entry.data[CONF_HOST]
        super().__init__(
            hass,
            _LOGGER,
            name=f"LinkerLabs Supervisor ({host})",
            update_interval=timedelta(hours=GITHUB_UPDATE_CHECK_INTERVAL_HOURS),
        )
        self.entry = entry
        self.host: str = host
        self.ota_port: int = entry.data.get(CONF_OTA_PORT, DEFAULT_OTA_PORT)
        self.password: str | None = entry.data.get(CONF_PASSWORD)
        self.mac: str = entry.data.get(CONF_MAC, host)
        self.model: str = entry.data.get(CONF_MODEL, "openhvac")
        self.board_rev: str = entry.data.get(CONF_BOARD_REV, "1.0")
        self.brand: str = normalize_brand(entry.data.get(CONF_BRAND, "mitsubishi"))
        self.target_brand: str = normalize_brand(entry.options.get(CONF_TARGET_BRAND, self.brand))
        self.installed_version: str = entry.data.get(CONF_FIRMWARE_VERSION, "1.0.0")
        self.active_slot: str = entry.data.get(CONF_ACTIVE_SLOT, "ota_0")

        self.github_manager: GitHubReleaseManager = GitHubReleaseManager(hass)
        self.ota_client: OpenHVACOTAClient = OpenHVACOTAClient(
            host=self.host, port=self.ota_port, password=self.password
        )

        self.available_releases: list[str] = []
        self.available_brands: list[str] = [self.brand]
        self.target_firmware_version: str | None = None
        self.ota_in_progress: bool = False
        self.ota_progress_percentage: float = 0.0
        self.status_message: str = "Idle"
        self._last_github_check: datetime | None = None
        self._flash_lock = asyncio.Lock()

    @property
    def clean_mac(self) -> str:
        """Return lower-case alphanumeric MAC address without delimiters."""
        return self.mac.lower().replace(":", "").replace("-", "")

    @property
    def formatted_mac(self) -> str:
        """Return canonical colon-delimited lower-case MAC address."""
        if len(self.clean_mac) >= 12:
            return format_mac(self.clean_mac[:12])
        return self.mac

    @property
    def device_info(self) -> DeviceInfo:
        """Return canonical Home Assistant device registry information linking to primary ESPHome device."""
        model_display = self.model.upper()
        mac_suffix = self.clean_mac[-6:].upper() if len(self.clean_mac) >= 6 else self.clean_mac

        info = DeviceInfo(
            identifiers={(DOMAIN, self.clean_mac)},
            name=f"LinkerLabs {model_display} ({mac_suffix})",
            manufacturer=MANUFACTURER,
            model=f"{model_display} Rev {self.board_rev}",
            sw_version=self.installed_version,
            hw_version=f"Rev {self.board_rev}",
            configuration_url=f"https://github.com/{GITHUB_FIRMWARE_REPO}/releases",
        )

        # Link as child device under primary ESPHome hardware in device registry
        if len(self.clean_mac) >= 6:
            info["via_device"] = ("esphome", f"openhvac-{self.clean_mac[-6:].lower()}")

        if len(self.clean_mac) >= 12:
            info["connections"] = {(CONNECTION_NETWORK_MAC, self.formatted_mac)}

        return info

    async def async_setup(self) -> None:
        """Initial setup: discover releases and populate targets."""
        await self.async_refresh_releases()

    async def async_disconnect(self) -> None:
        """Clean teardown on unload."""
        pass

    async def async_refresh_releases(self, force_refresh: bool = False) -> None:
        """Fetch latest available releases from GitHub with local manifest fallback."""
        releases = await self.github_manager.async_get_releases(force_refresh=force_refresh)
        tags = [r["tag_name"] for r in releases if "tag_name" in r]

        if not tags:
            local_manifest = self.github_manager._cache_dir / "release_manifest.json"
            if local_manifest.exists():
                try:
                    import json

                    manifest_data = json.loads(local_manifest.read_text(encoding="utf-8"))
                    brand_info = manifest_data.get("brands", {}).get(self.brand, {})
                    local_version = brand_info.get("firmware_version")
                    if local_version:
                        tags = [
                            f"v{local_version}"
                            if not local_version.startswith("v")
                            else local_version
                        ]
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
        """Download binary from GitHub and stream chunks directly over LAN port 3232."""
        if self._flash_lock.locked() or self.ota_in_progress:
            _LOGGER.warning("OTA update is already running on %s; ignoring duplicate trigger", self.host)
            return False

        async with self._flash_lock:
            brand_to_flash = normalize_brand(brand or self.target_brand or self.brand)
            version_to_flash = normalize_version(
                version or self.target_firmware_version or self.installed_version
            )

            self.ota_in_progress = True
            self.ota_progress_percentage = 0.0
            self.status_message = f"Downloading {brand_to_flash} {version_to_flash}..."
            self.async_update_listeners()

            def _on_progress(pct: float) -> None:
                self.ota_progress_percentage = pct
                self.status_message = f"Writing partition ({int(pct)}%)..."
                self.async_update_listeners()

            try:
                # 1. Download & verify SHA-256 against release manifest
                binary_path, _ = await self.github_manager.async_download_binary(
                    version_to_flash, brand_to_flash, self.board_rev
                )
                if not binary_path:
                    raise UpdateFailed(
                        f"Failed to resolve and download firmware for brand {brand_to_flash} from release {version_to_flash}"
                    )

                self.status_message = "Connecting to ESPHome OTA socket (port 3232)..."
                self.async_update_listeners()

                # 2. Stream binary using ESPHome native OTA Protocol v2
                session = async_get_clientsession(self.hass)
                await self.ota_client.async_flash_binary_resilient(
                    binary_path, session=session, progress_callback=_on_progress
                )

                self.status_message = "Verifying MD5 & rebooting..."
                self.async_update_listeners()
                _LOGGER.info(
                    "OTA streaming successfully completed for %s (%s). Board rebooting.",
                    brand_to_flash,
                    version_to_flash,
                )

                # Flip active slot on ping-pong
                self.active_slot = "ota_1" if self.active_slot == "ota_0" else "ota_0"
                self.brand = brand_to_flash
                self.installed_version = version_to_flash

                await asyncio.sleep(8)
                self.status_message = "Idle"
                return True
            except Exception as err:
                self.status_message = f"OTA failed: {err}"
                _LOGGER.error("OTA error on %s: %s", self.host, err)
                raise
            finally:
                self.ota_in_progress = False
                self.ota_progress_percentage = 0.0
                self.async_update_listeners()
