"""WebSocket command registration for LinkerLabs Fleet Management."""

from __future__ import annotations

import logging
from typing import TYPE_CHECKING, Any

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant

from .handlers.activity import ws_get_activity
from .handlers.candidates import ws_adopt_node, ws_remove_node, ws_rename_node
from .handlers.failures import ws_dismiss_failure
from .handlers.firmware import (
    ws_acknowledge_rollback,
    ws_batch_flash,
    ws_cancel_flash,
    ws_dismiss_rollback_alert,
    ws_flash_manual,
    ws_flash_node,
    ws_get_release_notes,
    ws_restart_node,
    ws_rollback_node,
    ws_set_node_channel,
)
from .handlers.fleet import (
    ws_focus_node,
    ws_get_fleet,
    ws_probe_node,
    ws_refresh_fleet,
    ws_save_metadata,
    ws_subscribe_fleet,
)
from .handlers.recipes import ws_apply_recipe, ws_revert_recipe, ws_use_default_recipe
from .handlers.restarts import ws_get_restarts
from .handlers.setup import ws_setup_complete, ws_setup_reset
from .handlers.support import ws_support_cancel, ws_support_collect, ws_support_watch
from .handlers.terminal import (
    ws_request_diagnostics,
    ws_send_terminal,
    ws_set_verbose_debug,
    ws_subscribe_terminal,
)

if TYPE_CHECKING:
    from collections.abc import Sequence

_LOGGER = logging.getLogger(__name__)

# Complete registration list for all LinkerLabs WebSocket endpoints
ALL_WS_COMMANDS: Sequence[Any] = (
    # Fleet lifecycle & telemetry
    ws_get_fleet,
    ws_subscribe_fleet,
    ws_refresh_fleet,
    ws_probe_node,
    ws_save_metadata,
    ws_focus_node,
    # Firmware & maintenance actions
    ws_flash_node,
    ws_flash_manual,
    ws_cancel_flash,
    ws_dismiss_rollback_alert,
    ws_acknowledge_rollback,
    ws_restart_node,
    ws_rollback_node,
    ws_batch_flash,
    ws_set_node_channel,
    ws_get_release_notes,
    ws_dismiss_failure,
    ws_get_activity,
    ws_get_restarts,
    # HVAC connection recipes
    ws_apply_recipe,
    ws_revert_recipe,
    ws_use_default_recipe,
    # Setup state (onboarding, reset)
    ws_setup_complete,
    ws_setup_reset,
    # Support bundle (collect diagnostics)
    ws_support_collect,
    ws_support_watch,
    ws_support_cancel,
    # Unmanaged candidates
    ws_adopt_node,
    ws_remove_node,
    ws_rename_node,
    # Real-time DiagStream terminal & diagnostics
    ws_subscribe_terminal,
    ws_send_terminal,
    ws_request_diagnostics,
    ws_set_verbose_debug,
)


def async_register_websocket_commands(hass: HomeAssistant) -> None:
    """Register all fleet management WebSocket commands with Home Assistant."""
    _LOGGER.debug("Registering %d LinkerLabs WebSocket API commands", len(ALL_WS_COMMANDS))
    for cmd in ALL_WS_COMMANDS:
        websocket_api.async_register_command(hass, cmd)
