"""Helper utilities for LinkerLabs OpenHVAC integration."""

from __future__ import annotations

import logging
from typing import TYPE_CHECKING, Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers import (
    area_registry as ar,
    device_registry as dr,
    entity_registry as er,
)
from homeassistant.helpers.device_registry import (
    CONNECTION_NETWORK_MAC,
    DeviceEntry,
    format_mac,
)

try:
    from .const import CONF_HOST, CONF_MAC, DEFAULT_OTA_PORT, DOMAIN
    from .models import OpenHVACDiscoveryCandidate
except ImportError:
    from const import CONF_HOST, CONF_MAC, DEFAULT_OTA_PORT, DOMAIN
    from models import OpenHVACDiscoveryCandidate

if TYPE_CHECKING:
    pass

_LOGGER = logging.getLogger(__name__)

KNOWN_BRANDS = ("daikin", "hisense", "midea", "panasonic", "mitsubishi")


def clean_mac(raw: str) -> str:
    """Return lower-case alphanumeric MAC address without delimiters."""
    return str(raw or "").lower().replace(":", "").replace("-", "")


def format_mac_address(raw: str) -> str:
    """Return canonical colon-delimited lower-case MAC address."""
    cleaned = clean_mac(raw)
    if len(cleaned) >= 12 and all(c in "0123456789abcdef" for c in cleaned[:12]):
        return ":".join(cleaned[i : i + 2] for i in range(0, 12, 2))
    return str(raw or "")


def mac_suffix(raw: str, length: int = 6) -> str:
    """Return uppercase trailing alphanumeric characters of a MAC address."""
    cleaned = clean_mac(raw)
    if len(cleaned) >= length:
        return cleaned[-length:].upper()
    return cleaned.upper() if cleaned else "DEV"


def infer_brand_from_text(text: str, default: str = "mitsubishi") -> str:
    """Deduce HVAC communication protocol/brand from device title, model, or metadata."""
    text_lower = str(text or "").lower()
    for brand in KNOWN_BRANDS:
        if brand in text_lower:
            return brand
    return default


def async_get_parent_device(hass: HomeAssistant, mac: str) -> DeviceEntry | None:
    """Look up parent ESPHome device in registry using the physical hardware MAC.
    
    Supports both modern async_get_devices (HA 2026+) and legacy async_get_device.
    """
    formatted = format_mac_address(mac)
    if not formatted or len(clean_mac(formatted)) < 12:
        return None

    dev_reg = dr.async_get(hass)
    conn = (CONNECTION_NETWORK_MAC, formatted)

    if hasattr(dev_reg, "async_get_devices"):
        matching = dev_reg.async_get_devices(connections={conn})
        if matching:
            return matching[0]

    if hasattr(dev_reg, "async_get_device"):
        return dev_reg.async_get_device(connections={conn})

    return None


def async_reconcile_device_attachment(
    hass: HomeAssistant,
    config_entry_id: str,
    mac: str,
) -> DeviceEntry | None:
    """Ensure all entities for this config entry attach to the primary ESPHome device,

    and purge any duplicate standalone devices created in the device registry.
    """
    parent = async_get_parent_device(hass, mac)
    if not parent:
        return None

    try:
        ent_reg = er.async_get(hass)
        dev_reg = dr.async_get(hass)

        # 1. Update all entities belonging to this config entry to point to parent
        for entity_entry in er.async_entries_for_config_entry(ent_reg, config_entry_id):
            if entity_entry.device_id != parent.id:
                ent_reg.async_update_entity(entity_entry.entity_id, device_id=parent.id)
                _LOGGER.info(
                    "Reconciled entity %s to primary OpenHVAC device %s",
                    entity_entry.entity_id,
                    parent.id,
                )

        # 2. Purge any duplicate standalone device owned by this config entry
        for dev in dr.async_entries_for_config_entry(dev_reg, config_entry_id):
            if dev.id != parent.id:
                dev_reg.async_remove_device(dev.id)
                _LOGGER.info(
                    "Purged duplicate LinkerLabs device %s in favor of unified OpenHVAC device %s",
                    dev.id,
                    parent.id,
                )

        # 3. Update primary device configuration_url and serial_number
        if hasattr(dev_reg, "async_update_device"):
            suffix = mac_suffix(mac)
            try:
                dev_reg.async_update_device(
                    parent.id,
                    configuration_url="homeassistant://navigate/openhvac",
                    serial_number=f"LL-OH10-{suffix}",
                )
            except TypeError:
                dev_reg.async_update_device(
                    parent.id,
                    configuration_url="homeassistant://navigate/openhvac",
                )
            _LOGGER.debug(
                "Set OpenHVAC configuration_url and serial_number LL-OH10-%s for device %s",
                suffix,
                parent.id,
            )
    except Exception as err:
        _LOGGER.warning("Error during device attachment reconciliation: %s", err)

    return parent


def async_get_device_area_name(hass: HomeAssistant, device: DeviceEntry | None) -> str | None:
    """Resolve the friendly area/room name for a device entry if assigned."""
    if not device or not device.area_id:
        return None

    area_reg = ar.async_get(hass)
    area = area_reg.async_get_area(device.area_id)
    return area.name if area else None


def async_get_unmanaged_openhvac_candidates(hass: HomeAssistant) -> list[OpenHVACDiscoveryCandidate]:
    """Scan adopted ESPHome entries and return OpenHVAC controllers without LinkerLabs attached."""
    esphome_entries = hass.config_entries.async_entries("esphome")
    linkerlabs_entries = hass.config_entries.async_entries(DOMAIN)

    managed_macs = {clean_mac(e.data.get(CONF_MAC, "")) for e in linkerlabs_entries}
    managed_hosts = {str(e.data.get(CONF_HOST, "")).lower() for e in linkerlabs_entries}

    candidates: list[OpenHVACDiscoveryCandidate] = []

    for entry in esphome_entries:
        title = entry.title or ""
        host = entry.data.get("host")
        if not host:
            continue

        raw_mac = entry.unique_id or ""
        cleaned = clean_mac(raw_mac)
        formatted = format_mac_address(raw_mac) if cleaned else host

        # Skip if already managed by LinkerLabs
        if (cleaned and cleaned in managed_macs) or (str(host).lower() in managed_hosts):
            continue

        combined_info = f"{title} {entry.data.get('device_name', '')} {entry.data}"
        brand = infer_brand_from_text(combined_info)

        candidates.append(
            OpenHVACDiscoveryCandidate(
                entry_id=entry.entry_id,
                title=title,
                host=host,
                mac=formatted,
                brand=brand,
                model="openhvac",
            )
        )

    return candidates
