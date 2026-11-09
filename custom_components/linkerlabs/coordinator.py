"""DataUpdateCoordinator for LinkerLabs Firmware Manager."""

from __future__ import annotations

import asyncio
from collections.abc import Callable
from datetime import datetime, timedelta
import logging
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed
import homeassistant.util.dt as dt_util

from .const import (
    CONF_TARGET_BRAND,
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
from .helpers import (
    async_get_device_area_name,
    async_get_parent_device,
    clean_mac,
    format_mac_address,
    mac_suffix,
)
from .models import LinkerLabsConfigData
from .ota_client import OpenHVACOTAClient

_LOGGER = logging.getLogger(__name__)


class OpenHVACCoordinator(DataUpdateCoordinator[dict[str, Any]]):
    """Coordinates firmware releases, target selection, and OTA flashing for a LinkerLabs device."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        """Initialize the LinkerLabs coordinator."""
        self.entry = entry
        self.config_data = LinkerLabsConfigData.from_entry(entry)

        super().__init__(
            hass,
            _LOGGER,
            name=f"LinkerLabs Supervisor ({self.config_data.host})",
            update_interval=timedelta(hours=GITHUB_UPDATE_CHECK_INTERVAL_HOURS),
        )

        self.host: str = self.config_data.host
        self.ota_port: int = self.config_data.ota_port
        self.password: str | None = self.config_data.password
        self.mac: str = self.config_data.mac
        self.model: str = self.config_data.model
        self.board_rev: str = self.config_data.board_rev
        self.brand: str = normalize_brand(self.config_data.brand)
        self.target_brand: str = normalize_brand(entry.options.get(CONF_TARGET_BRAND, self.brand))
        self.installed_version: str = self.config_data.firmware_version
        self.active_slot: str = self.config_data.active_slot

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

        # Presence and availability tracking
        self.is_online: bool = True
        self.last_seen: str | None = None
        self._is_reachable: bool = True
        self._tracked_entity_ids: set[str] = set()
        self._unsub_state_tracker: Callable[[], None] | None = None

    @property
    def clean_mac(self) -> str:
        """Return lower-case alphanumeric MAC address without delimiters."""
        return clean_mac(self.mac)

    @property
    def formatted_mac(self) -> str:
        """Return canonical colon-delimited lower-case MAC address."""
        return format_mac_address(self.mac)

    @property
    def device_info(self) -> DeviceInfo | None:
        """Return canonical device registry information when running standalone without ESPHome."""
        parent = async_get_parent_device(self.hass, self.mac)
        if parent:
            return None

        model_display = self.model.upper()
        suffix = mac_suffix(self.mac)
        serial_number = f"LL-OH10-{suffix}"

        return DeviceInfo(
            identifiers={(DOMAIN, self.clean_mac)},
            name=f"LinkerLabs {model_display} ({suffix})",
            manufacturer=MANUFACTURER,
            model=f"{model_display} Rev {self.board_rev}",
            serial_number=serial_number,
            sw_version=self.installed_version,
            hw_version=f"Rev {self.board_rev}",
            configuration_url="homeassistant://navigate/openhvac",
        )

    def evaluate_is_online(self) -> bool:
        """Evaluate device presence based on adopted child entities or socket reachability."""
        parent = async_get_parent_device(self.hass, self.mac)
        if parent:
            ent_reg = er.async_get(self.hass)
            entries = er.async_entries_for_device(ent_reg, parent.id)
            adopted_entries = [
                e
                for e in entries
                if e.platform != DOMAIN and not e.entity_id.startswith(f"{DOMAIN}.")
            ]
            if adopted_entries:
                for entry in adopted_entries:
                    state_obj = self.hass.states.get(entry.entity_id)
                    if state_obj and state_obj.state not in (STATE_UNAVAILABLE, STATE_UNKNOWN):
                        return True
                return False

        return self._is_reachable

    def async_setup_state_tracking(self) -> None:
        """Set up reactive event listeners on parent device entities."""
        parent = async_get_parent_device(self.hass, self.mac)
        if not parent:
            return

        ent_reg = er.async_get(self.hass)
        device_entries = er.async_entries_for_device(ent_reg, parent.id)
        target_ids = {
            entry.entity_id
            for entry in device_entries
            if entry.platform != DOMAIN and not entry.entity_id.startswith(f"{DOMAIN}.")
        }

        if target_ids == self._tracked_entity_ids and self._unsub_state_tracker is not None:
            return

        if self._unsub_state_tracker:
            self._unsub_state_tracker()
            self._unsub_state_tracker = None

        self._tracked_entity_ids = target_ids
        if not target_ids:
            return

        @callback
        def _on_state_change(event: Any) -> None:
            """Reactive callback fired when an adopted entity state changes."""
            event_data = getattr(event, "data", {}) or {}
            new_state_obj = event_data.get("new_state")
            if new_state_obj is not None and getattr(new_state_obj, "state", None) not in (
                STATE_UNAVAILABLE,
                STATE_UNKNOWN,
            ):
                old_online = self.is_online
                self.is_online = True
                self._is_reachable = True
                self.last_seen = dt_util.utcnow().isoformat()
                if not old_online:
                    _LOGGER.info(
                        "OpenHVAC device %s presence transitioned to online",
                        self.mac,
                    )
                    self.async_update_listeners()
                return

            if hasattr(self.hass, "async_create_task"):
                self.hass.async_create_task(self._async_handle_state_change())

        self._unsub_state_tracker = async_track_state_change_event(
            self.hass, list(target_ids), _on_state_change
        )

    async def _async_handle_state_change(self) -> None:
        """Verify reachability upon entity state changes and push updates on transition."""
        old_online = self.is_online
        parent = async_get_parent_device(self.hass, self.mac)
        if parent:
            ent_reg = er.async_get(self.hass)
            entries = er.async_entries_for_device(ent_reg, parent.id)
            adopted_entries = [
                e
                for e in entries
                if e.platform != DOMAIN and not e.entity_id.startswith(f"{DOMAIN}.")
            ]
            if adopted_entries:
                for entry in adopted_entries:
                    state_obj = self.hass.states.get(entry.entity_id)
                    if state_obj and state_obj.state not in (STATE_UNAVAILABLE, STATE_UNKNOWN):
                        self.is_online = True
                        self._is_reachable = True
                        self.last_seen = dt_util.utcnow().isoformat()
                        if not old_online:
                            _LOGGER.info(
                                "OpenHVAC device %s presence transitioned to online",
                                self.mac,
                            )
                            self.async_update_listeners()
                        return

        new_online = await self.async_check_reachability(timeout=0.8)
        if new_online != old_online:
            _LOGGER.info(
                "OpenHVAC device %s presence transitioned to %s",
                self.mac,
                "online" if new_online else "offline",
            )
            self.async_update_listeners()

    async def async_check_reachability(self, timeout: float = 0.8) -> bool:
        """Check TCP reachability of the device over LAN."""
        self._last_probe_time = asyncio.get_running_loop().time()
        for port in (self.ota_port, 6053):
            try:
                reader, writer = await asyncio.wait_for(
                    asyncio.open_connection(self.host, port),
                    timeout=timeout,
                )
                writer.close()
                await writer.wait_closed()
                self._is_reachable = True
                self.is_online = True
                self.last_seen = dt_util.utcnow().isoformat()
                return True
            except (OSError, asyncio.TimeoutError):
                continue

        self._is_reachable = False
        self.is_online = False
        return False

    def to_fleet_node_dict(self) -> dict[str, Any]:
        """Serialize this coordinator into a structured fleet node representation for WebSocket consumers."""
        if self._unsub_state_tracker is None:
            self.async_setup_state_tracking()

        parent = async_get_parent_device(self.hass, self.mac)
        area_name = async_get_device_area_name(self.hass, parent) if parent else None
        suffix = mac_suffix(self.mac)
        serial_number = f"LL-OH10-{suffix}"
        friendly_name = parent.name if parent and parent.name else f"OpenHVAC ({suffix})"

        is_online = self.evaluate_is_online()
        self.is_online = is_online
        if is_online and not self.last_seen:
            self.last_seen = dt_util.utcnow().isoformat()

        diagnostics: dict[str, Any] = {}
        if parent:
            try:
                ent_reg = er.async_get(self.hass)
                for entry in er.async_entries_for_device(ent_reg, parent.id):
                    state_obj = self.hass.states.get(entry.entity_id)
                    if not state_obj:
                        continue
                    short_name = entry.original_name or entry.name or entry.entity_id.split(".")[-1]
                    diagnostics[entry.entity_id] = {
                        "entity_id": entry.entity_id,
                        "name": short_name,
                        "state": state_obj.state,
                        "unit": state_obj.attributes.get("unit_of_measurement"),
                        "device_class": state_obj.attributes.get("device_class"),
                        "domain": entry.domain,
                        "category": str(entry.entity_category) if entry.entity_category else None,
                    }
            except Exception as err:
                _LOGGER.debug("Could not collect device diagnostics for %s: %s", self.mac, err)

        return {
            "entry_id": self.entry.entry_id,
            "node_id": f"openhvac_{self.clean_mac}",
            "name": friendly_name,
            "area": area_name,
            "mac": self.formatted_mac,
            "clean_mac": self.clean_mac,
            "mac_suffix": suffix,
            "serial_number": serial_number,
            "host": self.host,
            "ota_port": self.ota_port,
            "model": self.model.upper(),
            "board_rev": f"Rev {self.board_rev}",
            "brand": self.brand,
            "target_brand": self.target_brand,
            "installed_version": self.installed_version,
            "latest_version": self.available_releases[0] if self.available_releases else self.installed_version,
            "active_slot": self.active_slot,
            "available_brands": self.available_brands,
            "available_versions": self.available_releases,
            "is_online": self.is_online,
            "last_seen": self.last_seen,
            "ota_in_progress": self.ota_in_progress,
            "ota_progress": self.ota_progress_percentage,
            "status_message": self.status_message,
            "diagnostics": diagnostics,
        }

    async def async_setup(self) -> None:
        """Initial setup: discover releases, attach presence tracking, and verify reachability."""
        await self.async_refresh_releases()
        self.async_setup_state_tracking()
        await self.async_check_reachability(timeout=1.0)

    async def async_disconnect(self) -> None:
        """Clean teardown on unload."""
        if self._unsub_state_tracker:
            self._unsub_state_tracker()
            self._unsub_state_tracker = None

    async def async_refresh_releases(self, force_refresh: bool = False) -> None:
        """Fetch latest available releases from GitHub with local manifest fallback."""
        self.available_releases = await self.github_manager.async_get_available_versions(
            force_refresh=force_refresh
        )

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
            if not self.evaluate_is_online():
                raise UpdateFailed(
                    f"Device at {self.host} is offline / unreachable. Please check power and Wi-Fi."
                )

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
                self.status_message = f"Updated successfully to {brand_to_flash} {version_to_flash}"
                self.async_update_listeners()
                return True

            except Exception as err:
                _LOGGER.error("OTA update failed for %s: %s", self.host, err, exc_info=True)
                self.status_message = f"Error: {err}"
                self.async_update_listeners()
                raise UpdateFailed(f"OTA update failed: {err}") from err

            finally:
                self.ota_in_progress = False
                self.async_update_listeners()
