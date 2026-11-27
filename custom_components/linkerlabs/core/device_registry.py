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
import re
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
    SKU_PREFIX,
    URL_PANEL_NAVIGATE,
)
from .mac import (
    KNOWN_BRANDS,
    clean_mac,
    format_mac_address,
    format_openhvac_device_name,
    format_openhvac_serial,
    infer_brand_from_text,
    mac_suffix,
)

_LOGGER = logging.getLogger(__name__)


def get_device_config_entry_ids(device: DeviceEntry | Any) -> set[str]:
    """Extract set of config entry IDs associated with a device across HA Core versions."""
    if not device:
        return set()
    cfg_id = getattr(device, "config_entry_id", None)
    if isinstance(cfg_id, str):
        return {cfg_id}
    primary = getattr(device, "primary_config_entry", None)
    if isinstance(primary, str):
        return {primary}
    entries = getattr(device, "config_entries", None)
    if isinstance(entries, (set, list, tuple)):
        return set(entries)
    return set()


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

    devices: list[DeviceEntry] = []
    # 1. Prefer modern HA Core async_get_devices (cross-entry lookup)
    if hasattr(dev_reg, "async_get_devices"):
        try:
            matching = dev_reg.async_get_devices(connections={conn})
            if matching:
                devices.extend(matching)
        except (TypeError, ValueError):
            pass

    # 2. Fallback for older Home Assistant versions (< 2026.x without async_get_devices)
    if not devices and hasattr(dev_reg, "async_get_device"):
        try:
            single = dev_reg.async_get_device(connections={conn})
            if single:
                devices.append(single)
        except (TypeError, ValueError):
            pass

    # Strictly require that the parent device has an adopted ESPHome config entry
    for dev in devices:
        entry_ids = get_device_config_entry_ids(dev)
        for entry_id in entry_ids:
            if entry_id and (entry := hass.config_entries.async_get_entry(entry_id)):
                if entry.domain == ESPHOME_DOMAIN:
                    return dev

    return None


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

            # 3. Canonicalize friendly device branding on ESPHome parent (e.g. 'Mitsubishi - OpenHVAC')
            async_canonicalize_openhvac_device_name(hass, parent, mac, config_entry_id)
    except Exception as err:
        _LOGGER.warning("Error during device attachment reconciliation: %s", err)

    return parent


def async_canonicalize_openhvac_device_name(
    hass: HomeAssistant,
    parent: DeviceEntry,
    mac: str,
    config_entry_id: str | None = None,
) -> str:
    """Canonicalize raw ESPHome compiler hostname into professional product branding (e.g. 'Mitsubishi - OpenHVAC').

    Strictly preserves user-defined names (name_by_user). Only upgrades default compiler names
    such as 'openhvac-974b30' or unbranded hostnames into authoritative commercial device names.
    """
    # 1. Resolve authoritative brand from config entry, node, or text inference
    brand: str | None = None
    if config_entry_id:
        ll_entry = hass.config_entries.async_get_entry(config_entry_id)
        if ll_entry and isinstance(ll_entry.data, dict):
            cfg_brand = ll_entry.data.get("brand")
            if cfg_brand and str(cfg_brand).lower() in KNOWN_BRANDS:
                brand = str(cfg_brand).lower()

    if not brand:
        hub = hass.data.get(DOMAIN)
        if hub and hasattr(hub, "get_node"):
            node = hub.get_node(mac)
            if node and getattr(node, "brand", None) and node.brand.lower() in KNOWN_BRANDS:
                brand = node.brand.lower()

    if not brand:
        brand = infer_brand_from_text(parent.name or "", default=None)

    if not brand and parent:
        try:
            ent_reg = er.async_get(hass)
            for entry in er.async_entries_for_device(ent_reg, parent.id):
                entity_text = f"{entry.entity_id} {entry.original_name or ''} {entry.name or ''}"
                inferred = infer_brand_from_text(entity_text, default=None)
                if inferred:
                    brand = inferred
                    break
        except Exception as err:  # noqa: BLE001 - brand inference is a best-effort hint
            _LOGGER.debug("Brand inference from parent entities failed: %s", err)

    clean_name = format_openhvac_device_name(brand)
    dev_reg = dr.async_get(hass)

    # 2. Update default name if unset, raw hostname, MAC suffix polluted, or corrupted MAC brand,
    # while strictly preserving user customizations (name_by_user)
    if not getattr(parent, "name_by_user", None):
        current_name = parent.name or ""
        if (
            not current_name
            or current_name.lower().startswith("openhvac")
            or re.search(r"[\s_-]+[0-9a-fA-F]{5,6}$", current_name)
            or re.match(r"^[0-9a-fA-F]{5,6}\s*-\s*openhvac", current_name, re.I)
        ):
            update_kwargs: dict[str, Any] = {
                "name": clean_name,
                "configuration_url": URL_PANEL_NAVIGATE,
                "serial_number": format_openhvac_serial(mac),
            }
            try:
                dev_reg.async_update_device(parent.id, **update_kwargs)
            except TypeError:
                update_kwargs.pop("serial_number", None)
                dev_reg.async_update_device(parent.id, **update_kwargs)

            _LOGGER.info(
                "Canonicalized OpenHVAC device name to '%s' for device %s",
                clean_name,
                parent.id,
            )

    # 3. Synchronize companion ESPHome config entry title if needed
    for entry_id in get_device_config_entry_ids(parent):
        if entry := hass.config_entries.async_get_entry(entry_id):
            if entry.domain == ESPHOME_DOMAIN and not getattr(parent, "name_by_user", None):
                entry_title = entry.title or ""
                if (
                    entry_title.lower().startswith("openhvac")
                    or re.search(r"[\s_-]+[0-9a-fA-F]{5,6}$", entry_title)
                    or re.match(r"^[0-9a-fA-F]{5,6}\s*-\s*openhvac", entry_title, re.I)
                ):
                    hass.config_entries.async_update_entry(entry, title=clean_name)
                    _LOGGER.info("Synchronized ESPHome companion entry title to '%s'", clean_name)

    return clean_name


def async_get_device_area_name(hass: HomeAssistant, device: DeviceEntry | None) -> str | None:
    """Resolve the friendly area/room name for a device entry if assigned."""
    if not device or not device.area_id:
        return None

    area_reg = ar.async_get(hass)
    area = area_reg.async_get_area(device.area_id)
    return area.name if area else None


def _has_openhvac_signature(*texts: Any) -> bool:
    """Return True if any candidate string matches an OpenHVAC hardware signature."""
    tokens = ("openhvac", "linkerlabs", "linker labs")
    for t in texts:
        if isinstance(t, str) and any(tok in t.lower() for tok in tokens):
            return True
    return False


def is_openhvac_device_or_entry(
    device: DeviceEntry | None = None,
    entry: ConfigEntry | None = None,
) -> bool:
    """Return True if the DeviceEntry or ConfigEntry matches an OpenHVAC hardware signature.

    Filters out generic ESPHome devices (e.g. smart plugs, ambient sensors) so only
    authentic OpenHVAC controllers trigger companion discovery and fleet management.
    """
    if device is not None:
        if _has_openhvac_signature(
            getattr(device, "manufacturer", None),
            getattr(device, "model", None),
            getattr(device, "name_by_user", None),
            getattr(device, "name", None),
        ):
            return True

    if entry is not None:
        data = entry.data if hasattr(entry, "data") and isinstance(entry.data, dict) else {}
        if _has_openhvac_signature(
            getattr(entry, "title", None),
            data.get("device_name"),
            data.get("project_name"),
            str(data),
        ):
            return True

    return False
