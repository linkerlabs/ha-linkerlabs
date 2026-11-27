"""WebSocket API module for LinkerLabs Firmware Manager."""

from __future__ import annotations

import logging

from homeassistant.core import HomeAssistant

from .commands import async_register_websocket_commands

_LOGGER = logging.getLogger(__name__)


def async_setup_websocket(hass: HomeAssistant) -> None:
    """Set up LinkerLabs WebSocket API endpoints."""
    async_register_websocket_commands(hass)
    _LOGGER.debug("LinkerLabs WebSocket API registered")
