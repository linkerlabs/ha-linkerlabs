"""Common helpers and constants for LinkerLabs WebSocket handlers."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant

from ...const import (
    DOMAIN,
)
from ...core.helpers import (
    async_get_unmanaged_openhvac_candidates,
)
from ...core.hub import OpenHVACFleetHub

_LOGGER = logging.getLogger(__name__)

WS_TYPE_GET_FLEET = f"{DOMAIN}/fleet/get_devices"
WS_TYPE_SUBSCRIBE_FLEET = f"{DOMAIN}/fleet/subscribe"
WS_TYPE_FLASH_NODE = f"{DOMAIN}/fleet/flash_node"
WS_TYPE_FLASH_MANUAL = f"{DOMAIN}/fleet/flash_manual"
WS_TYPE_REFRESH_FLEET = f"{DOMAIN}/fleet/refresh"
WS_TYPE_PROBE_NODE = f"{DOMAIN}/fleet/probe_node"
WS_TYPE_RESTART_NODE = f"{DOMAIN}/fleet/restart_node"
WS_TYPE_ROLLBACK_NODE = f"{DOMAIN}/fleet/rollback_node"
WS_TYPE_DISMISS_ROLLBACK_ALERT = f"{DOMAIN}/fleet/dismiss_rollback_alert"
WS_TYPE_ACKNOWLEDGE_ROLLBACK = f"{DOMAIN}/node/acknowledge_rollback"
WS_TYPE_CANCEL_FLASH = f"{DOMAIN}/fleet/cancel_flash"
WS_TYPE_GET_RELEASE_NOTES = f"{DOMAIN}/fleet/get_release_notes"
WS_TYPE_ADOPT_NODE = f"{DOMAIN}/fleet/adopt_node"
WS_TYPE_ADOPT_DEVICE = f"{DOMAIN}/fleet/adopt_device"
WS_TYPE_BATCH_FLASH = f"{DOMAIN}/fleet/batch_flash"
WS_TYPE_TERMINAL_SUBSCRIBE = f"{DOMAIN}/terminal/subscribe"
WS_TYPE_TERMINAL_SEND = f"{DOMAIN}/terminal/send"
WS_TYPE_REQUEST_DIAGNOSTICS = f"{DOMAIN}/node/request_diagnostics"
WS_TYPE_SAVE_METADATA = f"{DOMAIN}/node/save_metadata"
WS_TYPE_SET_VERBOSE_DEBUG = f"{DOMAIN}/node/set_verbose_debug"
WS_TYPE_APPLY_RECIPE = f"{DOMAIN}/node/apply_recipe"
WS_TYPE_REVERT_RECIPE = f"{DOMAIN}/node/revert_recipe"
WS_TYPE_USE_DEFAULT_RECIPE = f"{DOMAIN}/node/use_default_recipe"
WS_TYPE_FOCUS_NODE = f"{DOMAIN}/fleet/focus_node"
WS_TYPE_SET_NODE_CHANNEL = f"{DOMAIN}/fleet/set_node_channel"


def get_hub(hass: HomeAssistant) -> OpenHVACFleetHub:
    """Resolve the FleetHub singleton from hass.data."""
    hub = hass.data.get(DOMAIN)
    if isinstance(hub, OpenHVACFleetHub):
        return hub

    compat_hub = OpenHVACFleetHub(hass)
    if isinstance(hub, dict):
        compat_hub.update(hub)
    hass.data[DOMAIN] = compat_hub
    return compat_hub


def resolve_target_node(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> tuple[OpenHVACFleetHub, Any] | tuple[None, None]:
    """Resolve hub and target node, sending standard error if node not found."""
    target_id = msg.get("entry_id") or msg.get("node_id") or ""
    if not target_id:
        connection.send_error(
            msg["id"],
            "invalid_format",
            "Missing required entry_id or node_id parameter",
        )
        return None, None

    hub = get_hub(hass)
    node = hub.get_node(target_id)
    if not node:
        connection.send_error(
            msg["id"],
            "node_not_found",
            f"No active LinkerLabs node found for ID '{target_id}'",
        )
        return None, None
    return hub, node


def serialize_fleet_payload(hass: HomeAssistant) -> dict[str, Any]:
    """Serialize all managed OpenHVAC coordinators/nodes and unmanaged candidates into standard DTO."""
    hub_data = hass.data.get(DOMAIN)
    if isinstance(hub_data, OpenHVACFleetHub):
        return hub_data.get_fleet_snapshot()

    coordinators: dict[str, Any] = hub_data if isinstance(hub_data, dict) else {}

    managed_nodes = []
    for coord in coordinators.values():
        if hasattr(coord, "to_fleet_node_dict"):
            managed_nodes.append(coord.to_fleet_node_dict())
        elif hasattr(coord, "to_dict"):
            managed_nodes.append(coord.to_dict())

    unmanaged = [
        {
            "entry_id": c.entry_id,
            "title": c.title,
            "host": c.host,
            "mac": c.mac,
            "brand": c.brand,
            "hw_rev": c.hw_rev,
        }
        for c in async_get_unmanaged_openhvac_candidates(hass)
    ]

    return {
        "product": "OpenHVAC",
        "fleet_count": len(managed_nodes),
        "managed_nodes": managed_nodes,
        "unmanaged_candidates": unmanaged,
    }
