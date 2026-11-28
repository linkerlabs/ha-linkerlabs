"""Discovered-board adoption WebSocket handlers."""

from __future__ import annotations

import logging
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant

from .common import (
    WS_TYPE_ADOPT_NODE,
    get_hub,
)

_LOGGER = logging.getLogger(__name__)


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_ADOPT_NODE,
    # The candidate's `entry_id` (an ESPHome entry or a pending ESPHome flow) or its MAC.
    vol.Required("candidate_id"): str,
    # Where to put the device (a Home Assistant area id); an unknown id is ignored, never an error.
    vol.Optional("area_id"): str,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_adopt_node(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Add a discovered board in one click; the result says how far it got (`AdoptOutcome`)."""
    outcome = await get_hub(hass).async_adopt_candidate(msg["candidate_id"], msg.get("area_id"))
    connection.send_result(msg["id"], {"outcome": outcome.value})
