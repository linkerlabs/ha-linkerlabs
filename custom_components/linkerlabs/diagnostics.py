"""Diagnostics platform for LinkerLabs Companion."""

from __future__ import annotations

from typing import Any

from homeassistant.components.diagnostics import async_redact_data
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceEntry

from .const import DOMAIN
from .core.adoption import async_list_candidates
from .core.helpers import async_get_entry_node
from .core.models import is_hub_entry
from .core.node import OpenHVACNodeController
from .support.redaction import HA_DIAGNOSTICS_REDACT_KEYS, REDACTED

# One policy for everything that leaves the machine: `support/redaction.py`.
TO_REDACT = HA_DIAGNOSTICS_REDACT_KEYS


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant, entry: ConfigEntry
) -> dict[str, Any]:
    """Return diagnostic snapshot for a LinkerLabs config entry."""
    if is_hub_entry(entry):
        return _companion_diagnostics(hass)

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
        # Typed codes only: the failure's technical `detail` can carry addresses.
        "failures": {
            process: {k: v for k, v in failure.items() if k != "detail"}
            for process, failure in node.failures.as_dict().items()
        },
        # What the integration did, newest last (see core/activity.py): no payloads, no addresses.
        "activity": node.activity.entries(),
        "restarts": node.restarts.snapshot(),
    }

    return diag_data


def _companion_diagnostics(hass: HomeAssistant) -> dict[str, Any]:
    """Snapshot of the device-less companion: what was discovered and what adding it did."""
    hub = hass.data.get(DOMAIN)
    candidates = async_list_candidates(hass)
    return {
        "companion": True,
        "managed_nodes": len(hub.nodes) if hub else 0,
        "candidates": {
            stage: sum(1 for c in candidates if c.stage.value == stage)
            for stage in sorted({c.stage.value for c in candidates})
        },
        "activity": hub.activity.entries() if hub else [],
    }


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
        # The domain only: our identifier values are the MAC.
        "identifiers": [[ident[0], REDACTED] for ident in device.identifiers],
    }

    return entry_diagnostics
