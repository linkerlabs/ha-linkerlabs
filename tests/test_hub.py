"""Unit tests for OpenHVAC FleetHub singleton and domain manager."""

from __future__ import annotations

import asyncio
from unittest.mock import AsyncMock, MagicMock
import pytest

from custom_components.linkerlabs.core.hub import OpenHVACFleetHub


@pytest.fixture
def mock_hass():
    """Create a mock HomeAssistant instance."""
    hass = MagicMock()
    hass.states = {}
    hass.data = {}
    hass.bus = MagicMock()
    hass.bus.async_listen = MagicMock(return_value=MagicMock())
    return hass


@pytest.mark.asyncio
async def test_fleet_hub_subscription_and_dispatch(mock_hass):
    """Test subscribing to FleetHub and receiving granular events."""
    hub = OpenHVACFleetHub(mock_hass)

    received_events = []

    def on_event(event_type: str, data: dict):
        received_events.append((event_type, data))

    unsub = hub.async_subscribe(on_event)

    # Dispatch progress event
    hub.async_dispatch("ota_progress", {"node_id": "openhvac_123456", "progress": 42.0})

    assert len(received_events) == 1
    assert received_events[0][0] == "ota_progress"
    assert received_events[0][1]["progress"] == 42.0

    # Unsubscribe
    unsub()
    hub.async_dispatch("ota_progress", {"node_id": "openhvac_123456", "progress": 99.0})
    # Should not receive events after unsubscribe
    assert len(received_events) == 1


@pytest.mark.asyncio
async def test_fleet_hub_node_registration_lifecycle(mock_hass):
    """Test registering and unregistering nodes in the FleetHub."""
    hub = OpenHVACFleetHub(mock_hass)

    received_events = []
    hub.async_subscribe(lambda et, data: received_events.append((et, data)))

    mock_node = MagicMock()
    mock_node.entry_id = "entry_abc"
    mock_node.clean_mac = "a0a3b3974b30"
    mock_node.mac = "a0:a3:b3:97:4b:30"
    mock_node.to_dict = MagicMock(return_value={
        "node_id": "openhvac_a0a3b3974b30",
        "entry_id": "entry_abc",
        "mac": "a0:a3:b3:97:4b:30",
        "is_online": True,
    })
    mock_node.async_teardown = AsyncMock()

    with pytest.MonkeyPatch.context() as mp:
        mp.setattr(
            "custom_components.linkerlabs.core.hub.async_get_unmanaged_openhvac_candidates",
            lambda hass: [],
        )
        await hub.async_register_node(mock_node)

    assert "entry_abc" in hub
    assert hub["entry_abc"] == mock_node
    assert hub.get_node("entry_abc") == mock_node
    assert hub.get_node("openhvac_a0a3b3974b30") == mock_node
    assert hub.get_node("a0:a3:b3:97:4b:30") == mock_node

    # Check registered event
    assert any(et == "node_registered" for et, _ in received_events)

    # Check snapshot
    snapshot = hub.get_fleet_snapshot()
    assert snapshot["fleet_count"] == 1
    assert snapshot["managed_nodes"][0]["node_id"] == "openhvac_a0a3b3974b30"

    # Unregister
    await hub.async_unregister_node("entry_abc")
    assert "entry_abc" not in hub
    mock_node.async_teardown.assert_called_once()
    assert any(et == "node_unregistered" for et, _ in received_events)


@pytest.mark.asyncio
async def test_fleet_hub_probe_nodes(mock_hass):
    """Test probing nodes concurrently through FleetHub."""
    hub = OpenHVACFleetHub(mock_hass)

    node1 = MagicMock()
    node1.entry_id = "entry_1"
    node1.clean_mac = "112233"
    node1.async_check_reachability = AsyncMock(return_value=True)

    node2 = MagicMock()
    node2.entry_id = "entry_2"
    node2.clean_mac = "445566"
    node2.async_check_reachability = AsyncMock(return_value=False)

    hub["entry_1"] = node1
    hub["entry_2"] = node2

    results = await hub.async_probe_nodes()
    assert len(results) == 2
    r_map = {r["entry_id"]: r["is_online"] for r in results}
    assert r_map["entry_1"] is True
    assert r_map["entry_2"] is False


@pytest.mark.asyncio
async def test_fleet_hub_probe_nodes_concurrency_bulkhead(mock_hass):
    """Test that multi-node probing is throttled by the fleet concurrency bulkhead semaphore."""
    hub = OpenHVACFleetHub(mock_hass)

    active_count = 0
    peak_concurrency = 0

    async def _mock_probe(timeout: float = 1.0) -> bool:
        nonlocal active_count, peak_concurrency
        active_count += 1
        peak_concurrency = max(peak_concurrency, active_count)
        await asyncio.sleep(0.02)
        active_count -= 1
        return True

    for i in range(8):
        node = MagicMock()
        node.entry_id = f"entry_{i}"
        node.clean_mac = f"mac_{i}"
        node.async_check_reachability = AsyncMock(side_effect=_mock_probe)
        hub[f"entry_{i}"] = node

    results = await hub.async_probe_nodes()
    assert len(results) == 8
    assert peak_concurrency <= 3


@pytest.mark.asyncio
async def test_fleet_hub_summary_and_batch_flash(mock_hass):
    """Test fleet summary computation and batch flash scheduling."""
    hub = OpenHVACFleetHub(mock_hass)

    node1 = MagicMock()
    node1.entry_id = "node_1"
    node1.clean_mac = "111111"
    node1.is_online = True
    node1.ota_in_progress = False
    node1.installed_version = "v1.0.0"
    node1.latest_version = "v1.0.1"
    node1.latest_stable_version = "v1.0.1"
    node1.brand = "mitsubishi"
    node1.async_flash_target_firmware = AsyncMock(return_value=True)

    node2 = MagicMock()
    node2.entry_id = "node_2"
    node2.clean_mac = "222222"
    node2.is_online = False
    node2.ota_in_progress = False
    node2.installed_version = "v1.0.1"
    node2.latest_version = "v1.0.1"
    node2.latest_stable_version = "v1.0.1"
    node2.brand = "daikin"
    node2.async_flash_target_firmware = AsyncMock(return_value=True)

    hub["node_1"] = node1
    hub["node_2"] = node2

    summary = hub.get_fleet_summary()
    assert summary["total_nodes"] == 2
    assert summary["online_nodes"] == 1
    assert summary["offline_nodes"] == 1
    assert summary["outdated_nodes"] == 1
    assert summary["brands"]["mitsubishi"] == 1
    assert summary["brands"]["daikin"] == 1

    # Batch flash outdated online nodes
    res = await hub.async_batch_flash(target_version="v1.0.1")
    assert res["queued"] == 1
    assert res["target_nodes"] == [node1.node_id]


@pytest.mark.asyncio
async def test_fleet_hub_release_notes(mock_hass):
    """Test retrieving release notes via FleetHub."""
    hub = OpenHVACFleetHub(mock_hass)
    hub.github_manager.async_get_release_notes = AsyncMock(return_value="## Changelog v1.0.1\n* Fixed fan speed")

    notes = await hub.async_get_release_notes("v1.0.1")
    assert "Changelog v1.0.1" in notes


@pytest.mark.asyncio
async def test_fleet_hub_focused_node_id_property(mock_hass):
    """Test focused_node_id wakes registered nodes."""
    hub = OpenHVACFleetHub(mock_hass)
    node1 = MagicMock()
    node1.telemetry.trigger_wake = MagicMock()
    hub["node_1"] = node1

    assert hub.focused_node_id is None
    hub.focused_node_id = "node_1"
    assert hub.focused_node_id == "node_1"
    node1.telemetry.trigger_wake.assert_called_once()


@pytest.mark.asyncio
async def test_fleet_hub_telemetry_device_id_fallback(mock_hass):
    """Test telemetry event routing fallback via device_id when mac is missing."""
    from homeassistant.helpers import device_registry as dr

    hub = OpenHVACFleetHub(mock_hass)

    node1 = MagicMock()
    node1.entry_id = "entry_1"
    node1.mac = "11:22:33:44:55:66"
    node1.clean_mac = "112233445566"
    node1.handle_telemetry_event = MagicMock()

    node2 = MagicMock()
    node2.entry_id = "entry_2"
    node2.mac = "aa:bb:cc:dd:ee:ff"
    node2.clean_mac = "aabbccddeeff"
    node2.handle_telemetry_event = MagicMock()

    hub["entry_1"] = node1
    hub["entry_2"] = node2

    telemetry_callbacks = []
    mock_hass.bus.async_listen.side_effect = lambda event_name, cb: telemetry_callbacks.append(cb)
    await hub.async_setup()

    assert len(telemetry_callbacks) >= 2
    telemetry_cb = telemetry_callbacks[-1]

    mock_dev_reg = MagicMock()
    mock_device = MagicMock()
    mock_device.connections = {(dr.CONNECTION_NETWORK_MAC, "aa:bb:cc:dd:ee:ff")}
    mock_dev_reg.async_get.return_value = mock_device

    with pytest.MonkeyPatch.context() as mp:
        mp.setattr(
            "custom_components.linkerlabs.core.hub.dr.async_get",
            lambda hass: mock_dev_reg,
        )
        event = MagicMock()
        event.data = {"device_id": "mock_ha_device_id_123", "free_heap_kb": 175.2}
        telemetry_cb(event)

    node2.handle_telemetry_event.assert_called_once_with(event.data)
    node1.handle_telemetry_event.assert_not_called()


@pytest.mark.asyncio
async def test_async_reload_entry_reloads_on_options_change(mock_hass):
    """Test config entry reloads when options change."""
    from custom_components.linkerlabs import async_reload_entry

    mock_entry = MagicMock()
    mock_entry.entry_id = "test_entry"
    mock_hass.config_entries = MagicMock()
    mock_hass.config_entries.async_reload = AsyncMock()

    await async_reload_entry(mock_hass, mock_entry)
    mock_hass.config_entries.async_reload.assert_awaited_once_with("test_entry")


@pytest.mark.asyncio
async def test_config_flow_discovery_signals_running_node(mock_hass):
    """Test that DHCP discovery directly signals running node of IP change without reload."""
    from custom_components.linkerlabs.const import DOMAIN
    from custom_components.linkerlabs.config_flow import LinkerLabsConfigFlow
    from custom_components.linkerlabs.core.node_presence import PresenceSignal
    from unittest.mock import patch

    flow = LinkerLabsConfigFlow()
    flow.hass = mock_hass
    flow.context = {}

    hub = OpenHVACFleetHub(mock_hass)
    mock_node = MagicMock()
    mock_node.presence.signal = MagicMock()
    mock_node.clean_mac = "a0a3b3974b30"
    hub["entry_1"] = mock_node
    mock_hass.data = {DOMAIN: hub}

    discovery_info = MagicMock()
    discovery_info.macaddress = "A0:A3:B3:97:4B:30"
    discovery_info.ip = "192.168.3.200"

    class DummyAbort(Exception):
        pass

    with patch.object(flow, "_abort_if_unique_id_configured", side_effect=DummyAbort("aborted")):
        with pytest.raises(DummyAbort):
            await flow.async_step_dhcp(discovery_info)
    mock_node.presence.signal.assert_called_once_with(
        PresenceSignal.DISCOVERY, {"host": "192.168.3.200"}
    )


def test_telemetry_cadence_determination():
    """Verify TelemetryState tracks off, eco, and real properly."""
    from custom_components.linkerlabs.core.node_telemetry import (
        NodeTelemetryManager,
        TelemetryState,
    )

    hass = MagicMock()
    node = MagicMock()
    node.clean_mac = "a0a3b3974b30"
    node.mac = "A0:A3:B3:97:4B:30"
    node.node_id = "openhvac_a0a3b3974b30"
    node.is_online = True
    node.ota_in_progress = False
    node.is_verbose_debug = False

    hub = MagicMock()
    hub.nodes = {node.clean_mac: node}
    hub.has_active_subscribers = False
    hub.focused_node_id = None
    node.hub = hub

    mgr = NodeTelemetryManager(hass, node.mac, node=node)

    # Case 1: No subscribers, debug OFF -> TelemetryState.OFF
    assert mgr.evaluate_state() == TelemetryState.OFF

    # Case 2: Node offline -> TelemetryState.OFF
    node.is_online = False
    hub.has_active_subscribers = True
    assert mgr.evaluate_state() == TelemetryState.OFF

    # Case 3: Node online, subscribers connected, unfocused & debug OFF -> TelemetryState.ECO
    node.is_online = True
    assert mgr.evaluate_state() == TelemetryState.ECO

    # Case 4: Debug ON -> TelemetryState.REAL (1.0s high speed)
    node.is_verbose_debug = True
    assert mgr.evaluate_state() == TelemetryState.REAL

    # Case 5: Debug OFF (even when focused in UI) -> TelemetryState.ECO (5.0s quiet)
    node.is_verbose_debug = False
    hub.focused_node_id = "a0a3b3974b30"
    assert mgr.evaluate_state() == TelemetryState.ECO



