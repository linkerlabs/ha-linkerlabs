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

from ..const import DEFAULT_BRAND, DOMAIN, ESPHOME_DOMAIN, SKU_PREFIX, URL_PANEL_NAVIGATE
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
    entries = getattr(device, "config_entries", None)
    if isinstance(entries, (set, list, tuple)):
        return set(entries)
    primary = getattr(device, "primary_config_entry", None)
    return {primary} if primary else set()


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
    """Ensure all entities for this config entry attach to the primary ESPHome device,
    and purge any duplicate standalone devices created in the device registry.
    """
    parent = async_get_parent_device(hass, mac)
    if not parent:
        return None

    try:
        ent_reg = er.async_get(hass)
        dev_reg = dr.async_get(hass)

        # 1. Update all entities belonging to this config entry to point to parent,
        # and purge any obsolete legacy select or update entities
        for entity_entry in er.async_entries_for_config_entry(ent_reg, config_entry_id):
            if entity_entry.domain in ("select", "update"):
                if hasattr(ent_reg, "async_remove"):
                    ent_reg.async_remove(entity_entry.entity_id)
                elif hasattr(ent_reg, "async_remove_entity"):
                    ent_reg.async_remove_entity(entity_entry.entity_id)
                _LOGGER.info(
                    "Purged obsolete %s entity %s from device card",
                    entity_entry.domain,
                    entity_entry.entity_id,
                )
                continue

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

        # 3. Resolve authoritative brand and canonicalize Device Name, configuration_url, and serial_number
        suffix = mac_suffix(mac)

        # 3a. Resolve brand authoritatively from config entry, node inventory, or metadata
        brand: str | None = None
        if ll_entry := hass.config_entries.async_get_entry(config_entry_id):
            cfg_brand = ll_entry.data.get("brand") if isinstance(ll_entry.data, dict) else None
            if cfg_brand and cfg_brand.lower() in KNOWN_BRANDS:
                brand = cfg_brand.lower()

        if not brand:
            hub = hass.data.get(DOMAIN)
            if hub and hasattr(hub, "get_node"):
                node = hub.get_node(mac)
                if node and getattr(node, "brand", None) and node.brand.lower() in KNOWN_BRANDS:
                    brand = node.brand.lower()

        if not brand:
            brand = infer_brand_from_text(parent.name or "", default=DEFAULT_BRAND)

        clean_name = format_openhvac_device_name(brand)

        if hasattr(dev_reg, "async_update_device"):
            update_kwargs: dict[str, Any] = {
                "configuration_url": URL_PANEL_NAVIGATE,
                "serial_number": format_openhvac_serial(mac),
            }

            # Update default name if unset, raw hostname, MAC suffix polluted, or corrupted MAC brand,
            # while strictly preserving user customizations (name_by_user)
            if not getattr(parent, "name_by_user", None):
                current_name = parent.name or ""
                if (
                    not current_name
                    or current_name.lower().startswith("openhvac")
                    or re.search(r"[\s_-]+[0-9a-fA-F]{5,6}$", current_name)
                    or re.match(r"^[0-9a-fA-F]{5,6}\s*-\s*openhvac", current_name, re.I)
                ):
                    update_kwargs["name"] = clean_name

            try:
                dev_reg.async_update_device(parent.id, **update_kwargs)
            except TypeError:
                update_kwargs.pop("serial_number", None)
                dev_reg.async_update_device(parent.id, **update_kwargs)

            _LOGGER.debug(
                "Set OpenHVAC configuration_url, name, and serial_number %s%s for device %s",
                SKU_PREFIX,
                suffix,
                parent.id,
            )

        # 4. Synchronize companion ESPHome config entry title if needed
        for entry_id in getattr(parent, "config_entries", ()):
            if entry := hass.config_entries.async_get_entry(entry_id):
                if entry.domain == ESPHOME_DOMAIN and not getattr(parent, "name_by_user", None):
                    entry_title = entry.title or ""
                    if (
                        entry_title.lower().startswith("openhvac")
                        or re.search(r"[\s_-]+[0-9a-fA-F]{5,6}$", entry_title)
                        or re.match(r"^[0-9a-fA-F]{5,6}\s*-\s*openhvac", entry_title, re.I)
                    ):
                        hass.config_entries.async_update_entry(entry, title=clean_name)
                        _LOGGER.info("Synchronized ESPHome companion entry title to %s", clean_name)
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
