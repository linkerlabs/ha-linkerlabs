"""Tests for LinkerLabs WebSocket fleet API."""

from __future__ import annotations

from pathlib import Path
import sys
from unittest.mock import AsyncMock, MagicMock

_REPO_ROOT = Path(__file__).parents[1]
if str(_REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(_REPO_ROOT))

_COMPONENT_PATH = _REPO_ROOT / "custom_components" / "linkerlabs"
if str(_COMPONENT_PATH) not in sys.path:
    sys.path.insert(0, str(_COMPONENT_PATH))

import pytest
from custom_components.linkerlabs.const import DOMAIN
from custom_components.linkerlabs.core.hub import OpenHVACFleetHub
from custom_components.linkerlabs.websocket.commands import (
    ALL_WS_COMMANDS,
    async_register_websocket_commands,
)
from custom_components.linkerlabs.websocket.handlers.firmware import (
    ws_acknowledge_rollback,
    ws_dismiss_rollback_alert,
    ws_flash_manual,
    ws_flash_node,
)
from custom_components.linkerlabs.websocket.handlers.fleet import (
    ws_focus_node,
    ws_get_fleet,
    ws_probe_node,
    ws_save_metadata,
    ws_subscribe_fleet,
)
from custom_components.linkerlabs.websocket.handlers.terminal import (
    ws_request_diagnostics,
    ws_send_terminal,
    ws_subscribe_terminal,
)

def _hub_with(hass, nodes: dict) -> OpenHVACFleetHub:
    """A real FleetHub pre-populated with `nodes` (keyed by config-entry id)."""
    hub = OpenHVACFleetHub(hass)
    hub._nodes.update(nodes)
    return hub



@pytest.mark.asyncio
async def test_ws_get_fleet_empty():
    """Test getting fleet when no nodes are registered."""
    mock_hass = MagicMock()
    mock_hass.data = {DOMAIN: _hub_with(mock_hass, {})}
    mock_connection = MagicMock()

    msg = {"id": 1, "type": "linkerlabs/fleet/get_devices"}

    with pytest.MonkeyPatch.context() as mp:
        mp.setattr(
            "custom_components.linkerlabs.websocket.handlers.common.async_get_unmanaged_openhvac_candidates",
            lambda hass: [],
        )
        ws_get_fleet(mock_hass, mock_connection, msg)

    mock_connection.send_result.assert_called_once()
    result = mock_connection.send_result.call_args[0][1]
    assert result["product"] == "OpenHVAC"
    assert result["fleet_count"] == 0
    assert result["managed_nodes"] == []
    assert result["unmanaged_candidates"] == []


@pytest.mark.asyncio
async def test_ws_get_fleet_with_nodes():
    """Test getting fleet with an active managed coordinator."""
    from custom_components.linkerlabs.coordinator import OpenHVACCoordinator

    class MockCoordinator(OpenHVACCoordinator):
        def __init__(self) -> None:
            pass

    mock_hass = MagicMock()
    mock_coord = MockCoordinator()
    mock_coord.to_fleet_node_dict = MagicMock(return_value={
        "node_id": "openhvac_974b30",
        "name": "Living Room AC",
        "mac": "a0:a3:b3:97:4b:30",
        "brand": "mitsubishi",
        "installed_version": "1.0.0",
        "active_slot": "ota_0",
    })

    mock_hass.data = {DOMAIN: _hub_with(mock_hass, {"entry_1": mock_coord})}
    mock_connection = MagicMock()

    msg = {"id": 2, "type": "linkerlabs/fleet/get_devices"}

    with pytest.MonkeyPatch.context() as mp:
        mp.setattr(
            "custom_components.linkerlabs.websocket.handlers.common.async_get_unmanaged_openhvac_candidates",
            lambda hass: [],
        )
        ws_get_fleet(mock_hass, mock_connection, msg)

    mock_connection.send_result.assert_called_once()
    result = mock_connection.send_result.call_args[0][1]
    assert result["fleet_count"] == 1
    assert result["managed_nodes"][0]["node_id"] == "openhvac_974b30"


@pytest.mark.asyncio
async def test_ws_flash_node_success():
    """Test triggering firmware flash via websocket command."""
    mock_hass = MagicMock()
    mock_coord = MagicMock()
    mock_coord.clean_mac = "974b30"
    mock_coord.mac = "a0:a3:b3:97:4b:30"
    mock_coord.async_flash_target_firmware = AsyncMock()

    mock_hass.data = {DOMAIN: _hub_with(mock_hass, {"entry_123": mock_coord})}
    mock_connection = MagicMock()

    msg = {
        "id": 3,
        "type": "linkerlabs/fleet/flash_node",
        "entry_id": "entry_123",
        "target_brand": "daikin",
        "target_version": "1.0.1",
    }

    await ws_flash_node(mock_hass, mock_connection, msg)

    mock_connection.send_result.assert_called_once()
    res = mock_connection.send_result.call_args[0][1]
    assert res["success"] is True
    assert res["status"] == "flashing_started"
    mock_hass.async_create_task.assert_called_once()
    coro = mock_hass.async_create_task.call_args[0][0]
    coro.close()


@pytest.mark.asyncio
async def test_ws_flash_node_not_found():
    """Test flash command for non-existent node."""
    mock_hass = MagicMock()
    mock_hass.data = {DOMAIN: _hub_with(mock_hass, {})}
    mock_connection = MagicMock()

    msg = {
        "id": 4,
        "type": "linkerlabs/fleet/flash_node",
        "entry_id": "unknown_node",
    }

    await ws_flash_node(mock_hass, mock_connection, msg)
    mock_connection.send_error.assert_called_once_with(
        4, "node_not_found", "No active LinkerLabs node found for ID 'unknown_node'"
    )


@pytest.mark.asyncio
async def test_ws_flash_manual_success():
    """Test triggering manual firmware flash via websocket command."""
    mock_hass = MagicMock()
    mock_coord = MagicMock()
    mock_coord.clean_mac = "974b30"
    mock_coord.mac = "a0:a3:b3:97:4b:30"
    mock_coord.async_flash_manual_binary = AsyncMock()

    mock_hass.data = {DOMAIN: _hub_with(mock_hass, {"entry_123": mock_coord})}
    mock_connection = MagicMock()

    msg = {
        "id": 5,
        "type": "linkerlabs/fleet/flash_manual",
        "entry_id": "entry_123",
        "staging_id": "stage-uuid-456",
    }

    await ws_flash_manual(mock_hass, mock_connection, msg)

    mock_connection.send_result.assert_called_once()
    res = mock_connection.send_result.call_args[0][1]
    assert res["success"] is True
    assert res["status"] == "flashing_started"
    mock_hass.async_create_task.assert_called_once()
    coro = mock_hass.async_create_task.call_args[0][0]
    coro.close()


@pytest.mark.asyncio
async def test_ws_subscribe_fleet():
    """Test subscribing to real-time fleet push updates and listener callbacks."""
    from custom_components.linkerlabs.coordinator import OpenHVACCoordinator

    class MockCoordinator(OpenHVACCoordinator):
        def __init__(self) -> None:
            self._listeners: list[Any] = []

        def async_add_listener(self, update_callback: Any) -> Any:
            self._listeners.append(update_callback)
            return lambda: self._listeners.remove(update_callback) if update_callback in self._listeners else None

        def async_update_listeners(self) -> None:
            for listener in list(self._listeners):
                listener()

    mock_hass = MagicMock()
    mock_coord = MockCoordinator()
    mock_coord.to_fleet_node_dict = MagicMock(return_value={
        "node_id": "openhvac_974b30",
        "name": "Living Room AC",
        "mac": "a0:a3:b3:97:4b:30",
        "brand": "mitsubishi",
        "installed_version": "1.0.0",
        "active_slot": "ota_0",
    })

    mock_hass.data = {DOMAIN: _hub_with(mock_hass, {"entry_1": mock_coord})}
    mock_connection = MagicMock()
    mock_connection.subscriptions = {}

    msg = {"id": 10, "type": "linkerlabs/fleet/subscribe"}

    with pytest.MonkeyPatch.context() as mp:
        mp.setattr(
            "custom_components.linkerlabs.websocket.handlers.common.async_get_unmanaged_openhvac_candidates",
            lambda hass: [],
        )
        ws_subscribe_fleet(mock_hass, mock_connection, msg)

    # 1. Acknowledged subscription
    mock_connection.send_result.assert_called_once_with(10)
    # 2. Sent initial snapshot
    mock_connection.send_event.assert_called_once()
    initial_event = mock_connection.send_event.call_args[0][1]
    assert initial_event["fleet_count"] == 1

    # 3. Verify real-time coordinator listener triggers push event
    mock_coord.async_update_listeners()
    assert mock_connection.send_event.call_count == 2

    # 4. Verify cleanup unsubscription
    assert 10 in mock_connection.subscriptions
    mock_connection.subscriptions[10]()
    assert len(mock_coord._listeners) == 0

    # Clean up spawned probe tasks in test mock
    if mock_hass.async_create_task.called:
        for call_item in mock_hass.async_create_task.call_args_list:
            task_coro = call_item[0][0]
            if hasattr(task_coro, "close"):
                task_coro.close()


@pytest.mark.asyncio
async def test_ws_probe_node_success():
    """Test on-demand reachability probe via websocket."""
    from custom_components.linkerlabs.coordinator import OpenHVACCoordinator

    class MockCoordinator(OpenHVACCoordinator):
        def __init__(self) -> None:
            self._listeners = []
            self.mac = "a0:a3:b3:97:4b:30"
            self.entry = MagicMock()
            self.entry.entry_id = "entry_1"
            self.async_check_reachability = AsyncMock(return_value=True)

        def async_update_listeners(self) -> None:
            pass

    mock_hass = MagicMock()
    mock_coord = MockCoordinator()
    mock_hass.data = {DOMAIN: _hub_with(mock_hass, {"entry_1": mock_coord})}
    mock_connection = MagicMock()

    msg = {"id": 11, "type": "linkerlabs/fleet/probe_node", "entry_id": "entry_1"}

    await ws_probe_node(mock_hass, mock_connection, msg)

    mock_connection.send_result.assert_called_once()
    res = mock_connection.send_result.call_args[0][1]
    assert res["success"] is True
    assert res["probed_count"] == 1
    assert res["results"][0]["is_online"] is True
    assert res["results"][0]["node_id"] == "openhvac_a0a3b3974b30"


def test_command_registration():
    """Test that all websocket commands are registered."""
    mock_hass = MagicMock()
    async_register_websocket_commands(mock_hass)
    from homeassistant.components import websocket_api
    assert websocket_api.async_register_command.call_count == len(ALL_WS_COMMANDS)


@pytest.mark.asyncio
async def test_ws_terminal_commands_flow():
    """Test ws_subscribe_terminal and ws_send_terminal."""
    mock_hass = MagicMock()
    mock_conn = MagicMock()
    mock_conn.subscriptions = {}

    hub = OpenHVACFleetHub(mock_hass)
    mock_hass.data = {DOMAIN: hub}

    # Test node not found
    await ws_subscribe_terminal(
        mock_hass,
        mock_conn,
        {"id": 1, "type": "linkerlabs/terminal/subscribe", "entry_id": "nonexistent"},
    )
    mock_conn.send_error.assert_called_with(
        1, "node_not_found", "No active LinkerLabs node found for ID 'nonexistent'"
    )

    # Add mock node
    mock_node = MagicMock()
    mock_node.entry_id = "node_123"
    mock_node.host = "192.168.3.100"
    hub._nodes["node_123"] = mock_node

    # Mock terminal manager methods
    unsub_called = False
    def mock_unsub():
        nonlocal unsub_called
        unsub_called = True

    hub.terminal_manager.async_subscribe = AsyncMock(
        return_value=(mock_unsub, [{"timestamp": "12:00:00", "text": "BOOT", "level": "system"}])
    )
    hub.terminal_manager.async_send = AsyncMock(return_value=None)

    # Test subscribe success
    await ws_subscribe_terminal(
        mock_hass,
        mock_conn,
        {"id": 2, "type": "linkerlabs/terminal/subscribe", "entry_id": "node_123"},
    )
    mock_conn.send_result.assert_called_with(
        2,
        {
            "status": "connected",
            "entry_id": "node_123",
            "host": "192.168.3.100",
            "history": [{"timestamp": "12:00:00", "text": "BOOT", "level": "system"}],
        },
    )
    assert 2 in mock_conn.subscriptions

    # Unsubscribe test
    mock_conn.subscriptions[2]()
    assert unsub_called is True

    # Test send command
    await ws_send_terminal(
        mock_hass,
        mock_conn,
        {"id": 3, "type": "linkerlabs/terminal/send", "entry_id": "node_123", "data": "status"},
    )
    hub.terminal_manager.async_send.assert_called_with("node_123", "status")
    mock_conn.send_result.assert_called_with(3, {"success": True})


@pytest.mark.asyncio
async def test_ws_diagnostics_and_metadata_flow():
    """Test ws_request_diagnostics and ws_save_metadata."""
    mock_hass = MagicMock()
    mock_conn = MagicMock()
    hub = OpenHVACFleetHub(mock_hass)
    mock_node = MagicMock()
    mock_node.clean_mac = "a0a3b3974b30"
    mock_node.async_request_advanced_telemetry = AsyncMock(
        return_value={"v_cold_mv": 3310, "voltage_dip_mv": 45, "free_heap_kb": 180.5}
    )
    hub._nodes["node_123"] = mock_node
    hub.async_save_node_metadata = AsyncMock(
        return_value={"custom_notes": "Tested in server room"}
    )
    mock_hass.data = {DOMAIN: hub}

    # Test diagnostics request
    await ws_request_diagnostics(
        mock_hass,
        mock_conn,
        {"id": 4, "type": "linkerlabs/node/request_diagnostics", "entry_id": "node_123"},
    )
    mock_node.async_request_advanced_telemetry.assert_awaited_once_with(
        subpath="live", timeout=3.0, force=True
    )
    mock_conn.send_result.assert_called_with(
        4,
        {
            "diagnostics": {"v_cold_mv": 3310, "voltage_dip_mv": 45, "free_heap_kb": 180.5},
            "subpath": "live",
        },
    )

    # Test save metadata
    await ws_save_metadata(
        mock_hass,
        mock_conn,
        {
            "id": 5,
            "type": "linkerlabs/node/save_metadata",
            "entry_id": "node_123",
            "custom_notes": "Tested in server room",
            "indoor_model": "MSZ-AP25VGK",
        },
    )
    hub.async_save_node_metadata.assert_awaited_once_with(
        "a0a3b3974b30",
        {"custom_notes": "Tested in server room", "indoor_model": "MSZ-AP25VGK"},
    )
    mock_conn.send_result.assert_called_with(
        5, {"success": True, "metadata": {"custom_notes": "Tested in server room"}}
    )


@pytest.mark.asyncio
async def test_ws_focus_node():
    """Test focusing a node for adaptive telemetry."""
    mock_hass = MagicMock()
    hub = OpenHVACFleetHub(mock_hass)
    mock_hass.data = {DOMAIN: hub}
    mock_conn = MagicMock()

    msg = {
        "id": 6,
        "type": "linkerlabs/fleet/focus_node",
        "node_id": "openhvac_a0a3b3974b30",
    }
    ws_focus_node(mock_hass, mock_conn, msg)

    assert hub.focused_node_id == "openhvac_a0a3b3974b30"
    mock_conn.send_result.assert_called_once_with(
        6, {"success": True, "focused_node_id": "openhvac_a0a3b3974b30"}
    )

    # Test clearing focus
    clear_msg = {
        "id": 7,
        "type": "linkerlabs/fleet/focus_node",
        "node_id": None,
    }
    ws_focus_node(mock_hass, mock_conn, clear_msg)
    assert hub.focused_node_id is None
    mock_conn.send_result.assert_called_with(
        7, {"success": True, "focused_node_id": None}
    )


@pytest.mark.asyncio
async def test_ws_dismiss_and_acknowledge_rollback_alert():
    """Test dismissing and acknowledging hardware rollback alert via WebSocket commands."""
    mock_hass = MagicMock()
    hub = OpenHVACFleetHub(mock_hass)
    mock_hass.data = {DOMAIN: hub}

    mock_node = MagicMock()
    mock_node.entry_id = "entry_123"
    mock_node.node_id = "openhvac_a0a3b3974b30"
    mock_node.clean_mac = "a0a3b3974b30"
    mock_node.async_clear_rollback_alert = AsyncMock()

    hub._nodes = {
        "entry_123": mock_node,
        "a0a3b3974b30": mock_node,
        "openhvac_a0a3b3974b30": mock_node,
    }

    mock_conn = MagicMock()

    # 1. Test dismiss via entry_id
    dismiss_msg = {
        "id": 8,
        "type": "linkerlabs/fleet/dismiss_rollback_alert",
        "entry_id": "entry_123",
    }
    await ws_dismiss_rollback_alert(mock_hass, mock_conn, dismiss_msg)
    mock_node.async_clear_rollback_alert.assert_awaited_once()
    mock_conn.send_result.assert_called_with(8, {"success": True})

    # 2. Test acknowledge alias via node_id
    mock_node.async_clear_rollback_alert.reset_mock()
    ack_msg = {
        "id": 9,
        "type": "linkerlabs/node/acknowledge_rollback",
        "node_id": "openhvac_a0a3b3974b30",
    }
    await ws_acknowledge_rollback(mock_hass, mock_conn, ack_msg)
    mock_node.async_clear_rollback_alert.assert_awaited_once()
    mock_conn.send_result.assert_called_with(9, {"success": True})


@pytest.mark.asyncio
async def test_ws_recipe_commands_start_or_reject():
    """Recipe commands validate synchronously, start the FSM, or return recipe_rejected."""
    from custom_components.linkerlabs.core.node_recipe import RecipeError
    from custom_components.linkerlabs.websocket.handlers.recipes import (
        ws_apply_recipe,
        ws_revert_recipe,
        ws_use_default_recipe,
    )

    mock_hass = MagicMock()
    hub = OpenHVACFleetHub(mock_hass)
    mock_hass.data = {DOMAIN: hub}
    mock_node = MagicMock()
    hub._nodes = {"entry_123": mock_node}
    mock_conn = MagicMock()

    await ws_apply_recipe(
        mock_hass, mock_conn, {"id": 10, "entry_id": "entry_123", "recipe_id": "AS-12UW4RYDTV02"}
    )
    mock_node.recipe.start_apply.assert_called_once_with("AS-12UW4RYDTV02", None)
    mock_conn.send_result.assert_called_with(10, {"started": True})

    mock_node.recipe.start_revert.side_effect = RecipeError("Nothing to go back to")
    await ws_revert_recipe(mock_hass, mock_conn, {"id": 11, "entry_id": "entry_123"})
    mock_conn.send_error.assert_called_with(11, "recipe_rejected", "Nothing to go back to")

    await ws_use_default_recipe(mock_hass, mock_conn, {"id": 12, "entry_id": "entry_123"})
    mock_node.recipe.start_use_brand_default.assert_called_once()
    mock_conn.send_result.assert_called_with(12, {"started": True})

