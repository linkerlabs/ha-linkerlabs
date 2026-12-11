"""Common helpers and constants for LinkerLabs WebSocket handlers."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError

from ...const import (
    DOMAIN,
)
from ...core.hub import OpenHVACFleetHub
from ...support.collector import SupportBundleCollector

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
WS_TYPE_DISMISS_FAILURE = f"{DOMAIN}/fleet/dismiss_failure"
WS_TYPE_GET_ACTIVITY = f"{DOMAIN}/fleet/get_activity"
WS_TYPE_GET_RESTARTS = f"{DOMAIN}/node/get_restarts"
WS_TYPE_ACKNOWLEDGE_ROLLBACK = f"{DOMAIN}/node/acknowledge_rollback"
WS_TYPE_CANCEL_FLASH = f"{DOMAIN}/fleet/cancel_flash"
WS_TYPE_GET_RELEASE_NOTES = f"{DOMAIN}/fleet/get_release_notes"
WS_TYPE_ADOPT_NODE = f"{DOMAIN}/fleet/adopt_node"
WS_TYPE_REMOVE_NODE = f"{DOMAIN}/fleet/remove_node"
WS_TYPE_RENAME_NODE = f"{DOMAIN}/fleet/rename_node"
WS_TYPE_BATCH_FLASH = f"{DOMAIN}/fleet/batch_flash"
WS_TYPE_TERMINAL_SUBSCRIBE = f"{DOMAIN}/terminal/subscribe"
WS_TYPE_TERMINAL_SEND = f"{DOMAIN}/terminal/send"
WS_TYPE_REQUEST_DIAGNOSTICS = f"{DOMAIN}/node/request_diagnostics"
WS_TYPE_SAVE_METADATA = f"{DOMAIN}/node/save_metadata"
WS_TYPE_SET_VERBOSE_DEBUG = f"{DOMAIN}/node/set_verbose_debug"
WS_TYPE_APPLY_RECIPE = f"{DOMAIN}/node/apply_recipe"
WS_TYPE_REVERT_RECIPE = f"{DOMAIN}/node/revert_recipe"
WS_TYPE_USE_DEFAULT_RECIPE = f"{DOMAIN}/node/use_default_recipe"
WS_TYPE_SUPPORT_COLLECT = f"{DOMAIN}/support/collect"
WS_TYPE_SUPPORT_WATCH = f"{DOMAIN}/support/watch"
WS_TYPE_SUPPORT_CANCEL = f"{DOMAIN}/support/cancel"
WS_TYPE_SETUP_COMPLETE = f"{DOMAIN}/node/setup_complete"
WS_TYPE_SETUP_RESET = f"{DOMAIN}/node/setup_reset"
WS_TYPE_FOCUS_NODE = f"{DOMAIN}/fleet/focus_node"
WS_TYPE_SET_NODE_CHANNEL = f"{DOMAIN}/fleet/set_node_channel"


def get_hub(hass: HomeAssistant) -> OpenHVACFleetHub:
    """Resolve the FleetHub singleton from hass.data."""
    hub = hass.data.get(DOMAIN)
    if not isinstance(hub, OpenHVACFleetHub):
        raise HomeAssistantError("LinkerLabs is not set up")
    return hub


def get_support(hass: HomeAssistant) -> SupportBundleCollector:
    """The support bundle collector (attached to the hub by the integration setup)."""
    support = get_hub(hass).support
    if support is None:
        raise HomeAssistantError("The LinkerLabs support bundle is not available")
    return support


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
    """Serialize all managed nodes and unmanaged candidates into the standard fleet DTO."""
    return get_hub(hass).get_fleet_snapshot()
