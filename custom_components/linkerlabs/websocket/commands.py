"""WebSocket command handlers for LinkerLabs Fleet Management."""

from __future__ import annotations

import logging
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from ..const import (
    DEFAULT_DIAG_PORT,
    DOMAIN,
    TELEMETRY_RPC_TIMEOUT_SEC,
)
from ..core.helpers import (
    async_get_unmanaged_openhvac_candidates,
    clean_mac,
)
from ..core.hub import OpenHVACFleetHub

_LOGGER = logging.getLogger(__name__)

WS_TYPE_GET_FLEET = f"{DOMAIN}/fleet/get_devices"
WS_TYPE_SUBSCRIBE_FLEET = f"{DOMAIN}/fleet/subscribe"
WS_TYPE_FLASH_NODE = f"{DOMAIN}/fleet/flash_node"
WS_TYPE_REFRESH_FLEET = f"{DOMAIN}/fleet/refresh"
WS_TYPE_PROBE_NODE = f"{DOMAIN}/fleet/probe_node"
WS_TYPE_RESTART_NODE = f"{DOMAIN}/fleet/restart_node"
WS_TYPE_ROLLBACK_NODE = f"{DOMAIN}/fleet/rollback_node"
WS_TYPE_CANCEL_FLASH = f"{DOMAIN}/fleet/cancel_flash"
WS_TYPE_GET_RELEASE_NOTES = f"{DOMAIN}/fleet/get_release_notes"
WS_TYPE_ADOPT_NODE = f"{DOMAIN}/fleet/adopt_node"
WS_TYPE_BATCH_FLASH = f"{DOMAIN}/fleet/batch_flash"
WS_TYPE_TERMINAL_SUBSCRIBE = f"{DOMAIN}/terminal/subscribe"
WS_TYPE_TERMINAL_SEND = f"{DOMAIN}/terminal/send"
WS_TYPE_REQUEST_DIAGNOSTICS = f"{DOMAIN}/node/request_diagnostics"
WS_TYPE_SAVE_METADATA = f"{DOMAIN}/node/save_metadata"
WS_TYPE_SET_VERBOSE_DEBUG = f"{DOMAIN}/node/set_verbose_debug"
WS_TYPE_FOCUS_NODE = f"{DOMAIN}/fleet/focus_node"


def _get_hub(hass: HomeAssistant) -> OpenHVACFleetHub:
    """Resolve the FleetHub singleton from hass.data."""
    hub = hass.data.get(DOMAIN)
    if isinstance(hub, OpenHVACFleetHub):
        return hub

    # Fallback initialization for tests or legacy dict storage
    compat_hub = OpenHVACFleetHub(hass)
    if isinstance(hub, dict):
        compat_hub.update(hub)
    hass.data[DOMAIN] = compat_hub
    return compat_hub


def _resolve_target_node(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> tuple[OpenHVACFleetHub, Any] | tuple[None, None]:
    """Resolve hub and target node, sending standard error if node not found."""
    entry_id = msg.get("entry_id", "")
    hub = _get_hub(hass)
    node = hub.get_node(entry_id)
    if not node:
        connection.send_error(
            msg["id"],
            "node_not_found",
            f"No active LinkerLabs node found for ID '{entry_id}'",
        )
        return None, None
    return hub, node


def serialize_fleet_payload(hass: HomeAssistant) -> dict[str, Any]:
    """Serialize all managed OpenHVAC coordinators/nodes and unmanaged candidates into standard DTO."""
    hub_data = hass.data.get(DOMAIN)
    if isinstance(hub_data, OpenHVACFleetHub):
        return hub_data.get_fleet_snapshot()

    coordinators: dict[str, Any] = hub_data if isinstance(hub_data, dict) else {}

    managed_nodes = []
    for coord in coordinators.values():
        if hasattr(coord, "to_fleet_node_dict"):
            managed_nodes.append(coord.to_fleet_node_dict())
        elif hasattr(coord, "to_dict"):
            managed_nodes.append(coord.to_dict())

    unmanaged = [
        {
            "entry_id": c.entry_id,
            "title": c.title,
            "host": c.host,
            "mac": c.mac,
            "brand": c.brand,
            "hw_rev": c.hw_rev,
        }
        for c in async_get_unmanaged_openhvac_candidates(hass)
    ]

    return {
        "product": "OpenHVAC",
        "fleet_count": len(managed_nodes),
        "managed_nodes": managed_nodes,
        "unmanaged_candidates": unmanaged,
    }


@callback
@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_GET_FLEET,
})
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
def ws_subscribe_fleet(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Subscribe to real-time LinkerLabs fleet status and OTA progress streaming."""
    msg_id = msg["id"]
    hub = _get_hub(hass)

    @callback
    def _send_fleet_event(event_type: str, data: dict[str, Any]) -> None:
        """Push granular fleet event to this active client connection."""
        connection.send_event(msg_id, {"event": event_type, "data": data})

    unsub_hub = hub.async_subscribe(_send_fleet_event)

    unsubs_coord: list[Any] = []
    for coord in list(hub.values()):
        if hasattr(coord, "async_add_listener"):
            @callback
            def _send_compat_update() -> None:
                connection.send_event(msg_id, serialize_fleet_payload(hass))
            unsubs_coord.append(coord.async_add_listener(_send_compat_update))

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
    vol.Required("type"): WS_TYPE_FLASH_NODE,
    vol.Required("entry_id"): str,
    vol.Optional("target_brand"): str,
    vol.Optional("target_version"): str,
})
@websocket_api.async_response
async def ws_flash_node(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Trigger differential OTA flashing on a specific OpenHVAC node."""
    entry_id = msg["entry_id"]
    _, target_node = _resolve_target_node(hass, connection, msg)
    if not target_node:
        return

    target_brand = msg.get("target_brand")
    target_version = msg.get("target_version")
    _LOGGER.info(
        "WebSocket flash requested for node %s: brand=%s, version=%s",
        getattr(target_node, "mac", entry_id),
        target_brand,
        target_version,
    )

    try:
        clean_mac_val = getattr(target_node, "clean_mac", clean_mac(entry_id))
        hass.async_create_task(
            target_node.async_flash_target_firmware(
                brand=target_brand,
                version=target_version,
            )
        )
        connection.send_result(
            msg["id"],
            {
                "success": True,
                "node_id": f"openhvac_{clean_mac_val}",
                "status": "flashing_started",
            },
        )
    except Exception as err:
        connection.send_error(msg["id"], "flash_failed", str(err))


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_REFRESH_FLEET,
})
@websocket_api.async_response
async def ws_refresh_fleet(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Force refresh GitHub releases and hardware states across the entire fleet."""
    hub = _get_hub(hass)
    await hub.async_refresh_fleet()
    connection.send_result(msg["id"], {"success": True, "refreshed": True})


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_PROBE_NODE,
    vol.Optional("entry_id"): str,
})
@websocket_api.async_response
async def ws_probe_node(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Perform fast, non-blocking on-demand TCP presence probe."""
    entry_id: str | None = msg.get("entry_id")
    hub = _get_hub(hass)

    if entry_id and not hub.get_node(entry_id):
        connection.send_error(
            msg["id"],
            "node_not_found",
            f"No active LinkerLabs node found for ID '{entry_id}'",
        )
        return

    results = await hub.async_probe_nodes(entry_id)
    connection.send_result(
        msg["id"],
        {
            "success": True,
            "probed_count": len(results),
            "results": results,
        },
    )


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_RESTART_NODE,
    vol.Required("entry_id"): str,
})
@websocket_api.async_response
async def ws_restart_node(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Trigger controller reboot for a specific OpenHVAC node."""
    _, target_node = _resolve_target_node(hass, connection, msg)
    if not target_node:
        return

    success = await target_node.async_restart()
    connection.send_result(msg["id"], {"success": success, "reboot_triggered": True})


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_ROLLBACK_NODE,
    vol.Required("entry_id"): str,
})
@websocket_api.async_response
async def ws_rollback_node(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Flip ping-pong boot partition (ota_0 <-> ota_1) for safe rollback."""
    _, target_node = _resolve_target_node(hass, connection, msg)
    if not target_node:
        return

    success = await target_node.async_rollback()
    connection.send_result(
        msg["id"],
        {
            "success": success,
            "active_slot": getattr(target_node, "active_slot", "unknown"),
        },
    )


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_CANCEL_FLASH,
    vol.Required("entry_id"): str,
})
@websocket_api.async_response
async def ws_cancel_flash(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Cancel in-flight OTA streaming operation."""
    _, target_node = _resolve_target_node(hass, connection, msg)
    if not target_node:
        return

    cancelled = await target_node.async_cancel_flash()
    connection.send_result(msg["id"], {"success": True, "cancelled": cancelled})


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_GET_RELEASE_NOTES,
    vol.Optional("version"): str,
    vol.Optional("brand"): str,
})
@websocket_api.async_response
async def ws_get_release_notes(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return markdown changelog and release notes for a specific version."""
    version = msg.get("version")
    brand = msg.get("brand")
    hub = _get_hub(hass)
    notes = await hub.async_get_release_notes(version, brand=brand)
    connection.send_result(msg["id"], {"version": version, "brand": brand, "release_notes": notes})


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_ADOPT_NODE,
    vol.Required("candidate_id"): str,
})
@websocket_api.async_response
async def ws_adopt_node(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Adopt an unmanaged ESPHome candidate with 1 click from the UI banner."""
    candidate_id = msg["candidate_id"]
    hub = _get_hub(hass)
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
    vol.Required("type"): WS_TYPE_BATCH_FLASH,
    vol.Optional("node_ids"): [str],
    vol.Optional("target_version"): str,
    vol.Optional("target_brand"): str,
})
@websocket_api.async_response
async def ws_batch_flash(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Trigger throttled batch OTA flash across multiple or all outdated nodes."""
    hub = _get_hub(hass)
    res = await hub.async_batch_flash(
        node_ids=msg.get("node_ids"),
        target_version=msg.get("target_version"),
        target_brand=msg.get("target_brand"),
    )
    connection.send_result(msg["id"], {"success": True, **res})


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_TERMINAL_SUBSCRIBE,
    vol.Required("entry_id"): str,
})
@websocket_api.async_response
async def ws_subscribe_terminal(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Subscribe to on-demand diagnostic TCP terminal streaming for a node."""
    hub, node = _resolve_target_node(hass, connection, msg)
    if not node:
        return

    entry_id = msg["entry_id"]
    host = getattr(node, "host", None) or getattr(node, "ip_address", None)
    if not host and hasattr(node, "config_data"):
        host = getattr(node.config_data, "host", None)

    if not host:
        connection.send_error(
            msg["id"],
            "missing_host",
            f"Node {entry_id} has no valid IP address or host configured",
        )
        return

    msg_id = msg["id"]

    @callback
    def _on_event(event_data: dict[str, Any]) -> None:
        connection.send_event(msg_id, event_data)

    try:
        unsub, history = await hub.terminal_manager.async_subscribe(
            entry_id=entry_id,
            host=host,
            listener=_on_event,
            mac=getattr(node, "mac", None),
        )
    except Exception as err:
        connection.send_error(
            msg_id,
            "connection_failed",
            f"Failed to connect to diagnostic terminal at {host}:{DEFAULT_DIAG_PORT}: {err}",
        )
        return

    connection.subscriptions[msg_id] = unsub
    connection.send_result(
        msg_id,
        {
            "status": "connected",
            "entry_id": entry_id,
            "host": host,
            "history": history,
        },
    )
    if history:
        connection.send_event(msg_id, {"type": "history", "history": history})


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_TERMINAL_SEND,
    vol.Required("entry_id"): str,
    vol.Required("data"): str,
})
@websocket_api.async_response
async def ws_send_terminal(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Send text data or command to the active diagnostic terminal session."""
    hub = _get_hub(hass)
    entry_id = msg["entry_id"]
    data = msg["data"]

    try:
        await hub.terminal_manager.async_send(entry_id, data)
        connection.send_result(msg["id"], {"success": True})
    except Exception as err:
        connection.send_error(
            msg["id"],
            "send_failed",
            f"Failed to send data to terminal {entry_id}: {err}",
        )


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_REQUEST_DIAGNOSTICS,
    vol.Required("entry_id"): str,
    vol.Optional("timeout", default=TELEMETRY_RPC_TIMEOUT_SEC): vol.Coerce(float),
})
@websocket_api.async_response
async def ws_request_diagnostics(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Trigger on-demand advanced diagnostic telemetry fetch."""
    hub, node = _resolve_target_node(hass, connection, msg)
    if not node:
        return

    timeout = float(msg.get("timeout", TELEMETRY_RPC_TIMEOUT_SEC))
    try:
        data = await node.async_request_advanced_telemetry(timeout=timeout, force=True)
        connection.send_result(msg["id"], {"diagnostics": data})
    except Exception as err:
        connection.send_error(
            msg["id"],
            "telemetry_failed",
            f"Failed to fetch on-demand telemetry for {node.clean_mac}: {err}",
        )


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_SAVE_METADATA,
    vol.Required("entry_id"): str,
    vol.Optional("custom_notes"): str,
    vol.Optional("indoor_model"): str,
    vol.Optional("outdoor_model"): str,
    vol.Optional("location_tag"): str,
})
@websocket_api.async_response
async def ws_save_metadata(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Save persistent field notes and installation metadata on localhost."""
    hub, node = _resolve_target_node(hass, connection, msg)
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
        connection.send_error(
            msg["id"],
            "save_metadata_failed",
            f"Failed to save metadata for {node.clean_mac}: {err}",
        )


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_SET_VERBOSE_DEBUG,
    vol.Required("entry_id"): str,
    vol.Required("enabled"): bool,
})
@websocket_api.async_response
async def ws_set_verbose_debug(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Toggle verbose debug logging switch on the physical device."""
    hub, node = _resolve_target_node(hass, connection, msg)
    if not node:
        return

    enabled = bool(msg.get("enabled", False))
    try:
        success = await node.async_set_verbose_debug(enabled)
        connection.send_result(
            msg["id"],
            {"success": success, "is_verbose_debug": node.is_verbose_debug},
        )
    except Exception as err:
        connection.send_error(
            msg["id"],
            "set_verbose_debug_failed",
            f"Failed to toggle verbose debug for {node.clean_mac}: {err}",
        )


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_FOCUS_NODE,
    vol.Optional("node_id"): vol.Any(str, None),
})
@callback
def ws_focus_node(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Set the focused node in the fleet to direct 1 Hz telemetry streaming."""
    hub = _get_hub(hass)
    hub.focused_node_id = msg.get("node_id")
    connection.send_result(
        msg["id"],
        {"success": True, "focused_node_id": hub.focused_node_id},
    )


ALL_WS_COMMANDS = (
    ws_get_fleet,
    ws_subscribe_fleet,
    ws_flash_node,
    ws_refresh_fleet,
    ws_probe_node,
    ws_restart_node,
    ws_rollback_node,
    ws_cancel_flash,
    ws_get_release_notes,
    ws_adopt_node,
    ws_batch_flash,
    ws_subscribe_terminal,
    ws_send_terminal,
    ws_request_diagnostics,
    ws_save_metadata,
    ws_set_verbose_debug,
    ws_focus_node,
)


@callback
def async_register_websocket_commands(hass: HomeAssistant) -> None:
    """Register all LinkerLabs WebSocket commands."""
    for cmd in ALL_WS_COMMANDS:
        websocket_api.async_register_command(hass, cmd)
