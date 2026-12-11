"""HVAC connection recipe WebSocket handlers.

Each command validates synchronously and returns at once; the RecipeState FSM then runs in
the background and progress reaches the panel through the regular `node_updated` events.
"""

from __future__ import annotations

from collections.abc import Callable
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant

from ...core.node_recipe import RecipeError
from .common import (
    WS_TYPE_APPLY_RECIPE,
    WS_TYPE_REVERT_RECIPE,
    WS_TYPE_USE_DEFAULT_RECIPE,
    resolve_target_node,
)

CUSTOM_SCHEMA = vol.Schema(
    {
        vol.Optional("baud"): vol.Any(None, int),
        vol.Optional("parity"): vol.Any(None, vol.In(["none", "even", "odd"])),
        vol.Optional("stop_bits"): vol.Any(None, vol.In([1, 2])),
        vol.Optional("inv_rx"): vol.Any(None, bool),
        vol.Optional("inv_tx"): vol.Any(None, bool),
    }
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
        start(node.recipe)
    except RecipeError as err:
        connection.send_error(msg["id"], "recipe_rejected", str(err))
        return
    connection.send_result(msg["id"], {"started": True})


@websocket_api.websocket_command(
    {
        vol.Required("type"): WS_TYPE_APPLY_RECIPE,
        vol.Required("entry_id"): str,
        vol.Exclusive("recipe_id", "target"): str,
        vol.Exclusive("custom", "target"): CUSTOM_SCHEMA,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_apply_recipe(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Apply a published recipe (recipe_id) or custom UART overrides (custom)."""
    _run(hass, connection, msg, lambda e: e.start_apply(msg.get("recipe_id"), msg.get("custom")))


@websocket_api.websocket_command(
    {vol.Required("type"): WS_TYPE_REVERT_RECIPE, vol.Required("entry_id"): str}
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_revert_recipe(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Go back to the recipe the board ran before the last apply."""
    _run(hass, connection, msg, lambda e: e.start_revert())


@websocket_api.websocket_command(
    {vol.Required("type"): WS_TYPE_USE_DEFAULT_RECIPE, vol.Required("entry_id"): str}
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_use_default_recipe(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Drop the saved recipe; the board returns to its brand's compiled UART profile."""
    _run(hass, connection, msg, lambda e: e.start_use_brand_default())
