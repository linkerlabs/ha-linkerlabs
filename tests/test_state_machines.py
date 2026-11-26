"""Unit tests for strict Finite State Machines and domain isolation."""

import asyncio
from unittest.mock import AsyncMock, MagicMock, patch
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
            "ac_response": None,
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


@pytest.mark.asyncio
async def test_actions_manager_async_restart_success(monkeypatch):
    """Verify async_restart triggers the ESPHome restart button, settles, and detects reconnect."""
    mock_hass = MagicMock()
    mock_node = MagicMock()
    mock_node.node_id = "openhvac_test"
    mock_node.host = "192.168.1.50"
    mock_node.mac = "AA:BB:CC:DD:EE:FF"
    mock_node.hub = MagicMock()

    # Fast-forward sleep
    async def mock_sleep(seconds):
        pass

    monkeypatch.setattr(asyncio, "sleep", mock_sleep)

    # Mock parent device and entity registry
    mock_parent = MagicMock()
    mock_parent.id = "parent_device_123"
    monkeypatch.setattr(
        "custom_components.linkerlabs.core.node_actions.async_get_parent_device",
        lambda hass, mac: mock_parent,
    )

    mock_btn_entry = MagicMock()
    mock_btn_entry.domain = "button"
    mock_btn_entry.entity_id = "button.openhvac_restart"
    mock_btn_entry.platform = "esphome"

    mock_ent_reg = MagicMock()
    monkeypatch.setattr(
        "custom_components.linkerlabs.core.node_actions.er.async_get",
        lambda hass: mock_ent_reg,
    )
    monkeypatch.setattr(
        "custom_components.linkerlabs.core.node_actions.er.async_entries_for_device",
        lambda reg, dev_id: [mock_btn_entry],
    )

    async def mock_async_call(domain, service, data, blocking=True):
        return None

    mock_hass.services.async_call = mock_async_call

    # Reachability returns True on check
    mock_node.async_check_reachability = MagicMock()
    async def _mock_reachability(timeout):
        return True
    mock_node.async_check_reachability.side_effect = _mock_reachability

    actions = NodeActionsManager(mock_hass, mock_node)
    result = await actions.async_restart()

    assert result is True
    assert actions.state == ActionState.COMPLETED
    assert actions.action_in_progress is False


@pytest.mark.asyncio
async def test_actions_manager_async_restart_no_button(monkeypatch):
    """Verify async_restart gracefully fails when no parent restart button is found."""
    mock_hass = MagicMock()
    mock_node = MagicMock()
    mock_node.node_id = "openhvac_test"
    mock_node.mac = "AA:BB:CC:DD:EE:FF"
    mock_node.hub = MagicMock()

    monkeypatch.setattr(
        "custom_components.linkerlabs.core.node_actions.async_get_parent_device",
        lambda hass, mac: None,
    )

    actions = NodeActionsManager(mock_hass, mock_node)
    result = await actions.async_restart()

    assert result is False
    assert actions.state == ActionState.FAILED
    assert actions.action_in_progress is False


def test_node_async_persist_firmware_state():
    """Verify async_persist_firmware_state updates in-memory and persists ConfigEntry data."""
    from custom_components.linkerlabs.core.node import OpenHVACNodeController

    mock_hass = MagicMock()
    mock_entry = MagicMock()
    mock_entry.entry_id = "test_entry"
    mock_entry.data = {
        "mac": "AA:BB:CC:DD:EE:FF",
        "firmware_version": "1.0.0",
        "active_slot": "ota_0",
        "brand": "mitsubishi",
    }

    mock_entry.options = {}

    controller = OpenHVACNodeController(
        hass=mock_hass,
        entry=mock_entry,
    )

    # Persist a new version and slot
    success = controller.async_persist_firmware_state(
        firmware_version="1.2.0",
        active_slot="ota_1",
        brand="daikin",
    )

    assert success is True
    assert controller.installed_version == "1.2.0"
    assert controller.active_slot == "ota_1"
    assert controller.brand == "daikin"

    mock_hass.config_entries.async_update_entry.assert_called_once_with(
        mock_entry,
        data={
            "mac": "AA:BB:CC:DD:EE:FF",
            "firmware_version": "1.2.0",
            "active_slot": "ota_1",
            "brand": "daikin",
        },
    )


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


@pytest.mark.asyncio
async def test_actions_manager_async_rollback_via_native_service():
    """Verify async_rollback invokes the native ESPHome rollback_boot_slot service first."""
    mock_hass = MagicMock()
    mock_hass.services.async_call = AsyncMock()
    mock_node = MagicMock()
    mock_node.mac = "AA:BB:CC:DD:EE:FF"
    mock_node.active_slot = "ota_0"
    mock_node.installed_version = "v1.0.0"
    mock_node.async_check_reachability = AsyncMock(return_value=True)
    mock_node.async_request_advanced_telemetry = AsyncMock(return_value={"running_slot": "ota_1", "firmware_version": "v1.0.0"})

    mock_rpc = MagicMock()
    mock_rpc.resolve_esphome_service_name.return_value = "openhvac_rollback_boot_slot"
    mock_node.telemetry.rpc = mock_rpc

    manager = NodeActionsManager(hass=mock_hass, node=mock_node)

    async def _mock_call(domain, service, blocking=True):
        manager.handle_trial_started("ota_1", "v1.0.0")
    mock_hass.services.async_call.side_effect = _mock_call

    with patch("asyncio.sleep", new=AsyncMock()):
        result = await manager.async_rollback()

    assert result is True
    mock_hass.services.async_call.assert_called_once_with(
        "esphome",
        "openhvac_rollback_boot_slot",
        blocking=True,
    )
    assert manager.state == ActionState.COMPLETED


@pytest.mark.asyncio
async def test_actions_manager_async_set_verbose_debug_via_native_service():
    """Verify async_set_verbose_debug invokes native ESPHome set_verbose_debug service."""
    mock_hass = MagicMock()
    mock_hass.services.async_call = AsyncMock()
    mock_node = MagicMock()
    mock_node.mac = "AA:BB:CC:DD:EE:FF"

    mock_rpc = MagicMock()
    mock_rpc.resolve_esphome_service_name.return_value = "openhvac_set_verbose_debug"
    mock_node.telemetry.rpc = mock_rpc

    manager = NodeActionsManager(hass=mock_hass, node=mock_node)

    assert manager.is_verbose_debug is False
    res = await manager.async_set_verbose_debug(True)
    assert res is True
    assert manager.is_verbose_debug is True

    mock_hass.services.async_call.assert_called_once_with(
        "esphome",
        "openhvac_set_verbose_debug",
        {"enable": True},
        blocking=True,
    )


@pytest.mark.asyncio
async def test_actions_manager_async_reset_hvac_config_via_native_service():
    """Verify async_reset_hvac_config invokes native ESPHome reset_hvac_config service."""
    mock_hass = MagicMock()
    mock_hass.services.async_call = AsyncMock()
    mock_node = MagicMock()
    mock_node.mac = "AA:BB:CC:DD:EE:FF"

    mock_rpc = MagicMock()
    mock_rpc.resolve_esphome_service_name.return_value = "openhvac_reset_hvac_config"
    mock_node.telemetry.rpc = mock_rpc

    manager = NodeActionsManager(hass=mock_hass, node=mock_node)
    res = await manager.async_reset_hvac_config()
    assert res is True

    mock_hass.services.async_call.assert_called_once_with(
        "esphome",
        "openhvac_reset_hvac_config",
        blocking=True,
    )


@pytest.mark.asyncio
async def test_actions_manager_async_set_hvac_polarity_via_native_service():
    """Verify async_set_hvac_polarity invokes native ESPHome set_hvac_polarity service."""
    mock_hass = MagicMock()
    mock_hass.services.async_call = AsyncMock()
    mock_node = MagicMock()
    mock_node.mac = "AA:BB:CC:DD:EE:FF"

    mock_rpc = MagicMock()
    mock_rpc.resolve_esphome_service_name.return_value = "openhvac_set_hvac_polarity"
    mock_node.telemetry.rpc = mock_rpc

    manager = NodeActionsManager(hass=mock_hass, node=mock_node)
    res = await manager.async_set_hvac_polarity(inv_rx=True, inv_tx=False)
    assert res is True

    mock_hass.services.async_call.assert_called_once_with(
        "esphome",
        "openhvac_set_hvac_polarity",
        {"inv_rx": True, "inv_tx": False},
        blocking=True,
    )


def test_ota_trial_telemetry_unblocked():
    """Verify routine telemetry is unblocked during OTA trial probation (VERIFYING_SLOT)."""
    from custom_components.linkerlabs.core.node_telemetry import NodeTelemetryManager, TelemetryState

    mock_node = MagicMock()
    mock_node.node_id = "openhvac_test"
    mock_node.entry_id = "entry_123"
    mock_node.mac = "AA:BB:CC:DD:EE:FF"
    mock_node.is_online = True
    mock_node.is_verbose_debug = False
    mock_hub = MagicMock()
    mock_hub.has_active_subscribers = True
    mock_hub.focused_node_id = None
    mock_node.hub = mock_hub

    ota_manager = NodeOtaManager(
        hass=MagicMock(),
        node=mock_node,
        github_manager=MagicMock(),
        ota_client=MagicMock(),
    )
    mock_node._ota = ota_manager
    mock_node.is_flashing_or_rebooting = ota_manager.is_flashing_or_rebooting

    telem = NodeTelemetryManager(MagicMock(), mock_node.mac, node=mock_node)

    # 1. Idle -> ECO
    assert ota_manager.is_flashing_or_rebooting is False
    assert telem.evaluate_state() == TelemetryState.ECO

    # 2. Flashing (LAN streaming port 3232) -> OFF (telemetry shielded)
    ota_manager.dispatch_progress(OtaState.FLASHING, 50.0, "Writing flash...")
    mock_node.is_flashing_or_rebooting = ota_manager.is_flashing_or_rebooting
    assert ota_manager.is_flashing_or_rebooting is True
    assert telem.evaluate_state() == TelemetryState.OFF

    # 3. Rebooting -> OFF (shielded while board resets)
    ota_manager.dispatch_progress(OtaState.REBOOTING, 100.0, "Awaiting reboot...")
    mock_node.is_flashing_or_rebooting = ota_manager.is_flashing_or_rebooting
    assert ota_manager.is_flashing_or_rebooting is True
    assert telem.evaluate_state() == TelemetryState.OFF

    # 4. Verifying Slot (Trial Probation) -> UNBLOCKED! Telemetry flows normally
    ota_manager.dispatch_progress(OtaState.VERIFYING_SLOT, 100.0, "Probation: Qualifying stability (30s)...")
    mock_node.is_flashing_or_rebooting = ota_manager.is_flashing_or_rebooting
    assert ota_manager.is_flashing_or_rebooting is False
    assert telem.evaluate_state() == TelemetryState.ECO

