"""Activity trail WebSocket handler (see `core/activity.py`)."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant

from ...core.activity import MAX_ENTRIES, ActivitySource
from .common import WS_TYPE_GET_ACTIVITY, get_hub, resolve_target_node


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_GET_ACTIVITY,
    # A device's trail; omit for the fleet's own (adding boards).
    vol.Optional("entry_id"): str,
    vol.Optional("source"): vol.In([s.value for s in ActivitySource]),
    vol.Optional("limit"): vol.All(int, vol.Range(min=1, max=MAX_ENTRIES)),
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_get_activity(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return the newest activity records of a device or of the fleet, oldest first."""
    if msg.get("entry_id"):
        _, node = resolve_target_node(hass, connection, msg)
        if not node:
            return
        log = node.activity
    else:
        log = get_hub(hass).activity

    source = ActivitySource(msg["source"]) if msg.get("source") else None
    connection.send_result(msg["id"], {"entries": log.entries(source, msg.get("limit"))})
