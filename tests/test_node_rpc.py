"""Unit tests for NodeRpcCoordinator and SingleFlightGate flight controller."""

from __future__ import annotations

import asyncio
from unittest.mock import AsyncMock, MagicMock, patch
import pytest

from custom_components.linkerlabs.core.node_presence import PresenceSignal
from custom_components.linkerlabs.core.node_rpc import NodeRpcCoordinator, SingleFlightGate


@pytest.mark.asyncio
async def test_singleflight_coalesces_concurrent_calls():
    """Verify that concurrent requests for the same key execute the underlying coroutine only once."""
    gate = SingleFlightGate()
    call_count = 0

    async def mock_worker():
        nonlocal call_count
        call_count += 1
        await asyncio.sleep(0.05)
        return {"uptime": 42, "call_count": call_count}

    # Launch 5 concurrent callers
    results = await asyncio.gather(*[
        gate.execute("device_123", mock_worker) for _ in range(5)
    ])

    # Exactly 1 physical execution took place
    assert call_count == 1
    assert len(results) == 5
    for r in results:
        assert r == {"uptime": 42, "call_count": 1}

    # Next call after completion starts a new singleflight
    next_result = await gate.execute("device_123", mock_worker)
    assert call_count == 2
    assert next_result == {"uptime": 42, "call_count": 2}


@pytest.mark.asyncio
async def test_singleflight_propagates_exceptions_safely():
    """Verify exceptions propagate to all concurrent callers and gate cleans up state."""
    gate = SingleFlightGate()
    call_count = 0

    async def failing_worker():
        nonlocal call_count
        call_count += 1
        await asyncio.sleep(0.02)
        raise ConnectionResetError("Socket dropped")

    results = await asyncio.gather(*[
        gate.execute("fail_device", failing_worker) for _ in range(3)
    ], return_exceptions=True)

    assert call_count == 1
    assert len(results) == 3
    for err in results:
        assert isinstance(err, ConnectionResetError)
        assert str(err) == "Socket dropped"

    # Verify inflight is clean
    assert len(gate._inflight) == 0


@pytest.mark.asyncio
async def test_rpc_cooldown_freshness_gate():
    """Verify that requests within the cooldown window return cached data without network calls."""
    mock_hass = MagicMock()
    mock_node = MagicMock()
    coordinator = NodeRpcCoordinator(
        hass=mock_hass,
        mac="a0:a3:b3:97:4b:30",
        node=mock_node,
        cooldown_sec=2.0,
    )

    cached_payload = {"uptime_s": 100, "temp": 21.5}
    fresh_payload = {"uptime_s": 105, "temp": 22.0}

    with patch.object(coordinator, "_async_execute_telemetry_rpc", new_callable=AsyncMock) as mock_exec:
        mock_exec.return_value = fresh_payload

        # 1. Initial request -> must hit network
        res1 = await coordinator.async_request_telemetry(
            get_cached_fn=lambda: cached_payload,
        )
        assert res1 == fresh_payload
        assert mock_exec.call_count == 1

        # 2. Second request immediately after (within 2s) -> must return cached data with _cached=True
        res2 = await coordinator.async_request_telemetry(
            get_cached_fn=lambda: fresh_payload,
        )
        assert res2.get("_cached") is True
        assert res2["uptime_s"] == 105
        # Exec count must NOT increase
        assert mock_exec.call_count == 1

        # 3. Third request with force=True -> must bypass cooldown and hit network
        mock_exec.return_value = {"uptime_s": 110, "temp": 22.5}
        res3 = await coordinator.async_request_telemetry(
            force=True,
            get_cached_fn=lambda: fresh_payload,
        )
        assert res3["uptime_s"] == 110
        assert mock_exec.call_count == 2


@pytest.mark.asyncio
async def test_probe_failure_isolation_does_not_degrade_presence():
    """Verify that an opportunistic UI probe timeout does NOT signal RPC_TIMEOUT to presence manager."""
    mock_hass = MagicMock()
    mock_node = MagicMock()
    mock_presence = MagicMock()
    mock_node.presence = mock_presence

    coordinator = NodeRpcCoordinator(
        hass=mock_hass,
        mac="a0:a3:b3:97:4b:30",
        node=mock_node,
        cooldown_sec=2.0,
    )

    with patch.object(coordinator, "resolve_telemetry_service_name", return_value="openhvac_request_telemetry"), \
         patch.object(mock_hass.services, "async_call", side_effect=asyncio.TimeoutError("Probe timeout")):

        # Opportunistic probe (caller_is_probe=True) times out
        res = await coordinator.async_request_telemetry(
            timeout=0.05,
            caller_is_probe=True,
            get_cached_fn=lambda: {"uptime_s": 99},
        )
        assert res["uptime_s"] == 99
        assert res.get("_cached") is True

        # Presence manager must NOT have received RPC_TIMEOUT!
        mock_presence.signal.assert_not_called()

        # Regular watchdog poll (caller_is_probe=False) times out
        await coordinator.async_request_telemetry(
            timeout=0.05,
            force=True,
            caller_is_probe=False,
            get_cached_fn=lambda: {"uptime_s": 99},
        )
        # Regular watchdog poll MUST signal RPC_TIMEOUT!
        mock_presence.signal.assert_called_once_with(PresenceSignal.RPC_TIMEOUT)


@pytest.mark.asyncio
async def test_flashing_in_progress_skips_rpc():
    """Verify that telemetry RPC is skipped completely when firmware flashing is underway."""
    mock_hass = MagicMock()
    coordinator = NodeRpcCoordinator(
        hass=mock_hass,
        mac="a0:a3:b3:97:4b:30",
    )

    with patch.object(coordinator, "_async_execute_telemetry_rpc", new_callable=AsyncMock) as mock_exec:
        res = await coordinator.async_request_telemetry(
            is_flashing=True,
            get_cached_fn=lambda: {"cached_metric": 123},
        )
        assert res == {"cached_metric": 123}
        mock_exec.assert_not_called()


@pytest.mark.asyncio
async def test_direct_api_respond_subpath_execution():
    """Verify direct api.respond RPC executes with return_response=True and subpath payload."""
    mock_hass = MagicMock()
    mock_node = MagicMock()
    coordinator = NodeRpcCoordinator(
        hass=mock_hass,
        mac="a0:a3:b3:97:4b:30",
        node=mock_node,
    )

    flash_verdict = {
        "flash_status": "verified",
        "fail_reason": "none",
        "running_slot": "ota_1",
        "boot_count": 1,
    }

    mock_hass.services.async_services.return_value = {
        "esphome": {"openhvac_974b30_request_telemetry": None}
    }
    mock_hass.services.async_call = AsyncMock(return_value=flash_verdict)

    res = await coordinator.async_request_telemetry(subpath="ota", force=True)

    mock_hass.services.async_call.assert_awaited_once_with(
        "esphome",
        "openhvac_974b30_request_telemetry",
        service_data={"subpath": "ota"},
        blocking=True,
        return_response=True,
    )
    assert res == flash_verdict


@pytest.mark.asyncio
async def test_subpath_validation_rejects_legacy_all_and_invalid():
    """Verify strict subpath validation rejects legacy 'all', 'flash', and invalid subpaths with ValueError."""
    mock_hass = MagicMock()
    coordinator = NodeRpcCoordinator(
        hass=mock_hass,
        mac="a0:a3:b3:97:4b:30",
    )

    with pytest.raises(ValueError, match="Invalid telemetry subpath 'all'"):
        await coordinator.async_request_telemetry(subpath="all")

    with pytest.raises(ValueError, match="Invalid telemetry subpath 'flash'"):
        await coordinator.async_request_telemetry(subpath="flash")

    with pytest.raises(ValueError, match="Invalid telemetry subpath 'unknown_path'"):
        await coordinator.async_request_telemetry(subpath="unknown_path")


@pytest.mark.asyncio
async def test_rpc_skips_service_call_when_parent_is_offline():
    """Verify that telemetry RPC skips calling ESPHome service when parent device is disconnected."""
    mock_hass = MagicMock()
    mock_node = MagicMock()
    mock_presence = MagicMock()
    mock_presence.is_parent_available.return_value = False
    mock_node.presence = mock_presence

    coordinator = NodeRpcCoordinator(
        hass=mock_hass,
        mac="a0:a3:b3:97:4b:30",
        node=mock_node,
    )

    with patch.object(coordinator, "resolve_telemetry_service_name", return_value="openhvac_974b30_request_telemetry"), \
         patch.object(mock_hass.services, "async_call", new_callable=AsyncMock) as mock_call:

        cached_data = {"firmware_version": "0.1.0"}
        res = await coordinator.async_request_telemetry(
            force=True,
            get_cached_fn=lambda: cached_data,
        )

        # Returns cached data with _cached=True
        assert res["firmware_version"] == "0.1.0"
        assert res.get("_cached") is True
        # async_call must NEVER be called!
        mock_call.assert_not_called()


@pytest.mark.asyncio
async def test_legacy_firmware_unknown_subpath_signals_heartbeat_and_falls_back():
    """Verify that an unknown_subpath response from older firmware signals HEARTBEAT (never RPC_TIMEOUT) and attempts fallback."""
    mock_hass = MagicMock()
    mock_node = MagicMock()
    mock_presence = MagicMock()
    mock_node.presence = mock_presence

    coordinator = NodeRpcCoordinator(
        hass=mock_hass,
        mac="a0:a3:b3:97:4b:30",
        node=mock_node,
        presence=mock_presence,
    )

    # First call returns unknown_subpath, fallback call returns legacy telemetry
    call_count = 0
    async def mock_service_call(domain, service, service_data, blocking, return_response):
        nonlocal call_count
        call_count += 1
        if service_data.get("subpath") == "ota":
            return {"error": "unknown_subpath", "requested": "ota"}
        if service_data.get("subpath") == "system":
            return {"supply_voltage": 3.31, "bus_connected": True}
        return {}

    with patch.object(coordinator, "resolve_telemetry_service_name", return_value="openhvac_974b30_request_telemetry"), \
         patch.object(mock_hass.services, "async_call", side_effect=mock_service_call):

        res = await coordinator.async_request_telemetry(
            subpath="ota",
            force=True,
            get_cached_fn=lambda: {"cached": True},
        )

        # Microcontroller response MUST signal HEARTBEAT!
        mock_presence.signal.assert_called_with(PresenceSignal.HEARTBEAT)

        # Fallback successfully retrieved legacy payload
        assert res.get("supply_voltage") == 3.31
        assert res.get("bus_connected") is True

        # Subsequent calls detect legacy firmware and immediately query ""
        call_count = 0
        res2 = await coordinator.async_request_telemetry(
            subpath="live",
            force=True,
        )
        assert call_count == 1
        assert res2.get("supply_voltage") == 3.31



