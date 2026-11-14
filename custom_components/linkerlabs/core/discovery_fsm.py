"""Discovery Finite State Machine (FSM) for LinkerLabs OpenHVAC.

Enforces strict sequential onboarding and the Companion Overlay Pattern:
1. When an OpenHVAC device powers on, Zeroconf detects both ESPHome and LinkerLabs.
2. LinkerLabs checks if the underlying ESPHome controller has been adopted in HA.
3. If not adopted, the Discovery FSM transitions to WAITING_ESPHOME and silently
   aborts the Zeroconf flow, ensuring ONLY the ESPHome card appears in the UI.
4. When the user adopts ESPHome (EVENT_DEVICE_REGISTRY_UPDATED), the FSM detects
   the parent device, transitions to ESPHOME_ADOPTED -> FLOW_ACTIVE, and invokes
   discovery_flow.async_create_flow(SOURCE_INTEGRATION_DISCOVERY) to present the
   LinkerLabs card right after ESPHome setup completes.
5. When the user confirms the LinkerLabs card, the FSM transitions to CONFIGURED
   and unifies the entities onto the single parent ESPHome device card.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from enum import StrEnum
import logging
import time
from typing import Any, Callable

from homeassistant.config_entries import SOURCE_INTEGRATION_DISCOVERY, ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.device_registry import (
    CONNECTION_NETWORK_MAC,
    EVENT_DEVICE_REGISTRY_UPDATED,
    DeviceEntry,
)

from ..const import (
    CONF_ACTIVE_SLOT,
    CONF_BOARD_REV,
    CONF_BRAND,
    CONF_FIRMWARE_VERSION,
    CONF_HOST,
    CONF_MAC,
    CONF_MODEL,
    CONF_OTA_PORT,
    DEFAULT_ACTIVE_SLOT,
    DEFAULT_BOARD_REV,
    DEFAULT_BRAND,
    DEFAULT_FIRMWARE_VERSION,
    DEFAULT_MODEL,
    DEFAULT_OTA_PORT,
    DOMAIN,
    DOMAIN_DISCOVERY_FSM,
    ESPHOME_DOMAIN,
)
from .helpers import (
    async_get_parent_device,
    clean_mac,
    dr,
    format_mac_address,
    infer_brand_from_text,
    is_flow_in_progress_or_configured,
    is_openhvac_device_or_entry,
)
from .models import LinkerLabsConfigData

_LOGGER = logging.getLogger(__name__)


class DiscoveryState(StrEnum):
    """Discrete states of LinkerLabs companion discovery lifecycle."""

    IDLE = "idle"
    WAITING_ESPHOME = "waiting_esphome"
    ESPHOME_ADOPTED = "esphome_adopted"
    FLOW_ACTIVE = "flow_active"
    CONFIGURED = "configured"
    IGNORED = "ignored"


class DiscoverySignal(StrEnum):
    """Signals ingested by the Discovery FSM."""

    MDNS_RECEIVED = "mdns_received"
    DHCP_RECEIVED = "dhcp_received"
    ESPHOME_ADOPTED = "esphome_adopted"
    FLOW_INITIATED = "flow_initiated"
    ENTRY_CONFIGURED = "entry_configured"
    FLOW_IGNORED = "flow_ignored"
    ENTRY_REMOVED = "entry_removed"


@dataclass
class PendingDiscovery:
    """Cached discovery payload for an unadopted or in-flight OpenHVAC device."""

    mac: str
    host: str
    ota_port: int = DEFAULT_OTA_PORT
    model: str = DEFAULT_MODEL
    board_rev: str = DEFAULT_BOARD_REV
    brand: str = DEFAULT_BRAND
    firmware_version: str = DEFAULT_FIRMWARE_VERSION
    active_slot: str = DEFAULT_ACTIVE_SLOT
    state: DiscoveryState = DiscoveryState.WAITING_ESPHOME
    discovered_at: float = field(default_factory=time.time)
    source: str = "zeroconf"

    def to_config_data(self) -> LinkerLabsConfigData:
        """Export as strongly typed LinkerLabsConfigData."""
        return LinkerLabsConfigData(
            host=self.host,
            mac=self.mac,
            model=self.model,
            board_rev=self.board_rev,
            brand=self.brand,
            firmware_version=self.firmware_version,
            active_slot=self.active_slot,
            ota_port=self.ota_port,
        )


class DiscoveryFSM:
    """Authoritative Finite State Machine managing sequential companion discovery."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize Discovery FSM singleton."""
        self.hass = hass
        self._devices: dict[str, PendingDiscovery] = {}
        self._unsub_device_listener: Callable[[], None] | None = None
        self._is_setup = False

    @callback
    def async_setup(self) -> None:
        """Register live event listener and perform startup device registry scan."""
        if self._is_setup:
            return
        self._is_setup = True

        dev_reg = dr.async_get(self.hass)

        @callback
        def _on_device_registry_updated(event: Any) -> None:
            action = getattr(event, "data", {}).get("action")
            if action not in ("create", "update"):
                return
            device_id = getattr(event, "data", {}).get("device_id")
            if device_id and (device := dev_reg.async_get(device_id)):
                self.inspect_and_trigger(device)

        self._unsub_device_listener = self.hass.bus.async_listen(
            EVENT_DEVICE_REGISTRY_UPDATED, _on_device_registry_updated
        )

        # Non-blocking scan of existing devices already adopted in Home Assistant
        # In HA Core 2026.x+, iterating dev_reg.devices directly yields DeviceEntry instances.
        raw_devices = dev_reg.devices
        device_list = list(raw_devices.values()) if isinstance(raw_devices, dict) else list(raw_devices)
        for device in device_list:
            self.inspect_and_trigger(device)
        _LOGGER.debug("LinkerLabs Discovery FSM initialized and listening on device registry")

    @callback
    def record_pending(
        self,
        mac: str,
        data: dict[str, Any],
        source: str = "zeroconf",
    ) -> DiscoveryState:
        """Record an incoming mDNS or DHCP discovery announcement.

        Returns WAITING_ESPHOME if the underlying ESPHome device is not yet adopted,
        or FLOW_ACTIVE if the parent is already present and ready for adoption.
        """
        formatted_mac = format_mac_address(mac) if clean_mac(mac) else mac
        cleaned = clean_mac(formatted_mac)

        # Check if already configured in HA
        for entry in self.hass.config_entries.async_entries(DOMAIN):
            if clean_mac(entry.data.get(CONF_MAC, "")) == cleaned:
                self.mark_configured(formatted_mac)
                return DiscoveryState.CONFIGURED

        # Check if parent device is adopted
        parent_dev = async_get_parent_device(self.hass, formatted_mac)
        target_state = DiscoveryState.FLOW_ACTIVE if parent_dev else DiscoveryState.WAITING_ESPHOME

        pending = self._devices.get(cleaned)
        if not pending:
            pending = PendingDiscovery(
                mac=formatted_mac,
                host=str(data.get(CONF_HOST, "")),
                ota_port=data.get(CONF_OTA_PORT, DEFAULT_OTA_PORT),
                model=str(data.get(CONF_MODEL, DEFAULT_MODEL)),
                board_rev=str(data.get(CONF_BOARD_REV, DEFAULT_BOARD_REV)),
                brand=str(data.get(CONF_BRAND, DEFAULT_BRAND)),
                firmware_version=str(data.get(CONF_FIRMWARE_VERSION, DEFAULT_FIRMWARE_VERSION)),
                active_slot=str(data.get(CONF_ACTIVE_SLOT, DEFAULT_ACTIVE_SLOT)),
                state=target_state,
                source=source,
            )
            self._devices[cleaned] = pending
        else:
            # Update cached network data dynamically
            if data.get(CONF_HOST):
                pending.host = str(data[CONF_HOST])
            if data.get(CONF_OTA_PORT):
                pending.ota_port = data[CONF_OTA_PORT]
            if data.get(CONF_FIRMWARE_VERSION):
                pending.firmware_version = str(data[CONF_FIRMWARE_VERSION])
            if data.get(CONF_ACTIVE_SLOT):
                pending.active_slot = str(data[CONF_ACTIVE_SLOT])
            pending.state = target_state

        _LOGGER.debug(
            "Discovery FSM: Recorded %s (%s) in state %s from %s",
            formatted_mac,
            pending.host,
            target_state,
            source,
        )
        return target_state

    @callback
    def inspect_and_trigger(self, device: DeviceEntry) -> bool:
        """Inspect a DeviceEntry and trigger LinkerLabs discovery if an OpenHVAC device is adopted.

        Returns True if a companion config flow was initiated.
        """
        # 1. Resolve associated ESPHome config entry
        entry_ids: set[str] = set()
        cfg_id = getattr(device, "config_entry_id", None)
        if isinstance(cfg_id, str):
            entry_ids.add(cfg_id)
        else:
            prim_id = getattr(device, "primary_config_entry", None)
            if isinstance(prim_id, str):
                entry_ids.add(prim_id)
            cfgs = getattr(device, "config_entries", None)
            if isinstance(cfgs, (set, list, tuple)):
                entry_ids.update(x for x in cfgs if isinstance(x, str))

        esphome_entry: ConfigEntry | None = None
        for entry_id in entry_ids:
            if entry_id and (entry := self.hass.config_entries.async_get_entry(entry_id)):
                if entry.domain == ESPHOME_DOMAIN:
                    esphome_entry = entry
                    break

        has_esphome_id = any(
            domain == ESPHOME_DOMAIN for domain, _ in getattr(device, "identifiers", ())
        )
        if not esphome_entry and not has_esphome_id:
            return False

        # 2. Extract hardware MAC connection
        mac = next(
            (val for conn_type, val in device.connections if conn_type == CONNECTION_NETWORK_MAC),
            None,
        )
        if not mac:
            return False
        formatted_mac = format_mac_address(mac)
        cleaned = clean_mac(formatted_mac)

        # 3. Strict hardware signature check
        if not is_openhvac_device_or_entry(device=device, entry=esphome_entry):
            return False

        host = str(esphome_entry.data.get("host", "")) if esphome_entry else ""

        # 4. Prevent duplicate flows or triggering for already managed nodes
        if is_flow_in_progress_or_configured(self.hass, formatted_mac, host):
            return False

        # 5. Retrieve cached mDNS metadata or construct defaults
        pending = self._devices.get(cleaned)
        if pending:
            if host and not pending.host:
                pending.host = host
            elif host and pending.host != host:
                pending.host = host
            config_data = pending.to_config_data()
        else:
            combined_info = f"{device.name or ''} {device.model or ''}"
            if esphome_entry:
                combined_info += f" {esphome_entry.title or ''} {esphome_entry.data.get('device_name', '')}"
            brand = infer_brand_from_text(combined_info)
            config_data = LinkerLabsConfigData(
                host=host,
                mac=formatted_mac,
                brand=brand,
            )
            self._devices[cleaned] = PendingDiscovery(
                mac=formatted_mac,
                host=host,
                brand=brand,
                state=DiscoveryState.ESPHOME_ADOPTED,
                source="companion_watcher",
            )

        # 6. Transition FSM state: WAITING_ESPHOME -> ESPHOME_ADOPTED -> FLOW_ACTIVE
        self._devices[cleaned].state = DiscoveryState.FLOW_ACTIVE

        _LOGGER.info(
            "Discovery FSM: ESPHome OpenHVAC controller adopted for %s (%s). "
            "Triggering LinkerLabs companion discovery card via SOURCE_INTEGRATION_DISCOVERY",
            host,
            formatted_mac,
        )

        self.hass.async_create_task(
            self.hass.config_entries.flow.async_init(
                DOMAIN,
                context={
                    "source": SOURCE_INTEGRATION_DISCOVERY,
                    "unique_id": formatted_mac,
                },
                data=config_data.to_dict(),
            )
        )
        return True

    @callback
    def mark_flow_active(self, mac: str) -> None:
        """Mark a device flow as actively presented in the Home Assistant UI."""
        cleaned = clean_mac(mac)
        if cleaned in self._devices:
            self._devices[cleaned].state = DiscoveryState.FLOW_ACTIVE

    @callback
    def mark_configured(self, mac: str) -> None:
        """Mark a device as fully configured and attached."""
        cleaned = clean_mac(mac)
        if cleaned in self._devices:
            self._devices[cleaned].state = DiscoveryState.CONFIGURED

    @callback
    def mark_ignored(self, mac: str) -> None:
        """Mark a device discovery as ignored by the user."""
        cleaned = clean_mac(mac)
        if cleaned in self._devices:
            self._devices[cleaned].state = DiscoveryState.IGNORED

    @callback
    def get_state(self, mac: str) -> DiscoveryState:
        """Get the current discovery state for a device MAC."""
        cleaned = clean_mac(mac)
        for entry in self.hass.config_entries.async_entries(DOMAIN):
            if clean_mac(entry.data.get(CONF_MAC, "")) == cleaned:
                return DiscoveryState.CONFIGURED
        pending = self._devices.get(cleaned)
        return pending.state if pending else DiscoveryState.IDLE

    @callback
    def get_pending(self, mac: str) -> PendingDiscovery | None:
        """Retrieve the pending discovery record for a MAC."""
        return self._devices.get(clean_mac(mac))


@callback
def get_discovery_fsm(hass: HomeAssistant) -> DiscoveryFSM:
    """Retrieve or initialize the DiscoveryFSM singleton in hass.data."""
    if DOMAIN_DISCOVERY_FSM not in hass.data:
        fsm = DiscoveryFSM(hass)
        hass.data[DOMAIN_DISCOVERY_FSM] = fsm
        fsm.async_setup()
    return hass.data[DOMAIN_DISCOVERY_FSM]
