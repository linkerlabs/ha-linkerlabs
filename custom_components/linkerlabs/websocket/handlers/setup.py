"""Setup state WebSocket handlers (onboarding, reset).

Each command validates synchronously and returns at once; the SetupPhase FSM then runs in the background and
progress reaches the panel through the regular `node_updated` events.
"""

from __future__ import annotations

from collections.abc import Callable
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant

from ...core.node_setup import ResetScope, SetupError
from .common import (
    WS_TYPE_SETUP_COMPLETE,
    WS_TYPE_SETUP_RESET,
    resolve_target_node,
)


def _run(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    start: Callable[[Any], None],
) -> None:
    _, node = resolve_target_node(hass, connection, msg)
    if not node:
        return
    try:
        start(node.setup)
    except SetupError as err:
        connection.send_error(msg["id"], "setup_rejected", str(err))
        return
    connection.send_result(msg["id"], {"started": True})


@websocket_api.websocket_command({vol.Required("type"): WS_TYPE_SETUP_COMPLETE, vol.Required("entry_id"): str})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_setup_complete(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Tell the board setup is done (the brand stays)."""
    _run(hass, connection, msg, lambda engine: engine.start_complete())


@websocket_api.websocket_command(
    {
        vol.Required("type"): WS_TYPE_SETUP_RESET,
        vol.Required("entry_id"): str,
        vol.Required("scope"): vol.Coerce(ResetScope),
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_setup_reset(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """`setup`: erase the saved recipe and the setup bit (Wi-Fi kept). `full`: also erase Wi-Fi and restart."""
    _run(hass, connection, msg, lambda engine: engine.start_reset(msg["scope"]))
