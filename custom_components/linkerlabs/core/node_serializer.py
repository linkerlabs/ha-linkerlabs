"""Serialization helpers for OpenHVAC node controllers and WebSocket payloads."""

from __future__ import annotations

import logging
import re
from typing import TYPE_CHECKING, Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
import homeassistant.util.dt as dt_util

from ..net.github_client import normalize_version
from .helpers import (
    async_get_device_area_name,
    async_get_parent_device,
    format_openhvac_device_name,
    format_openhvac_serial,
    mac_suffix,
)

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)


def extract_device_friendly_name(parent: Any, default_clean: str) -> str:
    """Extract a clean, user-friendly name from the parent device entry."""
    if not parent:
        return default_clean

    if getattr(parent, "name_by_user", None):
        return parent.name_by_user

    if parent.name and isinstance(parent.name, str):
        if re.match(r"^[0-9a-fA-F]{5,6}\s*-\s*openhvac", parent.name, re.I):
            return default_clean
        return (
            re.sub(r"[\s_-]+[0-9a-fA-F]{5,6}$", "", parent.name).strip()
            or default_clean
        )

    return default_clean


def collect_node_diagnostics(
    hass: HomeAssistant, parent: Any, mac: str
) -> dict[str, Any]:
    """Collect diagnostic entity states for the parent device."""
    diagnostics: dict[str, Any] = {}
    if not parent:
        return diagnostics

    try:
        ent_reg = er.async_get(hass)
        for entry in er.async_entries_for_device(ent_reg, parent.id):
            state_obj = hass.states.get(entry.entity_id)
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
        _LOGGER.debug("Could not collect device diagnostics for %s: %s", mac, err)

    return diagnostics


def serialize_fleet_node(node: OpenHVACNodeController) -> dict[str, Any]:
    """Serialize an OpenHVACNodeController into a dictionary representation for WebSocket clients."""
    parent = async_get_parent_device(node.hass, node.mac)
    area_name = async_get_device_area_name(node.hass, parent) if parent else None
    suffix = mac_suffix(node.mac)
    serial_number = format_openhvac_serial(node.mac)
    default_clean = format_openhvac_device_name(node.brand)
    friendly_name = extract_device_friendly_name(parent, default_clean)

    is_online = node.is_online
    if is_online and not node.last_seen:
        node.last_seen = dt_util.utcnow().isoformat()

    diagnostics = collect_node_diagnostics(node.hass, parent, node.mac)
    advanced_telemetry = dict(node.advanced_telemetry or node.last_telemetry_snapshot or {})
    if "internal_temp_c" not in advanced_telemetry:
        for diag in diagnostics.values():
            eid = diag.get("entity_id", "")
            name = diag.get("name", "").lower()
            if (
                "internal_temp" in eid
                or "die_temp" in eid
                or "internal temp" in name
                or (diag.get("device_class") == "temperature" and "internal" in name)
            ) and diag.get("state") not in (None, "unavailable", "unknown", "nan"):
                try:
                    advanced_telemetry["internal_temp_c"] = round(float(diag["state"]), 1)
                    break
                except (ValueError, TypeError):
                    pass

    return {
        "entry_id": node.entry_id,
        "node_id": node.node_id,
        "name": friendly_name,
        "area": area_name,
        "mac": node.formatted_mac,
        "clean_mac": node.clean_mac,
        "mac_suffix": suffix,
        "serial_number": serial_number,
        "host": node.host,
        "ota_port": node.ota_port,
        "model": node.model.upper(),
        "board_rev": f"Rev {node.board_rev}",
        "brand": node.brand,
        "target_brand": node.target_brand,
        "installed_version": normalize_version(node.installed_version),
        "latest_version": getattr(node, "latest_version", node.installed_version),
        "latest_stable_version": getattr(node, "latest_stable_version", None),
        "latest_release_info": getattr(node, "latest_release_info", None),
        "active_slot": node.active_slot,
        "available_brands": node.available_brands,
        "available_brand_descriptors": node.available_brand_descriptors,
        "available_versions": node.available_releases,
        "brand_available_versions": getattr(node, "brand_available_versions", {}),
        "is_online": node.is_online,
        "presence_state": node.presence_state.value,
        "telemetry_state": node.telemetry_state.value,
        "is_focused": node.is_focused,
        "effective_interval_s": node.effective_interval_s,
        "last_seen": node.last_seen,
        "ota_in_progress": node.ota_in_progress,
        "ota_state": node.ota_state.value,
        "ota_progress": node.ota_progress_percentage,
        "action_in_progress": node.action_in_progress,
        "action_state": node.action_state.value,
        "status_message": node.status_message,
        "flash_status": (node.advanced_telemetry or {}).get("flash_status", "verified"),
        "fail_reason": (node.advanced_telemetry or {}).get("fail_reason", "none"),
        "bus_status": (node.advanced_telemetry or {}).get("bus_status", "synced"),
        "power_status": (node.advanced_telemetry or {}).get("power_status", "nominal"),
        "identity_status": (node.advanced_telemetry or {}).get("identity_status", "genuine_calibrated"),
        "is_verbose_debug": node.is_verbose_debug,
        "diagnostics": diagnostics,
        "advanced_telemetry": advanced_telemetry,
        "custom_notes": node.custom_notes,
        "indoor_model": node.indoor_model,
        "outdoor_model": node.outdoor_model,
        "location_tag": node.location_tag,
        "rollback_alert": getattr(node, "rollback_alert", {}),
    }
