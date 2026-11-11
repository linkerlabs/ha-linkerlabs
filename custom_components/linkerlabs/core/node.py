"""Node Controller for LinkerLabs OpenHVAC hardware."""

from __future__ import annotations

import asyncio
from collections.abc import Callable
from datetime import datetime
import logging
from typing import TYPE_CHECKING, Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.helpers.update_coordinator import UpdateFailed
import homeassistant.util.dt as dt_util

from ..const import CONF_HOST, CONF_TARGET_BRAND, DOMAIN, MANUFACTURER
from ..net.github_client import (
    GitHubReleaseManager,
    normalize_brand,
    normalize_version,
)
from ..net.ota_client import OpenHVACOTAClient
from .helpers import (
    async_get_device_area_name,
    async_get_parent_device,
    clean_mac,
    format_mac_address,
    mac_suffix,
)
from .models import LinkerLabsConfigData

if TYPE_CHECKING:
    from .hub import OpenHVACFleetHub

_LOGGER = logging.getLogger(__name__)


class OpenHVACNodeController:
    """Manages low-level hardware state, reachability, and OTA updates for a single controller."""

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConfigEntry,
        hub: OpenHVACFleetHub | None = None,
    ) -> None:
        """Initialize the Node Controller."""
        self.hass = hass
        self.entry = entry
        self.entry_id = entry.entry_id
        self.hub = hub
        self.config_data = LinkerLabsConfigData.from_entry(entry)

        self._host: str | None = None
        self.ota_port: int = self.config_data.ota_port
        self.password: str | None = self.config_data.password
        self.mac: str = self.config_data.mac
        self.model: str = self.config_data.model
        self.board_rev: str = self.config_data.board_rev
        self.brand: str = normalize_brand(self.config_data.brand)
        self.target_brand: str = normalize_brand(entry.options.get(CONF_TARGET_BRAND, self.brand))
        self.installed_version: str = self.config_data.firmware_version
        self.active_slot: str = self.config_data.active_slot

        # Use hub's GitHub release manager if available, else local instance
        self.github_manager: GitHubReleaseManager = (
            hub.github_manager if hub else GitHubReleaseManager(hass)
        )
        self.ota_client: OpenHVACOTAClient = OpenHVACOTAClient(
            host=self.host, port=self.ota_port, password=self.password
        )

        self.available_releases: list[str] = []
        self.available_brands: list[str] = [self.brand]
        self.available_brand_descriptors: list[dict[str, Any]] = []
        self.brand_available_versions: dict[str, list[str]] = {}
        self.latest_version: str = self.installed_version
        self.latest_release_info: dict[str, Any] | None = None
        self.target_firmware_version: str | None = None
        self.ota_in_progress: bool = False
        self.ota_progress_percentage: float = 0.0
        self.status_message: str = "Idle"
        self._flash_lock = asyncio.Lock()
        self._active_flash_task: asyncio.Task[Any] | None = None

        # Presence and availability tracking
        self.is_online: bool = True
        self.last_seen: str | None = None
        self._is_reachable: bool = True
        self._tracked_entity_ids: set[str] = set()
        self._unsub_state_tracker: Callable[[], None] | None = None
        self._listeners: list[Callable[[], None]] = []

        # Advanced on-demand telemetry & field metadata
        self.advanced_telemetry: dict[str, Any] = {}
        self.last_telemetry_snapshot: dict[str, Any] = {}
        self.custom_notes: str = ""
        self.indoor_model: str = ""
        self.outdoor_model: str = ""
        self.location_tag: str = ""
        self._pending_telemetry_future: asyncio.Future[dict[str, Any]] | None = None

    def hydrate_metadata(self, meta: dict[str, Any]) -> None:
        """Hydrate node with persistent metadata and last known telemetry from .storage."""
        self.custom_notes = str(meta.get("custom_notes", ""))
        self.indoor_model = str(meta.get("indoor_model", ""))
        self.outdoor_model = str(meta.get("outdoor_model", ""))
        self.location_tag = str(meta.get("location_tag", ""))
        if "last_telemetry" in meta and isinstance(meta["last_telemetry"], dict):
            self.last_telemetry_snapshot = dict(meta["last_telemetry"])
            if not self.advanced_telemetry:
                self.advanced_telemetry = self.last_telemetry_snapshot

    def handle_telemetry_event(self, data: dict[str, Any]) -> None:
        """Process incoming openhvac_telemetry_event from ESPHome."""
        # Unpack compact JSON payload if present
        if "data" in data and isinstance(data["data"], str):
            try:
                import json
                payload = json.loads(data["data"])
                if isinstance(payload, dict):
                    payload.setdefault("mac", data.get("mac"))
                    data = payload
            except Exception:
                pass

        self.advanced_telemetry = data
        self.last_telemetry_snapshot = data
        self.last_seen = dt_util.utcnow().isoformat()
        self.is_online = True
        self._is_reachable = True

        if self._pending_telemetry_future and not self._pending_telemetry_future.done():
            self._pending_telemetry_future.set_result(data)

        self.async_notify_listeners()
        if self.hub:
            self.hub.async_dispatch("telemetry_updated", {
                "node_id": self.node_id,
                "entry_id": self.entry_id,
                "advanced_telemetry": data,
            })
            self.hub.async_dispatch("node_updated", {"node": self.to_dict()})

    async def async_request_advanced_telemetry(self, timeout: float = 3.0) -> dict[str, Any]:
        """Trigger ESPHome request_telemetry service and await the matching openhvac_telemetry_event."""
        # 1. Coalesce concurrent in-flight requests
        if self._pending_telemetry_future is not None and not self._pending_telemetry_future.done():
            try:
                return await asyncio.wait_for(asyncio.shield(self._pending_telemetry_future), timeout)
            except (asyncio.TimeoutError, Exception):
                pass

        esphome_services = self.hass.services.async_services().get("esphome", {})
        matched_service = None

        clean = self.clean_mac.lower()
        suffix = mac_suffix(self.mac, 5).lower()
        parent = async_get_parent_device(self.hass, self.mac)

        # 2. Strict service matching: prioritized by exact hardware identifiers
        # Pass 1: Match against clean MAC or hardware suffix
        for s_name in esphome_services:
            if s_name.endswith("request_telemetry"):
                s_lower = s_name.lower()
                if clean in s_lower or suffix in s_lower:
                    matched_service = s_name
                    break

        # Pass 2: Match against registered parent device name
        if not matched_service and parent and parent.name:
            parent_slug = parent.name.lower().replace(" ", "_").replace("-", "_")
            for s_name in esphome_services:
                if s_name.endswith("request_telemetry"):
                    if parent_slug in s_name.lower():
                        matched_service = s_name
                        break

        # Pass 3: Fallback ONLY if there is exactly one telemetry service across the entire instance
        if not matched_service:
            telemetry_candidates = [s for s in esphome_services if s.endswith("request_telemetry")]
            if len(telemetry_candidates) == 1:
                matched_service = telemetry_candidates[0]

        if matched_service:
            loop = asyncio.get_running_loop()
            self._pending_telemetry_future = loop.create_future()
            try:
                await self.hass.services.async_call("esphome", matched_service, blocking=False)
                res = await asyncio.wait_for(self._pending_telemetry_future, timeout)
                return res
            except asyncio.TimeoutError:
                _LOGGER.debug("Timed out waiting for telemetry event from %s", self.mac)
            except Exception as err:
                _LOGGER.debug("Could not call service %s: %s", matched_service, err)
            finally:
                self._pending_telemetry_future = None

        cached = dict(self.advanced_telemetry or self.last_telemetry_snapshot)
        if cached:
            cached["_cached"] = True
        return cached

    @property
    def host(self) -> str:
        """Dynamically resolve current host IP, checking companion ESPHome entry and live entry data."""
        # 1. Check parent ESPHome device entry in device registry if attached
        parent = async_get_parent_device(self.hass, self.mac)
        if parent:
            entry_ids = (
                [parent.config_entry_id]
                if getattr(parent, "config_entry_id", None)
                else list(getattr(parent, "config_entries", []))
            )
            for entry_id in entry_ids:
                if entry_id and entry_id != self.entry_id:
                    other_entry = self.hass.config_entries.async_get_entry(entry_id)
                    if other_entry and other_entry.data.get("host"):
                        return str(other_entry.data["host"])

        # 2. Check current LinkerLabs config entry data
        if self.entry and self.entry.data.get(CONF_HOST):
            return str(self.entry.data[CONF_HOST])

        # 3. Fallback to explicitly set host or cached config data
        return self._host or getattr(self.config_data, "host", "")

    @host.setter
    def host(self, val: str) -> None:
        """Set explicit host override."""
        self._host = val

    @property
    def clean_mac(self) -> str:
        """Return lower-case alphanumeric MAC address without delimiters."""
        return clean_mac(self.mac)

    @property
    def formatted_mac(self) -> str:
        """Return canonical colon-delimited lower-case MAC address."""
        return format_mac_address(self.mac)

    @property
    def node_id(self) -> str:
        """Unique UI/WebSocket node identifier."""
        return f"openhvac_{self.clean_mac}"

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

    def async_add_listener(self, cb: Callable[[], None]) -> Callable[[], None]:
        """Register a callback for local state changes."""
        self._listeners.append(cb)

        @callback
        def _unsub() -> None:
            if cb in self._listeners:
                self._listeners.remove(cb)

        return _unsub

    @callback
    def async_notify_listeners(self) -> None:
        """Notify registered local listeners."""
        for cb in list(self._listeners):
            cb()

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
                    _LOGGER.info("OpenHVAC device %s presence transitioned to online", self.mac)
                    self.async_notify_listeners()
                    if self.hub:
                        self.hub.async_dispatch("node_status", {
                            "node_id": self.node_id,
                            "entry_id": self.entry_id,
                            "is_online": True,
                        })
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
                            _LOGGER.info("OpenHVAC device %s presence transitioned to online", self.mac)
                            self.async_notify_listeners()
                            if not self.advanced_telemetry and hasattr(self.hass, "async_create_task"):
                                self.hass.async_create_task(self.async_request_advanced_telemetry(timeout=4.0))
                            if self.hub:
                                self.hub.async_dispatch("node_status", {
                                    "node_id": self.node_id,
                                    "entry_id": self.entry_id,
                                    "is_online": True,
                                })
                        return

        new_online = await self.async_check_reachability(timeout=0.8)
        if new_online != old_online:
            _LOGGER.info(
                "OpenHVAC device %s presence transitioned to %s",
                self.mac,
                "online" if new_online else "offline",
            )
            self.async_notify_listeners()
            if new_online and not self.advanced_telemetry and hasattr(self.hass, "async_create_task"):
                self.hass.async_create_task(self.async_request_advanced_telemetry(timeout=4.0))
            if self.hub:
                self.hub.async_dispatch("node_status", {
                    "node_id": self.node_id,
                    "entry_id": self.entry_id,
                    "is_online": new_online,
                })

    async def async_check_reachability(self, timeout: float = 0.8) -> bool:
        """Check TCP reachability of the device over LAN."""
        for port in (self.ota_port, 6053):
            writer = None
            try:
                reader, writer = await asyncio.wait_for(
                    asyncio.open_connection(self.host, port),
                    timeout=timeout,
                )
                self._is_reachable = True
                self.is_online = True
                self.last_seen = dt_util.utcnow().isoformat()
                return True
            except (OSError, asyncio.TimeoutError):
                continue
            finally:
                if writer is not None:
                    try:
                        writer.close()
                        await writer.wait_closed()
                    except (OSError, asyncio.TimeoutError):
                        pass

        self._is_reachable = False
        self.is_online = False
        return False

    def to_dict(self) -> dict[str, Any]:
        """Serialize this node into a structured representation for WebSocket consumers."""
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
            "entry_id": self.entry_id,
            "node_id": self.node_id,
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
            "latest_version": getattr(self, "latest_version", self.installed_version),
            "latest_stable_version": getattr(self, "latest_stable_version", None),
            "latest_release_info": getattr(self, "latest_release_info", None),
            "active_slot": self.active_slot,
            "available_brands": self.available_brands,
            "available_brand_descriptors": self.available_brand_descriptors,
            "available_versions": self.available_releases,
            "brand_available_versions": getattr(self, "brand_available_versions", {}),
            "is_online": self.is_online,
            "last_seen": self.last_seen,
            "ota_in_progress": self.ota_in_progress,
            "ota_progress": self.ota_progress_percentage,
            "status_message": self.status_message,
            "diagnostics": diagnostics,
            "advanced_telemetry": self.advanced_telemetry or self.last_telemetry_snapshot,
            "custom_notes": self.custom_notes,
            "indoor_model": self.indoor_model,
            "outdoor_model": self.outdoor_model,
            "location_tag": self.location_tag,
        }

    to_fleet_node_dict = to_dict

    async def async_setup(self) -> None:
        """Initial setup: discover releases, attach presence tracking, and verify reachability."""
        await self.async_refresh_releases()
        self.async_setup_state_tracking()
        await self.async_check_reachability(timeout=1.0)
        if self.is_online and not self.advanced_telemetry and hasattr(self.hass, "async_create_task"):
            self.hass.async_create_task(self.async_request_advanced_telemetry(timeout=4.0))

    async def async_teardown(self) -> None:
        """Clean teardown on unload."""
        if self._unsub_state_tracker:
            self._unsub_state_tracker()
            self._unsub_state_tracker = None
        self._listeners.clear()

    async def async_refresh_releases(self, force_refresh: bool = False) -> None:
        """Fetch latest available releases from GitHub with brand scoping."""
        # 1. Individual node presents all published releases for its brand (including pre-releases)
        brand_releases = await self.github_manager.async_get_versions_for_brand(
            self.brand, include_prereleases=True
        )
        self.available_releases = [r.clean_version for r in brand_releases]

        # 2. Check for latest verified stable release (excludes pre-releases like alpha/beta)
        stable_desc = await self.github_manager.async_get_latest_release_for_brand(
            self.brand, include_prereleases=False
        )
        self.latest_stable_version = stable_desc.clean_version if stable_desc else None

        # 3. Latest release overall (can be pre-release or stable)
        latest_desc = await self.github_manager.async_get_latest_release_for_brand(
            self.brand, include_prereleases=True
        )
        if latest_desc:
            self.latest_version = latest_desc.clean_version
            self.latest_release_info = {
                "tag": latest_desc.tag,
                "version": latest_desc.clean_version,
                "brand": latest_desc.brand,
                "is_prerelease": latest_desc.is_prerelease,
                "prerelease_stage": latest_desc.prerelease_stage,
                "scope": latest_desc.scope,
                "name": latest_desc.name,
            }
        else:
            self.latest_version = self.installed_version
            self.latest_release_info = None

        if self.available_releases and not self.target_firmware_version:
            self.target_firmware_version = self.available_releases[0]

        # 3. Available brands & descriptors
        descriptors = await self.github_manager.async_get_brand_descriptors(
            self.target_firmware_version, brand=self.brand
        )
        if descriptors:
            self.available_brands = list(descriptors.keys())
            self.available_brand_descriptors = [
                {"key": d.key, "label": d.label, "port": d.protocol_port}
                for d in descriptors.values()
            ]
        else:
            self.available_brands = await self.github_manager.async_get_available_brands(
                self.target_firmware_version, brand=self.brand
            )
            self.available_brand_descriptors = [
                {"key": b, "label": b.replace("_", " ").title(), "port": "UART"}
                for b in self.available_brands
            ]

        # 4. Map versions per brand for dynamic UI switching directly from Git
        b_versions: dict[str, list[str]] = {}
        for b in self.available_brands:
            b_rels = await self.github_manager.async_get_versions_for_brand(
                b, include_prereleases=True
            )
            b_versions[b] = [r.clean_version for r in b_rels] if b_rels else []
        self.brand_available_versions = b_versions

        # 5. Filter available brands strictly to brands with published releases on Git (plus current board brand)
        published_brands = [
            b for b in self.available_brands
            if len(b_versions.get(b, [])) > 0 or b == self.brand
        ]
        self.available_brands = published_brands
        self.available_brand_descriptors = [
            d for d in self.available_brand_descriptors
            if d["key"] in published_brands
        ]

        if self.target_brand not in self.available_brands and self.available_brands:
            self.target_brand = (
                self.brand if self.brand in self.available_brands else self.available_brands[0]
            )

        self.async_notify_listeners()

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
                version
                or self.target_firmware_version
                or (self.available_releases[0] if self.available_releases else self.installed_version)
            )

            self._active_flash_task = asyncio.current_task()
            self.ota_in_progress = True
            self.ota_progress_percentage = 0.0
            self.status_message = f"Downloading {brand_to_flash} {version_to_flash}..."
            self.async_notify_listeners()
            if self.hub:
                self.hub.async_dispatch("ota_progress", {
                    "node_id": self.node_id,
                    "entry_id": self.entry_id,
                    "in_progress": True,
                    "progress": 0.0,
                    "status": self.status_message,
                })

            def _on_progress(pct: float) -> None:
                self.ota_progress_percentage = pct
                self.status_message = f"Writing partition ({int(pct)}%)..."
                self.async_notify_listeners()
                if self.hub:
                    self.hub.async_dispatch("ota_progress", {
                        "node_id": self.node_id,
                        "entry_id": self.entry_id,
                        "in_progress": True,
                        "progress": pct,
                        "status": self.status_message,
                    })

            try:
                # 1. Download & verify SHA-256 against release manifest
                binary_path, _ = await self.github_manager.async_download_binary(
                    version_to_flash, brand_to_flash, self.board_rev
                )
                if not binary_path:
                    token = self.github_manager._resolve_token()
                    token_hint = (
                        ""
                        if token
                        else " (Repository may be private; please configure a GitHub Token in LinkerLabs options)"
                    )
                    raise UpdateFailed(
                        f"Failed to resolve and download firmware for brand '{brand_to_flash}' from release '{version_to_flash}'{token_hint}"
                    )

                self.status_message = "Connecting to ESPHome OTA socket (port 3232)..."
                self.async_notify_listeners()
                if self.hub:
                    self.hub.async_dispatch("ota_progress", {
                        "node_id": self.node_id,
                        "entry_id": self.entry_id,
                        "in_progress": True,
                        "progress": self.ota_progress_percentage,
                        "status": self.status_message,
                    })

                # 2. Stream binary using ESPHome native OTA Protocol v2
                self.ota_client.host = self.host
                self.ota_client.port = self.ota_port
                self.ota_client.password = self.password
                session = async_get_clientsession(self.hass)
                await self.ota_client.async_flash_binary_resilient(
                    binary_path, session=session, progress_callback=_on_progress
                )

                self.status_message = "Verifying MD5 & rebooting..."
                self.async_notify_listeners()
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
                self.async_notify_listeners()
                if self.hub:
                    self.hub.async_dispatch("ota_progress", {
                        "node_id": self.node_id,
                        "entry_id": self.entry_id,
                        "in_progress": False,
                        "progress": 100.0,
                        "status": self.status_message,
                    })
                    self.hub.async_dispatch("node_updated", {"node": self.to_dict()})
                return True

            except Exception as err:
                _LOGGER.error("OTA update failed for %s: %s", self.host, err, exc_info=True)
                self.status_message = f"Error: {err}"
                self.async_notify_listeners()
                if self.hub:
                    self.hub.async_dispatch("ota_progress", {
                        "node_id": self.node_id,
                        "entry_id": self.entry_id,
                        "in_progress": False,
                        "progress": self.ota_progress_percentage,
                        "status": self.status_message,
                    })
                raise UpdateFailed(f"OTA update failed: {err}") from err

            finally:
                self._active_flash_task = None
                self.ota_in_progress = False
                self.async_notify_listeners()

    async def async_restart(self) -> bool:
        """Trigger controller restart over ESPHome Native API or child restart button."""
        _LOGGER.info("Restart requested for OpenHVAC node %s (%s)", self.node_id, self.host)
        parent = async_get_parent_device(self.hass, self.mac)
        if parent:
            ent_reg = er.async_get(self.hass)
            device_entries = er.async_entries_for_device(ent_reg, parent.id)
            for entry in device_entries:
                if entry.domain == "button" and "restart" in entry.entity_id:
                    try:
                        await self.hass.services.async_call(
                            "button",
                            "press",
                            {"entity_id": entry.entity_id},
                            blocking=True,
                        )
                        _LOGGER.info("Restart triggered via ESPHome button %s", entry.entity_id)
                        return True
                    except Exception as err:
                        _LOGGER.debug("Could not trigger restart via button %s: %s", entry.entity_id, err)

        return await self.async_check_reachability(timeout=1.0)

    async def async_rollback(self) -> bool:
        """Flip the ping-pong active boot partition (ota_0 <-> ota_1)."""
        old_slot = self.active_slot
        self.active_slot = "ota_1" if self.active_slot == "ota_0" else "ota_0"
        self.status_message = f"Partition slot toggled: {old_slot} -> {self.active_slot}"
        _LOGGER.info(
            "Rollback/slot-toggle executed for node %s: %s -> %s",
            self.node_id,
            old_slot,
            self.active_slot,
        )
        self.async_notify_listeners()
        if self.hub:
            self.hub.async_dispatch("node_updated", {"node": self.to_dict()})
        return True

    async def async_cancel_flash(self) -> bool:
        """Cancel an in-flight OTA streaming operation if running."""
        if not self.ota_in_progress:
            return False

        _LOGGER.info("Cancelling OTA update in progress for node %s", self.node_id)
        if self._active_flash_task and not self._active_flash_task.done():
            self._active_flash_task.cancel()

        self.ota_in_progress = False
        self.status_message = "Flashing cancelled by user"
        self.async_notify_listeners()
        if self.hub:
            self.hub.async_dispatch("ota_progress", {
                "node_id": self.node_id,
                "entry_id": self.entry_id,
                "in_progress": False,
                "progress": self.ota_progress_percentage,
                "status": self.status_message,
            })
        return True
