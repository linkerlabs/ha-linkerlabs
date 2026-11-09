"""WebSocket command handlers for LinkerLabs Fleet Management."""

from __future__ import annotations

import asyncio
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
WS_TYPE_SUBSCRIBE_FLEET = f"{DOMAIN}/fleet/subscribe"
WS_TYPE_FLASH_NODE = f"{DOMAIN}/fleet/flash_node"
WS_TYPE_REFRESH_FLEET = f"{DOMAIN}/fleet/refresh"
WS_TYPE_PROBE_NODE = f"{DOMAIN}/fleet/probe_node"


def serialize_fleet_payload(hass: HomeAssistant) -> dict[str, Any]:
    """Serialize all managed OpenHVAC coordinators and unmanaged candidates into a standard DTO."""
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

    @callback
    def _send_fleet_update() -> None:
        """Push real-time fleet snapshot to this active client connection."""
        connection.send_event(msg_id, serialize_fleet_payload(hass))

    coordinators: dict[str, Any] = hass.data.get(DOMAIN, {})
    unsubs: list[Any] = []
    for coord in coordinators.values():
        if isinstance(coord, OpenHVACCoordinator) and hasattr(coord, "async_add_listener"):
            unsubs.append(coord.async_add_listener(_send_fleet_update))
            if hasattr(hass, "async_create_task") and hasattr(coord, "async_check_reachability"):
                hass.async_create_task(coord.async_check_reachability(timeout=1.0))

    @callback
    def _unsubscribe() -> None:
        """Clean up listeners when client disconnects or unmounts."""
        for unsub in unsubs:
            unsub()

    connection.subscriptions[msg_id] = _unsubscribe
    connection.send_result(msg_id)
    # Immediately dispatch initial state snapshot to the client
    connection.send_event(msg_id, serialize_fleet_payload(hass))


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
    for coord in list(coordinators.values()):
        if isinstance(coord, OpenHVACCoordinator):
            await coord.async_refresh_releases(force_refresh=True)
            await coord.async_check_reachability(timeout=1.0)
            coord.async_update_listeners()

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
    coordinators: dict[str, Any] = hass.data.get(DOMAIN, {})

    if entry_id:
        coord = coordinators.get(entry_id)
        if not coord or not isinstance(coord, OpenHVACCoordinator):
            connection.send_error(
                msg["id"],
                "node_not_found",
                f"No active LinkerLabs node found for ID '{entry_id}'",
            )
            return
        target_coords = [coord]
    else:
        target_coords = [
            c for c in coordinators.values() if isinstance(c, OpenHVACCoordinator)
        ]

    results: list[dict[str, Any]] = []
    loop = asyncio.get_running_loop()
    for coord in target_coords:
        start_time = loop.time()
        is_online = await coord.async_check_reachability(timeout=1.0)
        elapsed_ms = round((loop.time() - start_time) * 1000, 1)
        coord.async_update_listeners()
        results.append({
            "entry_id": coord.entry.entry_id,
            "node_id": f"openhvac_{coord.clean_mac}",
            "is_online": is_online,
            "latency_ms": elapsed_ms,
        })

    connection.send_result(
        msg["id"],
        {
            "success": True,
            "probed_count": len(results),
            "results": results,
        },
    )


@callback
def async_register_websocket_commands(hass: HomeAssistant) -> None:
    """Register all LinkerLabs WebSocket commands."""
    websocket_api.async_register_command(hass, ws_get_fleet)
    websocket_api.async_register_command(hass, ws_subscribe_fleet)
    websocket_api.async_register_command(hass, ws_flash_node)
    websocket_api.async_register_command(hass, ws_refresh_fleet)
    websocket_api.async_register_command(hass, ws_probe_node)
