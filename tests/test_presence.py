"""Unit tests for OpenHVAC presence detection and availability handling."""

from __future__ import annotations

import asyncio
from unittest.mock import AsyncMock, MagicMock, patch
import pytest

from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.helpers.update_coordinator import UpdateFailed

from custom_components.linkerlabs.const import DOMAIN
from custom_components.linkerlabs.coordinator import OpenHVACCoordinator
from custom_components.linkerlabs.entity import OpenHVACEntity


@pytest.fixture
def mock_hass():
    """Create a mock HomeAssistant instance."""
    hass = MagicMock()
    hass.states = {}
    hass.data = {}
    return hass


@pytest.fixture
def mock_entry():
    """Create a mock ConfigEntry."""
    entry = MagicMock()
    entry.entry_id = "test_entry_456"
    entry.data = {
        "host": "192.168.3.214",
        "mac": "a0:a3:b3:97:4b:30",
        "model": "openhvac",
        "board_rev": "1.0",
        "brand": "mitsubishi",
        "ota_port": 3232,
    }
    entry.options = {}
    return entry


@pytest.mark.asyncio
async def test_coordinator_handles_state_change_probe(mock_hass, mock_entry):
    """Test that entity state change evaluates adopted entities and updates is_online."""
    coord = OpenHVACCoordinator(mock_hass, mock_entry)
    coord.is_online = False
    coord.async_update_listeners = MagicMock()

    parent_dev = MagicMock()
    parent_dev.id = "parent_device_123"

    ent1 = MagicMock()
    ent1.entity_id = "climate.living_room_ac"
    ent1.platform = "esphome"

    with patch("custom_components.linkerlabs.core.node_presence._resolve_parent_device", return_value=parent_dev), \
         patch("custom_components.linkerlabs.core.node_presence.er.async_get") as mock_er_get, \
         patch("custom_components.linkerlabs.core.node_presence.er.async_entries_for_device", return_value=[ent1]):

        mock_ent_reg = MagicMock()
        mock_er_get.return_value = mock_ent_reg

        # 1. Active entity -> online
        mock_hass.states = {
            "climate.living_room_ac": MagicMock(state="cool"),
        }
        await coord._async_handle_state_change()
        assert coord.is_online is True
        coord.async_update_listeners.assert_called_once()

        # 2. Unavailable entity -> offline
        mock_hass.states = {
            "climate.living_room_ac": MagicMock(state=STATE_UNAVAILABLE),
        }
        await coord._async_handle_state_change()
        assert coord.is_online is False
        assert coord.async_update_listeners.call_count == 2


def test_coordinator_evaluates_online_with_active_child_entities(mock_hass, mock_entry):
    """Test device is online when at least one adopted ESPHome entity has a valid state."""
    with patch("custom_components.linkerlabs.coordinator.async_get_parent_device") as mock_get_parent, \
         patch("custom_components.linkerlabs.coordinator.er.async_get") as mock_er_get:

        parent_dev = MagicMock()
        parent_dev.id = "parent_device_123"
        mock_get_parent.return_value = parent_dev

        ent1 = MagicMock()
        ent1.entity_id = "climate.living_room_ac"
        ent1.platform = "esphome"

        ent2 = MagicMock()
        ent2.entity_id = "sensor.living_room_wifi"
        ent2.platform = "esphome"

        mock_ent_reg = MagicMock()
        mock_ent_reg.entities = {}
        mock_er_get.return_value = mock_ent_reg

        with patch("custom_components.linkerlabs.coordinator.er.async_entries_for_device", return_value=[ent1, ent2]):
            mock_hass.states = {
                "climate.living_room_ac": MagicMock(state="cool"),
                "sensor.living_room_wifi": MagicMock(state=STATE_UNAVAILABLE),
            }

            coord = OpenHVACCoordinator(mock_hass, mock_entry)
            assert coord.evaluate_is_online() is True


def test_coordinator_evaluates_offline_when_all_child_entities_unavailable(mock_hass, mock_entry):
    """Test device transitions to offline when all adopted child entities are unavailable."""
    with patch("custom_components.linkerlabs.coordinator.async_get_parent_device") as mock_get_parent, \
         patch("custom_components.linkerlabs.coordinator.er.async_get") as mock_er_get:

        parent_dev = MagicMock()
        parent_dev.id = "parent_device_123"
        mock_get_parent.return_value = parent_dev

        ent1 = MagicMock()
        ent1.entity_id = "climate.living_room_ac"
        ent1.platform = "esphome"

        ent2 = MagicMock()
        ent2.entity_id = "sensor.living_room_wifi"
        ent2.platform = "esphome"

        mock_ent_reg = MagicMock()
        mock_ent_reg.entities = {}
        mock_er_get.return_value = mock_ent_reg

        with patch("custom_components.linkerlabs.coordinator.er.async_entries_for_device", return_value=[ent1, ent2]):
            mock_hass.states = {
                "climate.living_room_ac": MagicMock(state=STATE_UNAVAILABLE),
                "sensor.living_room_wifi": MagicMock(state=STATE_UNAVAILABLE),
            }

            coord = OpenHVACCoordinator(mock_hass, mock_entry)
            assert coord.evaluate_is_online() is False


@pytest.mark.asyncio
async def test_coordinator_socket_reachability_probe(mock_hass, mock_entry):
    """Test reachability probe via native telemetry when running without adopted entities."""
    coord = OpenHVACCoordinator(mock_hass, mock_entry)

    # 1. Simulating successful telemetry response
    with patch.object(
        coord.node,
        "async_request_advanced_telemetry",
        AsyncMock(return_value={"bus_voltage": 12.0}),
    ):
        reachable = await coord.async_check_reachability(timeout=0.1)
        assert reachable is True
        assert coord.is_online is True

    # 2. Simulating timeout / error on telemetry
    with patch.object(
        coord.node,
        "async_request_advanced_telemetry",
        AsyncMock(side_effect=TimeoutError("RPC timeout")),
    ):
        reachable = await coord.async_check_reachability(timeout=0.1)
        assert reachable is False
        assert coord.is_online is False


def test_openhvac_entity_available_reflects_presence(mock_hass, mock_entry):
    """Test that OpenHVACEntity.available reflects coordinator.is_online."""
    coord = OpenHVACCoordinator(mock_hass, mock_entry)
    coord.last_update_success = True
    coord.data = {"installed_version": "1.0.0"}

    with patch("custom_components.linkerlabs.entity.async_get_parent_device", return_value=None):
        entity = OpenHVACEntity(coord, "firmware")

        coord.is_online = True
        assert entity.available is True

        coord.is_online = False
        assert entity.available is False


@pytest.mark.asyncio
async def test_flash_rejected_when_offline(mock_hass, mock_entry):
    """Test that flashing is rejected early when device is offline."""
    coord = OpenHVACCoordinator(mock_hass, mock_entry)
    coord.evaluate_is_online = MagicMock(return_value=False)

    with pytest.raises(UpdateFailed) as exc_info:
        await coord.async_flash_target_firmware(brand="mitsubishi", version="1.0.0")

    assert "offline / unreachable" in str(exc_info.value)


def test_node_dynamic_host_resolution_companion(mock_hass, mock_entry):
    """Test that OpenHVACNodeController dynamically resolves host from sibling ESPHome entry."""
    from custom_components.linkerlabs.core.node import OpenHVACNodeController

    parent_dev = MagicMock()
    parent_dev.id = "parent_123"
    parent_dev.config_entries = {"test_entry_456", "esphome_entry_789"}

    esphome_entry = MagicMock()
    esphome_entry.entry_id = "esphome_entry_789"
    esphome_entry.data = {"host": "192.168.3.33"}

    mock_hass.config_entries.async_get_entry = MagicMock(return_value=esphome_entry)

    with patch("custom_components.linkerlabs.core.node_presence._resolve_parent_device", return_value=parent_dev):
        node = OpenHVACNodeController(mock_hass, mock_entry)
        # Sibling ESPHome entry changed to .33
        assert node.host == "192.168.3.33"


def test_node_dynamic_host_resolution_config_entry(mock_hass, mock_entry):
    """Test that OpenHVACNodeController dynamically resolves host from entry data when parent is None."""
    from custom_components.linkerlabs.core.node import OpenHVACNodeController

    with patch("custom_components.linkerlabs.core.node_presence._resolve_parent_device", return_value=None):
        node = OpenHVACNodeController(mock_hass, mock_entry)
        assert node.host == "192.168.3.214"

        # Simulate Zeroconf / DHCP update to entry data
        mock_entry.data["host"] = "192.168.3.99"
        assert node.host == "192.168.3.99"


@pytest.mark.asyncio
async def test_terminal_manager_reconnects_on_ip_change(mock_hass):
    """Test that OpenHVACTerminalManager detects IP changes and reconnects to new host."""
    from custom_components.linkerlabs.net.terminal import OpenHVACTerminalManager

    mock_hass.async_create_task = asyncio.create_task
    mgr = OpenHVACTerminalManager(mock_hass)

    with patch("asyncio.open_connection", AsyncMock(return_value=(MagicMock(), MagicMock()))):
        unsub1, _ = await mgr.async_subscribe(
            entry_id="test_node_1",
            host="192.168.3.214",
            listener=MagicMock(),
        )
        session = mgr.get_session("test_node_1")
        assert session is not None
        assert session.host == "192.168.3.214"

        # Now subscribe with new IP .33
        unsub2, _ = await mgr.async_subscribe(
            entry_id="test_node_1",
            host="192.168.3.33",
            listener=MagicMock(),
        )
        assert session.host == "192.168.3.33"

        unsub1()
        unsub2()


@pytest.mark.asyncio
async def test_config_flow_dhcp_updates_configured_entry(mock_hass):
    """Test that DHCP discovery triggers _abort_if_unique_id_configured with updated host."""
    from custom_components.linkerlabs.config_flow import LinkerLabsConfigFlow
    from homeassistant.helpers.service_info.dhcp import DhcpServiceInfo

    flow = LinkerLabsConfigFlow()
    flow.hass = mock_hass
    flow.async_set_unique_id = AsyncMock()
    flow._abort_if_unique_id_configured = MagicMock()

    discovery_info = DhcpServiceInfo(
        ip="192.168.3.33",
        macaddress="a0a3b3974b30",
        hostname="openhvac-mitsubishi",
    )

    await flow.async_step_dhcp(discovery_info)
    flow.async_set_unique_id.assert_awaited_once_with("a0:a3:b3:97:4b:30")
    flow._abort_if_unique_id_configured.assert_called_once_with(
        updates={"host": "192.168.3.33"}
    )


@pytest.mark.asyncio
async def test_telemetry_timeouts_trigger_offline_transition(mock_hass, mock_entry):
    """Test that consecutive telemetry timeouts verify reachability and mark device offline."""
    from custom_components.linkerlabs.core.node import OpenHVACNodeController
    from custom_components.linkerlabs.core.node_presence import PresenceState

    mock_hass.async_create_task = asyncio.create_task

    node = OpenHVACNodeController(mock_hass, mock_entry)
    node.presence.is_online = True
    node.presence._is_reachable = True

    transition_calls = []
    node.presence.on_presence_change = lambda online: transition_calls.append(online)

    # Mock service call to simulate service execute with no telemetry response
    mock_hass.services.async_services.return_value = {
        "esphome": {"openhvac_974b30_request_telemetry": None}
    }
    mock_hass.services.async_call = AsyncMock()

    # Reachability fails (board powered down)
    with patch.object(node.presence, "async_check_reachability", AsyncMock(return_value=False)):
        # First timeout -> counter = 1, state = UNRESPONSIVE (still online)
        await node.telemetry.async_request_advanced_telemetry(timeout=0.01)
        assert node.presence._consecutive_timeouts == 1
        assert node.presence.state == PresenceState.UNRESPONSIVE
        assert node.presence.is_online is True

        # Second timeout -> counter = 2 -> triggers async_check_reachability -> OFFLINE
        await node.telemetry.async_request_advanced_telemetry(timeout=0.01)
        await asyncio.sleep(0.01)  # allow background verification task to complete
        assert node.presence._consecutive_timeouts == 2
        assert node.presence.state == PresenceState.OFFLINE
        assert node.presence.is_online is False
        assert node.presence._is_reachable is False
        assert False in transition_calls


@pytest.mark.asyncio
async def test_presence_signals_state_machine(mock_hass, mock_entry):
    """Test full PresenceSignal state transitions and callbacks."""
    from custom_components.linkerlabs.core.node_presence import (
        NodePresenceManager,
        PresenceSignal,
        PresenceState,
    )

    mock_hass.async_create_task = asyncio.create_task

    transitions = []
    mgr = NodePresenceManager(
        hass=mock_hass,
        mac="a0:a3:b3:97:4b:30",
        entry=mock_entry,
        on_presence_change=lambda online: transitions.append(online),
    )

    assert mgr.state == PresenceState.ONLINE
    assert mgr.is_online is True

    # 1. Single timeout -> UNRESPONSIVE (still is_online=True)
    mgr.signal(PresenceSignal.RPC_TIMEOUT)
    assert mgr.state == PresenceState.UNRESPONSIVE
    assert mgr.is_online is True
    assert len(transitions) == 0

    # 2. Heartbeat restores immediately -> ONLINE
    mgr.signal(PresenceSignal.HEARTBEAT)
    assert mgr.state == PresenceState.ONLINE
    assert mgr.is_online is True
    assert mgr._consecutive_timeouts == 0

    # 3. Two consecutive timeouts with failed probe -> OFFLINE
    with patch.object(mgr, "async_check_reachability", AsyncMock(return_value=False)):
        mgr.signal(PresenceSignal.RPC_TIMEOUT)
        mgr.signal(PresenceSignal.RPC_TIMEOUT)
        await asyncio.sleep(0.01)
        assert mgr.state == PresenceState.OFFLINE
        assert mgr.is_online is False
        assert False in transitions

    # 4. Discovery signal with new IP -> RECONNECTING -> Probes and returns ONLINE
    with patch.object(mgr, "async_check_reachability", AsyncMock(return_value=True)):
        mgr.signal(PresenceSignal.DISCOVERY, {"host": "192.168.3.99"})
        await asyncio.sleep(0.01)
        assert mgr.host == "192.168.3.99"
        assert mgr.state == PresenceState.ONLINE
        assert mgr.is_online is True
        assert True in transitions


@pytest.mark.asyncio
async def test_consecutive_timeouts_do_not_flip_flop_with_cached_entities(mock_hass, mock_entry):
    """Test that active polling timeouts stay OFFLINE and are not resurrected by stale cached entity states."""
    from custom_components.linkerlabs.core.node_presence import (
        NodePresenceManager,
        PresenceSignal,
        PresenceState,
    )

    parent_dev = MagicMock()
    parent_dev.id = "parent_123"

    ent = MagicMock()
    ent.entity_id = "climate.living_room_ac"
    ent.platform = "esphome"

    # Mock hass.states holding cached valid state from earlier
    mock_hass.states = {
        "climate.living_room_ac": MagicMock(state="cool"),
    }

    with patch("custom_components.linkerlabs.core.node_presence._resolve_parent_device", return_value=parent_dev), \
         patch("custom_components.linkerlabs.core.node_presence.er.async_get") as mock_er_get, \
         patch("custom_components.linkerlabs.core.node_presence.er.async_entries_for_device", return_value=[ent]):

        mock_ent_reg = MagicMock()
        mock_er_get.return_value = mock_ent_reg

        mgr = NodePresenceManager(
            hass=mock_hass,
            mac="a0:a3:b3:97:4b:30",
            entry=mock_entry,
        )

        assert mgr.state == PresenceState.ONLINE
        assert mgr.is_online is True

        # 1st timeout -> UNRESPONSIVE (Amber dot, still online)
        mgr.signal(PresenceSignal.RPC_TIMEOUT)
        assert mgr.state == PresenceState.UNRESPONSIVE
        assert mgr.is_online is True
        assert mgr._consecutive_timeouts == 1

        # 2nd timeout -> OFFLINE (Red dot, is_online=False)
        mgr.signal(PresenceSignal.RPC_TIMEOUT)
        assert mgr.state == PresenceState.OFFLINE
        assert mgr.is_online is False
        assert mgr._consecutive_timeouts == 2

        # Verify reachability check does NOT resurrect device using stale cached entity states
        reachable = await mgr.async_check_reachability(timeout=0.01)
        assert reachable is False
        assert mgr.state == PresenceState.OFFLINE
        assert mgr.is_online is False

        # 3rd timeout -> STAYS OFFLINE, does not flip-flop
        mgr.signal(PresenceSignal.RPC_TIMEOUT)
        assert mgr.state == PresenceState.OFFLINE
        assert mgr.is_online is False

        # When fresh telemetry arrives -> recovers immediately to ONLINE
        mgr.signal(PresenceSignal.HEARTBEAT)
        assert mgr.state == PresenceState.ONLINE
        assert mgr.is_online is True
        assert mgr._consecutive_timeouts == 0


@pytest.mark.asyncio
async def test_offline_node_recovers_to_online_when_entity_reconnects(mock_hass, mock_entry):
    """Test that when an offline node's adopted entities reconnect, presence automatically transitions to ONLINE."""
    from custom_components.linkerlabs.core.node_presence import (
        NodePresenceManager,
        PresenceSignal,
        PresenceState,
    )

    parent_dev = MagicMock()
    parent_dev.id = "parent_rec_123"

    ent = MagicMock()
    ent.entity_id = "sensor.wifi_signal"
    ent.platform = "esphome"

    with patch("custom_components.linkerlabs.core.node_presence._resolve_parent_device", return_value=parent_dev), \
         patch("custom_components.linkerlabs.core.node_presence.er.async_get") as mock_er_get, \
         patch("custom_components.linkerlabs.core.node_presence.er.async_entries_for_device", return_value=[ent]):

        mock_ent_reg = MagicMock()
        mock_er_get.return_value = mock_ent_reg

        transitions = []
        mgr = NodePresenceManager(
            hass=mock_hass,
            mac="a0:a3:b3:97:4b:30",
            entry=mock_entry,
            on_presence_change=lambda online: transitions.append(online),
        )

        # 1. Drive to OFFLINE via 2 timeouts
        mgr.signal(PresenceSignal.RPC_TIMEOUT)
        mgr.signal(PresenceSignal.RPC_TIMEOUT)
        assert mgr.state == PresenceState.OFFLINE
        assert mgr.is_online is False
        assert mgr._consecutive_timeouts == 2
        assert False in transitions

        # 2. ESPHome reconnects: entity state changes from unavailable to active value
        mock_hass.states = {
            "sensor.wifi_signal": MagicMock(state="-74"),
        }
        await mgr._async_handle_state_change()

        # 3. Must automatically recover to ONLINE with zero manual clicks
        assert mgr.state == PresenceState.ONLINE
        assert mgr.is_online is True
        assert mgr._consecutive_timeouts == 0
        assert True in transitions


@pytest.mark.asyncio
async def test_offline_node_recovers_immediately_on_mdns_discovery(mock_hass, mock_entry):
    """Test that mDNS announcement (PresenceSignal.DISCOVERY) instantly restores ONLINE status."""
    from custom_components.linkerlabs.core.node_presence import (
        NodePresenceManager,
        PresenceSignal,
        PresenceState,
    )

    transitions = []
    mgr = NodePresenceManager(
        hass=mock_hass,
        mac="a0:a3:b3:97:4b:30",
        entry=mock_entry,
        on_presence_change=lambda online: transitions.append(online),
    )

    # 1. Take node offline via timeouts
    mgr.signal(PresenceSignal.RPC_TIMEOUT)
    mgr.signal(PresenceSignal.RPC_TIMEOUT)
    assert mgr.state == PresenceState.OFFLINE
    assert mgr.is_online is False
    assert False in transitions

    # 2. mDNS discovery packet arrives
    mgr.signal(PresenceSignal.DISCOVERY, {"host": "192.168.3.33"})

    # 3. Must transition to ONLINE immediately without waiting for RPC
    assert mgr.state == PresenceState.ONLINE
    assert mgr.is_online is True
    assert mgr._consecutive_timeouts == 0
    assert mgr.host == "192.168.3.33"
    assert mgr.last_seen is not None
    assert transitions[-1] is True


def test_hub_get_node_resolves_hostname_and_ip_variants():
    """Test that FleetHub.get_node cleanly matches clean MAC, MAC suffix in hostname, host IP, and entry_id."""
    from custom_components.linkerlabs.core.hub import OpenHVACFleetHub

    mock_hass = MagicMock()
    mock_hass.states = {}
    mock_hass.data = {}

    hub = OpenHVACFleetHub(mock_hass)

    node = MagicMock()
    node.clean_mac = "a0a3b3974b30"
    node.mac = "a0:a3:b3:97:4b:30"
    node.node_id = "openhvac_a0a3b3974b30"
    node.host = "192.168.3.33"
    node.entry_id = "entry_123"

    hub["entry_123"] = node

    # By entry_id
    assert hub.get_node("entry_123") is node
    # By exact clean MAC
    assert hub.get_node("a0a3b3974b30") is node
    # By colon MAC
    assert hub.get_node("a0:a3:b3:97:4b:30") is node
    # By node_id
    assert hub.get_node("openhvac_a0a3b3974b30") is node
    # By host IP
    assert hub.get_node("192.168.3.33") is node
    # By ESPHome mDNS hostname with suffix
    assert hub.get_node("openhvac-974b30.local.") is node
    assert hub.get_node("openhvac-974b30") is node


@pytest.mark.asyncio
async def test_select_entities_persistence(mock_hass, mock_entry):
    """Test that target brand and version selection updates in-memory and persists to entry.options."""
    from custom_components.linkerlabs.coordinator import OpenHVACCoordinator
    from custom_components.linkerlabs.select import _select_brand, _select_version
    from custom_components.linkerlabs.const import CONF_FIRMWARE_VERSION, CONF_TARGET_BRAND

    mock_entry.options = {}
    mock_hass.config_entries.async_update_entry = MagicMock(
        side_effect=lambda entry, options: entry.options.update(options)
    )

    coord = OpenHVACCoordinator(mock_hass, mock_entry)

    # 1. Select Brand
    await _select_brand(coord, "daikin")
    assert coord.target_brand == "daikin"
    assert mock_entry.options[CONF_TARGET_BRAND] == "daikin"

    # 2. Select Version
    await _select_version(coord, "v1.2.3")
    assert coord.target_firmware_version == "v1.2.3"
    assert mock_entry.options[CONF_FIRMWARE_VERSION] == "v1.2.3"
