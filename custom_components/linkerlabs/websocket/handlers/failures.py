"""Process-failure WebSocket handlers (see `failures.py`)."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant

from ...failures import ProcessKind
from .common import WS_TYPE_DISMISS_FAILURE, resolve_target_node


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_DISMISS_FAILURE,
    vol.Required("entry_id"): str,
    vol.Required("process"): vol.In([p.value for p in ProcessKind]),
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_dismiss_failure(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Dismiss the recorded failure of one process on a node."""
    _, node = resolve_target_node(hass, connection, msg)
    if not node:
        return
    cleared = node.failures.clear(ProcessKind(msg["process"]))
    connection.send_result(msg["id"], {"success": True, "cleared": cleared})
