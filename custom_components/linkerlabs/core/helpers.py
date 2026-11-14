"""Helper utilities and domain facade for LinkerLabs OpenHVAC.

This module serves as a backward-compatible facade re-exporting:
- MAC address and brand inference tools (from .mac)
- Device Registry and reconciliation helpers (from .device_registry)
- Discovery FSM helpers and candidate inspection (from .discovery_fsm)
- Configuration models (from .models)
"""

from __future__ import annotations

from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from homeassistant.core import HomeAssistant
    from homeassistant.helpers.device_registry import DeviceEntry

# Re-export Device Registry and reconciliation domain
from .device_registry import (
    ar,
    async_get_device_area_name,
    async_get_parent_device,
    dr,
    er,
    is_openhvac_device_or_entry,
)
from .device_registry import (
    async_reconcile_device_attachment as _core_reconcile,
)

def async_reconcile_device_attachment(
    hass: HomeAssistant,
    config_entry_id: str,
    mac: str,
) -> DeviceEntry | None:
    """Ensure all entities for this config entry attach to the primary ESPHome device,
    and purge any duplicate standalone devices created in the device registry.
    """
    import sys
    from . import device_registry

    helpers_mod = sys.modules.get("custom_components.linkerlabs.core.helpers")

    orig_parent = getattr(device_registry, "async_get_parent_device")
    orig_er = getattr(device_registry, "er")
    orig_dr = getattr(device_registry, "dr")

    patched_parent = getattr(helpers_mod, "async_get_parent_device", orig_parent)
    patched_er = getattr(helpers_mod, "er", orig_er)
    patched_dr = getattr(helpers_mod, "dr", orig_dr)

    try:
        device_registry.async_get_parent_device = patched_parent
        device_registry.er = patched_er
        device_registry.dr = patched_dr
        return _core_reconcile(hass, config_entry_id, mac)
    finally:
        device_registry.async_get_parent_device = orig_parent
        device_registry.er = orig_er
        device_registry.dr = orig_dr


# Re-export Discovery domain
from .discovery_fsm import (
    async_get_unmanaged_openhvac_candidates,
    async_inspect_and_trigger_companion_discovery,
    async_setup_companion_watcher,
    is_flow_in_progress_or_configured,
)

# Re-export MAC and identity formatters
from .mac import (
    KNOWN_BRANDS,
    clean_mac,
    format_mac_address,
    infer_brand_from_text,
    mac_suffix,
)

# Re-export Models
from .models import LinkerLabsConfigData, OpenHVACDiscoveryCandidate

__all__ = [
    # MAC & brand utilities
    "KNOWN_BRANDS",
    "clean_mac",
    "format_mac_address",
    "mac_suffix",
    "infer_brand_from_text",
    # Device Registry utilities
    "ar",
    "dr",
    "er",
    "async_get_parent_device",
    "async_reconcile_device_attachment",
    "async_get_device_area_name",
    "is_openhvac_device_or_entry",
    # Discovery utilities
    "is_flow_in_progress_or_configured",
    "async_inspect_and_trigger_companion_discovery",
    "async_setup_companion_watcher",
    "async_get_unmanaged_openhvac_candidates",
    # Models
    "LinkerLabsConfigData",
    "OpenHVACDiscoveryCandidate",
]
