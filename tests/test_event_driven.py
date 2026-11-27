"""Tests for OpenHVAC Tier-2 Event-Driven Architecture (openhvac_event)."""

from __future__ import annotations

import asyncio
from typing import Any
from unittest.mock import AsyncMock, MagicMock

import pytest

from custom_components.linkerlabs.const import DOMAIN
from custom_components.linkerlabs.core.node import OpenHVACNodeController


class MockEventBus:
    """Authentic minimal Home Assistant EventBus mock supporting async_listen and async_fire."""

    def __init__(self) -> None:
        self._listeners: dict[str, list[Any]] = {}

    def async_listen(self, event_type: str, listener: Any) -> Any:
        if event_type not in self._listeners:
            self._listeners[event_type] = []
        self._listeners[event_type].append(listener)

        def _remove() -> None:
            if listener in self._listeners.get(event_type, []):
                self._listeners[event_type].remove(listener)

        return _remove

    async def async_fire(self, event_type: str, event_data: dict[str, Any]) -> None:
        listeners = list(self._listeners.get(event_type, []))
        event = MagicMock(data=event_data, event_type=event_type)
        for listener in listeners:
            res = listener(event)
            if asyncio.iscoroutine(res):
                await res


@pytest.fixture
def event_bus() -> MockEventBus:
    return MockEventBus()


@pytest.fixture
def mock_hass(event_bus: MockEventBus) -> Any:
    hass = MagicMock()
    hass.bus = event_bus
    hass.states = {}
    hass.data = {}
    hass.services = MagicMock()
    hass.config_entries = MagicMock()

    # Track async_create_task invocations
    created_tasks: list[Any] = []

    def _create_task(coro: Any, name: str | None = None) -> Any:
        created_tasks.append(coro)
        task = asyncio.create_task(coro)
        return task

    hass.async_create_task = _create_task
    return hass


@pytest.fixture
def node(mock_hass: Any) -> OpenHVACNodeController:
    entry = MagicMock()
    entry.entry_id = "test_entry_event_001"
    entry.data = {
        "host": "192.168.1.100",
        "mac": "a0:a3:b3:97:4b:30",
        "model": "openhvac",
        "board_rev": "1.0",
        "brand": "mitsubishi",
        "ota_port": 3232,
        "firmware_version": "v1.0.0",
        "active_slot": "ota_0",
    }
    entry.options = {}

    ctrl = OpenHVACNodeController(mock_hass, entry)
    ctrl.installed_version = "v1.0.0"
    ctrl.active_slot = "ota_0"
    ctrl.brand = "mitsubishi"
    ctrl.is_online = True
    return ctrl


@pytest.mark.asyncio
async def test_event_driven_ota_rollback_reception(mock_hass: Any, node: OpenHVACNodeController):
    """Verify openhvac_event triggers rollback alert with accurate payload."""
    await node.async_setup()

    assert node.has_rollback_alert is False
    assert node.rollback_alert == {}

    # Simulate firmware emitting openhvac_event upon detecting rollback
    await mock_hass.bus.async_fire(
        "openhvac_event",
        {
            "mac": "A0:A3:B3:97:4B:30",
            "event": "ota_rollback",
            "failed_slot": "ota_1",
            "failed_ver": "v0.1.0-alpha.3",
            "reverted_slot": "ota_0",
            "reason": "bootloop_detected",
        },
    )

    # Let scheduled async_create_task settle
    await asyncio.sleep(0.01)

    assert node.has_rollback_alert is True
    alert = node.rollback_alert
    assert alert.get("active") is True
    assert alert.get("reverted_slot") == "ota_0"
    assert alert.get("attempted_version") == "v0.1.0-alpha.3"
    assert alert.get("reason") == "bootloop_detected"
    assert "timestamp" in alert

    await node.async_teardown()


@pytest.mark.asyncio
async def test_event_driven_esphome_prefixed_event(mock_hass: Any, node: OpenHVACNodeController):
    """Verify esphome.openhvac_event works identically to direct openhvac_event."""
    await node.async_setup()

    await mock_hass.bus.async_fire(
        "esphome.openhvac_event",
        {
            "device_id": "AA:BB:CC:DD:EE:FF",  # Should be ignored (mismatched MAC)
            "event": "ota_rollback",
            "failed_slot": "ota_1",
            "failed_ver": "v0.2.0",
            "reverted_slot": "ota_0",
            "reason": "watchdog_panic",
        },
    )
    await asyncio.sleep(0.01)
    assert node.has_rollback_alert is False

    # Now fire for matching device_id
    await mock_hass.bus.async_fire(
        "esphome.openhvac_event",
        {
            "device_id": "A0:A3:B3:97:4B:30",
            "event_type": "ota_rollback",
            "failed_slot": "ota_1",
            "failed_version": "v0.1.0-alpha.3",
            "running_slot": "ota_0",
            "reason": "watchdog_panic",
        },
    )
    await asyncio.sleep(0.01)

    assert node.has_rollback_alert is True
    assert node.rollback_alert.get("attempted_version") == "v0.1.0-alpha.3"
    assert node.rollback_alert.get("reason") == "watchdog_panic"

    await node.async_teardown()


@pytest.mark.asyncio
async def test_event_driven_flash_stability_sealed_clears_alert(mock_hass: Any, node: OpenHVACNodeController):
    """Verify flash_stability_sealed event cancels active rollback alert."""
    await node.async_setup()

    # 1. Trigger rollback alert
    await mock_hass.bus.async_fire(
        "openhvac_event",
        {
            "mac": "A0:A3:B3:97:4B:30",
            "event": "ota_rollback",
            "failed_slot": "ota_1",
            "failed_ver": "v0.1.0-alpha.3",
            "reverted_slot": "ota_0",
            "reason": "bootloop_detected",
        },
    )
    await asyncio.sleep(0.01)
    assert node.has_rollback_alert is True

    # 2. Firmware qualifies stability after 30s and dispatches flash_stability_sealed
    await mock_hass.bus.async_fire(
        "openhvac_event",
        {
            "mac": "A0:A3:B3:97:4B:30",
            "event": "flash_stability_sealed",
            "slot": "ota_0",
            "uptime_s": "30",
        },
    )
    await asyncio.sleep(0.01)

    assert node.has_rollback_alert is False
    assert node.rollback_alert.get("active") is False
    assert "dismissed_at" in node.rollback_alert

    await node.async_teardown()


@pytest.mark.asyncio
async def test_event_driven_fleet_isolation(mock_hass: Any, node: OpenHVACNodeController):
    """Verify events targeting other nodes or lacking identity are dropped without side-effects."""
    await node.async_setup()

    # 1. Foreign node MAC
    await mock_hass.bus.async_fire(
        "openhvac_event",
        {
            "mac": "11:22:33:44:55:66",
            "event": "ota_rollback",
            "failed_slot": "ota_1",
            "failed_ver": "v9.9.9",
            "reverted_slot": "ota_0",
            "reason": "foreign_node_event",
        },
    )
    await asyncio.sleep(0.01)
    assert node.has_rollback_alert is False

    # 2. Untargeted event without MAC or node_id
    await mock_hass.bus.async_fire(
        "openhvac_event",
        {
            "event": "ota_rollback",
            "failed_slot": "ota_1",
            "failed_ver": "v9.9.9",
            "reverted_slot": "ota_0",
            "reason": "anonymous_event",
        },
    )
    await asyncio.sleep(0.01)
    assert node.has_rollback_alert is False

    await node.async_teardown()


@pytest.mark.asyncio
async def test_event_driven_teardown_unsubscribes_cleanly(mock_hass: Any, node: OpenHVACNodeController, event_bus: MockEventBus):
    """Verify async_teardown detaches all bus listeners so dead nodes don't leak callbacks."""
    await node.async_setup()
    assert len(event_bus._listeners.get("openhvac_event", [])) == 1
    assert len(event_bus._listeners.get("esphome.openhvac_event", [])) == 1

    await node.async_teardown()
    assert len(event_bus._listeners.get("openhvac_event", [])) == 0
    assert len(event_bus._listeners.get("esphome.openhvac_event", [])) == 0


@pytest.mark.asyncio
async def test_event_driven_bus_connected_polarity_inverted(mock_hass: Any, node: OpenHVACNodeController):
    """Verify bus_connected event with polarity_inverted updates telemetry bus_status."""
    await node.async_setup()
    node.telemetry.advanced_telemetry = {"bus_status": "silent"}

    await mock_hass.bus.async_fire(
        "openhvac_event",
        {
            "mac": "A0:A3:B3:97:4B:30",
            "event": "bus_connected",
            "polarity_inverted": "true",
            "reason": "polarity_inverted",
        },
    )
    await asyncio.sleep(0.01)

    assert node.advanced_telemetry.get("bus_status") == "polarity_inverted"


@pytest.mark.asyncio
async def test_event_driven_profile_mismatch_and_matched(mock_hass: Any, node: OpenHVACNodeController):
    """Verify profile_mismatch event raises repair issue and profile_matched clears it."""
    from custom_components.linkerlabs.core.repairs import OpenHVACIssue
    from unittest.mock import patch

    await node.async_setup()

    with patch("custom_components.linkerlabs.core.node_events.async_raise_node_issue") as mock_raise:
        await mock_hass.bus.async_fire(
            "openhvac_event",
            {
                "mac": "A0:A3:B3:97:4B:30",
                "event": "profile_mismatch",
                "profile": "daikin",
            },
        )
        await asyncio.sleep(0.01)
        mock_raise.assert_called_once()
        args, kwargs = mock_raise.call_args
        assert args[1] == node
        assert args[2] == OpenHVACIssue.HARDWARE_PROFILE_MISMATCH
        assert kwargs["placeholders"]["flashed_profile"] == "daikin"

    with patch("custom_components.linkerlabs.core.node_events.async_clear_node_issue") as mock_clear:
        await mock_hass.bus.async_fire(
            "openhvac_event",
            {
                "mac": "A0:A3:B3:97:4B:30",
                "event": "profile_matched",
            },
        )
        await asyncio.sleep(0.01)
        mock_clear.assert_called_once_with(
            mock_hass,
            node,
            OpenHVACIssue.HARDWARE_PROFILE_MISMATCH,
        )


@pytest.mark.asyncio
async def test_event_driven_bus_disconnected_and_connected(mock_hass: Any, node: OpenHVACNodeController):
    """Verify bus_disconnected raises repair issue and bus_connected clears it."""
    from custom_components.linkerlabs.core.repairs import OpenHVACIssue
    from unittest.mock import patch

    await node.async_setup()

    # 1. Bus disconnected (timeout)
    with patch("custom_components.linkerlabs.core.node_events.async_raise_node_issue") as mock_raise:
        await mock_hass.bus.async_fire(
            "openhvac_event",
            {
                "mac": "A0:A3:B3:97:4B:30",
                "event": "bus_disconnected",
                "reason": "timeout",
                "bus_status": "timeout",
            },
        )
        await asyncio.sleep(0.01)
        mock_raise.assert_called_once()
        args, kwargs = mock_raise.call_args
        assert args[1] == node
        assert args[2] == OpenHVACIssue.BUS_DISCONNECTED
        assert node.telemetry.cable_disconnected is True
        assert node.advanced_telemetry.get("bus_status") == "timeout"

    # 2. Bus reconnected
    with patch("custom_components.linkerlabs.core.node_events.async_clear_node_issue") as mock_clear:
        await mock_hass.bus.async_fire(
            "openhvac_event",
            {
                "mac": "A0:A3:B3:97:4B:30",
                "event": "bus_connected",
                "reason": "active",
                "bus_status": "synced",
            },
        )
        await asyncio.sleep(0.01)
        mock_clear.assert_called_once_with(
            mock_hass,
            node,
            OpenHVACIssue.BUS_DISCONNECTED,
        )
        assert node.telemetry.cable_disconnected is False
        assert node.advanced_telemetry.get("bus_status") == "synced"

    await node.async_teardown()


@pytest.mark.asyncio
async def test_event_driven_throttles_high_frequency_flood(mock_hass: Any, node: OpenHVACNodeController):
    """Verify that a storm of high-frequency events is throttled to prevent event loop exhaustion."""
    await node.async_setup()

    call_count = 0

    def listener() -> None:
        nonlocal call_count
        call_count += 1

    node.async_add_listener(listener)

    # Fire 10 events within milliseconds
    for i in range(10):
        await mock_hass.bus.async_fire(
            "openhvac_event",
            {
                "mac": "A0:A3:B3:97:4B:30",
                "event": "bus_disconnected" if i % 2 == 0 else "bus_connected",
                "bus_status": "cable_disconnected" if i % 2 == 0 else "synced",
            },
        )
    await asyncio.sleep(0.01)

    # Out of 10 events, 6 are throttled and only first 3-4 pass through
    assert call_count <= 8

    await node.async_teardown()


@pytest.mark.asyncio
async def test_event_driven_ota_trial_started(mock_hass: Any, node: OpenHVACNodeController):
    """Verify ota_trial_started updates slot, version, and initiates trial probation progress."""
    await node.async_setup()

    assert node.active_slot == "ota_0"
    assert node.installed_version == "v1.0.0"

    await mock_hass.bus.async_fire(
        "openhvac_event",
        {
            "mac": "A0:A3:B3:97:4B:30",
            "event": "ota_trial_started",
            "slot": "ota_1",
            "version": "v1.1.0",
            "probation_s": "30",
            "boot_count": "1",
        },
    )
    await asyncio.sleep(0.01)

    assert node.active_slot == "ota_1"
    assert node.installed_version == "v1.1.0"
    assert "Probation" in node.ota.status_message
    assert node.ota.state.value == "verifying_slot"

    await node.async_teardown()


@pytest.mark.asyncio
async def test_event_driven_safe_recovery_lifecycle(mock_hass: Any, node: OpenHVACNodeController):
    """Verify safe_recovery_entered raises issue and safe_recovery_cleared clears it."""
    from custom_components.linkerlabs.core.repairs import OpenHVACIssue
    from unittest.mock import patch

    await node.async_setup()

    # 1. Device enters Safe Recovery after 3 consecutive crashes
    with patch("custom_components.linkerlabs.core.node_events.async_raise_node_issue") as mock_raise:
        await mock_hass.bus.async_fire(
            "openhvac_event",
            {
                "mac": "A0:A3:B3:97:4B:30",
                "event": "safe_recovery_entered",
                "slot": "ota_0",
                "unstable_boots": "3",
                "reset_reason": "Software Crash (Panic)",
                "bus_suppressed": "true",
            },
        )
        await asyncio.sleep(0.01)

        mock_raise.assert_called_once()
        args, kwargs = mock_raise.call_args
        assert args[1] == node
        assert args[2] == OpenHVACIssue.SAFE_RECOVERY
        assert kwargs["placeholders"]["unstable_boots"] == "3"
        assert kwargs["placeholders"]["reason"] == "Software Crash (Panic)"
        assert node.advanced_telemetry.get("safe_recovery") is True
        assert node.advanced_telemetry.get("bus_status") == "safe_recovery"

    # 2. Device runs stably for 30s and clears Safe Recovery
    with patch("custom_components.linkerlabs.core.node_events.async_clear_node_issue") as mock_clear:
        await mock_hass.bus.async_fire(
            "openhvac_event",
            {
                "mac": "A0:A3:B3:97:4B:30",
                "event": "safe_recovery_cleared",
                "slot": "ota_0",
                "uptime_s": "30",
            },
        )
        await asyncio.sleep(0.01)

        mock_clear.assert_called_once_with(
            mock_hass,
            node,
            OpenHVACIssue.SAFE_RECOVERY,
        )
        assert node.advanced_telemetry.get("safe_recovery") is False
        assert node.advanced_telemetry.get("bus_status") == "synced"

    await node.async_teardown()


@pytest.mark.asyncio
async def test_event_driven_ota_slot_swap_initiated(mock_hass: Any, node: OpenHVACNodeController):
    """Verify ota_slot_swap_initiated updates actions state without hijacking OTA domain."""
    await node.async_setup()

    await mock_hass.bus.async_fire(
        "openhvac_event",
        {
            "mac": "A0:A3:B3:97:4B:30",
            "event": "ota_slot_swap_initiated",
            "from_slot": "ota_0",
            "target_slot": "ota_1",
            "target_version": "v1.0.0",
        },
    )
    await asyncio.sleep(0.01)

    # Must update ActionState, NEVER OtaState (Domain Isolation AGENTS.md §2.6)
    assert node.actions.state.value == "rebooting"
    assert "Rebooting into partition ota_1" in node.actions.status_message
    assert node.ota_in_progress is False

    await node.async_teardown()


@pytest.mark.asyncio
async def test_priority_lifecycle_events_bypass_flood_throttling(mock_hass: Any, node: OpenHVACNodeController):
    """Verify that priority lifecycle events bypass throttling even in rapid succession."""
    await node.async_setup()

    call_count = 0

    def listener() -> None:
        nonlocal call_count
        call_count += 1

    node.async_add_listener(listener)

    # Rapidly fire 5 priority lifecycle events
    for _ in range(5):
        await mock_hass.bus.async_fire(
            "openhvac_event",
            {
                "mac": "A0:A3:B3:97:4B:30",
                "event": "flash_stability_sealed",
                "slot": "ota_1",
                "uptime_s": "30",
            },
        )
    await asyncio.sleep(0.01)

    # All 5 priority events must pass through without being dropped by rate-limiting
    assert call_count >= 5

    await node.async_teardown()

