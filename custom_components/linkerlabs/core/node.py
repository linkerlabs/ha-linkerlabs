"""Node Controller for LinkerLabs OpenHVAC hardware."""

from __future__ import annotations

from collections.abc import Callable
import logging
from typing import TYPE_CHECKING, Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.device_registry import DeviceInfo
import homeassistant.util.dt as dt_util

from ..const import CONF_TARGET_BRAND, DOMAIN, MANUFACTURER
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
from .node_actions import NodeActionsManager
from .node_presence import NodePresenceManager
from .node_ota import NodeOtaManager
from .node_telemetry import NodeTelemetryManager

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

        self.ota_port: int = self.config_data.ota_port
        self.password: str | None = self.config_data.password
        self.mac: str = self.config_data.mac
        self.model: str = self.config_data.model
        self.board_rev: str = self.config_data.board_rev
        self.brand: str = normalize_brand(self.config_data.brand)
        self.target_brand: str = normalize_brand(entry.options.get(CONF_TARGET_BRAND, self.brand))
        self.installed_version: str = self.config_data.firmware_version
        self.active_slot: str = self.config_data.active_slot

        # Hub release manager or dedicated fallback
        self.github_manager: GitHubReleaseManager = (
            hub.github_manager if hub else GitHubReleaseManager(hass)
        )
        self.ota_client: OpenHVACOTAClient = OpenHVACOTAClient(
            host=self.config_data.host, port=self.ota_port, password=self.password
        )

        # Release resolution state
        self.available_releases: list[str] = []
        self.available_brands: list[str] = [self.brand]
        self.available_brand_descriptors: list[dict[str, Any]] = []
        self.brand_available_versions: dict[str, list[str]] = {}
        self.latest_version: str = self.installed_version
        self.latest_stable_version: str | None = None
        self.latest_release_info: dict[str, Any] | None = None
        self.target_firmware_version: str | None = None

        self._listeners: list[Callable[[], None]] = []

        # Domain Sub-Managers
        self._presence = NodePresenceManager(
            hass=hass,
            mac=self.mac,
            entry=entry,
            default_host=self.config_data.host,
            ota_port=self.ota_port,
            on_presence_change=self._on_presence_transition,
        )
        self._telemetry = NodeTelemetryManager(
            hass=hass,
            mac=self.mac,
            on_telemetry_updated=self._on_telemetry_updated,
        )
        self._ota = NodeOtaManager(
            hass=hass,
            node=self,
            github_manager=self.github_manager,
            ota_client=self.ota_client,
        )
        self._actions = NodeActionsManager(
            hass=hass,
            node=self,
        )

    # --- Presence Delegations ---

    @property
    def host(self) -> str:
        """Dynamically resolved host IP address."""
        return self._presence.host

    @host.setter
    def host(self, val: str) -> None:
        self._presence.host = val

    @property
    def is_online(self) -> bool:
        """Current online presence status."""
        return self._presence.is_online

    @is_online.setter
    def is_online(self, val: bool) -> None:
        self._presence.is_online = val

    @property
    def last_seen(self) -> str | None:
        """ISO timestamp of last activity."""
        return self._presence.last_seen

    @last_seen.setter
    def last_seen(self, val: str | None) -> None:
        self._presence.last_seen = val

    @property
    def _is_reachable(self) -> bool:
        return self._presence._is_reachable

    @_is_reachable.setter
    def _is_reachable(self, val: bool) -> None:
        self._presence._is_reachable = val

    def evaluate_is_online(self) -> bool:
        """Evaluate online state based on child entities or socket reachability."""
        return self._presence.evaluate_is_online()

    def async_setup_state_tracking(self) -> None:
        """Setup state tracking on parent adopted entities."""
        self._presence.async_setup_state_tracking()

    async def _async_handle_state_change(self) -> None:
        """Handle state change event delegating to presence manager."""
        await self._presence._async_handle_state_change()

    async def async_check_reachability(self, timeout: float = 0.8) -> bool:
        """Check TCP reachability over LAN (ports 3232 / 80)."""
        return await self._presence.async_check_reachability(timeout=timeout)

    @callback
    def _on_presence_transition(self, new_online: bool) -> None:
        """Callback fired by presence manager when online status transitions."""
        self.async_notify_listeners()
        if new_online and not self.advanced_telemetry and hasattr(self.hass, "async_create_task"):
            self.hass.async_create_task(self.async_request_advanced_telemetry(timeout=4.0))
        if self.hub:
            self.hub.async_dispatch("node_status", {
                "node_id": self.node_id,
                "entry_id": self.entry_id,
                "is_online": new_online,
            })

    # --- Telemetry Delegations ---

    @property
    def advanced_telemetry(self) -> dict[str, Any]:
        """Live advanced telemetry metrics."""
        return self._telemetry.advanced_telemetry

    @advanced_telemetry.setter
    def advanced_telemetry(self, val: dict[str, Any]) -> None:
        self._telemetry.advanced_telemetry = val

    @property
    def last_telemetry_snapshot(self) -> dict[str, Any]:
        """Last captured snapshot of telemetry."""
        return self._telemetry.last_telemetry_snapshot

    @last_telemetry_snapshot.setter
    def last_telemetry_snapshot(self, val: dict[str, Any]) -> None:
        self._telemetry.last_telemetry_snapshot = val

    @property
    def custom_notes(self) -> str:
        return self._telemetry.custom_notes

    @custom_notes.setter
    def custom_notes(self, val: str) -> None:
        self._telemetry.custom_notes = val

    @property
    def indoor_model(self) -> str:
        return self._telemetry.indoor_model

    @indoor_model.setter
    def indoor_model(self, val: str) -> None:
        self._telemetry.indoor_model = val

    @property
    def outdoor_model(self) -> str:
        return self._telemetry.outdoor_model

    @outdoor_model.setter
    def outdoor_model(self, val: str) -> None:
        self._telemetry.outdoor_model = val

    @property
    def location_tag(self) -> str:
        return self._telemetry.location_tag

    @location_tag.setter
    def location_tag(self, val: str) -> None:
        self._telemetry.location_tag = val

    def hydrate_metadata(self, meta: dict[str, Any]) -> None:
        """Hydrate persistent metadata and last known telemetry."""
        self._telemetry.hydrate_metadata(meta)

    def handle_telemetry_event(self, data: dict[str, Any]) -> None:
        """Process incoming telemetry event and sync firmware slot/version."""
        self._telemetry.handle_telemetry_event(data)
        self.last_seen = dt_util.utcnow().isoformat()
        self.is_online = True
        self._is_reachable = True

        fw_ver = data.get("firmware_version")
        if fw_ver and str(fw_ver).strip():
            self.installed_version = str(fw_ver).strip()

        slot = data.get("active_slot") or data.get("slot")
        if slot and str(slot).strip():
            self.active_slot = str(slot).strip()

        b_rev = data.get("board_rev") or data.get("hw_rev")
        if b_rev and str(b_rev).strip():
            self.board_rev = str(b_rev).replace("Rev ", "").strip()

        self.async_notify_listeners()
        if self.hub:
            self.hub.async_dispatch("telemetry_updated", {
                "node_id": self.node_id,
                "entry_id": self.entry_id,
                "advanced_telemetry": self.advanced_telemetry,
            })
            self.hub.async_dispatch("node_updated", {"node": self.to_dict()})

    @callback
    def _on_telemetry_updated(self, telemetry: dict[str, Any]) -> None:
        """Callback fired by telemetry manager when fresh metrics arrive."""
        self.async_notify_listeners()

    async def async_request_advanced_telemetry(self, timeout: float = 3.0) -> dict[str, Any]:
        """Request telemetry via ESPHome Native API RPC."""
        return await self._telemetry.async_request_advanced_telemetry(
            timeout=timeout, is_flashing=self.ota_in_progress
        )

    # --- OTA Delegations ---

    @property
    def ota_in_progress(self) -> bool:
        return self._ota.ota_in_progress

    @ota_in_progress.setter
    def ota_in_progress(self, val: bool) -> None:
        self._ota.ota_in_progress = val

    @property
    def ota_progress_percentage(self) -> float:
        return self._ota.ota_progress_percentage

    @ota_progress_percentage.setter
    def ota_progress_percentage(self, val: float) -> None:
        self._ota.ota_progress_percentage = val

    @property
    def status_message(self) -> str:
        return self._ota.status_message

    @status_message.setter
    def status_message(self, val: str) -> None:
        self._ota.status_message = val

    async def async_flash_target_firmware(
        self, brand: str | None = None, version: str | None = None
    ) -> bool:
        """Stream target firmware over port 3232 and coordinate post-OTA verification."""
        return await self._ota.async_flash_target_firmware(brand=brand, version=version)

    async def async_cancel_flash(self) -> bool:
        """Cancel an in-flight OTA streaming operation."""
        return await self._ota.async_cancel_flash()

    # --- Action Delegations ---

    async def async_restart(self) -> bool:
        """Trigger controller restart via child restart button."""
        return await self._actions.async_restart()

    async def async_rollback(self) -> bool:
        """Trigger slot rollback via btn_rollback_slot and verify reboot."""
        return await self._actions.async_rollback()

    # --- Properties & Serialization ---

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
        """Return canonical device registry info when running standalone without ESPHome."""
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
        self._presence.async_teardown()
        self._listeners.clear()

    async def async_refresh_releases(self, force_refresh: bool = False) -> None:
        """Fetch latest available releases from GitHub with brand scoping."""
        # 1. Individual node presents all published releases for its brand (including pre-releases)
        brand_releases = await self.github_manager.async_get_versions_for_brand(
            self.brand, include_prereleases=True, force_refresh=force_refresh
        )
        self.available_releases = [r.clean_version for r in brand_releases]

        # 2. Check for latest verified stable release (excludes pre-releases like alpha/beta)
        stable_desc = await self.github_manager.async_get_latest_release_for_brand(
            self.brand, include_prereleases=False, force_refresh=force_refresh
        )
        self.latest_stable_version = stable_desc.clean_version if stable_desc else None

        # 3. Latest release overall (can be pre-release or stable)
        latest_desc = await self.github_manager.async_get_latest_release_for_brand(
            self.brand, include_prereleases=True, force_refresh=force_refresh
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

        # 4. Available brands & descriptors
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

        # 5. Map versions per brand for dynamic UI switching directly from Git
        b_versions: dict[str, list[str]] = {}
        for b in self.available_brands:
            b_rels = await self.github_manager.async_get_versions_for_brand(
                b, include_prereleases=True, force_refresh=force_refresh
            )
            b_versions[b] = [r.clean_version for r in b_rels] if b_rels else []
        self.brand_available_versions = b_versions

        # 6. Filter available brands strictly to brands with published releases on Git (plus current board brand)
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
