"""Diagnostics platform for LinkerLabs Firmware Manager."""

from __future__ import annotations

from typing import Any

from homeassistant.components.diagnostics import async_redact_data
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_HOST, CONF_PASSWORD
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceEntry

from .const import CONF_MAC, DOMAIN
from .coordinator import OpenHVACCoordinator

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
    if hasattr(entry, "runtime_data") and getattr(entry, "runtime_data", None) is not None:
        coordinator: OpenHVACCoordinator = entry.runtime_data.coordinator
    else:
        hub = hass.data.get(DOMAIN)
        coordinator = hub.get_node(entry.entry_id) if hub else None

    if not coordinator:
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
            "model": coordinator.model,
            "board_revision": coordinator.board_rev,
            "active_partition": coordinator.active_slot,
            "clean_mac": f"**REDACTED**{coordinator.clean_mac[-4:]}" if coordinator.clean_mac else "unknown",
        },
        "firmware": {
            "installed_version": coordinator.installed_version,
            "current_brand": coordinator.brand,
            "target_version": coordinator.target_firmware_version,
            "target_brand": coordinator.target_brand,
        },
        "catalog": {
            "available_releases": coordinator.available_releases,
            "available_brands": coordinator.available_brands,
            "last_github_check": (
                coordinator._last_github_check.isoformat()
                if getattr(coordinator, "_last_github_check", None)
                else None
            ),
        },
        "supervisor_state": {
            "ota_in_progress": coordinator.ota_in_progress,
            "ota_progress_percentage": coordinator.ota_progress_percentage,
            "status_message": coordinator.status_message,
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
