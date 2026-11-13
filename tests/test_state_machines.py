"""Unit tests for strict Finite State Machines and domain isolation."""

import asyncio
from unittest.mock import MagicMock
import pytest

from custom_components.linkerlabs.core.node_actions import ActionState, NodeActionsManager
from custom_components.linkerlabs.core.node_ota import NodeOtaManager, OtaState
from custom_components.linkerlabs.net.terminal import OpenHVACTerminalSession, TerminalState


def test_ota_state_machine_lifecycle():
    """Verify OtaState transitions, progress broadcasting, and in-progress property."""
    mock_node = MagicMock()
    mock_node.node_id = "openhvac_test"
    mock_node.entry_id = "entry_123"
    mock_node.hub = MagicMock()

    manager = NodeOtaManager(
        hass=MagicMock(),
        node=mock_node,
        github_manager=MagicMock(),
        ota_client=MagicMock(),
    )

    assert manager.state == OtaState.IDLE
    assert manager.ota_in_progress is False

    # 1. Downloading
    manager.dispatch_progress(OtaState.DOWNLOADING, 0.0, "Downloading v1.0.0...")
    assert manager.state == OtaState.DOWNLOADING
    assert manager.ota_in_progress is True
    assert manager.ota_progress_percentage == 0.0
    mock_node.hub.async_dispatch.assert_called_with(
        "ota_progress",
        {
            "node_id": "openhvac_test",
            "entry_id": "entry_123",
            "in_progress": True,
            "state": "downloading",
            "progress": 0.0,
            "status": "Downloading v1.0.0...",
        },
    )

    # 2. Flashing
    manager.dispatch_progress(OtaState.FLASHING, 45.0, "Writing flash (45%)...")
    assert manager.state == OtaState.FLASHING
    assert manager.ota_in_progress is True

    # 3. Rebooting
    manager.dispatch_progress(OtaState.REBOOTING, 100.0, "Awaiting board reboot...")
    assert manager.state == OtaState.REBOOTING
    assert manager.ota_in_progress is True

    # 4. Completed
    manager.dispatch_progress(OtaState.COMPLETED, 100.0, "Updated successfully")
    assert manager.state == OtaState.COMPLETED
    assert manager.ota_in_progress is False

    # 5. Failed
    manager.dispatch_progress(OtaState.FAILED, 50.0, "Error writing flash")
    assert manager.state == OtaState.FAILED
    assert manager.ota_in_progress is False

    # 6. Legacy bool backward compatibility
    manager.dispatch_progress(True, 10.0, "Downloading release assets...")
    assert manager.state == OtaState.DOWNLOADING
    assert manager.ota_in_progress is True


def test_action_state_machine_and_ota_isolation():
    """Verify ActionState transitions and strict isolation from OTA in-progress state."""
    mock_node = MagicMock()
    mock_node.node_id = "openhvac_test"
    mock_node.entry_id = "entry_123"
    mock_node.hub = MagicMock()

    ota_manager = NodeOtaManager(
        hass=MagicMock(),
        node=mock_node,
        github_manager=MagicMock(),
        ota_client=MagicMock(),
    )
    mock_node.ota = ota_manager

    actions_manager = NodeActionsManager(
        hass=MagicMock(),
        node=mock_node,
    )

    assert actions_manager.state == ActionState.IDLE
    assert actions_manager.action_in_progress is False
    assert ota_manager.ota_in_progress is False

    # Initiate partition rollback
    actions_manager.dispatch_progress(
        ActionState.ROLLING_BACK, 100.0, "Executing guarded slot swap..."
    )
    assert actions_manager.state == ActionState.ROLLING_BACK
    assert actions_manager.action_in_progress is True

    # CRITICAL INVARIANT: OTA in_progress MUST remain False during rollback
    assert ota_manager.ota_in_progress is False

    # Dispatched events verify hub receives action_progress
    mock_node.hub.async_dispatch.assert_any_call(
        "action_progress",
        {
            "node_id": "openhvac_test",
            "entry_id": "entry_123",
            "in_progress": True,
            "state": "rolling_back",
            "progress": 100.0,
            "status": "Executing guarded slot swap...",
        },
    )

    # Rollback completed
    actions_manager.dispatch_progress(
        ActionState.COMPLETED, 100.0, "Rollback complete"
    )
    assert actions_manager.state == ActionState.COMPLETED
    assert actions_manager.action_in_progress is False
    assert ota_manager.ota_in_progress is False


def test_terminal_state_machine():
    """Verify TerminalState transitions and event broadcasts."""
    mock_hass = MagicMock()
    session = OpenHVACTerminalSession(
        hass=mock_hass,
        entry_id="test_node_1",
        host="127.0.0.1",
        port=8888,
    )

    assert session.state == TerminalState.DISCONNECTED
    assert session.is_connected is False

    dispatched = []
    session.add_listener(lambda evt: dispatched.append(evt))

    session._notify_state(TerminalState.CONNECTING)
    assert session.state == TerminalState.CONNECTING
    assert session.is_connected is False
    assert dispatched[-1] == {"type": "state", "state": "connecting"}

    session._notify_state(TerminalState.CONNECTED)
    assert session.state == TerminalState.CONNECTED
    assert session.is_connected is True
    assert dispatched[-1] == {"type": "state", "state": "connected"}

    session._notify_state(TerminalState.RECONNECTING)
    assert session.state == TerminalState.RECONNECTING
    assert session.is_connected is False
    assert dispatched[-1] == {"type": "state", "state": "reconnecting"}

    session._notify_state(TerminalState.ERROR, "Connection refused")
    assert session.state == TerminalState.ERROR
    assert session.is_connected is False
    assert dispatched[-1] == {
        "type": "state",
        "state": "error",
        "detail": "Connection refused",
    }
