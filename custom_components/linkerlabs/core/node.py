"""Node Controller for LinkerLabs OpenHVAC hardware."""

from __future__ import annotations

from collections.abc import Callable
import logging
import re
import time
from typing import TYPE_CHECKING, Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers.device_registry import CONNECTION_NETWORK_MAC, DeviceInfo
import homeassistant.util.dt as dt_util

from ..const import (
    CONF_ACTIVE_SLOT,
    CONF_API_PORT,
    CONF_BOARD_REV,
    CONF_BRAND,
    CONF_DIAG_PORT,
    CONF_FIRMWARE_VERSION,
    CONF_MODEL,
    CONF_OTA_PORT,
    CONF_RELEASE_CHANNEL,
    CONF_TARGET_BRAND,
    DOMAIN,
    MANUFACTURER,
    PROBE_TIMEOUT_DEFAULT,
    PROBE_TIMEOUT_EXTENDED,
    PROBE_TIMEOUT_HYDRATION,
    TELEMETRY_RPC_TIMEOUT_SEC,
    format_rollback_reason,
)
from ..net.github_client import (
    GitHubReleaseManager,
    normalize_brand,
    normalize_version,
)
from ..net.ota_client import OpenHVACOTAClient
from .helpers import (
    async_canonicalize_openhvac_device_name,
    async_get_parent_device,
    clean_mac,
    format_mac_address,
    format_openhvac_serial,
    mac_suffix,
)
from .models import LinkerLabsConfigData, NodeInventoryData
from .mac import KNOWN_BRANDS
from .node_actions import ActionState, NodeActionsManager
from .node_health import resolve_effective_channel
from .node_presence import NodePresenceManager, PresenceSignal, PresenceState
from .node_ota import NodeOtaManager, OtaState
from .node_recipe import NodeRecipeEngine
from .node_releases import NodeReleaseManager
from .node_serializer import serialize_fleet_node
from .node_telemetry import NodeTelemetryManager, TelemetryState
from .telemetry_pipeline import TelemetrySubpath
from .repairs import (
    OpenHVACIssue,
    async_clear_node_issue,
    async_raise_node_issue,
)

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

        self.ota_port: int = int(entry.options.get(CONF_OTA_PORT, self.config_data.ota_port))
        self.diag_port: int = int(entry.options.get(CONF_DIAG_PORT, self.config_data.diag_port))
        self.api_port: int = int(entry.options.get(CONF_API_PORT, self.config_data.api_port))
        self.password: str | None = self.config_data.password
        self.mac: str = self.config_data.mac
        self.model: str | None = self.config_data.model
        self.board_rev: str | None = self.config_data.board_rev
        self.brand: str | None = normalize_brand(self.config_data.brand)
        self.target_brand: str | None = normalize_brand(entry.options.get(CONF_TARGET_BRAND, self.brand))
        self.installed_version: str | None = normalize_version(self.config_data.firmware_version)
        self.active_slot: str | None = self.config_data.active_slot

        # Network clients
        self.github_manager: GitHubReleaseManager = (
            hub.github_manager if hub else GitHubReleaseManager(hass)
        )
        self.ota_client: OpenHVACOTAClient = OpenHVACOTAClient(
            host=self.config_data.host, port=self.ota_port, password=self.password
        )

        self._inventory: NodeInventoryData = NodeInventoryData()
        self._listeners: list[Callable[[], None]] = []

        # Domain Sub-Managers
        self._releases = NodeReleaseManager(self)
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
        self._recipe = NodeRecipeEngine(hass, self)

    # =========================================================================
    # Grouped Properties & Attribute Delegations
    # =========================================================================

    # --- 1. Sub-Manager Properties ---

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

    @property
    def actions(self) -> NodeActionsManager:
        """Return hardware actions manager."""
        return self._actions

    @property
    def releases(self) -> NodeReleaseManager:
        """Return release and catalog manager."""
        return self._releases

    # --- 2. Identity & Home Assistant Device Properties ---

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
    def clean_brand_title(self) -> str:
        """Return formatted brand title or OpenHVAC."""
        return self.brand.title() if self.brand else "OpenHVAC"

    @property
    def clean_model(self) -> str:
        """Return formatted hardware model name (e.g. OPENHVAC Rev 1.0)."""
        model_display = self.model.upper() if self.model else "OPENHVAC"
        if self.board_rev:
            return f"{model_display} Rev {self.board_rev}"
        return model_display

    @property
    def device_info(self) -> DeviceInfo:
        """Return canonical Home Assistant DeviceInfo linked via parent ESPHome connection."""
        hw_version = f"Rev {self.board_rev}" if self.board_rev else None
        suffix = mac_suffix(self.mac)
        serial_number = format_openhvac_serial(self.mac)
        formatted_mac = format_mac_address(self.mac)

        parent = async_get_parent_device(self.hass, self.mac)
        via_id = parent.id if parent else None

        return DeviceInfo(
            identifiers={(DOMAIN, self.clean_mac)},
            connections={(CONNECTION_NETWORK_MAC, formatted_mac)},
            name=f"LinkerLabs OpenHVAC ({suffix})",
            manufacturer=MANUFACTURER,
            model=self.clean_model,
            serial_number=serial_number,
            sw_version=self.installed_version,
            hw_version=hw_version,
            configuration_url="homeassistant://navigate/openhvac",
            via_device_id=via_id,
        )

    # --- 3. Inventory & Custom Metadata Properties ---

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

    @property
    def release_channel_override(self) -> str | None:
        """Return the per-device release track override (None follows the entry option)."""
        return self._inventory.release_channel

    @property
    def effective_release_channel(self) -> str:
        """Return the release track this device follows."""
        return resolve_effective_channel(
            self._inventory.release_channel,
            self.entry.options.get(CONF_RELEASE_CHANNEL) if self.entry and self.entry.options else None,
        )

    @property
    def catalog(self) -> Any:
        """Return the last fetched channels.json catalog (None until fetched)."""
        return self._releases.catalog

    @property
    def track_state(self) -> Any:
        """Return availability of the effective track for the installed brand."""
        return self._releases.track_state

    @property
    def update_info(self) -> Any:
        """Return update availability for the installed brand on the effective track."""
        return self._releases.update_info

    def resolve_brand_target(self, brand: str | None, channel: str | None = None) -> Any:
        """Resolve the catalog release a brand should install on the effective (or given) track."""
        return self._releases.resolve_brand_target(brand, channel)

    @property
    def ac_response(self) -> str | None:
        """Return the post-OTA AC handshake verdict ("ok" | "none") of the last update, if any."""
        return self._ota.ac_response

    @property
    def rollback_alert(self) -> dict[str, Any]:
        """Return active rollback alert metadata if present."""
        return self._inventory.rollback_alert

    @property
    def has_rollback_alert(self) -> bool:
        """Return True if an unacknowledged hardware rollback alert is active."""
        alert = self._inventory.rollback_alert
        return bool(alert and alert.get("active"))

    async def async_set_rollback_alert(
        self,
        *,
        reverted_slot: str,
        attempted_version: str,
        reason: str = "ota_rollback_triggered",
    ) -> None:
        """Record an active hardware rollback alert and persist to store."""
        alert_data = {
            "active": True,
            "reverted_slot": reverted_slot,
            "attempted_version": attempted_version,
            "reason": reason,
            "timestamp": dt_util.utcnow().isoformat(),
        }
        self._inventory.rollback_alert = alert_data
        if self.hub:
            await self.hub.async_save_node_metadata(self.clean_mac, {"rollback_alert": alert_data})
        else:
            self.async_notify_listeners()

        # Raise global Home Assistant Repairs issue
        async_raise_node_issue(
            self.hass,
            self,
            OpenHVACIssue.OTA_ROLLBACK,
            placeholders={
                "device_name": f"{self.clean_brand_title} ({mac_suffix(self.mac)})",
                "attempted_version": attempted_version,
                "reverted_slot": reverted_slot,
                "reason": reason,
            },
        )

    async def async_clear_rollback_alert(self) -> None:
        """Dismiss/clear active rollback alert."""
        if self._inventory.rollback_alert and self._inventory.rollback_alert.get("active"):
            alert_data = {
                "active": False,
                "dismissed_at": dt_util.utcnow().isoformat(),
            }
            self._inventory.rollback_alert = alert_data
            if self.hub:
                await self.hub.async_save_node_metadata(self.clean_mac, {"rollback_alert": alert_data})
            else:
                self.async_notify_listeners()

        # Clear global Home Assistant Repairs issue
        async_clear_node_issue(self.hass, self, OpenHVACIssue.OTA_ROLLBACK)

    # --- 4. Presence & Reachability Properties ---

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

    # --- 5. Telemetry & Focus Properties ---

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

    # --- 6. Firmware Catalog & Release Track Properties ---

    @property
    def available_releases(self) -> list[str]:
        return self._releases.available_releases

    @available_releases.setter
    def available_releases(self, val: list[str]) -> None:
        self._releases.available_releases = val

    @property
    def available_brands(self) -> list[str]:
        return self._releases.available_brands

    @available_brands.setter
    def available_brands(self, val: list[str]) -> None:
        self._releases.available_brands = val

    @property
    def available_brand_descriptors(self) -> list[dict[str, Any]]:
        return self._releases.available_brand_descriptors

    @available_brand_descriptors.setter
    def available_brand_descriptors(self, val: list[dict[str, Any]]) -> None:
        self._releases.available_brand_descriptors = val

    @property
    def brand_available_versions(self) -> dict[str, list[str]]:
        return self._releases.brand_available_versions

    @brand_available_versions.setter
    def brand_available_versions(self, val: dict[str, list[str]]) -> None:
        self._releases.brand_available_versions = val

    @property
    def latest_version(self) -> str:
        return self._releases.latest_version

    @latest_version.setter
    def latest_version(self, val: str) -> None:
        self._releases.latest_version = val

    @property
    def latest_stable_version(self) -> str | None:
        return self._releases.latest_stable_version

    @latest_stable_version.setter
    def latest_stable_version(self, val: str | None) -> None:
        self._releases.latest_stable_version = val

    @property
    def latest_release_info(self) -> dict[str, Any] | None:
        return self._releases.latest_release_info

    @latest_release_info.setter
    def latest_release_info(self, val: dict[str, Any] | None) -> None:
        self._releases.latest_release_info = val

    @property
    def target_firmware_version(self) -> str | None:
        return self._releases.target_firmware_version

    @target_firmware_version.setter
    def target_firmware_version(self, val: str | None) -> None:
        self._releases.target_firmware_version = val

    # --- 7. OTA Firmware State Properties ---

    @property
    def ota_state(self) -> OtaState:
        """Return the discrete firmware OTA state."""
        return self._ota.state

    @property
    def flash_status(self) -> str | None:
        """Return the authoritative flash qualification status."""
        return (self.advanced_telemetry or {}).get("flash_status")

    @property
    def ota_in_progress(self) -> bool:
        return self._ota.ota_in_progress

    @property
    def is_flashing_or_rebooting(self) -> bool:
        """Return True if actively downloading, streaming chunks over port 3232, or awaiting reboot."""
        return self._ota.is_flashing_or_rebooting

    @ota_in_progress.setter
    def ota_in_progress(self, val: bool) -> None:
        self._ota.ota_in_progress = val

    @property
    def ota_progress_percentage(self) -> float:
        """Return live firmware OTA flashing progress percentage (0-100%)."""
        return self._ota.ota_progress_percentage

    @ota_progress_percentage.setter
    def ota_progress_percentage(self, val: float) -> None:
        self._ota.ota_progress_percentage = val

    @property
    def action_progress_percentage(self) -> float:
        """Return live hardware maintenance action progress percentage (0-100%)."""
        return self._actions.action_progress_percentage

    @property
    def status_message(self) -> str:
        """Return contextual status message with domain priority."""
        if self._actions.action_in_progress:
            return self._actions.status_message
        if self._ota.ota_in_progress:
            return self._ota.status_message
        return "Idle"

    @status_message.setter
    def status_message(self, val: str) -> None:
        self._ota.status_message = val

    # --- 8. Hardware Maintenance Action Properties ---

    @property
    def action_state(self) -> ActionState:
        """Return the discrete maintenance action state."""
        return self._actions.state

    @property
    def action_in_progress(self) -> bool:
        """Return True if a maintenance action is running."""
        return self._actions.action_in_progress

    @property
    def recipe(self) -> NodeRecipeEngine:
        """HVAC connection recipe engine (RecipeState FSM)."""
        return self._recipe

    @property
    def is_verbose_debug(self) -> bool:
        """Return True if verbose debug logging is active on hardware."""
        return self._actions.is_verbose_debug

    # =========================================================================
    # Lifecycle & Serialization Methods
    # =========================================================================

    def to_dict(self) -> dict[str, Any]:
        """Serialize this node into a structured representation for WebSocket consumers."""
        return serialize_fleet_node(self)

    to_fleet_node_dict = to_dict

    async def async_setup(self) -> None:
        """Initial setup: attach presence tracking, start adaptive poller, and offload releases/probe."""
        self.async_setup_state_tracking()
        self._telemetry.async_start_polling()

        event_timestamps: list[float] = []

        PRIORITY_LIFECYCLE_EVENTS = {
            "ota_trial_started",
            "flash_stability_sealed",
            "ota_rollback",
            "safe_recovery_entered",
            "safe_recovery_cleared",
            "ota_slot_swap_initiated",
        }

        @callback
        def _handle_openhvac_event(event: Any) -> None:
            data = getattr(event, "data", {})
            event_mac = data.get("mac") or data.get("device_id")
            if event_mac:
                if clean_mac(str(event_mac)) != self.clean_mac:
                    return
            elif data.get("node_id"):
                if str(data.get("node_id")) != self.node_id:
                    return
            else:
                # Untargeted events without MAC or node_id cannot be attributed in multi-node fleet
                return

            evt_type = (data.get("event") or data.get("event_type") or "").lower()

            # Lifecycle and safety alert events bypass throttling to guarantee delivery
            if evt_type not in PRIORITY_LIFECYCLE_EVENTS:
                now = time.monotonic()
                event_timestamps[:] = [t for t in event_timestamps if now - t < 1.0]
                if len(event_timestamps) >= 4:
                    _LOGGER.warning(
                        "Throttling event flood from OpenHVAC node %s (%s events/sec)",
                        self.clean_mac,
                        len(event_timestamps),
                    )
                    return
                event_timestamps.append(now)

            # Any authentic hardware event from this MAC confirms device is live and connected
            self._presence.signal(PresenceSignal.HEARTBEAT)

            self.ota.handle_lifecycle_event(evt_type, data)

            if evt_type == "ota_trial_started":
                running_slot = data.get("slot") or data.get("running_slot") or "ota_1"
                version = data.get("version") or data.get("installed_version") or "unknown"
                probation_s = int(data.get("probation_s", 30))
                self.active_slot = running_slot
                if self._telemetry.advanced_telemetry is None:
                    self._telemetry.advanced_telemetry = {}
                self._telemetry.advanced_telemetry["flash_status"] = "verifying"
                self._telemetry.advanced_telemetry["trial_remaining_s"] = probation_s

                if version != "unknown":
                    self.installed_version = normalize_version(version)
                    self.async_persist_firmware_state(active_slot=running_slot, firmware_version=self.installed_version)

                # Invalidate stale static build/commit telemetry from previous firmware session
                for stale_key in ("commit", "git_commit", "build_time", "compile_time", "compilation_time"):
                    self._telemetry.advanced_telemetry.pop(stale_key, None)
                self._telemetry.rpc.invalidate_slice()

                if hasattr(self, "_actions") and hasattr(self._actions, "handle_trial_started"):
                    self._actions.handle_trial_started(running_slot, version)

                # Wake up telemetry poller and eagerly fetch authentic static baseline for newly booted firmware
                self._telemetry.trigger_wake()
                if hasattr(self.hass, "async_create_task"):
                    self.hass.async_create_task(self._telemetry.async_fetch_static_baseline())

                # If update happened outside HA (e.g. Web UI / CLI), launch probation qualification watcher
                if not self.ota.ota_in_progress:
                    self.ota.dispatch_progress(
                        OtaState.VERIFYING_SLOT,
                        100.0,
                        f"Probation: Qualifying stability on {running_slot} ({version})...",
                    )
                    if hasattr(self.hass, "async_create_task"):
                        self.hass.async_create_task(
                            self.ota.async_watch_trial_qualification(
                                target_slot=running_slot,
                                expected_version=version,
                                brand=self.brand or "openhvac",
                            )
                        )
                self.async_notify_listeners()
                if self.hub:
                    self.hub.async_dispatch("node_updated", {"node": self.to_dict()})

            elif evt_type == "flash_stability_sealed":
                slot = data.get("slot")
                if slot:
                    self.active_slot = slot
                    self.async_persist_firmware_state(active_slot=slot)
                if self._telemetry.advanced_telemetry is None:
                    self._telemetry.advanced_telemetry = {}
                self._telemetry.advanced_telemetry["flash_status"] = "verified"
                self._telemetry.advanced_telemetry["trial_remaining_s"] = 0
                if hasattr(self.hass, "async_create_task"):
                    self.hass.async_create_task(self.async_clear_rollback_alert())

                # If flashing task is not actively managing progress, dispatch completed and reset to idle
                if not getattr(self.ota, "_active_flash_task", None):
                    if self.ota.ota_in_progress or self.ota.state == OtaState.VERIFYING_SLOT:
                        self.ota.dispatch_progress(
                            OtaState.COMPLETED,
                            100.0,
                            f"Updated successfully to {self.clean_brand_title} {self.installed_version} ({self.active_slot}) [Sealed]",
                        )
                        async def _async_reset_idle_from_seal() -> None:
                            await asyncio.sleep(5.0)
                            if self.ota.state == OtaState.COMPLETED:
                                self.ota.dispatch_progress(OtaState.IDLE, 0.0, "Idle")
                                if self.hub:
                                    self.hub.async_dispatch("node_updated", {"node": self.to_dict()})

                        if hasattr(self.hass, "async_create_task"):
                            self.hass.async_create_task(_async_reset_idle_from_seal())

                self.async_notify_listeners()
                if self.hub:
                    self.hub.async_dispatch("node_updated", {"node": self.to_dict()})

            elif evt_type == "ota_rollback":
                reverted_slot = data.get("reverted_slot") or data.get("running_slot") or "ota_0"
                attempted_version = data.get("failed_ver") or data.get("failed_version") or "unknown"
                reason = data.get("reason") or data.get("fail_reason") or "bootloop_detected"
                self.active_slot = reverted_slot
                if self._telemetry.advanced_telemetry is None:
                    self._telemetry.advanced_telemetry = {}
                self._telemetry.advanced_telemetry["flash_status"] = "rolled_back"
                self._telemetry.advanced_telemetry["fail_reason"] = reason
                self._telemetry.advanced_telemetry["trial_remaining_s"] = 0
                self.async_persist_firmware_state(active_slot=reverted_slot)
                self.hass.async_create_task(
                    self.async_set_rollback_alert(
                        reverted_slot=reverted_slot,
                        attempted_version=attempted_version,
                        reason=reason,
                    )
                )
                self.async_notify_listeners()
                if self.hub:
                    self.hub.async_dispatch("node_updated", {"node": self.to_dict()})

            elif evt_type == "safe_recovery_entered":
                unstable_boots = str(data.get("unstable_boots", "3"))
                reset_reason = str(data.get("reset_reason") or "Repeated Crashes")
                if self._telemetry.advanced_telemetry is None:
                    self._telemetry.advanced_telemetry = {}
                self._telemetry.advanced_telemetry["safe_recovery"] = True
                self._telemetry.advanced_telemetry["bus_status"] = "safe_recovery"
                self._telemetry.advanced_telemetry["unstable_boots"] = unstable_boots
                self._telemetry.advanced_telemetry["reset_reason"] = reset_reason

                async_raise_node_issue(
                    self.hass,
                    self,
                    OpenHVACIssue.SAFE_RECOVERY,
                    placeholders={
                        "device_name": f"{self.clean_brand_title} ({mac_suffix(self.mac)})",
                        "reason": reset_reason,
                        "unstable_boots": unstable_boots,
                    },
                )
                self.async_notify_listeners()
                if self.hub:
                    self.hub.async_dispatch("node_updated", {"node": self.to_dict()})

            elif evt_type == "safe_recovery_cleared":
                async_clear_node_issue(self.hass, self, OpenHVACIssue.SAFE_RECOVERY)
                if self._telemetry.advanced_telemetry is not None:
                    self._telemetry.advanced_telemetry["safe_recovery"] = False
                    if self._telemetry.advanced_telemetry.get("bus_status") == "safe_recovery":
                        self._telemetry.advanced_telemetry["bus_status"] = "synced"
                self.async_notify_listeners()
                if self.hub:
                    self.hub.async_dispatch("node_updated", {"node": self.to_dict()})

            elif evt_type == "ota_slot_swap_initiated":
                target_slot = data.get("target_slot") or "alternate partition"
                target_version = data.get("target_version") or ""
                _LOGGER.info(
                    "Node %s acknowledged manual slot swap to %s (%s). Reboot in progress.",
                    self.mac,
                    target_slot,
                    target_version,
                )
                self.actions.handle_slot_swap_initiated(target_slot, target_version)
                self.async_notify_listeners()

            elif evt_type in ("profile_mismatch", "hardware_profile_mismatch"):
                async_raise_node_issue(
                    self.hass,
                    self,
                    OpenHVACIssue.HARDWARE_PROFILE_MISMATCH,
                    placeholders={
                        "device_name": f"{self.clean_brand_title} ({mac_suffix(self.mac)})",
                        "flashed_profile": data.get("profile") or self.brand,
                    },
                )
            elif evt_type == "profile_matched":
                async_clear_node_issue(self.hass, self, OpenHVACIssue.HARDWARE_PROFILE_MISMATCH)
            elif evt_type == "bus_disconnected":
                if self._telemetry.advanced_telemetry is None:
                    self._telemetry.advanced_telemetry = {}
                bus_status = data.get("bus_status") or data.get("reason") or "cable_disconnected"
                self._telemetry.advanced_telemetry["bus_status"] = bus_status
                self._telemetry.cable_disconnected = True
                async_raise_node_issue(
                    self.hass,
                    self,
                    OpenHVACIssue.BUS_DISCONNECTED,
                    placeholders={
                        "device_name": f"{self.clean_brand_title} ({mac_suffix(self.mac)})",
                    },
                )
                self.async_notify_listeners()
            elif evt_type in ("bus_connected", "bus_link"):
                async_clear_node_issue(self.hass, self, OpenHVACIssue.BUS_DISCONNECTED)
                if self._telemetry.advanced_telemetry is None:
                    self._telemetry.advanced_telemetry = {}
                self._telemetry.cable_disconnected = False
                if (
                    str(data.get("polarity_inverted", "")).lower() in ("true", "1")
                    or data.get("reason") == "polarity_inverted"
                ):
                    self._telemetry.advanced_telemetry["bus_status"] = "polarity_inverted"
                else:
                    self._telemetry.advanced_telemetry["bus_status"] = data.get("bus_status") or "synced"
                self.async_notify_listeners()

        self._unsub_event = self.hass.bus.async_listen("esphome.openhvac_event", _handle_openhvac_event)
        self._unsub_event_direct = self.hass.bus.async_listen("openhvac_event", _handle_openhvac_event)

        if hasattr(self.hass, "async_create_task"):
            self.hass.async_create_task(self.async_refresh_releases())
            self.hass.async_create_task(self.async_check_reachability(timeout=PROBE_TIMEOUT_EXTENDED))
            self.hass.async_create_task(self.async_hydrate_telemetry())
        else:
            await self.async_refresh_releases()
            await self.async_check_reachability(timeout=PROBE_TIMEOUT_EXTENDED)
            await self.async_hydrate_telemetry()

    async def async_teardown(self) -> None:
        """Clean teardown on unload."""
        if hasattr(self, "_unsub_event") and self._unsub_event:
            self._unsub_event()
            self._unsub_event = None
        if hasattr(self, "_unsub_event_direct") and self._unsub_event_direct:
            self._unsub_event_direct()
            self._unsub_event_direct = None
        self._telemetry.async_stop_polling()
        self._presence.async_teardown()
        self._listeners.clear()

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

    # =========================================================================
    # Presence & Reachability Methods
    # =========================================================================

    def evaluate_is_online(self) -> bool:
        """Evaluate online state based on child entities or socket reachability."""
        return self._presence.evaluate_is_online()

    def async_setup_state_tracking(self) -> None:
        """Setup state tracking on parent adopted entities."""
        self._presence.async_setup_state_tracking()

    async def _async_handle_state_change(self) -> None:
        """Handle state change event delegating to presence manager."""
        await self._presence._async_handle_state_change()

    async def async_check_reachability(
        self,
        timeout: float = PROBE_TIMEOUT_DEFAULT,
        force: bool = False,
    ) -> bool:
        """Check TCP reachability over LAN (ports 3232 / 80)."""
        return await self._presence.async_check_reachability(timeout=timeout, force=force)

    async def _probe_active_telemetry(self, timeout: float) -> bool:
        """Active telemetry probe callback for presence manager."""
        try:
            telemetry = await self.async_request_advanced_telemetry(
                subpath=TelemetrySubpath.LIVE,
                timeout=timeout,
                force=True,
                caller_is_probe=True,
            )
            if telemetry and not telemetry.get("_cached"):
                return True
        except Exception as err:  # noqa: BLE001 - a failed probe means "not reachable"
            _LOGGER.debug("Reachability probe failed for %s: %s", self.clean_mac, err)
        return False

    @callback
    def _on_presence_transition(self, new_online: bool) -> None:
        """Callback fired by presence manager when online status transitions."""
        self.async_notify_listeners()
        self._telemetry.trigger_wake()
        if new_online and hasattr(self.hass, "async_create_task"):
            self.hass.async_create_task(self.async_hydrate_telemetry())
        if self.hub:
            self.hub.async_dispatch("node_status", {
                "node_id": self.node_id,
                "entry_id": self.entry_id,
                "is_online": new_online,
            })
            self.hub.async_dispatch("node_updated", {"node": self.to_dict()})

    # =========================================================================
    # Telemetry, Observational Sync & State Persistence Methods
    # =========================================================================

    async def async_hydrate_telemetry(self) -> None:
        """Perform authoritative 3-tier telemetry hydration: static baseline followed by live metrics."""
        try:
            # 1. Ingest static silicon identity, library version, and hardware calibration
            await self.async_request_advanced_telemetry(
                subpath=TelemetrySubpath.STATIC,
                timeout=PROBE_TIMEOUT_HYDRATION,
                force=True,
            )
            # 2. Ingest active partition slot and flash metadata (subpath=ota)
            await self.async_request_advanced_telemetry(
                subpath=TelemetrySubpath.OTA,
                timeout=PROBE_TIMEOUT_HYDRATION,
                force=True,
            )
            # 3. Ingest initial real-time operational metrics snapshot (subpath=live)
            await self.async_request_advanced_telemetry(
                subpath=TelemetrySubpath.LIVE,
                timeout=PROBE_TIMEOUT_HYDRATION,
                force=True,
            )
        except Exception as err:
            _LOGGER.debug("Initial telemetry hydration deferred for %s: %s", self.mac, err)

    async def async_request_advanced_telemetry(
        self,
        subpath: str | TelemetrySubpath = TelemetrySubpath.LIVE,
        timeout: float = TELEMETRY_RPC_TIMEOUT_SEC,
        force: bool = False,
        is_verdict_query: bool = False,
        caller_is_probe: bool = False,
    ) -> dict[str, Any]:
        """Request telemetry via ESPHome Native API RPC protected by flight coordinator."""
        return await self._telemetry.async_request_advanced_telemetry(
            subpath=subpath,
            timeout=timeout,
            force=force,
            is_flashing=(self.ota_state == OtaState.FLASHING),
            is_verdict_query=is_verdict_query,
            caller_is_probe=caller_is_probe,
        )

    def _sync_hardware_from_telemetry(self, data: dict[str, Any]) -> None:
        """Sync firmware version, active slot, and board rev from observational telemetry."""
        device_updated = False

        fw_ver = data.get("firmware_version")
        if (
            fw_ver
            and str(fw_ver).strip()
            and str(fw_ver).strip() != "unknown"
            and not _is_esphome_framework_version(str(fw_ver))
        ):
            norm_fw = normalize_version(str(fw_ver).strip())
            if norm_fw != self.installed_version:
                self.installed_version = norm_fw
                self._persist_healed_version()
                device_updated = True

        slot = data.get("running_slot") or data.get("active_slot") or data.get("slot")
        if slot and str(slot).strip():
            norm_slot = str(slot).strip()
            if norm_slot != self.active_slot:
                self.active_slot = norm_slot
                self.async_persist_firmware_state(active_slot=norm_slot)

        b_name = data.get("board_name") or data.get("model")
        if b_name and str(b_name).strip():
            norm_model = str(b_name).strip().lower()
            if norm_model != self.model:
                self.model = norm_model
                device_updated = True

        b_rev = data.get("board_rev") or data.get("hw_rev")
        if b_rev and str(b_rev).strip():
            norm_rev = str(b_rev).replace("Rev ", "").strip()
            if norm_rev != self.board_rev:
                self.board_rev = norm_rev
                device_updated = True

        brand = data.get("brand")
        if brand and str(brand).strip().lower() in KNOWN_BRANDS:
            norm_brand = str(brand).strip().lower()
            if norm_brand != self.brand:
                self.brand = norm_brand
                self.async_persist_firmware_state(brand=norm_brand)
                if self.hass and self.entry:
                    parent = async_get_parent_device(self.hass, self.mac)
                    if parent:
                        async_canonicalize_openhvac_device_name(
                            self.hass, parent, self.mac, self.entry.entry_id
                        )

        if device_updated and self.hass:
            try:
                dev_reg = dr.async_get(self.hass)
                dev = dev_reg.async_get_device(identifiers={(DOMAIN, self.clean_mac)})
                if dev:
                    dev_reg.async_update_device(
                        dev.id,
                        sw_version=self.installed_version,
                        hw_version=f"Rev {self.board_rev}" if self.board_rev else None,
                        model=self.clean_model,
                    )
            except Exception as err:
                _LOGGER.debug("Could not update device registry for %s: %s", self.mac, err)

        flash_status = data.get("flash_status")
        if flash_status == "rolled_back":
            # Only record alert if not already tracked (prevents resurrecting user-dismissed alerts on telemetry refresh)
            if not self.rollback_alert:
                self.hass.async_create_task(
                    self.async_set_rollback_alert(
                        reverted_slot=data.get("running_slot", "ota_0"),
                        attempted_version=data.get("failed_ver", "unknown"),
                        reason=data.get("fail_reason", "ota_rollback_triggered"),
                    )
                )

    def handle_telemetry_event(self, data: dict[str, Any]) -> None:
        """Process incoming telemetry event and sync slot/board rev."""
        self._telemetry.handle_telemetry_event(data)
        self._presence.signal(PresenceSignal.HEARTBEAT)
        self._sync_hardware_from_telemetry(data)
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
        self._sync_hardware_from_telemetry(telemetry)
        self.async_notify_listeners()
        if self.hub:
            self.hub.async_dispatch("node_updated", {"node": self.to_dict()})

    def hydrate_metadata(self, meta: dict[str, Any]) -> None:
        """Hydrate persistent metadata and last known telemetry."""
        self._inventory = NodeInventoryData.from_dict(meta)
        self._telemetry.hydrate_metadata(meta)
        last_telem = meta.get("last_telemetry") or {}
        if isinstance(last_telem, dict):
            self._sync_hardware_from_telemetry(last_telem)

        # Restore active Repairs issue if node was persisted in rolled back state
        if self.has_rollback_alert:
            alert = self.rollback_alert
            async_raise_node_issue(
                self.hass,
                self,
                OpenHVACIssue.OTA_ROLLBACK,
                placeholders={
                    "device_name": f"{self.clean_brand_title} ({mac_suffix(self.mac)})",
                    "attempted_version": alert.get("attempted_version", "unknown"),
                    "reverted_slot": alert.get("reverted_slot", "ota_0"),
                    "reason": format_rollback_reason(alert.get("reason", "ota_rollback_triggered")),
                },
            )

    def async_persist_firmware_state(
        self,
        *,
        firmware_version: str | None = None,
        active_slot: str | None = None,
        brand: str | None = None,
        board_rev: str | None = None,
        model: str | None = None,
    ) -> bool:
        """Persist authoritative firmware version, slot, brand, and hardware identity to ConfigEntry.data."""
        if firmware_version is not None:
            self.installed_version = firmware_version
        if active_slot is not None:
            self.active_slot = active_slot
        if brand is not None:
            self.brand = brand
        if board_rev is not None:
            self.board_rev = board_rev
        if model is not None:
            self.model = model

        if not self.entry or not self.hass:
            return False

        try:
            new_data = dict(self.entry.data)
            changed = False
            if firmware_version is not None and new_data.get(CONF_FIRMWARE_VERSION) != firmware_version:
                new_data[CONF_FIRMWARE_VERSION] = firmware_version
                changed = True
            if active_slot is not None and new_data.get(CONF_ACTIVE_SLOT) != active_slot:
                new_data[CONF_ACTIVE_SLOT] = active_slot
                changed = True
            if brand is not None and new_data.get(CONF_BRAND) != brand:
                new_data[CONF_BRAND] = brand
                changed = True
            if board_rev is not None and new_data.get(CONF_BOARD_REV) != board_rev:
                new_data[CONF_BOARD_REV] = board_rev
                changed = True
            if model is not None and new_data.get(CONF_MODEL) != model:
                new_data[CONF_MODEL] = model
                changed = True

            if changed:
                self.hass.config_entries.async_update_entry(self.entry, data=new_data)
                _LOGGER.debug(
                    "Persisted firmware state for %s: ver=%s, slot=%s, brand=%s, rev=%s, model=%s",
                    self.mac,
                    self.installed_version,
                    self.active_slot,
                    self.brand,
                    self.board_rev,
                    self.model,
                )
            return True
        except Exception as err:
            _LOGGER.debug("Failed to persist firmware state for %s: %s", self.mac, err)
            return False

    def _persist_healed_version(self) -> None:
        """Update entry data with healed firmware version if needed."""
        self.async_persist_firmware_state(firmware_version=self.installed_version)

    # =========================================================================
    # Actions, Maintenance & OTA Methods
    # =========================================================================

    async def async_flash_target_firmware(
        self, brand: str | None = None, version: str | None = None
    ) -> bool:
        """Stream target firmware over port 3232 and coordinate post-OTA verification."""
        return await self._ota.async_flash_target_firmware(brand=brand, version=version)

    async def async_flash_manual_binary(self, staging_id: str) -> bool:
        """Stream staged manual firmware binary over port 3232 and coordinate post-OTA verification."""
        return await self._ota.async_flash_manual_binary(staging_id=staging_id)

    async def async_cancel_flash(self) -> bool:
        """Cancel an in-flight OTA streaming operation."""
        return await self._ota.async_cancel_flash()

    async def async_set_verbose_debug(self, enable: bool) -> bool:
        """Toggle verbose debug switch on adopted ESPHome device."""
        return await self._actions.async_set_verbose_debug(enable)

    async def async_restart(self) -> bool:
        """Trigger controller restart via child restart button."""
        return await self._actions.async_restart()

    async def async_rollback(self) -> bool:
        """Trigger slot rollback via btn_rollback_slot and verify reboot."""
        return await self._actions.async_rollback()

    async def async_reset_hvac_config(self) -> bool:
        """Reset HVAC configuration to defaults via native service or legacy button."""
        return await self._actions.async_reset_hvac_config()

    async def async_refresh_releases(self, force_refresh: bool = False) -> None:
        """Fetch available releases and brand metadata using channels.json catalog."""
        await self._releases.async_refresh_releases(force_refresh=force_refresh)
