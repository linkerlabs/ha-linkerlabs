"""Restart history WebSocket handler (see `core/restart_history.py`)."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant

from .common import WS_TYPE_GET_RESTARTS, resolve_target_node


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_GET_RESTARTS,
    vol.Required("entry_id"): str,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_get_restarts(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return one adapter's recorded restarts, oldest first, and since when they are recorded."""
    _, node = resolve_target_node(hass, connection, msg)
    if node:
        connection.send_result(msg["id"], node.restarts.snapshot())
