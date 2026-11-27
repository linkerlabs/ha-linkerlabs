"""Diagnostics platform for LinkerLabs Firmware Manager."""

from __future__ import annotations

from typing import Any

from homeassistant.components.diagnostics import async_redact_data
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_HOST, CONF_PASSWORD
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceEntry

from .const import CONF_MAC, DOMAIN
from .core.node import OpenHVACNodeController
from .core.helpers import async_get_entry_node

TO_REDACT = {
    CONF_PASSWORD,
    CONF_HOST,
    CONF_MAC,
    "serial_number",
    "mac_address",
    "ip_address",
}


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant, entry: ConfigEntry
) -> dict[str, Any]:
    """Return diagnostic snapshot for a LinkerLabs config entry."""
    node: OpenHVACNodeController | None = async_get_entry_node(entry)
    if not node:
        return {}

    diag_data: dict[str, Any] = {
        "entry": {
            "entry_id": entry.entry_id,
            "version": entry.version,
            "domain": entry.domain,
            "title": entry.title,
            "data": async_redact_data(dict(entry.data), TO_REDACT),
            "options": async_redact_data(dict(entry.options), TO_REDACT),
        },
        "hardware": {
            "model": node.model,
            "board_revision": node.board_rev,
            "active_partition": node.active_slot,
            "clean_mac": f"**REDACTED**{node.clean_mac[-4:]}" if node.clean_mac else "unknown",
        },
        "firmware": {
            "installed_version": node.installed_version,
            "current_brand": node.brand,
            "target_version": node.target_firmware_version,
            "target_brand": node.target_brand,
        },
        "catalog": {
            "available_releases": node.available_releases,
            "available_brands": node.available_brands,
        },
        "supervisor_state": {
            "ota_in_progress": node.ota_in_progress,
            "ota_progress_percentage": node.ota_progress_percentage,
            "status_message": node.status_message,
        },
    }

    return diag_data


async def async_get_device_diagnostics(
    hass: HomeAssistant, entry: ConfigEntry, device: DeviceEntry
) -> dict[str, Any]:
    """Return diagnostics for a specific LinkerLabs hardware device."""
    entry_diagnostics = await async_get_config_entry_diagnostics(hass, entry)

    entry_diagnostics["device_registry"] = {
        "id": device.id,
        "name": device.name,
        "model": device.model,
        "manufacturer": device.manufacturer,
        "sw_version": device.sw_version,
        "hw_version": device.hw_version,
        "via_device_id": device.via_device_id,
        "identifiers": [list(ident) for ident in device.identifiers],
    }

    return entry_diagnostics
