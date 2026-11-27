"""Unmanaged candidate adoption WebSocket handlers."""

from __future__ import annotations

import logging
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant

from .common import (
    WS_TYPE_ADOPT_DEVICE,
    WS_TYPE_ADOPT_NODE,
    get_hub,
)

_LOGGER = logging.getLogger(__name__)


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_ADOPT_NODE,
    vol.Optional("candidate_id"): str,
    vol.Optional("entry_id"): str,
    vol.Optional("mac"): str,
    vol.Optional("host"): str,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_adopt_node(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Adopt an unmanaged ESPHome candidate with 1 click from the UI banner."""
    candidate_id = msg.get("candidate_id") or msg.get("entry_id") or msg.get("mac")
    if not candidate_id:
        connection.send_error(
            msg["id"],
            "invalid_format",
            "candidate_id or entry_id is required",
        )
        return

    hub = get_hub(hass)
    success = await hub.async_adopt_candidate(candidate_id)
    if success:
        connection.send_result(msg["id"], {"success": True, "adopted": candidate_id})
    else:
        connection.send_error(
            msg["id"],
            "candidate_not_found",
            f"Candidate {candidate_id} not found",
        )


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_ADOPT_DEVICE,
    vol.Optional("candidate_id"): str,
    vol.Optional("entry_id"): str,
    vol.Optional("mac"): str,
    vol.Optional("host"): str,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_adopt_device(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Compatibility alias for ws_adopt_node."""
    await ws_adopt_node(hass, connection, msg)
