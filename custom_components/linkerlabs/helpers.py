"""Helper utilities for LinkerLabs OpenHVAC integration."""

from __future__ import annotations

import logging
from typing import TYPE_CHECKING, Any

try:
    from homeassistant.core import HomeAssistant
    from homeassistant.helpers import area_registry as ar, device_registry as dr
    from homeassistant.helpers.device_registry import (
        CONNECTION_NETWORK_MAC,
        DeviceEntry,
        format_mac,
    )
except ImportError:
    HomeAssistant = Any  # type: ignore
    DeviceEntry = Any  # type: ignore
    CONNECTION_NETWORK_MAC = "mac"
    ar = None  # type: ignore
    dr = None  # type: ignore

    def format_mac(val: str) -> str:  # type: ignore
        return val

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
