"""Fleet lifecycle, subscription, probe, focus, and metadata WebSocket handlers."""

from __future__ import annotations

import logging
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from .common import (
    WS_TYPE_FOCUS_NODE,
    WS_TYPE_GET_FLEET,
    WS_TYPE_PROBE_NODE,
    WS_TYPE_REFRESH_FLEET,
    WS_TYPE_SAVE_METADATA,
    WS_TYPE_SUBSCRIBE_FLEET,
    get_hub,
    resolve_target_node,
    serialize_fleet_payload,
)

_LOGGER = logging.getLogger(__name__)


@callback
@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_GET_FLEET,
})
@websocket_api.require_admin
def ws_get_fleet(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return all managed OpenHVAC fleet nodes and unmanaged candidates (one-time request)."""
    connection.send_result(msg["id"], serialize_fleet_payload(hass))


@callback
@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_SUBSCRIBE_FLEET,
})
@websocket_api.require_admin
def ws_subscribe_fleet(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Subscribe to real-time LinkerLabs fleet status and OTA progress streaming."""
    msg_id = msg["id"]
    hub = get_hub(hass)

    @callback
    def _send_fleet_event(event_type: str, data: dict[str, Any]) -> None:
        """Push granular fleet event to this active client connection."""
        connection.send_event(msg_id, {"event": event_type, "data": data})

    unsub_hub = hub.async_subscribe(_send_fleet_event)

    unsubs_coord: list[Any] = []
    for coord in list(hub.nodes.values()):
        if hasattr(coord, "async_add_listener"):
            @callback
            def _send_fleet_update() -> None:
                payload = serialize_fleet_payload(hass)
                connection.send_event(
                    msg_id,
                    {
                        "event": "fleet_updated",
                        **payload,
                        "data": payload,
                    },
                )
            unsubs_coord.append(coord.async_add_listener(_send_fleet_update))

    @callback
    def _unsubscribe() -> None:
        """Clean up listeners when client disconnects or unmounts."""
        unsub_hub()
        for unsub in unsubs_coord:
            unsub()

    connection.subscriptions[msg_id] = _unsubscribe
    connection.send_result(msg_id)

    # Immediately dispatch initial state snapshot to the client
    initial_snapshot = hub.get_fleet_snapshot()
    connection.send_event(
        msg_id,
        {
            "event": "snapshot",
            **initial_snapshot,
            "data": initial_snapshot,
        },
    )


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_REFRESH_FLEET,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_refresh_fleet(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Force refresh GitHub releases and hardware states across the entire fleet."""
    hub = get_hub(hass)
    await hub.async_refresh_fleet()
    connection.send_result(msg["id"], {"success": True, "refreshed": True})


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_PROBE_NODE,
    vol.Optional("entry_id"): str,
    vol.Optional("force"): bool,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_probe_node(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Perform fast, non-blocking on-demand TCP presence probe."""
    entry_id: str | None = msg.get("entry_id")
    force: bool = bool(msg.get("force", False))
    hub = get_hub(hass)

    if entry_id and not hub.get_node(entry_id):
        connection.send_error(
            msg["id"],
            "node_not_found",
            f"No active LinkerLabs node found for ID '{entry_id}'",
        )
        return

    results = await hub.async_probe_nodes(entry_id, force=force)
    connection.send_result(
        msg["id"],
        {
            "success": True,
            "probed_count": len(results),
            "results": results,
        },
    )


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_SAVE_METADATA,
    vol.Required("entry_id"): str,
    vol.Optional("custom_notes"): str,
    vol.Optional("indoor_model"): str,
    vol.Optional("outdoor_model"): str,
    vol.Optional("location_tag"): str,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_save_metadata(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Save persistent field notes and installation metadata on localhost."""
    hub, node = resolve_target_node(hass, connection, msg)
    if not node:
        return

    updates: dict[str, Any] = {}
    for key in ("custom_notes", "indoor_model", "outdoor_model", "location_tag"):
        if key in msg:
            updates[key] = msg[key]

    try:
        result = await hub.async_save_node_metadata(node.clean_mac, updates)
        connection.send_result(msg["id"], {"success": True, "metadata": result})
    except Exception as err:
        _LOGGER.warning("WebSocket command %s failed: %s", msg.get("type"), err, exc_info=True)
        connection.send_error(
            msg["id"],
            "save_metadata_failed",
            f"Failed to save metadata for {node.clean_mac}: {err}",
        )


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_FOCUS_NODE,
    vol.Optional("node_id"): vol.Any(str, None),
})
@websocket_api.require_admin
@callback
def ws_focus_node(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Set the focused node in the fleet to direct 1 Hz telemetry streaming."""
    hub = get_hub(hass)
    hub.focused_node_id = msg.get("node_id")
    connection.send_result(
        msg["id"],
        {"success": True, "focused_node_id": hub.focused_node_id},
    )
