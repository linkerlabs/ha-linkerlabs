"""WebSocket command handlers for LinkerLabs Fleet Management."""

from __future__ import annotations

import logging
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from ..const import DOMAIN
from ..coordinator import OpenHVACCoordinator
from ..helpers import (
    async_get_unmanaged_openhvac_candidates,
    clean_mac,
)

_LOGGER = logging.getLogger(__name__)

WS_TYPE_GET_FLEET = f"{DOMAIN}/fleet/get_devices"
WS_TYPE_FLASH_NODE = f"{DOMAIN}/fleet/flash_node"
WS_TYPE_REFRESH_FLEET = f"{DOMAIN}/fleet/refresh"


@callback
@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_GET_FLEET,
})
def ws_get_fleet(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return all managed OpenHVAC fleet nodes and unmanaged candidates."""
    coordinators: dict[str, Any] = hass.data.get(DOMAIN, {})

    managed_nodes = [
        coord.to_fleet_node_dict()
        for coord in coordinators.values()
        if isinstance(coord, OpenHVACCoordinator)
    ]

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

    connection.send_result(
        msg["id"],
        {
            "product": "OpenHVAC",
            "fleet_count": len(managed_nodes),
            "managed_nodes": managed_nodes,
            "unmanaged_candidates": unmanaged,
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
    target_brand = msg.get("target_brand")
    target_version = msg.get("target_version")

    coordinator: OpenHVACCoordinator | None = hass.data.get(DOMAIN, {}).get(entry_id)
    if not coordinator:
        # Fallback: check if entry_id was passed as a MAC
        clean_target = clean_mac(entry_id)
        for coord in hass.data.get(DOMAIN, {}).values():
            if isinstance(coord, OpenHVACCoordinator) and coord.clean_mac == clean_target:
                coordinator = coord
                break

    if not coordinator:
        connection.send_error(
            msg["id"],
            "node_not_found",
            f"No active LinkerLabs node found for ID '{entry_id}'",
        )
        return

    _LOGGER.info(
        "WebSocket flash requested for node %s: brand=%s, version=%s",
        coordinator.mac,
        target_brand,
        target_version,
    )

    try:
        hass.async_create_task(
            coordinator.async_flash_target_firmware(
                brand=target_brand,
                version=target_version,
            )
        )
        connection.send_result(
            msg["id"],
            {
                "success": True,
                "node_id": f"openhvac_{coordinator.clean_mac}",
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
    coordinators: dict[str, Any] = hass.data.get(DOMAIN, {})
    for coord in coordinators.values():
        if isinstance(coord, OpenHVACCoordinator):
            await coord.async_refresh_releases(force_refresh=True)

    connection.send_result(msg["id"], {"success": True, "refreshed": True})


@callback
def async_register_websocket_commands(hass: HomeAssistant) -> None:
    """Register all LinkerLabs WebSocket commands."""
    websocket_api.async_register_command(hass, ws_get_fleet)
    websocket_api.async_register_command(hass, ws_flash_node)
    websocket_api.async_register_command(hass, ws_refresh_fleet)
