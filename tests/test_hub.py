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
    mock_node.node_id = "openhvac_a0a3b3974b30"
    mock_node.host = "10.0.0.9"
    mock_node.to_dict = MagicMock(return_value={
        "node_id": "openhvac_a0a3b3974b30",
        "entry_id": "entry_abc",
        "mac": "a0:a3:b3:97:4b:30",
        "is_online": True,
    })
    mock_node.async_teardown = AsyncMock()

    with pytest.MonkeyPatch.context() as mp:
        mp.setattr(
            "custom_components.linkerlabs.core.hub.async_list_candidates",
            lambda hass: [],
        )
        await hub.async_register_node(mock_node)

    assert "entry_abc" in hub.nodes
    assert hub.nodes["entry_abc"] == mock_node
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
    assert "entry_abc" not in hub.nodes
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

    hub._nodes["entry_1"] = node1
    hub._nodes["entry_2"] = node2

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
        hub._nodes[f"entry_{i}"] = node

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

    hub._nodes["node_1"] = node1
    hub._nodes["node_2"] = node2

    summary = hub.get_fleet_summary()
    assert summary["total_nodes"] == 2
    assert summary["online_nodes"] == 1
    assert summary["offline_nodes"] == 1
    assert summary["outdated_nodes"] == 1
    assert summary["brands"]["mitsubishi"] == 1
    assert summary["brands"]["daikin"] == 1

    # Batch flash only targets the explicit node list, skipping offline nodes
    res = await hub.async_batch_flash(node_ids=["node_1", "node_2"], target_version="v1.0.1")
    assert res["queued"] == 1
    assert res["target_nodes"] == [node1.node_id]

    # Without an explicit list nothing is queued (no implicit "whole fleet" flash)
    res = await hub.async_batch_flash()
    assert res["queued"] == 0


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
    hub._nodes["node_1"] = node1

    assert hub.focused_node_id is None
    hub.focused_node_id = "node_1"
    assert hub.focused_node_id == "node_1"
    node1.telemetry.trigger_wake.assert_called_once()


@pytest.mark.asyncio
async def test_fleet_hub_no_legacy_telemetry_event_listeners(mock_hass):
    """Test that FleetHub does not register legacy event bus listeners for telemetry (direct api.respond architecture)."""
    hub = OpenHVACFleetHub(mock_hass)

    telemetry_callbacks = []
    mock_hass.bus.async_listen.side_effect = lambda event_name, cb, **_kw: telemetry_callbacks.append((event_name, cb))
    await hub.async_setup()

    # Verify no telemetry event listeners are registered on the event bus
    telemetry_events = [ev for ev, _ in telemetry_callbacks if "telemetry" in ev.lower()]
    assert len(telemetry_events) == 0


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
    from unittest.mock import patch

    from custom_components.linkerlabs.config_flow import LinkerLabsConfigFlow
    from custom_components.linkerlabs.const import DOMAIN
    from custom_components.linkerlabs.core.node_presence import PresenceSignal

    flow = LinkerLabsConfigFlow()
    flow.hass = mock_hass
    flow.context = {}

    hub = OpenHVACFleetHub(mock_hass)
    mock_node = MagicMock()
    mock_node.presence.signal = MagicMock()
    mock_node.clean_mac = "a0a3b3974b30"
    hub._nodes["entry_1"] = mock_node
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
    node.is_flashing_or_rebooting = False
    node.is_verbose_debug = False

    hub = MagicMock()
    hub.nodes = {node.clean_mac: node}
    hub.has_active_subscribers = False
    hub.focused_node_ids = []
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

    # Case 5: Debug OFF but this node has UI focus -> TelemetryState.REAL (1.0s)
    node.is_verbose_debug = False
    hub.focused_node_ids = ["a0a3b3974b30"]
    assert mgr.evaluate_state() == TelemetryState.REAL

    # Case 6: Focus on a different node -> back to ECO (5.0s quiet)
    hub.focused_node_ids = ["somebody_else"]
    assert mgr.evaluate_state() == TelemetryState.ECO





# --------------------------------------------------------------------------- the "adapters waiting" notice


def test_waiting_adapters_raise_one_repairs_issue_and_clear_it(mock_hass, monkeypatch):
    """Discovered adapters surface as one Repairs notice that follows the count and clears at zero."""
    calls: list[int] = []
    monkeypatch.setattr("custom_components.linkerlabs.core.hub.async_sync_waiting_adapters", lambda _h, n: calls.append(n))
    waiting = [{"entry_id": "a"}, {"entry_id": "b"}]
    monkeypatch.setattr(OpenHVACFleetHub, "get_unmanaged_candidates", lambda self: list(waiting))

    hub = OpenHVACFleetHub(mock_hass)
    hub._publish_candidates()
    hub._publish_candidates()  # unchanged: nothing is re-raised
    waiting.pop()
    hub._publish_candidates()
    waiting.clear()
    hub._publish_candidates()

    assert calls == [2, 1, 0]


def test_the_notice_points_at_the_panel_and_carries_the_count(monkeypatch):
    from unittest.mock import MagicMock

    from custom_components.linkerlabs.const import URL_PANEL_NAVIGATE
    from custom_components.linkerlabs.core import repairs

    create, delete = MagicMock(), MagicMock()
    monkeypatch.setattr(repairs, "async_create_issue", create)
    monkeypatch.setattr(repairs, "async_delete_issue", delete)

    repairs.async_sync_waiting_adapters(MagicMock(), 3)
    kwargs = create.call_args.kwargs
    assert kwargs["issue_id"] == "adapters_waiting"
    assert kwargs["translation_placeholders"] == {"count": "3"}
    assert kwargs["learn_more_url"] == URL_PANEL_NAVIGATE
    assert kwargs["is_fixable"] is False

    repairs.async_sync_waiting_adapters(MagicMock(), 0)
    assert delete.call_args.kwargs["issue_id"] == "adapters_waiting"


def _hub_with(*boards):
    from types import SimpleNamespace

    from custom_components.linkerlabs.core.hub import OpenHVACFleetHub

    hass = MagicMock()
    hass.data = {}
    hub = OpenHVACFleetHub(hass)
    for entry_id, clean_mac, host in boards:
        hub._nodes[entry_id] = SimpleNamespace(
            entry_id=entry_id, clean_mac=clean_mac, node_id=f"openhvac_{clean_mac}", host=host
        )
    return hub


def test_a_lookup_never_guesses_which_board_is_meant():
    hub = _hub_with(("e1", "88f15592c2d4", "10.0.0.5"), ("e2", "88f155934fc8", "10.0.0.6"))
    # exact things work: entry id, node id, the MAC in any notation, the host in any case
    assert hub.get_node("e1").entry_id == "e1"
    assert hub.get_node("openhvac_88f155934fc8").entry_id == "e2"
    assert hub.get_node("88:F1:55:93:4F:C8").entry_id == "e2"
    assert hub.get_node("10.0.0.5").entry_id == "e1"
    # guesses do not: a tail, an alias, text with "openhvac" cut out of it
    assert hub.get_node("92c2d4") is None
    assert hub.get_node("c2d4") is None
    assert hub.get_node("all") is None
    assert hub.get_node("openhvac-92c2d4") is None
    assert hub.get_node("") is None


def test_the_only_board_is_not_the_answer_to_every_alias():
    hub = _hub_with(("e1", "88f15592c2d4", "10.0.0.5"))
    for alias in ("all", "default", "openhvac", "single"):
        assert hub.get_node(alias) is None


def test_a_hostname_finds_its_board_only_when_one_board_fits():
    hub = _hub_with(("e1", "88f15592c2d4", "10.0.0.5"), ("e2", "88f155934fc8", "10.0.0.6"))
    assert hub.get_node_by_hostname("openhvac-92c2d4.local.").entry_id == "e1"
    assert hub.get_node_by_hostname("OpenHVAC-934FC8").entry_id == "e2"
    assert hub.get_node_by_hostname("openhvac-000000") is None
    assert hub.get_node_by_hostname("someone-elses-plug") is None
    assert hub.get_node_by_hostname(None) is None
    # two boards that share the last six characters: no answer rather than a guess
    twin = _hub_with(("e1", "88f15592c2d4", "10.0.0.5"), ("e3", "aaaaaa92c2d4", "10.0.0.7"))
    assert twin.get_node_by_hostname("openhvac-92c2d4") is None
