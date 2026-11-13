"""WebSocket command handlers and registration for LinkerLabs Fleet Management."""

from __future__ import annotations

import logging

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from ..core.helpers import (
    async_get_unmanaged_openhvac_candidates,
)
from .handlers.candidates import (
    ws_adopt_node,
)
from .handlers.common import (
    WS_TYPE_ADOPT_NODE,
    WS_TYPE_BATCH_FLASH,
    WS_TYPE_CANCEL_FLASH,
    WS_TYPE_FLASH_NODE,
    WS_TYPE_FOCUS_NODE,
    WS_TYPE_GET_FLEET,
    WS_TYPE_GET_RELEASE_NOTES,
    WS_TYPE_PROBE_NODE,
    WS_TYPE_REFRESH_FLEET,
    WS_TYPE_REQUEST_DIAGNOSTICS,
    WS_TYPE_RESTART_NODE,
    WS_TYPE_ROLLBACK_NODE,
    WS_TYPE_SAVE_METADATA,
    WS_TYPE_SET_VERBOSE_DEBUG,
    WS_TYPE_SUBSCRIBE_FLEET,
    WS_TYPE_TERMINAL_SEND,
    WS_TYPE_TERMINAL_SUBSCRIBE,
    get_hub as _get_hub,
    resolve_target_node as _resolve_target_node,
    serialize_fleet_payload,
)
from .handlers.firmware import (
    ws_batch_flash,
    ws_cancel_flash,
    ws_flash_node,
    ws_get_release_notes,
    ws_restart_node,
    ws_rollback_node,
)
from .handlers.fleet import (
    ws_focus_node,
    ws_get_fleet,
    ws_probe_node,
    ws_refresh_fleet,
    ws_save_metadata,
    ws_subscribe_fleet,
)
from .handlers.terminal import (
    ws_request_diagnostics,
    ws_send_terminal,
    ws_set_verbose_debug,
    ws_subscribe_terminal,
)

_LOGGER = logging.getLogger(__name__)

# Complete tuple of WebSocket command descriptors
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

__all__ = [
    "ALL_WS_COMMANDS",
    "WS_TYPE_ADOPT_NODE",
    "WS_TYPE_BATCH_FLASH",
    "WS_TYPE_CANCEL_FLASH",
    "WS_TYPE_FLASH_NODE",
    "WS_TYPE_FOCUS_NODE",
    "WS_TYPE_GET_FLEET",
    "WS_TYPE_GET_RELEASE_NOTES",
    "WS_TYPE_PROBE_NODE",
    "WS_TYPE_REFRESH_FLEET",
    "WS_TYPE_REQUEST_DIAGNOSTICS",
    "WS_TYPE_RESTART_NODE",
    "WS_TYPE_ROLLBACK_NODE",
    "WS_TYPE_SAVE_METADATA",
    "WS_TYPE_SET_VERBOSE_DEBUG",
    "WS_TYPE_SUBSCRIBE_FLEET",
    "WS_TYPE_TERMINAL_SEND",
    "WS_TYPE_TERMINAL_SUBSCRIBE",
    "_get_hub",
    "_resolve_target_node",
    "async_get_unmanaged_openhvac_candidates",
    "async_register_websocket_commands",
    "serialize_fleet_payload",
    "ws_adopt_node",
    "ws_batch_flash",
    "ws_cancel_flash",
    "ws_flash_node",
    "ws_focus_node",
    "ws_get_fleet",
    "ws_get_release_notes",
    "ws_probe_node",
    "ws_refresh_fleet",
    "ws_request_diagnostics",
    "ws_restart_node",
    "ws_rollback_node",
    "ws_save_metadata",
    "ws_send_terminal",
    "ws_set_verbose_debug",
    "ws_subscribe_fleet",
    "ws_subscribe_terminal",
]


@callback
def async_register_websocket_commands(hass: HomeAssistant) -> None:
    """Register all LinkerLabs WebSocket commands."""
    for cmd in ALL_WS_COMMANDS:
        websocket_api.async_register_command(hass, cmd)
