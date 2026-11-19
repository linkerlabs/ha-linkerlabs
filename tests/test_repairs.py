"""Unit tests for LinkerLabs OpenHVAC Repairs & Issue Registry subsystem."""

from __future__ import annotations

import asyncio
from typing import Any
from unittest.mock import AsyncMock, MagicMock, patch

import pytest

from custom_components.linkerlabs.const import DOMAIN, URL_PANEL_NAVIGATE
from custom_components.linkerlabs.core.hub import OpenHVACFleetHub
from custom_components.linkerlabs.core.node import OpenHVACNodeController
from custom_components.linkerlabs.core.repairs import (
    OpenHVACIssue,
    async_clear_all_node_issues,
    async_clear_node_issue,
    async_raise_node_issue,
)


class MockEventBus:
    """Minimal EventBus mock supporting async_listen and async_fire."""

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
    entry.entry_id = "test_repairs_entry_001"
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


def test_async_raise_node_issue():
    """Verify async_raise_node_issue formats issue_id with clean MAC and parameters."""
    mock_hass = MagicMock()

    with patch("custom_components.linkerlabs.core.repairs.async_create_issue") as mock_create:
        async_raise_node_issue(
            mock_hass,
            "A0:A3:B3:97:4B:30",
            OpenHVACIssue.OTA_ROLLBACK,
            placeholders={"device_name": "Test AC", "attempted_version": "v1.0.1"},
        )

        mock_create.assert_called_once()
        args, kwargs = mock_create.call_args
        assert kwargs["domain"] == DOMAIN
        assert kwargs["issue_id"] == "ota_rollback_a0a3b3974b30"
        assert kwargs["translation_key"] == "ota_rollback"
        assert kwargs["learn_more_url"] == URL_PANEL_NAVIGATE
        assert kwargs["translation_placeholders"]["device_name"] == "Test AC"


def test_async_clear_node_issue():
    """Verify async_clear_node_issue formats issue_id and deletes the issue."""
    mock_hass = MagicMock()

    with patch("custom_components.linkerlabs.core.repairs.async_delete_issue") as mock_delete:
        async_clear_node_issue(
            mock_hass,
            "A0:A3:B3:97:4B:30",
            OpenHVACIssue.OTA_ROLLBACK,
        )

        mock_delete.assert_called_once_with(
            hass=mock_hass,
            domain=DOMAIN,
            issue_id="ota_rollback_a0a3b3974b30",
        )


def test_async_clear_all_node_issues():
    """Verify async_clear_all_node_issues purges all known OpenHVACIssue types."""
    mock_hass = MagicMock()

    with patch("custom_components.linkerlabs.core.repairs.async_delete_issue") as mock_delete:
        async_clear_all_node_issues(mock_hass, "a0:a3:b3:97:4b:30")

        called_ids = [call.kwargs["issue_id"] for call in mock_delete.call_args_list]
        for issue_type in OpenHVACIssue:
            assert f"{issue_type}_a0a3b3974b30" in called_ids


@pytest.mark.asyncio
async def test_node_rollback_alert_raises_repairs_issue(mock_hass: Any, node: OpenHVACNodeController):
    """Verify async_set_rollback_alert automatically raises an issue in Repairs dashboard."""
    with patch("custom_components.linkerlabs.core.repairs.async_create_issue") as mock_create:
        await node.async_set_rollback_alert(
            reverted_slot="ota_0",
            attempted_version="v0.1.0-alpha.3",
            reason="bootloop_detected",
        )

        mock_create.assert_called_once()
        _, kwargs = mock_create.call_args
        assert kwargs["issue_id"] == f"ota_rollback_{node.clean_mac}"
        assert kwargs["translation_key"] == "ota_rollback"
        assert kwargs["translation_placeholders"]["attempted_version"] == "v0.1.0-alpha.3"
        assert kwargs["translation_placeholders"]["reverted_slot"] == "ota_0"


@pytest.mark.asyncio
async def test_node_dismiss_rollback_alert_clears_repairs_issue(mock_hass: Any, node: OpenHVACNodeController):
    """Verify async_clear_rollback_alert automatically removes the issue from Repairs dashboard."""
    # First set alert
    with patch("custom_components.linkerlabs.core.repairs.async_create_issue"):
        await node.async_set_rollback_alert(
            reverted_slot="ota_0",
            attempted_version="v0.1.0-alpha.3",
        )

    # Then clear alert
    with patch("custom_components.linkerlabs.core.repairs.async_delete_issue") as mock_delete:
        await node.async_clear_rollback_alert()

        mock_delete.assert_called_once_with(
            hass=mock_hass,
            domain=DOMAIN,
            issue_id=f"ota_rollback_{node.clean_mac}",
        )


@pytest.mark.asyncio
async def test_event_driven_flash_stability_sealed_clears_repairs_issue(mock_hass: Any, node: OpenHVACNodeController):
    """Verify flash_stability_sealed event clears active Repairs issue."""
    await node.async_setup()

    # Pre-arm rollback alert
    with patch("custom_components.linkerlabs.core.repairs.async_create_issue"):
        await node.async_set_rollback_alert(
            reverted_slot="ota_0",
            attempted_version="v0.1.0-alpha.3",
        )

    # Fire flash_stability_sealed event
    with patch("custom_components.linkerlabs.core.repairs.async_delete_issue") as mock_delete:
        await mock_hass.bus.async_fire(
            "openhvac_event",
            {
                "mac": "a0:a3:b3:97:4b:30",
                "event": "flash_stability_sealed",
            },
        )
        await asyncio.sleep(0.01)

        mock_delete.assert_called_once_with(
            hass=mock_hass,
            domain=DOMAIN,
            issue_id=f"ota_rollback_{node.clean_mac}",
        )


@pytest.mark.asyncio
async def test_hub_unregister_clears_all_repairs_issues(mock_hass: Any, node: OpenHVACNodeController):
    """Verify unregistering a node from FleetHub cleans up all associated Repairs issues."""
    hub = OpenHVACFleetHub(mock_hass)
    hub._nodes[node.entry_id] = node

    with patch("custom_components.linkerlabs.core.hub.async_clear_all_node_issues") as mock_clear_all:
        await hub.async_unregister_node(node.entry_id)

        mock_clear_all.assert_called_once_with(mock_hass, node.clean_mac)


def test_hydrate_metadata_restores_repairs_issue(mock_hass: Any, node: OpenHVACNodeController):
    """Verify hydrating stored metadata with an active rollback alert restores the Repairs issue."""
    with patch("custom_components.linkerlabs.core.repairs.async_create_issue") as mock_create:
        node.hydrate_metadata({
            "rollback_alert": {
                "active": True,
                "reverted_slot": "ota_0",
                "attempted_version": "v0.1.0-alpha.3",
                "reason": "bootloop_detected",
                "timestamp": "2026-11-19T12:00:00Z",
            }
        })

        mock_create.assert_called_once()
        _, kwargs = mock_create.call_args
        assert kwargs["issue_id"] == f"ota_rollback_{node.clean_mac}"
        assert kwargs["translation_placeholders"]["attempted_version"] == "v0.1.0-alpha.3"
