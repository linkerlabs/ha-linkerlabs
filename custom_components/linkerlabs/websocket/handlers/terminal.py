"""Diagnostic terminal stream and hardware telemetry WebSocket handlers."""

from __future__ import annotations

import logging
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from ...const import (
    DEFAULT_DIAG_PORT,
    TELEMETRY_RPC_TIMEOUT_SEC,
)
from ...core.telemetry_pipeline import VALID_TELEMETRY_SUBPATHS, TelemetrySubpath
from ...net.diag_link import DiagLinkError
from .common import (
    WS_TYPE_REQUEST_DIAGNOSTICS,
    WS_TYPE_SET_VERBOSE_DEBUG,
    WS_TYPE_TERMINAL_SEND,
    WS_TYPE_TERMINAL_SUBSCRIBE,
    get_hub,
    resolve_target_node,
)

_LOGGER = logging.getLogger(__name__)


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_TERMINAL_SUBSCRIBE,
    vol.Required("entry_id"): str,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_subscribe_terminal(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Subscribe to on-demand diagnostic TCP terminal streaming for a node."""
    hub, node = resolve_target_node(hass, connection, msg)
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

    diag_port = getattr(node, "diag_port", DEFAULT_DIAG_PORT)

    try:
        unsub, history = await hub.terminal_manager.async_subscribe(
            entry_id=entry_id,
            host=host,
            port=diag_port,
            listener=_on_event,
            mac=getattr(node, "mac", None),
        )
    except DiagLinkError as err:  # a known reason: the panel words it by its code
        _LOGGER.debug("No diagnostic session for %s: %s", entry_id, err)
        connection.send_error(msg_id, err.code.value, str(err))
        return
    except Exception as err:
        _LOGGER.warning("WebSocket command %s failed: %s", msg.get("type"), err, exc_info=True)
        connection.send_error(
            msg_id,
            "connection_failed",
            f"Failed to connect to diagnostic terminal at {host}:{diag_port}: {err}",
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
    # A subscriber that joins a running session saw no state change of its own
    session = hub.terminal_manager.get_session(entry_id)
    if session is not None:
        connection.send_event(msg_id, {"type": "state", "state": session.state.value})


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_TERMINAL_SEND,
    vol.Required("entry_id"): str,
    vol.Required("data"): str,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_send_terminal(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Send text data or command to the active diagnostic terminal session."""
    hub = get_hub(hass)
    entry_id = msg["entry_id"]
    data = msg["data"]

    try:
        await hub.terminal_manager.async_send(entry_id, data)
        connection.send_result(msg["id"], {"success": True})
    except Exception as err:
        _LOGGER.warning("WebSocket command %s failed: %s", msg.get("type"), err, exc_info=True)
        connection.send_error(
            msg["id"],
            "send_failed",
            f"Failed to send data to terminal {entry_id}: {err}",
        )


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_REQUEST_DIAGNOSTICS,
    vol.Required("entry_id"): str,
    vol.Optional("timeout", default=TELEMETRY_RPC_TIMEOUT_SEC): vol.Coerce(float),
    vol.Optional("subpath", default=TelemetrySubpath.LIVE.value): vol.In(list(VALID_TELEMETRY_SUBPATHS)),
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_request_diagnostics(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Trigger on-demand advanced diagnostic telemetry fetch."""
    hub, node = resolve_target_node(hass, connection, msg)
    if not node:
        return

    timeout = float(msg.get("timeout", TELEMETRY_RPC_TIMEOUT_SEC))
    subpath = msg.get("subpath", TelemetrySubpath.LIVE.value)
    try:
        data = await node.async_request_advanced_telemetry(subpath=subpath, timeout=timeout, force=True)
        connection.send_result(msg["id"], {"diagnostics": data, "subpath": subpath})
    except Exception as err:
        _LOGGER.warning("WebSocket command %s failed: %s", msg.get("type"), err, exc_info=True)
        connection.send_error(
            msg["id"],
            "telemetry_failed",
            f"Failed to fetch on-demand telemetry for {node.clean_mac}: {err}",
        )


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_SET_VERBOSE_DEBUG,
    vol.Required("entry_id"): str,
    vol.Required("enabled"): bool,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_set_verbose_debug(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Toggle verbose debug logging switch on the physical device."""
    hub, node = resolve_target_node(hass, connection, msg)
    if not node:
        return

    enabled = bool(msg.get("enabled", False))
    try:
        success = await node.async_set_verbose_debug(enabled)
        connection.send_result(
            msg["id"],
            {"success": success, "is_verbose_debug": enabled if success else node.is_verbose_debug},
        )
    except Exception as err:
        _LOGGER.warning("WebSocket command %s failed: %s", msg.get("type"), err, exc_info=True)
        connection.send_error(
            msg["id"],
            "set_verbose_debug_failed",
            f"Failed to toggle verbose debug for {node.clean_mac}: {err}",
        )
