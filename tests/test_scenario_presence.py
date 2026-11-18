"""Multi-step temporal scenario test for Node Presence, Offline Backoff, and Reconnection Gate.

This test validates the end-to-end lifecycle of device reachability under realistic network conditions:
1. Online & Healthy State: Live entities confirm ESPHome Native API connection; telemetry RPC succeeds.
2. Silent Disconnection: Device drops offline; adopted entities become unavailable.
3. Zero-Spam Invariant: While disconnected, telemetry RPC and probe attempts MUST NOT fire
   ESPHome service calls or spam the HA event loop.
4. Backoff Cooldown Enforcement: 60s cooldown silences background polling during outage.
5. Instant Reconnection & Cooldown Bypass: When the parent device reconnects, the 60s cooldown is
   immediately bypassed, restoring ONLINE status and active telemetry with zero delay.
6. Entityless Runtime Data Fallback: Devices without adopted entities evaluate connection via
   ESPHome config entry runtime data.
"""

from __future__ import annotations

import asyncio
import time
from typing import Any
from unittest.mock import AsyncMock, MagicMock, patch

import pytest
from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import HomeAssistant

from custom_components.linkerlabs.const import (
    DOMAIN,
    ESPHOME_DOMAIN,
    OFFLINE_PROBE_COOLDOWN_SEC,
)
from custom_components.linkerlabs.core.node_presence import (
    NodePresenceManager,
    PresenceSignal,
    PresenceState,
)
from custom_components.linkerlabs.core.node_rpc import (
    NodeRpcCoordinator,
    SingleFlightGate,
)


@pytest.fixture
def mock_hass() -> Any:
    """Create a mock HomeAssistant instance with services and registries."""
    hass = MagicMock()
    hass.states = {}
    hass.data = {}
    hass.services = MagicMock()
    hass.config_entries = MagicMock()
    return hass


@pytest.mark.asyncio
async def test_presence_lifecycle_disconnect_and_instant_recovery(mock_hass: Any):
    """Scenario: Full lifecycle from Online -> Offline Drop -> Zero-Spam Verification -> Instant Recovery."""
    mac = "a0:a3:b3:97:4b:30"
    parent_device_id = "parent_esphome_device_974b30"
    telemetry_service_name = "openhvac_974b30_request_telemetry"

    # Track presence change notifications
    presence_history: list[bool] = []

    def on_presence_change(online: bool):
        presence_history.append(online)

    # 1. Setup mock parent device and adopted entity
    mock_parent = MagicMock()
    mock_parent.id = parent_device_id
    mock_parent.config_entries = {"esphome_entry_id"}

    mock_adopted_entry = MagicMock()
    mock_adopted_entry.entity_id = "climate.living_room_ac"
    mock_adopted_entry.platform = "esphome"

    mock_ent_reg = MagicMock()
    mock_ent_reg.entities = {}

    # Initial state: entity is active ("cool")
    mock_state_obj = MagicMock()
    mock_state_obj.state = "cool"
    mock_hass.states = {"climate.living_room_ac": mock_state_obj}

    # Register the ESPHome telemetry service
    mock_hass.services.async_services.return_value = {
        ESPHOME_DOMAIN: {telemetry_service_name: MagicMock()}
    }
    mock_hass.services.async_call = AsyncMock(
        return_value={"indoor_temp": 22.5, "outdoor_temp": 14.0, "status": "running"}
    )

    with patch(
        "custom_components.linkerlabs.core.node_presence.async_get_parent_device",
        return_value=mock_parent,
    ), patch(
        "custom_components.linkerlabs.core.node_presence.er.async_get",
        return_value=mock_ent_reg,
    ), patch(
        "custom_components.linkerlabs.core.node_presence.er.async_entries_for_device",
        return_value=[mock_adopted_entry],
    ), patch(
        "custom_components.linkerlabs.core.node_rpc.async_get_parent_device",
        return_value=mock_parent,
    ):
        # -------------------------------------------------------------------------
        # STEP 1: INITIAL STATE (HEALTHY & ONLINE)
        # -------------------------------------------------------------------------
        presence = NodePresenceManager(
            hass=mock_hass,
            mac=mac,
            on_presence_change=on_presence_change,
        )
        rpc = NodeRpcCoordinator(
            hass=mock_hass,
            mac=mac,
            presence=presence,
            cooldown_sec=0.1,  # Short cooldown for test speed
        )

        assert presence.is_parent_available() is True
        assert presence.state == PresenceState.ONLINE
        assert presence.is_online is True

        # Successful initial telemetry call
        initial_telemetry = await rpc.async_request_telemetry(force=True)
        assert initial_telemetry["indoor_temp"] == 22.5
        assert mock_hass.services.async_call.call_count == 1

        # -------------------------------------------------------------------------
        # STEP 2: SILENT DISCONNECTION (Wi-Fi drop / device power cycle)
        # -------------------------------------------------------------------------
        # Entity flips to UNAVAILABLE
        mock_state_obj.state = STATE_UNAVAILABLE
        mock_hass.states["climate.living_room_ac"] = mock_state_obj

        # Handle state change signal
        await presence._async_handle_state_change()

        assert presence.is_parent_available() is False
        assert presence.state == PresenceState.OFFLINE
        assert presence.is_online is False
        assert presence_history[-1] is False

        # -------------------------------------------------------------------------
        # STEP 3: ZERO-SPAM INVARIANT (Probing while disconnected MUST NOT fire RPC)
        # -------------------------------------------------------------------------
        call_count_before = mock_hass.services.async_call.call_count

        # A) Multiple routine telemetry RPC requests while offline
        res1 = await rpc.async_request_telemetry(force=True)
        res2 = await rpc.async_request_telemetry(force=True)
        assert res1.get("_cached") is True or res1 == {}
        assert res2.get("_cached") is True or res2 == {}

        # B) Active reachability probes while offline
        probe1 = await presence.async_check_reachability(force=False)
        probe2 = await presence.async_check_reachability(force=False)
        assert probe1 is False
        assert probe2 is False

        # CRITICAL INVARIANT: Zero service calls fired on the event loop during outage!
        assert mock_hass.services.async_call.call_count == call_count_before

        # -------------------------------------------------------------------------
        # STEP 4: BACKOFF COOLDOWN GATE
        # -------------------------------------------------------------------------
        # Record time and simulate probe attempts within the 60s cooldown window
        presence._last_probe_time = time.monotonic() - 15.0  # 15s elapsed (< 60s)

        probe_cooldown = await presence.async_check_reachability(force=False)
        assert probe_cooldown is False
        assert mock_hass.services.async_call.call_count == call_count_before

        # -------------------------------------------------------------------------
        # STEP 5: SUDDEN RECONNECTION (Device returns before cooldown expires)
        # -------------------------------------------------------------------------
        # Entity recovers to "cool" at elapsed time 20s (well within 60s cooldown!)
        mock_state_obj.state = "cool"
        mock_hass.states["climate.living_room_ac"] = mock_state_obj

        # Trigger event handler
        await presence._async_handle_state_change()

        # CRITICAL INVARIANT: 60s cooldown is bypassed immediately on reconnect!
        assert presence.is_parent_available() is True
        assert presence.state == PresenceState.ONLINE
        assert presence.is_online is True
        assert presence_history[-1] is True

        # Reachability check now immediately resolves True without wait
        assert await presence.async_check_reachability() is True

        # -------------------------------------------------------------------------
        # STEP 6: RESUME NORMAL ACTIVE RPC
        # -------------------------------------------------------------------------
        # Subsequent telemetry request succeeds normally over the network
        recovered_telemetry = await rpc.async_request_telemetry(force=True)
        assert recovered_telemetry["status"] == "running"
        assert mock_hass.services.async_call.call_count == call_count_before + 1


@pytest.mark.asyncio
async def test_presence_esphome_runtime_data_fallback(mock_hass: Any):
    """Scenario: Entity-less device presence resolution via ESPHome config entry runtime_data."""
    mac = "a0:a3:b3:11:22:33"
    parent_device_id = "parent_esphome_device_112233"
    entry_id = "esphome_entry_112233"

    mock_parent = MagicMock()
    mock_parent.id = parent_device_id
    mock_parent.config_entries = {entry_id}

    mock_esphome_entry = MagicMock()
    mock_esphome_entry.domain = ESPHOME_DOMAIN

    # Mock runtime_data with .available attribute
    mock_runtime_data = MagicMock()
    mock_runtime_data.available = True
    mock_esphome_entry.runtime_data = mock_runtime_data

    mock_hass.config_entries.async_get_entry.return_value = mock_esphome_entry

    mock_ent_reg = MagicMock()
    mock_ent_reg.entities = {}

    with patch(
        "custom_components.linkerlabs.core.node_presence.async_get_parent_device",
        return_value=mock_parent,
    ), patch(
        "custom_components.linkerlabs.core.node_presence.er.async_get",
        return_value=mock_ent_reg,
    ), patch(
        "custom_components.linkerlabs.core.node_presence.er.async_entries_for_device",
        return_value=[],  # No adopted entities yet (new device)
    ):
        presence = NodePresenceManager(hass=mock_hass, mac=mac)

        # 1. Connected via runtime_data
        assert presence.is_parent_available() is True

        # 2. Connection dropped in runtime_data
        mock_runtime_data.available = False
        assert presence.is_parent_available() is False

        # 3. Connection restored via client.is_connected
        del mock_runtime_data.available
        mock_client = MagicMock()
        mock_client.is_connected = True
        mock_runtime_data.client = mock_client
        assert presence.is_parent_available() is True


@pytest.mark.asyncio
async def test_presence_consecutive_timeouts_escalation(mock_hass: Any):
    """Scenario: Consecutive timeouts escalate presence state from ONLINE -> UNRESPONSIVE -> OFFLINE."""
    mac = "a0:a3:b3:44:55:66"

    presence = NodePresenceManager(hass=mock_hass, mac=mac)
    assert presence.state == PresenceState.ONLINE

    # 1. Single timeout -> UNRESPONSIVE (transient hiccup, device still considered online)
    presence.signal(PresenceSignal.RPC_TIMEOUT)
    assert presence.state == PresenceState.UNRESPONSIVE
    assert presence.is_online is True

    # 2. Second timeout (TELEMETRY_CONSECUTIVE_TIMEOUTS_THRESHOLD=2 reached) -> OFFLINE
    presence.signal(PresenceSignal.RPC_TIMEOUT)
    assert presence.state == PresenceState.OFFLINE
    assert presence.is_online is False
    assert presence.evaluate_is_online() is False

    # 3. Immediate recovery on discovery or heartbeat signal
    presence.signal(PresenceSignal.HEARTBEAT)
    assert presence.state == PresenceState.ONLINE
    assert presence.is_online is True
    assert presence._consecutive_timeouts == 0
