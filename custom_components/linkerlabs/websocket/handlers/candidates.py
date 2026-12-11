"""Discovered-board adoption WebSocket handlers."""

from __future__ import annotations

import logging
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant

from ...core.device_registry import MAX_USER_NAME_LEN, async_set_user_name
from .common import (
    WS_TYPE_ADOPT_NODE,
    WS_TYPE_REMOVE_NODE,
    WS_TYPE_RENAME_NODE,
    get_hub,
    resolve_target_node,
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


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_REMOVE_NODE,
    vol.Required("entry_id"): str,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_remove_node(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Take a board out of LinkerLabs. Its ESPHome entry and device stay, so it shows up as a candidate again."""
    hub, node = resolve_target_node(hass, connection, msg)
    if hub is None:
        return
    if node.ota_in_progress:
        connection.send_error(msg["id"], "busy", "A firmware update is running; wait for it to finish")
        return
    await hub.async_remove_node(node.entry_id)
    connection.send_result(msg["id"], {"removed": True})


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_RENAME_NODE,
    vol.Required("entry_id"): str,
    # The user's own name for the adapter; blank takes it back (the default name is shown again).
    vol.Required("name"): vol.All(str, vol.Length(max=MAX_USER_NAME_LEN * 2)),
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_rename_node(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Rename the adapter's device in Home Assistant (`name_by_user`); the thermostat card follows."""
    hub, node = resolve_target_node(hass, connection, msg)
    if hub is None:
        return
    if not async_set_user_name(hass, node.mac, msg["name"]):
        connection.send_error(msg["id"], "no_device", "This adapter has no device in Home Assistant yet")
        return
    node.publish_state()
    connection.send_result(msg["id"], {"renamed": True})
