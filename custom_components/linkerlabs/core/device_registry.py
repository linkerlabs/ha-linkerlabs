"""Home Assistant Device Registry integration and device reconciliation domain.

Responsible for:
1. Resolving parent ESPHome devices from physical silicon MAC addresses.
2. Reconciling entity attachments to ensure a unified single-device card in Home Assistant.
3. Purging duplicate standalone devices created during integration onboarding.
4. Verifying hardware signatures to distinguish authentic OpenHVAC controllers
   from generic ESPHome hardware.
"""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import (
    area_registry as ar,
    device_registry as dr,
    entity_registry as er,
)
from homeassistant.helpers.device_registry import (
    CONNECTION_NETWORK_MAC,
    DeviceEntry,
)

from ..const import (
    DOMAIN,
    ESPHOME_DOMAIN,
    LEGACY_DIAGNOSTIC_ENTITY_SUFFIXES,
    URL_PANEL_NAVIGATE,
)
from .mac import clean_mac, format_mac_address, format_openhvac_serial

_LOGGER = logging.getLogger(__name__)


def get_device_owner_entry_id(device: DeviceEntry | Any) -> str | None:
    """The one config entry that owns a device (Home Assistant 2026.8+: a device has a single owner)."""
    owner = getattr(device, "config_entry_id", None)
    return owner if isinstance(owner, str) else None


def async_get_parent_device(hass: HomeAssistant, mac: str) -> DeviceEntry | None:
    """Look up parent ESPHome device in registry using the physical hardware MAC.

    Strictly returns a DeviceEntry ONLY if it has an adopted ESPHome config entry.
    Prevents unadopted or transient devices from triggering premature companion flows.
    """
    formatted = format_mac_address(mac)
    if not formatted or len(clean_mac(formatted)) < 12:
        return None

    dev_reg = dr.async_get(hass)
    conn = (CONNECTION_NETWORK_MAC, formatted)

    # Devices are unique per config entry, so several entries may share this MAC connection.
    # Take the one owned by an adopted ESPHome entry.
    for dev in dev_reg.async_get_devices(connections={conn}):
        owner = get_device_owner_entry_id(dev)
        if owner and (entry := hass.config_entries.async_get_entry(owner)) and entry.domain == ESPHOME_DOMAIN:
            return dev

    return None


MAX_USER_NAME_LEN = 64


def normalize_user_name(name: Any) -> str | None:
    """The name a user typed for a board, or None for "no name of my own" (blank, or only spaces/control characters)."""
    cleaned = "".join(ch for ch in str(name or "") if ch.isprintable()).strip()
    return cleaned[:MAX_USER_NAME_LEN] or None


def async_set_user_name(hass: HomeAssistant, mac: str, name: Any) -> bool:
    """Give the board's Home Assistant device the user's own name (`name_by_user`), or take it back with a blank name.

    This is Home Assistant's own rename: ESPHome puts the firmware's name on the device at every connect but never touches
    `name_by_user`, so it sticks. The thermostat card, the device page and our panel all follow it. Entity ids are not changed
    (that would break the user's automations). Returns False when the board has no device yet.
    """
    device = async_get_parent_device(hass, mac)
    if device is None:
        found = dr.async_get(hass).async_get_devices(identifiers={(DOMAIN, clean_mac(mac))})
        device = found[0] if found else None
    if device is None:
        return False
    wanted = normalize_user_name(name)
    if device.name_by_user != wanted:
        dr.async_get(hass).async_update_device(device.id, name_by_user=wanted)
    return True


def async_reconcile_device_attachment(
    hass: HomeAssistant,
    config_entry_id: str,
    mac: str,
) -> DeviceEntry | None:
    """Ensure obsolete select/update entities are purged and link LinkerLabs device via via_device_id."""
    parent = async_get_parent_device(hass, mac)

    try:
        ent_reg = er.async_get(hass)
        dev_reg = dr.async_get(hass)

        # 1. Purge any obsolete legacy select or update entities belonging to LinkerLabs entry
        for entity_entry in er.async_entries_for_config_entry(ent_reg, config_entry_id):
            if entity_entry.domain in ("select", "update"):
                if hasattr(ent_reg, "async_remove"):
                    ent_reg.async_remove(entity_entry.entity_id)
                elif hasattr(ent_reg, "async_remove_entity"):
                    ent_reg.async_remove_entity(entity_entry.entity_id)
                _LOGGER.info(
                    "Purged obsolete %s entity %s from device registry",
                    entity_entry.domain,
                    entity_entry.entity_id,
                )

        # 2. Strict 3-Tier separation: Purge legacy orphaned diagnostic sensors
        # (firmware_version, ip_address, mac_address, connected_ssid) from both
        # LinkerLabs entry and parent ESPHome device to prevent entity pollution
        target_device_ids: set[str] = set()
        if parent:
            target_device_ids.add(parent.id)
        for dev in dr.async_entries_for_config_entry(dev_reg, config_entry_id):
            target_device_ids.add(dev.id)

        candidate_entries: list[Any] = list(er.async_entries_for_config_entry(ent_reg, config_entry_id))
        for dev_id in target_device_ids:
            if hasattr(er, "async_entries_for_device"):
                candidate_entries.extend(er.async_entries_for_device(ent_reg, dev_id))

        seen_entity_ids: set[str] = set()
        for entity_entry in candidate_entries:
            if entity_entry.entity_id in seen_entity_ids:
                continue
            seen_entity_ids.add(entity_entry.entity_id)

            uid = str(getattr(entity_entry, "unique_id", "") or "").lower()
            eid = str(entity_entry.entity_id or "").lower()
            dom = getattr(entity_entry, "domain", "")

            if dom in ("sensor", "text") and any(
                uid.endswith(sfx) or eid.endswith(sfx) for sfx in LEGACY_DIAGNOSTIC_ENTITY_SUFFIXES
            ):
                if hasattr(ent_reg, "async_remove"):
                    ent_reg.async_remove(entity_entry.entity_id)
                elif hasattr(ent_reg, "async_remove_entity"):
                    ent_reg.async_remove_entity(entity_entry.entity_id)
                _LOGGER.info(
                    "Purged legacy orphaned diagnostic entity %s (%s) from entity registry",
                    entity_entry.entity_id,
                    uid,
                )

        # 3. Native Parent-Child linking: Link LinkerLabs device to parent ESPHome device via via_device_id
        if parent:
            for dev in dr.async_entries_for_config_entry(dev_reg, config_entry_id):
                if dev.id != parent.id and dev.via_device_id != parent.id:
                    dev_reg.async_update_device(dev.id, via_device_id=parent.id)
                    _LOGGER.info(
                        "Linked LinkerLabs companion device %s to parent ESPHome device %s via via_device_id",
                        dev.id,
                        parent.id,
                    )

            async_link_device_to_panel(hass, parent, mac)
    except Exception as err:
        _LOGGER.warning("Error during device attachment reconciliation: %s", err)

    return parent


def async_link_device_to_panel(hass: HomeAssistant, parent: DeviceEntry, mac: str) -> None:
    """Point the ESPHome device's page at the panel and give it the board's serial, once.

    Never the name: ESPHome sets the device name from the board's `friendly_name` at every connect and a rename
    here would be undone. The panel shows its own unique name (`core/display_name.py`).
    """
    wanted = {"configuration_url": URL_PANEL_NAVIGATE, "serial_number": format_openhvac_serial(mac)}
    changes = {key: value for key, value in wanted.items() if getattr(parent, key, None) != value}
    if changes:
        dr.async_get(hass).async_update_device(parent.id, **changes)


def async_get_device_area_name(hass: HomeAssistant, device: DeviceEntry | None) -> str | None:
    """Resolve the friendly area/room name for a device entry if assigned."""
    if not device or not device.area_id:
        return None

    area_reg = ar.async_get(hass)
    area = area_reg.async_get_area(device.area_id)
    return area.name if area else None


# Home Assistant derives manufacturer and model of an ESPHome device from the project name `linkerlabs.openhvac`,
# and the hostname is `openhvac-<mac6>`. None of these is a name a user or this integration changes.
OPENHVAC_MANUFACTURER = "linkerlabs"
OPENHVAC_NAME_PREFIX = "openhvac"


def is_openhvac_hostname(name: Any) -> bool:
    """True for the hostname the firmware gives every board (`openhvac-92c2d4`)."""
    return isinstance(name, str) and name.lower().startswith(OPENHVAC_NAME_PREFIX)


def is_openhvac_device_or_entry(
    device: DeviceEntry | None = None,
    entry: ConfigEntry | None = None,
) -> bool:
    """True for an ESPHome device or entry that is one of our boards (never a smart plug or a sensor).

    Decided by the project's manufacturer and model on the device, or by the hostname on the ESPHome entry. The device
    name, the user's name for it and the entry title are never looked at: they change.
    """
    if device is not None:
        manufacturer = str(getattr(device, "manufacturer", None) or "").lower()
        model = str(getattr(device, "model", None) or "").lower()
        if manufacturer == OPENHVAC_MANUFACTURER and model.startswith(OPENHVAC_NAME_PREFIX):
            return True
    if entry is not None:
        data = entry.data if isinstance(getattr(entry, "data", None), dict) else {}
        if is_openhvac_hostname(data.get("device_name")):
            return True
    return False
