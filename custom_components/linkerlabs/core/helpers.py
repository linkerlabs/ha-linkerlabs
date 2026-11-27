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
    async_canonicalize_openhvac_device_name,
    async_get_device_area_name,
    async_get_parent_device,
    async_reconcile_device_attachment,
    dr,
    er,
    get_device_config_entry_ids,
    is_openhvac_device_or_entry,
)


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
    format_openhvac_device_name,
    format_openhvac_serial,
    infer_brand_from_text,
    mac_suffix,
)

# Re-export File I/O helpers
from .io import (
    async_read_json_file,
    async_write_bytes_file,
    async_write_json_file,
)

# Re-export Release & Serializer Managers
from .node_releases import NodeReleaseManager
from .node_serializer import (
    collect_node_diagnostics,
    extract_device_friendly_name,
    serialize_fleet_node,
)

# Re-export Models
from .models import LinkerLabsConfigData, OpenHVACDiscoveryCandidate



def async_get_entry_coordinator(hass: HomeAssistant, entry: Any) -> Any | None:
    """Return the entry's coordinator from `entry.runtime_data` (None before setup completes)."""
    runtime_data = getattr(entry, "runtime_data", None)
    return getattr(runtime_data, "coordinator", None)


def async_get_entry_node(entry: Any) -> Any | None:
    """Return the entry's node controller from `entry.runtime_data` (None before setup completes)."""
    runtime_data = getattr(entry, "runtime_data", None)
    return getattr(runtime_data, "node", None)


__all__ = [
    # Coordinator resolution
    "async_get_entry_coordinator",
    "async_get_entry_node",
    # MAC & brand utilities
    "KNOWN_BRANDS",
    "clean_mac",
    "format_mac_address",
    "format_openhvac_device_name",
    "format_openhvac_serial",
    "mac_suffix",
    "infer_brand_from_text",
    # Device Registry utilities
    "ar",
    "dr",
    "er",
    "get_device_config_entry_ids",
    "async_get_parent_device",
    "async_reconcile_device_attachment",
    "async_get_device_area_name",
    "is_openhvac_device_or_entry",
    # Discovery utilities
    "is_flow_in_progress_or_configured",
    "async_inspect_and_trigger_companion_discovery",
    "async_setup_companion_watcher",
    "async_get_unmanaged_openhvac_candidates",
    # File I/O helpers
    "async_read_json_file",
    "async_write_json_file",
    "async_write_bytes_file",
    # Release & Serializer
    "NodeReleaseManager",
    "serialize_fleet_node",
    "collect_node_diagnostics",
    "extract_device_friendly_name",
    # Models
    "LinkerLabsConfigData",
    "OpenHVACDiscoveryCandidate",
]
