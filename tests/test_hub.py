"""Unit tests for OpenHVAC FleetHub singleton and domain manager."""

from __future__ import annotations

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

