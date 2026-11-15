"""Node Controller for LinkerLabs OpenHVAC hardware."""

from __future__ import annotations

from collections.abc import Callable
import logging
import re
from typing import TYPE_CHECKING, Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.device_registry import CONNECTION_NETWORK_MAC, DeviceInfo
import homeassistant.util.dt as dt_util

from ..const import (
    CHANNEL_PRERELEASE,
    CONF_RELEASE_CHANNEL,
    CONF_TARGET_BRAND,
    DEFAULT_MAC_SUFFIX_LEN,
    DOMAIN,
    MANUFACTURER,
    PROBE_TIMEOUT_DEFAULT,
    PROBE_TIMEOUT_EXTENDED,
    PROBE_TIMEOUT_HYDRATION,
    TELEMETRY_RPC_TIMEOUT_SEC,
)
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
from .models import LinkerLabsConfigData, NodeInventoryData
from .node_actions import ActionState, NodeActionsManager
from .node_presence import NodePresenceManager, PresenceSignal, PresenceState
from .node_ota import NodeOtaManager, OtaState
from .node_telemetry import NodeTelemetryManager, TelemetryState

if TYPE_CHECKING:
    from .hub import OpenHVACFleetHub

_LOGGER = logging.getLogger(__name__)


def _is_esphome_framework_version(ver: str | None) -> bool:
    """Return True if version string is an ESPHome compiler framework release (e.g. 2024.x, 2026.x)."""
    if not ver:
        return False
    v = ver.lstrip("v").strip()
    return bool(re.match(r"^202\d\.\d+", v))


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
        self.installed_version: str = normalize_version(self.config_data.firmware_version)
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
        self._inventory: NodeInventoryData = NodeInventoryData()

        self._listeners: list[Callable[[], None]] = []

        # Domain Sub-Managers
        self._presence = NodePresenceManager(
            hass=hass,
            mac=self.mac,
            entry=entry,
            default_host=self.config_data.host,
            ota_port=self.ota_port,
            on_presence_change=self._on_presence_transition,
            probe_fn=self._probe_active_telemetry,
        )
        self._telemetry = NodeTelemetryManager(
            hass=hass,
            mac=self.mac,
            node=self,
            on_telemetry_updated=self._on_telemetry_updated,
            presence=self._presence,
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

    @property
    def presence(self) -> NodePresenceManager:
        """Return presence manager."""
        return self._presence

    @property
    def telemetry(self) -> NodeTelemetryManager:
        """Return telemetry manager."""
        return self._telemetry

    @property
    def ota(self) -> NodeOtaManager:
        """Return OTA manager."""
        return self._ota

    # --- Presence Delegations ---

    @property
    def host(self) -> str:
        """Dynamically resolved host IP address."""
        return self._presence.host

    @host.setter
    def host(self, val: str) -> None:
        self._presence.host = val

    @property
    def presence_state(self) -> PresenceState:
        """Current discrete presence state."""
        return self._presence.state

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

    async def async_check_reachability(self, timeout: float = PROBE_TIMEOUT_DEFAULT) -> bool:
        """Check TCP reachability over LAN (ports 3232 / 80)."""
        return await self._presence.async_check_reachability(timeout=timeout)

    async def _probe_active_telemetry(self, timeout: float) -> bool:
        """Active telemetry probe callback for presence manager."""
        try:
            telemetry = await self.async_request_advanced_telemetry(
                timeout=timeout,
                caller_is_probe=True,
            )
            if telemetry and not telemetry.get("_cached"):
                return True
            if telemetry and self.is_online:
                return True
        except Exception:
            pass
        return False

    @callback
    def _on_presence_transition(self, new_online: bool) -> None:
        """Callback fired by presence manager when online status transitions."""
        self.async_notify_listeners()
        self._telemetry.trigger_wake()
        if new_online and not self.advanced_telemetry and hasattr(self.hass, "async_create_task"):
            self.hass.async_create_task(self.async_request_advanced_telemetry(timeout=PROBE_TIMEOUT_HYDRATION))
        if self.hub:
            self.hub.async_dispatch("node_status", {
                "node_id": self.node_id,
                "entry_id": self.entry_id,
                "is_online": new_online,
            })
            self.hub.async_dispatch("node_updated", {"node": self.to_dict()})

    # --- Telemetry Delegations ---

    @property
    def telemetry_state(self) -> TelemetryState:
        """Return the current operational telemetry state (off, eco, real)."""
        return self._telemetry.state

    @property
    def is_focused(self) -> bool:
        """Return whether node has active UI focus."""
        return self._telemetry.is_focused

    @property
    def effective_interval_s(self) -> float:
        """Return the single authoritative polling cadence in seconds."""
        return self._telemetry.effective_interval_s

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
        return self._inventory.custom_notes

    @custom_notes.setter
    def custom_notes(self, val: str) -> None:
        self._inventory.custom_notes = val

    @property
    def indoor_model(self) -> str:
        return self._inventory.indoor_model

    @indoor_model.setter
    def indoor_model(self, val: str) -> None:
        self._inventory.indoor_model = val

    @property
    def outdoor_model(self) -> str:
        return self._inventory.outdoor_model

    @outdoor_model.setter
    def outdoor_model(self, val: str) -> None:
        self._inventory.outdoor_model = val

    @property
    def location_tag(self) -> str:
        return self._inventory.location_tag

    @location_tag.setter
    def location_tag(self, val: str) -> None:
        self._inventory.location_tag = val

    def _persist_healed_version(self) -> None:
        """Update entry data with healed firmware version if needed."""
        try:
            if self.entry and self.hass:
                new_data = dict(self.entry.data)
                if new_data.get("firmware_version") != self.installed_version:
                    new_data["firmware_version"] = self.installed_version
                    self.hass.config_entries.async_update_entry(self.entry, data=new_data)
        except Exception as err:
            _LOGGER.debug("Failed to persist healed firmware version: %s", err)

    def hydrate_metadata(self, meta: dict[str, Any]) -> None:
        """Hydrate persistent metadata and last known telemetry."""
        self._inventory = NodeInventoryData.from_dict(meta)
        self._telemetry.hydrate_metadata(meta)
        last_telem = meta.get("last_telemetry") or {}
        if isinstance(last_telem, dict):
            # Observational telemetry snapshot - do NOT overwrite self.installed_version,
            # UNLESS current installed_version is contaminated with the ESPHome framework date
            fw_ver = last_telem.get("firmware_version")
            if (
                fw_ver
                and str(fw_ver).strip()
                and str(fw_ver).strip() != "unknown"
                and _is_esphome_framework_version(self.installed_version)
                and not _is_esphome_framework_version(str(fw_ver))
            ):
                self.installed_version = normalize_version(str(fw_ver).strip())
                self._persist_healed_version()

            slot = last_telem.get("active_slot") or last_telem.get("slot")
            if slot and str(slot).strip():
                self.active_slot = str(slot).strip()
            b_rev = last_telem.get("board_rev") or last_telem.get("hw_rev")
            if b_rev and str(b_rev).strip():
                self.board_rev = str(b_rev).replace("Rev ", "").strip()

    def handle_telemetry_event(self, data: dict[str, Any]) -> None:
        """Process incoming telemetry event and sync slot/board rev."""
        self._telemetry.handle_telemetry_event(data)
        self._presence.signal(PresenceSignal.HEARTBEAT)

        # Telemetry is strictly observational.
        # Only heal if self.installed_version was contaminated with ESPHome framework date
        fw_ver = data.get("firmware_version")
        if (
            fw_ver
            and str(fw_ver).strip()
            and str(fw_ver).strip() != "unknown"
            and _is_esphome_framework_version(self.installed_version)
            and not _is_esphome_framework_version(str(fw_ver))
        ):
            self.installed_version = normalize_version(str(fw_ver).strip())
            self._persist_healed_version()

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
        fw_ver = telemetry.get("firmware_version")
        if (
            fw_ver
            and str(fw_ver).strip()
            and str(fw_ver).strip() != "unknown"
            and _is_esphome_framework_version(self.installed_version)
            and not _is_esphome_framework_version(str(fw_ver))
        ):
            self.installed_version = normalize_version(str(fw_ver).strip())
            self._persist_healed_version()

        slot = telemetry.get("active_slot") or telemetry.get("slot")
        if slot and str(slot).strip():
            self.active_slot = str(slot).strip()
        b_rev = telemetry.get("board_rev") or telemetry.get("hw_rev")
        if b_rev and str(b_rev).strip():
            self.board_rev = str(b_rev).replace("Rev ", "").strip()

        self.async_notify_listeners()
        if self.hub:
            self.hub.async_dispatch("node_updated", {"node": self.to_dict()})

    async def async_request_advanced_telemetry(
        self,
        timeout: float = TELEMETRY_RPC_TIMEOUT_SEC,
        force: bool = False,
        caller_is_probe: bool = False,
    ) -> dict[str, Any]:
        """Request telemetry via ESPHome Native API RPC protected by flight coordinator."""
        return await self._telemetry.async_request_advanced_telemetry(
            timeout=timeout,
            force=force,
            is_flashing=self.ota_in_progress,
            caller_is_probe=caller_is_probe,
        )

    # --- OTA Delegations ---

    @property
    def ota_state(self) -> OtaState:
        """Return the discrete firmware OTA state."""
        return self._ota.state

    @property
    def ota_in_progress(self) -> bool:
        return self._ota.ota_in_progress

    @ota_in_progress.setter
    def ota_in_progress(self, val: bool) -> None:
        self._ota.ota_in_progress = val

    @property
    def ota_progress_percentage(self) -> float:
        if self._actions.action_in_progress:
            return self._actions.action_progress_percentage
        return self._ota.ota_progress_percentage

    @ota_progress_percentage.setter
    def ota_progress_percentage(self, val: float) -> None:
        self._ota.ota_progress_percentage = val

    @property
    def status_message(self) -> str:
        if self._actions.action_in_progress:
            return self._actions.status_message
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

    @property
    def actions(self) -> NodeActionsManager:
        """Return the hardware actions manager."""
        return self._actions

    @property
    def action_state(self) -> ActionState:
        """Return the discrete maintenance action state."""
        return self._actions.state

    @property
    def action_in_progress(self) -> bool:
        """Return True if a maintenance action is running."""
        return self._actions.action_in_progress

    @property
    def is_verbose_debug(self) -> bool:
        """Return True if verbose debug logging is active on hardware."""
        return self._actions.is_verbose_debug

    async def async_set_verbose_debug(self, enable: bool) -> bool:
        """Toggle verbose debug switch on adopted ESPHome device."""
        return await self._actions.async_set_verbose_debug(enable)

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
        clean_brand = self.brand.title() if self.brand else "Mitsubishi"
        default_clean = f"{clean_brand} - OpenHVAC"

        if parent:
            if getattr(parent, "name_by_user", None):
                friendly_name = parent.name_by_user
            elif parent.name:
                if re.match(r"^[0-9a-fA-F]{5,6}\s*-\s*openhvac", parent.name, re.I):
                    friendly_name = default_clean
                else:
                    friendly_name = (
                        re.sub(r"[\s_-]+[0-9a-fA-F]{5,6}$", "", parent.name).strip()
                        or default_clean
                    )
            else:
                friendly_name = default_clean
        else:
            friendly_name = default_clean

        is_online = self.is_online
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
            "installed_version": normalize_version(self.installed_version),
            "latest_version": getattr(self, "latest_version", self.installed_version),
            "latest_stable_version": getattr(self, "latest_stable_version", None),
            "latest_release_info": getattr(self, "latest_release_info", None),
            "active_slot": self.active_slot,
            "available_brands": self.available_brands,
            "available_brand_descriptors": self.available_brand_descriptors,
            "available_versions": self.available_releases,
            "brand_available_versions": getattr(self, "brand_available_versions", {}),
            "is_online": self.is_online,
            "presence_state": self.presence_state.value,
            "telemetry_state": self.telemetry_state.value,
            "is_focused": self.is_focused,
            "effective_interval_s": self.effective_interval_s,
            "last_seen": self.last_seen,
            "ota_in_progress": self.ota_in_progress,
            "ota_state": self.ota_state.value,
            "ota_progress": self.ota_progress_percentage,
            "action_in_progress": self.action_in_progress,
            "action_state": self.action_state.value,
            "status_message": self.status_message,
            "is_verbose_debug": self.is_verbose_debug,
            "diagnostics": diagnostics,
            "advanced_telemetry": self.advanced_telemetry or self.last_telemetry_snapshot,
            "custom_notes": self.custom_notes,
            "indoor_model": self.indoor_model,
            "outdoor_model": self.outdoor_model,
            "location_tag": self.location_tag,
        }

    to_fleet_node_dict = to_dict

    async def async_setup(self) -> None:
        """Initial setup: attach presence tracking, start adaptive poller, and offload releases/probe."""
        self.async_setup_state_tracking()
        self._telemetry.async_start_polling()
        if hasattr(self.hass, "async_create_task"):
            self.hass.async_create_task(self.async_refresh_releases())
            self.hass.async_create_task(self.async_check_reachability(timeout=PROBE_TIMEOUT_EXTENDED))
            if not self.advanced_telemetry:
                self.hass.async_create_task(self.async_request_advanced_telemetry(timeout=PROBE_TIMEOUT_HYDRATION))
        else:
            await self.async_refresh_releases()
            await self.async_check_reachability(timeout=PROBE_TIMEOUT_EXTENDED)

    async def async_teardown(self) -> None:
        """Clean teardown on unload."""
        self._telemetry.async_stop_polling()
        self._presence.async_teardown()
        self._listeners.clear()

    async def async_refresh_releases(self, force_refresh: bool = False) -> None:
        """Fetch available releases and brand metadata using channels.json catalog with legacy fallback."""
        # 1. Primary path: channels.json catalog
        catalog = await self.github_manager.async_get_channels(force_refresh=force_refresh)
        if catalog and catalog.brands:
            self.available_brands = list(catalog.brands.keys())
            self.available_brand_descriptors = [
                {"key": b.brand, "label": b.label, "port": b.protocol_port}
                for b in catalog.brands.values()
            ]

            # Populate brand_available_versions mapping from history
            self.brand_available_versions = {
                b_key: [h.version for h in b_val.history]
                for b_key, b_val in catalog.brands.items()
            }

            brand_data = catalog.brands.get(self.brand)
            if brand_data:
                # 15-version sliding window from history
                self.available_releases = [h.version for h in brand_data.history]
                stable_rel = brand_data.stable
                pre_rel = brand_data.prerelease

                self.latest_stable_version = stable_rel.version if stable_rel else None

                allow_beta = (
                    self.entry.options.get(CONF_RELEASE_CHANNEL) == CHANNEL_PRERELEASE
                    if hasattr(self, "entry") and self.entry and self.entry.options
                    else False
                )

                if allow_beta and pre_rel:
                    target_rel = pre_rel
                elif stable_rel:
                    target_rel = stable_rel
                elif pre_rel:
                    target_rel = pre_rel
                elif brand_data.history:
                    target_rel = brand_data.history[0]
                else:
                    target_rel = None

                if target_rel:
                    self.latest_version = target_rel.version
                    self.latest_release_info = {
                        "tag": target_rel.tag,
                        "version": target_rel.version,
                        "brand": brand_data.brand,
                        "is_prerelease": target_rel.channel == "prerelease",
                        "prerelease_stage": (
                            "rc"
                            if "-rc" in target_rel.version
                            else ("beta" if "-beta" in target_rel.version else "pre")
                        ),
                        "scope": "brand",
                        "name": f"{brand_data.brand_name} {target_rel.version}",
                        "ota_url": target_rel.ota_url,
                        "sha256": target_rel.sha256,
                    }
                else:
                    self.latest_version = self.installed_version

            if self.available_releases and not self.target_firmware_version:
                self.target_firmware_version = self.available_releases[0]

            if self.target_brand not in self.available_brands and self.available_brands:
                self.target_brand = (
                    self.brand if self.brand in self.available_brands else self.available_brands[0]
                )

            self.async_notify_listeners()
            return

        # 2. Legacy fallback: Fetch release list once (ETag-cached)
        descriptors = await self.github_manager.async_get_release_descriptors(
            force_refresh=force_refresh
        )
        if not descriptors:
            return

        # Scope releases to this board's brand and global fleet releases
        matching_releases = [
            d for d in descriptors
            if d.brand in (self.brand, None)
        ]
        self.available_releases = [
            r.clean_version for r in (matching_releases or descriptors)
        ]

        stable_rel = next((d for d in matching_releases if not d.is_prerelease), None)
        self.latest_stable_version = stable_rel.clean_version if stable_rel else None

        latest_rel = matching_releases[0] if matching_releases else descriptors[0]
        self.latest_version = latest_rel.clean_version
        self.latest_release_info = {
            "tag": latest_rel.tag,
            "version": latest_rel.clean_version,
            "brand": latest_rel.brand,
            "is_prerelease": latest_rel.is_prerelease,
            "prerelease_stage": latest_rel.prerelease_stage,
            "scope": latest_rel.scope,
            "name": latest_rel.name,
        }

        if self.available_releases and not self.target_firmware_version:
            self.target_firmware_version = self.available_releases[0]

        # 3. Fetch the single release_manifest.json once for the target release
        target_tag = self.target_firmware_version or self.latest_version
        brand_descriptors = await self.github_manager.async_get_brand_descriptors(
            target_tag, brand=self.brand
        )
        if brand_descriptors:
            self.available_brands = list(brand_descriptors.keys())
            self.available_brand_descriptors = [
                {"key": d.key, "label": d.label, "port": d.protocol_port}
                for d in brand_descriptors.values()
            ]
        else:
            self.available_brands = await self.github_manager.async_get_available_brands(
                target_tag, brand=self.brand
            )
            self.available_brand_descriptors = [
                {"key": b, "label": b.replace("_", " ").title(), "port": "UART"}
                for b in self.available_brands
            ]

        # 4. All brands in this release share the unified release catalog (zero extra HTTP calls)
        self.brand_available_versions = {
            b: self.available_releases for b in self.available_brands
        }

        if self.target_brand not in self.available_brands and self.available_brands:
            self.target_brand = (
                self.brand if self.brand in self.available_brands else self.available_brands[0]
            )

        self.async_notify_listeners()
