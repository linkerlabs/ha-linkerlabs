"""Serialization helpers for OpenHVAC node controllers and WebSocket payloads."""

from __future__ import annotations

import logging
import re
from typing import TYPE_CHECKING, Any

import homeassistant.util.dt as dt_util
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er

from ..net.github_client import normalize_version
from .esphome_key import esphome_noise_psk
from .esphome_reauth import esphome_key_problem
from .helpers import (
    async_get_device_area_name,
    async_get_parent_device,
    format_openhvac_device_name,
    format_openhvac_serial,
    mac_suffix,
)
from .node_health import HealthInputs, TrackState, UpdateInfo, resolve_health

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)


def format_ha_timestamp(iso_str: str | None) -> str | None:
    """Format an ISO timestamp into a human-friendly string in Home Assistant's local timezone."""
    if not iso_str:
        return None
    try:
        dt = dt_util.parse_datetime(iso_str)
        if not dt:
            return iso_str
        local_dt = dt_util.as_local(dt)
        now_local = dt_util.now()
        time_part = local_dt.strftime("%H:%M:%S")
        if local_dt.date() == now_local.date():
            return f"Today at {time_part}"
        if (now_local.date() - local_dt.date()).days == 1:
            return f"Yesterday at {time_part}"
        return local_dt.strftime("%b %d, %H:%M")
    except Exception:
        return iso_str


def extract_device_friendly_name(parent: Any, default_clean: str) -> str:
    """Extract a clean, user-friendly name from the parent device entry."""
    if not parent:
        return default_clean

    if getattr(parent, "name_by_user", None):
        return parent.name_by_user

    if parent.name and isinstance(parent.name, str):
        cleaned_parent = re.sub(r"[\s_-]+[0-9a-fA-F]{5,6}$", "", parent.name).strip()
        # If parent.name is empty or an unbranded generic compiler placeholder, yield to default_clean
        if (
            not cleaned_parent
            or cleaned_parent.lower() in ("openhvac", "linkerlabs", "linkerlabs openhvac")
            or re.match(r"^[0-9a-fA-F]{5,6}\s*-\s*openhvac", parent.name, re.I)
        ):
            return default_clean
        return cleaned_parent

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
    advanced_telemetry = node.effective_telemetry or node.last_telemetry_snapshot or {}

    update_info: UpdateInfo | None = getattr(node, "update_info", None)
    track_state: TrackState | None = getattr(node, "track_state", None)
    health, health_reasons = resolve_health(
        HealthInputs(
            is_online=bool(node.is_online),
            ota_in_progress=bool(node.ota_in_progress),
            ota_state=node.ota_state.value,
            action_in_progress=bool(node.action_in_progress)
            or bool(getattr(getattr(node, "recipe", None), "in_progress", False)),
            brand=node.brand,
            has_rollback_alert=bool(getattr(node, "has_rollback_alert", False)),
            rollback_alert=dict(getattr(node, "rollback_alert", {}) or {}),
            telemetry=dict(advanced_telemetry),
            update_available=bool(update_info and update_info.available),
            trial_active=bool(node.trial_active),
            identity_read=bool(node.telemetry.baseline_read),
            key_problem=esphome_key_problem(node.hass, node.mac),
            securing=getattr(getattr(node, "securing", None), "active", False) is True,
        )
    )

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
        "diag_port": getattr(node, "diag_port", 8888),
        # Only whether the ESPHome entry holds a key, never the key (`esphome_key.py`)
        "has_security_key": esphome_noise_psk(node.hass, node.mac) is not None,
        "api_port": getattr(node, "api_port", 6053),
        "model": node.model.upper() if node.model else None,
        "board_rev": f"Rev {node.board_rev}" if node.board_rev else None,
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
        "last_seen_formatted": format_ha_timestamp(node.last_seen),
        "last_seen_time": (
            dt_util.as_local(dt_util.parse_datetime(node.last_seen)).strftime("%H:%M:%S")
            if node.last_seen and dt_util.parse_datetime(node.last_seen)
            else None
        ),
        "ota_in_progress": node.ota_in_progress,
        "ota_state": node.ota_state.value,
        "ota_progress": node.ota_progress_percentage,
        "action_in_progress": node.action_in_progress,
        "action_state": node.action_state.value,
        "action_progress": getattr(node, "action_progress_percentage", 0.0),
        "status_message": node.status_message,
        "flash_status": node.ota.trial.flash_status.value if node.ota.trial.flash_status else None,
        "trial_active": bool(node.trial_active),
        "trial_remaining_s": node.ota.trial.trial_remaining_s,
        "trial_extended": node.ota.trial.extended,
        "wifi_gate": node.ota.trial.wifi_gate,
        "fail_reason": node.ota.trial.fail_reason,
        "bus_status": advanced_telemetry.get("bus_status"),
        "channel": advanced_telemetry.get("channel") or getattr(node, "channel", None),
        "official_build": advanced_telemetry.get("official_build"),
        "power_status": advanced_telemetry.get("power_status"),
        "identity_status": advanced_telemetry.get("identity_status"),
        "is_verbose_debug": node.is_verbose_debug,
        "diagnostics": diagnostics,
        "advanced_telemetry": advanced_telemetry,
        "custom_notes": node.custom_notes,
        "indoor_model": node.indoor_model,
        "outdoor_model": node.outdoor_model,
        "location_tag": node.location_tag,
        "rollback_alert": getattr(node, "rollback_alert", {}),
        "has_rollback_alert": getattr(node, "has_rollback_alert", False),
        # --- Authoritative UI contract (rendered verbatim by the panel) ---
        "health": health.value,
        "health_reasons": [r.as_dict() for r in health_reasons],
        "track": getattr(node, "effective_release_channel", None),
        "track_override": getattr(node, "release_channel_override", None),
        "track_state": track_state.value if track_state is not None else None,
        "update": update_info.as_dict() if update_info is not None else None,
        "ac_response": getattr(node, "ac_response", None),
        "recipe": _serialize_recipe(node),
        "setup": node.setup.as_dict(),
        # Other OTA slot + last firmware change (None until the board reports `history`)
        "previous_firmware": prev.as_dict(node.brand) if (prev := node.previous_firmware) else None,
        # Latest failure per process ({} when none): see failures.py
        "failures": node.failures.as_dict(),
    }


def _serialize_recipe(node: Any) -> dict[str, Any] | None:
    """HVAC connection recipe block (None for nodes without a recipe engine)."""
    engine = getattr(node, "recipe", None)
    as_dict = getattr(engine, "as_dict", None)
    return as_dict() if callable(as_dict) else None
