"""Helper utilities for LinkerLabs OpenHVAC integration."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant import config_entries
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import (
    area_registry as ar,
    device_registry as dr,
    entity_registry as er,
)
from homeassistant.helpers.device_registry import (
    CONNECTION_NETWORK_MAC,
    DeviceEntry,
    EVENT_DEVICE_REGISTRY_UPDATED,
    format_mac,
)

from ..const import (
    CONF_HOST,
    CONF_MAC,
    DEFAULT_BRAND,
    DEFAULT_MAC_SUFFIX_LEN,
    DEFAULT_OTA_PORT,
    DOMAIN,
    ESPHOME_DOMAIN,
    SKU_PREFIX,
    URL_PANEL_NAVIGATE,
)
from .models import LinkerLabsConfigData, OpenHVACDiscoveryCandidate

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


def mac_suffix(raw: str, length: int = DEFAULT_MAC_SUFFIX_LEN) -> str:
    """Return uppercase trailing alphanumeric characters of a MAC address."""
    cleaned = clean_mac(raw)
    if len(cleaned) >= length:
        return cleaned[-length:].upper()
    return cleaned.upper() if cleaned else "DEV"


def infer_brand_from_text(text: str, default: str = DEFAULT_BRAND) -> str:
    """Deduce HVAC communication protocol/brand from device title, model, or metadata."""
    text_lower = str(text or "").lower()
    for brand in KNOWN_BRANDS:
        if brand in text_lower:
            return brand
    if "openhvac-" in text_lower:
        part = text_lower.split("openhvac-")[1].split(" ")[0].split("-")[0].strip()
        if part:
            return part
    return default


def async_get_parent_device(hass: HomeAssistant, mac: str) -> DeviceEntry | None:
    """Look up parent ESPHome device in registry using the physical hardware MAC."""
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
                    configuration_url=URL_PANEL_NAVIGATE,
                    serial_number=f"{SKU_PREFIX}{suffix}",
                )
            except TypeError:
                dev_reg.async_update_device(
                    parent.id,
                    configuration_url=URL_PANEL_NAVIGATE,
                )
            _LOGGER.debug(
                "Set OpenHVAC configuration_url and serial_number %s%s for device %s",
                SKU_PREFIX,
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


def is_flow_in_progress_or_configured(
    hass: HomeAssistant,
    mac: str,
    host: str | None = None,
) -> bool:
    """Check if a config flow is already active or an entry is configured for this MAC/host.

    Prevents race conditions and duplicate discovery cards during device adoption.
    """
    target_clean_mac = clean_mac(mac)
    target_host = (host or "").strip().lower()

    # 1. Check existing configured LinkerLabs entries
    for entry in hass.config_entries.async_entries(DOMAIN):
        entry_mac = clean_mac(entry.data.get(CONF_MAC, ""))
        entry_host = str(entry.data.get(CONF_HOST, "")).strip().lower()
        if target_clean_mac and entry_mac == target_clean_mac:
            return True
        if target_host and entry_host == target_host:
            return True

    # 2. Check in-flight config flows for DOMAIN
    for flow in hass.config_entries.flow.async_progress_by_handler(DOMAIN):
        flow_context = flow.get("context", {})
        flow_uid = flow_context.get("unique_id") or ""
        if flow_uid and clean_mac(flow_uid) == target_clean_mac:
            return True

        flow_data = flow.get("data", {})
        flow_data_mac = flow_data.get(CONF_MAC) or flow_data.get("mac")
        if flow_data_mac and clean_mac(str(flow_data_mac)) == target_clean_mac:
            return True

        # Fallback check against title placeholder suffix
        title_placeholders = flow_context.get("title_placeholders", {})
        suffix = title_placeholders.get("name", "")
        if target_clean_mac and len(target_clean_mac) >= 4:
            if target_clean_mac[-4:].upper() in suffix:
                return True

    return False


def async_inspect_and_trigger_companion_discovery(
    hass: HomeAssistant,
    device: DeviceEntry,
) -> bool:
    """Inspect DeviceEntry and trigger companion discovery if an OpenHVAC device is adopted.

    Returns True if a discovery flow was initiated.
    """
    # 1. Confirm device was created/adopted by the core ESPHome integration
    if not any(domain == ESPHOME_DOMAIN for domain, _ in device.identifiers):
        return False

    # 2. Extract hardware MAC connection
    mac = next(
        (val for conn_type, val in device.connections if conn_type == CONNECTION_NETWORK_MAC),
        None,
    )
    if not mac:
        return False
    formatted_mac = format_mac_address(mac)

    # 3. Resolve associated ESPHome config entry for IP and metadata
    esphome_entry = next(
        (
            entry for entry_id in device.config_entries
            if (entry := hass.config_entries.async_get_entry(entry_id))
            and entry.domain == ESPHOME_DOMAIN
        ),
        None,
    )

    # 4. Strict hardware signature check
    if not is_openhvac_device_or_entry(device=device, entry=esphome_entry):
        return False

    host = str(esphome_entry.data.get("host", "")) if esphome_entry else ""

    # 5. Prevent duplicate flows or triggering for already managed nodes
    if is_flow_in_progress_or_configured(hass, formatted_mac, host):
        return False

    combined_info = f"{device.name or ''} {device.model or ''}"
    if esphome_entry:
        combined_info += f" {esphome_entry.title or ''} {esphome_entry.data.get('device_name', '')}"
    brand = infer_brand_from_text(combined_info)

    config_data = LinkerLabsConfigData(
        host=host,
        mac=formatted_mac,
        brand=brand,
    )

    _LOGGER.info(
        "Detected adopted ESPHome OpenHVAC device at %s (%s); initiating LinkerLabs companion discovery",
        host,
        formatted_mac,
    )
    hass.async_create_task(
        hass.config_entries.flow.async_init(
            DOMAIN,
            context={
                "source": config_entries.SOURCE_INTEGRATION_DISCOVERY,
                "unique_id": formatted_mac,
            },
            data=config_data.to_dict(),
        )
    )
    return True


def async_setup_companion_watcher(hass: HomeAssistant) -> None:
    """Register live listener and startup scan for ESPHome OpenHVAC device adoption."""
    dev_reg = dr.async_get(hass)

    @callback
    def _on_device_registry_updated(event: Any) -> None:
        if getattr(event, "data", {}).get("action") not in ("create", "update"):
            return
        device_id = getattr(event, "data", {}).get("device_id")
        if device_id and (device := dev_reg.async_get(device_id)):
            async_inspect_and_trigger_companion_discovery(hass, device)

    hass.bus.async_listen(EVENT_DEVICE_REGISTRY_UPDATED, _on_device_registry_updated)

    async def _async_scan_existing_devices() -> None:
        for device in list(dev_reg.devices.values()):
            async_inspect_and_trigger_companion_discovery(hass, device)

    hass.async_create_task(_async_scan_existing_devices())


def async_get_unmanaged_openhvac_candidates(hass: HomeAssistant) -> list[OpenHVACDiscoveryCandidate]:
    """Scan adopted ESPHome entries and return OpenHVAC controllers without LinkerLabs attached."""
    esphome_entries = hass.config_entries.async_entries(ESPHOME_DOMAIN)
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

        # Look up corresponding device entry if present in device registry
        device = async_get_parent_device(hass, formatted) if cleaned else None

        # STRICT GATE: Only consider device if it matches OpenHVAC hardware signature
        if not is_openhvac_device_or_entry(device=device, entry=entry):
            continue

        combined_info = f"{title} {entry.data.get('device_name', '')} {entry.data}"
        if device:
            combined_info += f" {device.name or ''} {device.model or ''}"
        brand = infer_brand_from_text(combined_info)

        candidates.append(
            OpenHVACDiscoveryCandidate(
                entry_id=entry.entry_id,
                title=title,
                host=host,
                mac=formatted,
                brand=brand,
            )
        )

    return candidates
