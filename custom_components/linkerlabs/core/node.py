"""Node Controller for LinkerLabs OpenHVAC hardware."""

from __future__ import annotations

import logging
from collections.abc import Callable
from typing import TYPE_CHECKING, Any

import homeassistant.util.dt as dt_util
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.device_registry import CONNECTION_NETWORK_MAC, DeviceInfo

from ..const import (
    CONF_API_PORT,
    CONF_DIAG_PORT,
    CONF_OTA_PORT,
    CONF_RELEASE_CHANNEL,
    CONF_TARGET_BRAND,
    DOMAIN,
    MANUFACTURER,
    PROBE_TIMEOUT_DEFAULT,
    PROBE_TIMEOUT_EXTENDED,
    PROBE_TIMEOUT_HYDRATION,
    TELEMETRY_RPC_TIMEOUT_SEC,
)
from ..failures import ProcessFailure, ProcessFailures
from ..net.github_client import (
    GitHubReleaseManager,
    normalize_brand,
    normalize_version,
)
from ..net.ota_client import OpenHVACOTAClient
from .activity import ActivityLog, ActivitySource
from .firmware_reasons import rollback_reason_text
from .helpers import (
    async_get_parent_device,
    clean_mac,
    format_mac_address,
    format_openhvac_serial,
    mac_suffix,
)
from .key_securing import KeySecuring
from .models import LinkerLabsConfigData, NodeInventoryData
from .node_ac_verdict import AcVerdict
from .node_actions import ActionState, NodeActionsManager
from .node_boot import BootHandler
from .node_events import NodeEventRouter
from .node_firmware_events import FirmwareLifecycle
from .node_health import resolve_effective_channel
from .node_history import PreviousFirmware
from .node_identity import NodeIdentitySync
from .node_ota import NodeOtaManager, OtaState
from .node_presence import NodePresenceManager, PresenceSignal, PresenceState
from .node_recipe import NodeRecipeEngine
from .node_releases import NodeReleaseManager
from .node_serializer import serialize_fleet_node
from .node_setup import NodeSetupEngine
from .node_telemetry import NodeTelemetryManager, TelemetryState
from .node_trial_poller import TrialPoller
from .repairs import (
    OpenHVACIssue,
    async_clear_node_issue,
    async_raise_node_issue,
)
from .restart_history import RestartHistory
from .telemetry_pipeline import TelemetrySubpath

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

        self.ota_port: int = int(entry.options.get(CONF_OTA_PORT, self.config_data.ota_port))
        self.diag_port: int = int(entry.options.get(CONF_DIAG_PORT, self.config_data.diag_port))
        self.api_port: int = int(entry.options.get(CONF_API_PORT, self.config_data.api_port))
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
            host=self.config_data.host, port=self.ota_port
        )

        self._inventory: NodeInventoryData = NodeInventoryData()
        self._listeners: list[Callable[[], None]] = []

        # What this device did, in short payload-free records (see core/activity.py).
        self._activity = ActivityLog(self.clean_mac)

        # Latest failure of each process (OTA, actions, recipes), shown until dismissed or re-run.
        self._failures = ProcessFailures(self.mac, self._on_failures_changed, self._record_failure)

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
            restart_expected=lambda: self._ota.restart_expected,
        )
        self._telemetry = NodeTelemetryManager(
            hass=hass,
            mac=self.mac,
            node=self,
            on_telemetry_updated=self._on_telemetry_updated,
            on_board_payload=self._on_board_payload,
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
        self.securing = KeySecuring(hass, lambda: bool(self.is_online), self.publish_state)
        self.restarts = RestartHistory(lambda: self._inventory.restarts, self._keep_restarts)
        self._setup = NodeSetupEngine(hass, self)
        self._events = NodeEventRouter(self)
        self._ac_verdict = AcVerdict(self)
        self._trial_poller = TrialPoller(self)
        self._identity = NodeIdentitySync(self)
        self._boot = BootHandler(self)

    # =========================================================================
    # Grouped Properties & Attribute Delegations
    # =========================================================================

    # --- 1. Sub-Manager Properties ---

    @property
    def failures(self) -> ProcessFailures:
        """Return the per-process failure store."""
        return self._failures

    @property
    def activity(self) -> ActivityLog:
        """Return this device's activity trail."""
        return self._activity

    def _record_failure(self, failure: ProcessFailure) -> None:
        self._activity.record(
            ActivitySource.FAILURE,
            "failed",
            process=failure.process.value,
            code=failure.code.value,
            stage=failure.stage or "",
        )

    def _on_failures_changed(self) -> None:
        """Push a changed failure set to local listeners and fleet subscribers."""
        self.async_notify_listeners()
        if self.hub:
            self.hub.async_dispatch("node_updated", {"node": self.to_dict()})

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

    @property
    def indoor_model(self) -> str:
        return self._inventory.indoor_model

    @property
    def outdoor_model(self) -> str:
        return self._inventory.outdoor_model

    @property
    def location_tag(self) -> str:
        return self._inventory.location_tag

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
    def ac_verdict(self) -> AcVerdict:
        """The AC handshake of the firmware that started last (install, revert, rollback, brand switch)."""
        return self._ac_verdict

    @property
    def ac_response(self) -> str | None:
        """Verdict of that handshake ("ok" | "none"), None while unknown."""
        return self._ac_verdict.response

    @property
    def trial_poller(self) -> TrialPoller:
        """Reads the `ota` slice every 5 s, but only while the trial is extended (waiting for Wi-Fi)."""
        return self._trial_poller

    @property
    def boot(self) -> BootHandler:
        """`device_boot` handling: contract gate, dedupe per boot, state replacement."""
        return self._boot

    @property
    def firmware_events(self) -> FirmwareLifecycle:
        """Logbook, rollback de-duplication and AC verdict around firmware lifecycle events."""
        return self._events.firmware

    @property
    def identity(self) -> NodeIdentitySync:
        """Identity reconciliation against what the board reports."""
        return self._identity

    @property
    def inventory(self) -> NodeInventoryData:
        """Durable per-node data (notes, rollback alert, last seen boot)."""
        return self._inventory

    @property
    def display_name(self) -> str:
        """`Brand (abcdef)`: how Repairs issues and logbook entries name this adapter."""
        return f"{self.clean_brand_title} ({mac_suffix(self.mac)})"

    @property
    def trial_active(self) -> bool:
        """The running image is on probation (not yet sealed): installs, reverts and restarts should wait."""
        return self._ota.trial.trial_active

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
        if boot_id := self._boot.boot_id:
            # The boot that reported it: once dismissed, its own telemetry must not bring the alert back.
            alert_data["boot_id"] = boot_id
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
            if boot_id := self._inventory.rollback_alert.get("boot_id"):
                alert_data["boot_id"] = boot_id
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

    @property
    def effective_telemetry(self) -> dict[str, Any]:
        """Board telemetry plus live event state (bus link, safe recovery)."""
        return self._telemetry.effective

    @property
    def previous_firmware(self) -> PreviousFirmware | None:
        """The other OTA slot and last firmware change; None until the board reports `history`."""
        return PreviousFirmware.from_telemetry(self.effective_telemetry)

    @property
    def last_telemetry_snapshot(self) -> dict[str, Any]:
        """Last captured snapshot of telemetry."""
        return self._telemetry.last_telemetry_snapshot

    # --- 6. Firmware Catalog & Release Track Properties ---

    @property
    def available_releases(self) -> list[str]:
        return self._releases.available_releases

    @property
    def available_brands(self) -> list[str]:
        return self._releases.available_brands

    @property
    def available_brand_descriptors(self) -> list[dict[str, Any]]:
        return self._releases.available_brand_descriptors

    @property
    def brand_available_versions(self) -> dict[str, list[str]]:
        return self._releases.brand_available_versions

    @property
    def latest_version(self) -> str:
        return self._releases.latest_version

    @property
    def latest_stable_version(self) -> str | None:
        return self._releases.latest_stable_version

    @property
    def latest_release_info(self) -> dict[str, Any] | None:
        return self._releases.latest_release_info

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
    def ota_in_progress(self) -> bool:
        return self._ota.ota_in_progress

    @property
    def is_flashing_or_rebooting(self) -> bool:
        """Return True if actively downloading, streaming chunks over port 3232, or awaiting reboot."""
        return self._ota.is_flashing_or_rebooting

    @property
    def ota_progress_percentage(self) -> float:
        """Return live firmware OTA flashing progress percentage (0-100%)."""
        return self._ota.ota_progress_percentage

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
    def setup(self) -> NodeSetupEngine:
        """Setup state and onboarding (SetupPhase FSM)."""
        return self._setup

    @property
    def is_verbose_debug(self) -> bool:
        """True while the board says verbose debug is on (`device_boot`, `verbose_debug_changed`): no private belief."""
        return bool(self.effective_telemetry.get("verbose_debug"))

    # =========================================================================
    # Lifecycle & Serialization Methods
    # =========================================================================

    def publish_state(self) -> None:
        """Tell local listeners and fleet subscribers (the panel) that this node's state changed."""
        self.async_notify_listeners()
        if self.hub:
            self.hub.async_dispatch("node_updated", {"node": self.to_dict()})

    def to_dict(self) -> dict[str, Any]:
        """Serialize this node into a structured representation for WebSocket consumers."""
        return serialize_fleet_node(self)

    async def async_setup(self) -> None:
        """Initial setup: attach presence tracking, start the poller and event router, probe the board."""
        self.async_setup_state_tracking()
        self._telemetry.async_start_polling()
        self._events.start()

        self.hass.async_create_task(self.async_refresh_releases())
        self.hass.async_create_task(self.async_check_reachability(timeout=PROBE_TIMEOUT_EXTENDED))
        self.hass.async_create_task(self.async_hydrate_telemetry())

    async def async_teardown(self) -> None:
        """Clean teardown on unload."""
        self._events.stop()
        self._trial_poller.stop()
        self.securing.stop()
        self._ota.cancel_watch()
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
        self._activity.record(ActivitySource.PRESENCE, "online" if new_online else "offline")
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
        """Read the first live metrics snapshot.

        Identity, build, recipe, other slot and trial state are NOT read here: the board pushes them in
        `device_boot` on every connect. The telemetry poller reads the boot slices once only if that event
        never arrives.
        """
        try:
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

    def handle_telemetry_event(self, data: dict[str, Any]) -> None:
        """Process incoming telemetry event and sync slot/board rev."""
        self._telemetry.handle_telemetry_event(data)
        self._presence.signal(PresenceSignal.HEARTBEAT)
        self._identity.sync_from_telemetry(data)
        self.async_notify_listeners()
        if self.hub:
            self.hub.async_dispatch("telemetry_updated", {
                "node_id": self.node_id,
                "entry_id": self.entry_id,
                "advanced_telemetry": self.effective_telemetry,
            })
            self.hub.async_dispatch("node_updated", {"node": self.to_dict()})

    def _on_board_payload(self, payload: dict[str, Any]) -> None:
        """Fresh board payload (a slice read on demand): update the trial state and check the contract version."""
        self.restarts.observe(payload)
        self._ota.trial.sync_from_board(payload)
        self._events.reconcile_safe_recovery(payload)
        if "contract_version" in payload:
            self._boot.check_contract(payload["contract_version"])
        if "flash_status" in payload and not self._ota.trial.extended:
            self._trial_poller.stop()  # the verdict arrived with this slice

    @callback
    def _on_telemetry_updated(self, telemetry: dict[str, Any]) -> None:
        """Callback fired by telemetry manager when fresh metrics arrive."""
        self._identity.sync_from_telemetry(telemetry)
        self.async_notify_listeners()
        if self.hub:
            self.hub.async_dispatch("node_updated", {"node": self.to_dict()})

    def _keep_restarts(self, data: dict[str, Any], write: bool) -> None:
        self._inventory.restarts = data
        if self.hub:
            self.hub.async_keep_node_metadata(self.clean_mac, {"restarts": data}, write=write)

    def hydrate_metadata(self, meta: dict[str, Any]) -> None:
        """Hydrate persistent metadata and last known telemetry."""
        self._inventory = NodeInventoryData.from_dict(meta)
        self._telemetry.hydrate_metadata(meta)
        last_telem = meta.get("last_telemetry") or {}
        if isinstance(last_telem, dict):
            self._identity.sync_from_telemetry(last_telem)

        # Restore active Repairs issue if node was persisted in rolled back state
        if self.has_rollback_alert:
            alert = self.rollback_alert
            async_raise_node_issue(
                self.hass,
                self,
                OpenHVACIssue.OTA_ROLLBACK,
                placeholders={
                    "device_name": self.display_name,
                    "attempted_version": alert.get("attempted_version", "unknown"),
                    "reverted_slot": alert.get("reverted_slot", "ota_0"),
                    "reason": rollback_reason_text(alert.get("reason", "ota_rollback_triggered")),
                },
            )

    def async_persist_firmware_state(self, **fields: str | None) -> bool:
        """Set and persist identity fields (firmware_version, active_slot, brand, board_rev, model)."""
        return self._identity.persist(**fields)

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

    async def async_refresh_releases(self, force_refresh: bool = False) -> None:
        """Fetch available releases and brand metadata using channels.json catalog."""
        await self._releases.async_refresh_releases(force_refresh=force_refresh)
