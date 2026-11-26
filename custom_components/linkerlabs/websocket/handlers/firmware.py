"""Firmware flashing, restart, rollback, batch OTA, and release notes WebSocket handlers."""

from __future__ import annotations

import logging
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant

from ...core.helpers import clean_mac
from .common import (
    WS_TYPE_ACKNOWLEDGE_ROLLBACK,
    WS_TYPE_BATCH_FLASH,
    WS_TYPE_CANCEL_FLASH,
    WS_TYPE_DISMISS_ROLLBACK_ALERT,
    WS_TYPE_FLASH_MANUAL,
    WS_TYPE_FLASH_NODE,
    WS_TYPE_GET_RELEASE_NOTES,
    WS_TYPE_RESET_HVAC_CONFIG,
    WS_TYPE_RESTART_NODE,
    WS_TYPE_ROLLBACK_NODE,
    WS_TYPE_SET_HVAC_POLARITY,
    WS_TYPE_SET_NODE_CHANNEL,
    get_hub,
    resolve_target_node,
)

_LOGGER = logging.getLogger(__name__)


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
    _, target_node = resolve_target_node(hass, connection, msg)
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

        async def _run_flash() -> None:
            try:
                await target_node.async_flash_target_firmware(
                    brand=target_brand,
                    version=target_version,
                )
            except Exception as err:
                _LOGGER.debug(
                    "Background OTA flash task completed with error for %s: %s",
                    getattr(target_node, "mac", entry_id),
                    err,
                )

        hass.async_create_task(
            _run_flash(),
            name=f"openhvac_flash_{clean_mac_val}",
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
    vol.Required("type"): WS_TYPE_FLASH_MANUAL,
    vol.Required("entry_id"): str,
    vol.Required("staging_id"): str,
})
@websocket_api.async_response
async def ws_flash_manual(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Trigger manual OTA flashing of a pre-staged binary on a specific OpenHVAC node."""
    entry_id = msg["entry_id"]
    staging_id = msg["staging_id"]
    _, target_node = resolve_target_node(hass, connection, msg)
    if not target_node:
        return

    _LOGGER.info(
        "WebSocket manual flash requested for node %s with staging_id %s",
        getattr(target_node, "mac", entry_id),
        staging_id,
    )

    try:
        clean_mac_val = getattr(target_node, "clean_mac", clean_mac(entry_id))

        async def _run_manual_flash() -> None:
            try:
                await target_node.async_flash_manual_binary(staging_id=staging_id)
            except Exception as err:
                _LOGGER.error(
                    "Background manual OTA flash task failed for %s: %s",
                    getattr(target_node, "mac", entry_id),
                    err,
                )

        hass.async_create_task(
            _run_manual_flash(),
            name=f"openhvac_manual_flash_{clean_mac_val}",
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
    _, target_node = resolve_target_node(hass, connection, msg)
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
    _, target_node = resolve_target_node(hass, connection, msg)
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
    _, target_node = resolve_target_node(hass, connection, msg)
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
    hub = get_hub(hass)
    notes = await hub.async_get_release_notes(version, brand=brand)
    connection.send_result(msg["id"], {"version": version, "brand": brand, "release_notes": notes})


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_BATCH_FLASH,
    vol.Required("node_ids"): [str],
    vol.Optional("target_version"): str,
    vol.Optional("target_brand"): str,
})
@websocket_api.async_response
async def ws_batch_flash(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Trigger throttled batch OTA flash across an explicit list of nodes."""
    hub = get_hub(hass)
    res = await hub.async_batch_flash(
        node_ids=msg["node_ids"],
        target_version=msg.get("target_version"),
        target_brand=msg.get("target_brand"),
    )
    connection.send_result(msg["id"], {"success": True, **res})


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_DISMISS_ROLLBACK_ALERT,
    vol.Optional("entry_id"): str,
    vol.Optional("node_id"): str,
})
@websocket_api.async_response
async def ws_dismiss_rollback_alert(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Dismiss a persistent hardware rollback alert for a node."""
    _, target_node = resolve_target_node(hass, connection, msg)
    if not target_node:
        return

    await target_node.async_clear_rollback_alert()
    connection.send_result(msg["id"], {"success": True})


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_ACKNOWLEDGE_ROLLBACK,
    vol.Optional("entry_id"): str,
    vol.Optional("node_id"): str,
})
@websocket_api.async_response
async def ws_acknowledge_rollback(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Acknowledge and dismiss a hardware rollback alert (node-level alias)."""
    await ws_dismiss_rollback_alert(hass, connection, msg)


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_RESET_HVAC_CONFIG,
    vol.Optional("entry_id"): str,
    vol.Optional("node_id"): str,
})
@websocket_api.async_response
async def ws_reset_hvac_config(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Reset HVAC configuration to defaults on node."""
    _, target_node = resolve_target_node(hass, connection, msg)
    if not target_node:
        return
    success = await target_node.async_reset_hvac_config()
    connection.send_result(msg["id"], {"success": success})


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_SET_HVAC_POLARITY,
    vol.Optional("entry_id"): str,
    vol.Optional("node_id"): str,
    vol.Required("inv_rx"): bool,
    vol.Required("inv_tx"): bool,
})
@websocket_api.async_response
async def ws_set_hvac_polarity(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Set HVAC UART polarity on node."""
    _, target_node = resolve_target_node(hass, connection, msg)
    if not target_node:
        return
    inv_rx = bool(msg.get("inv_rx", False))
    inv_tx = bool(msg.get("inv_tx", False))
    success = await target_node.async_set_hvac_polarity(inv_rx, inv_tx)
    connection.send_result(msg["id"], {"success": success})


@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_SET_NODE_CHANNEL,
    vol.Required("entry_id"): str,
    vol.Required("channel"): vol.Any(vol.In(["stable", "prerelease"]), None),
})
@websocket_api.async_response
async def ws_set_node_channel(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Set (or clear, with None) a device's release track override."""
    hub, node = resolve_target_node(hass, connection, msg)
    if not node:
        return
    try:
        await hub.async_set_node_channel(node, msg["channel"])
    except Exception as err:  # noqa: BLE001
        connection.send_error(msg["id"], "set_channel_failed", str(err))
        return
    connection.send_result(
        msg["id"],
        {"success": True, "track": getattr(node, "effective_release_channel", None)},
    )
