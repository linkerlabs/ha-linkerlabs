"""A board that fails to start is shown as failed (activity + Repairs), not only logged; a bug fails the entry."""

from __future__ import annotations

from types import SimpleNamespace
from unittest.mock import AsyncMock, MagicMock

import pytest

import custom_components.linkerlabs as integration
from custom_components.linkerlabs.const import DOMAIN
from custom_components.linkerlabs.core.activity import ActivitySource
from custom_components.linkerlabs.core.repairs import OpenHVACIssue


def _wire(monkeypatch, setup_error):
    hass = MagicMock()
    hass.config_entries.async_forward_entry_setups = AsyncMock()
    hub = MagicMock()
    hub.async_register_node = AsyncMock()
    hub.async_unregister_node = AsyncMock()
    hass.data = {DOMAIN: hub}
    node = MagicMock(mac="88:f1:55:92:c2:d4", clean_mac="88f15592c2d4", display_name="Attic")
    node.async_setup = AsyncMock(side_effect=setup_error)
    entry = MagicMock(entry_id="e1", data={}, options={})
    monkeypatch.setattr(integration, "is_hub_entry", lambda _e: False)
    monkeypatch.setattr(integration, "OpenHVACNodeController", lambda *_a, **_k: node)
    monkeypatch.setattr(integration, "OpenHVACCoordinator", lambda *_a, **_k: MagicMock())
    monkeypatch.setattr(integration, "OpenHVACRuntimeData", lambda **kw: SimpleNamespace(**kw))
    monkeypatch.setattr(integration, "async_watch_esphome_key", lambda *_a: MagicMock())
    monkeypatch.setattr(integration, "async_watch_esphome_reauth", lambda *_a: MagicMock())
    monkeypatch.setattr(integration, "async_reconcile_device_attachment", MagicMock())
    monkeypatch.setattr(integration, "async_remember_esphome_entry", MagicMock())
    monkeypatch.setattr(integration, "async_register_panel", MagicMock())
    monkeypatch.setattr(integration, "async_registry_events", lambda _h: MagicMock())
    monkeypatch.setattr("custom_components.linkerlabs.core.discovery_fsm.get_discovery_fsm", lambda _h: MagicMock())
    raised, cleared = MagicMock(), MagicMock()
    monkeypatch.setattr(integration, "async_raise_node_issue", raised)
    monkeypatch.setattr(integration, "async_clear_node_issue", cleared)
    return hass, hub, node, entry, raised, cleared


@pytest.mark.asyncio
@pytest.mark.parametrize("error", [TimeoutError("probe"), OSError("unreachable"), ValueError("bad reply")])
async def test_a_board_that_fails_to_start_stays_listed_and_says_why(monkeypatch, error):
    hass, hub, node, entry, raised, cleared = _wire(monkeypatch, error)
    assert await integration.async_setup_entry(hass, entry) is True
    node.activity.record.assert_called_once_with(ActivitySource.FAILURE, "setup_failed", error=type(error).__name__)
    raised.assert_called_once()
    assert raised.call_args.args[2] == OpenHVACIssue.NODE_SETUP_FAILED
    assert raised.call_args.kwargs["placeholders"]["device_name"] == "Attic"
    cleared.assert_not_called()
    hub.async_unregister_node.assert_not_called()


@pytest.mark.asyncio
async def test_a_clean_start_clears_an_earlier_setup_notice(monkeypatch):
    hass, _hub, node, entry, raised, cleared = _wire(monkeypatch, None)
    assert await integration.async_setup_entry(hass, entry) is True
    raised.assert_not_called()
    node.activity.record.assert_not_called()
    assert cleared.call_args.args[2] == OpenHVACIssue.NODE_SETUP_FAILED


@pytest.mark.asyncio
async def test_a_bug_fails_the_entry_and_leaves_no_ghost_card(monkeypatch):
    hass, hub, _node, entry, raised, _cleared = _wire(monkeypatch, AttributeError("typo"))
    with pytest.raises(AttributeError):
        await integration.async_setup_entry(hass, entry)
    hub.async_unregister_node.assert_awaited_once_with("e1")
    raised.assert_not_called()


@pytest.mark.asyncio
async def test_options_changes_reload_once_so_the_entry_adds_no_update_listener(monkeypatch):
    """`OptionsFlowWithReload` already reloads on an options change; a listener here made it a second reload."""
    hass, _hub, _node, entry, _raised, _cleared = _wire(monkeypatch, None)
    await integration.async_setup_entry(hass, entry)
    entry.add_update_listener.assert_not_called()


def test_the_flash_service_error_is_translated():
    import json
    from pathlib import Path

    pkg = Path(integration.__file__).parent
    for name in ("strings.json", "translations/en.json"):
        data = json.loads((pkg / name).read_text(encoding="utf-8"))
        assert data["exceptions"]["flash_firmware_no_target"]["message"]
    # Home Assistant's exception classes are stubbed in these tests, so check that the code asks for that key
    assert 'translation_key="flash_firmware_no_target"' in (pkg / "__init__.py").read_text(encoding="utf-8")
