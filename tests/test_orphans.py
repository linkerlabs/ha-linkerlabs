"""A board leaves LinkerLabs when its ESPHome entry leaves Home Assistant (core/orphans.py)."""

from __future__ import annotations

from types import SimpleNamespace
from unittest.mock import AsyncMock, MagicMock

import pytest
from homeassistant.helpers.device_registry import EVENT_DEVICE_REGISTRY_UPDATED

from custom_components.linkerlabs.const import (
    CONF_ENTRY_KIND,
    CONF_ESPHOME_ENTRY_ID,
    CONF_MAC,
    DOMAIN,
    ENTRY_KIND_HUB,
    ESPHOME_DOMAIN,
)
from custom_components.linkerlabs.core import orphans
from custom_components.linkerlabs.core.hub import OpenHVACFleetHub
from custom_components.linkerlabs.websocket.handlers.candidates import ws_remove_node

MAC = "88:f1:55:92:c2:d4"


def _entry(entry_id, *, domain=DOMAIN, unique_id=None, source="user", **data):
    return SimpleNamespace(entry_id=entry_id, domain=domain, unique_id=unique_id, source=source, data=dict(data))


class Rig:
    def __init__(self):
        self.hass = MagicMock()
        self.entries: dict[str, list] = {DOMAIN: [], ESPHOME_DOMAIN: []}
        cfg = self.hass.config_entries
        cfg.async_entries.side_effect = lambda domain=None: list(self.entries.get(domain, []))
        cfg.async_get_entry.side_effect = lambda eid: next(
            (e for entries in self.entries.values() for e in entries if e.entry_id == eid), None
        )
        cfg.async_remove = AsyncMock()
        cfg.async_update_entry = MagicMock()


@pytest.fixture
def rig():
    return Rig()


def test_an_ignored_esphome_discovery_is_not_a_board_in_use(rig):
    rig.entries[ESPHOME_DOMAIN] = [_entry("ig", domain=ESPHOME_DOMAIN, unique_id=MAC, source="ignore")]
    assert orphans.async_find_esphome_entry(rig.hass, MAC) is None


def test_the_pairing_is_remembered_once_the_board_has_an_esphome_entry(rig):
    esphome = _entry("e1", domain=ESPHOME_DOMAIN, unique_id=MAC)
    rig.entries[ESPHOME_DOMAIN] = [esphome]
    ours = _entry("ll1", **{CONF_MAC: MAC})

    orphans.async_remember_esphome_entry(rig.hass, ours)

    rig.hass.config_entries.async_update_entry.assert_called_once_with(
        ours, data={CONF_MAC: MAC, CONF_ESPHOME_ENTRY_ID: "e1"}
    )


def test_an_unchanged_pairing_is_not_written_again(rig):
    rig.entries[ESPHOME_DOMAIN] = [_entry("e1", domain=ESPHOME_DOMAIN, unique_id=MAC)]
    orphans.async_remember_esphome_entry(rig.hass, _entry("ll1", **{CONF_MAC: MAC, CONF_ESPHOME_ENTRY_ID: "e1"}))
    rig.hass.config_entries.async_update_entry.assert_not_called()


@pytest.mark.asyncio
async def test_the_entry_goes_when_its_esphome_entry_is_gone(rig):
    ours = _entry("ll1", **{CONF_MAC: MAC, CONF_ESPHOME_ENTRY_ID: "e1"})
    rig.entries[DOMAIN] = [ours]

    assert await orphans.async_prune_orphans(rig.hass) == ["ll1"]
    rig.hass.config_entries.async_remove.assert_awaited_once_with("ll1")


@pytest.mark.asyncio
async def test_the_entry_stays_while_its_esphome_entry_exists(rig):
    rig.entries[ESPHOME_DOMAIN] = [_entry("e1", domain=ESPHOME_DOMAIN, unique_id=MAC)]
    rig.entries[DOMAIN] = [_entry("ll1", **{CONF_MAC: MAC, CONF_ESPHOME_ENTRY_ID: "e1"})]

    assert await orphans.async_prune_orphans(rig.hass) == []
    rig.hass.config_entries.async_remove.assert_not_awaited()


@pytest.mark.asyncio
async def test_a_board_set_up_in_esphome_again_keeps_its_entry_and_follows_the_new_one(rig):
    rig.entries[ESPHOME_DOMAIN] = [_entry("e2", domain=ESPHOME_DOMAIN, unique_id=MAC)]
    ours = _entry("ll1", **{CONF_MAC: MAC, CONF_ESPHOME_ENTRY_ID: "e1"})
    rig.entries[DOMAIN] = [ours]

    assert await orphans.async_prune_orphans(rig.hass) == []
    rig.hass.config_entries.async_update_entry.assert_called_once_with(
        ours, data={CONF_MAC: MAC, CONF_ESPHOME_ENTRY_ID: "e2"}
    )


@pytest.mark.asyncio
async def test_an_entry_never_paired_with_esphome_is_left_alone(rig):
    """A host added by hand has no ESPHome entry and never had one: that is not an orphan."""
    rig.entries[DOMAIN] = [_entry("ll1", **{CONF_MAC: MAC})]
    assert await orphans.async_prune_orphans(rig.hass) == []
    rig.hass.config_entries.async_remove.assert_not_awaited()


@pytest.mark.asyncio
async def test_the_hub_entry_is_left_alone(rig):
    rig.entries[DOMAIN] = [_entry("hub", **{CONF_ENTRY_KIND: ENTRY_KIND_HUB, CONF_ESPHOME_ENTRY_ID: "gone"})]
    assert await orphans.async_prune_orphans(rig.hass) == []


# ------------------------------------------------------------------ the watch


class WatchRig:
    def __init__(self, monkeypatch, *, running=True):
        self.hass = MagicMock()
        self.hass.is_running = running
        self.hass.data = {}
        self.listeners: dict[str, object] = {}
        self.unsubs: list[MagicMock] = []
        self.timers: list[MagicMock] = []
        self.pruned = 0

        def listen(event, cb, event_filter=None):
            self.listeners[event] = cb
            unsub = MagicMock()
            self.unsubs.append(unsub)
            return unsub

        self.hass.bus.async_listen.side_effect = listen
        self.hass.bus.async_listen_once.side_effect = listen

        def call_later(_hass, _delay, action):
            cancel = MagicMock()
            self.timers.append(cancel)
            self.last_action = action
            return cancel

        monkeypatch.setattr(orphans, "async_call_later", call_later)

        async def prune(_hass):
            self.pruned += 1
            return []

        monkeypatch.setattr(orphans, "async_prune_orphans", prune)


def _event(action):
    return SimpleNamespace(data={"action": action, "device_id": "d1"})


def test_a_removed_device_schedules_one_check_however_many_follow(monkeypatch):
    rig = WatchRig(monkeypatch)
    orphans.async_setup_orphan_watch(rig.hass)
    startup_timers = len(rig.timers)  # running at setup: one check for the start
    on_registry = rig.listeners[EVENT_DEVICE_REGISTRY_UPDATED]

    on_registry(_event("update"))
    on_registry(_event("create"))
    assert len(rig.timers) == startup_timers

    on_registry(_event("remove"))
    on_registry(_event("remove"))
    assert len(rig.timers) == startup_timers  # the start check is still pending: it covers these

    assert startup_timers == 1


@pytest.mark.asyncio
async def test_the_check_runs_after_the_delay_and_can_be_scheduled_again(monkeypatch):
    rig = WatchRig(monkeypatch)
    orphans.async_setup_orphan_watch(rig.hass)
    await rig.last_action(None)
    assert rig.pruned == 1

    rig.listeners[EVENT_DEVICE_REGISTRY_UPDATED](_event("remove"))
    assert len(rig.timers) == 2


def test_before_start_the_first_check_waits_for_start(monkeypatch):
    rig = WatchRig(monkeypatch, running=False)
    orphans.async_setup_orphan_watch(rig.hass)
    assert rig.timers == []

    rig.listeners["homeassistant_started"](None)
    assert len(rig.timers) == 1


def test_cleanup_cancels_the_timer_and_the_listeners(monkeypatch):
    rig = WatchRig(monkeypatch)
    cleanup = orphans.async_setup_orphan_watch(rig.hass)
    cleanup()
    rig.timers[0].assert_called_once()
    assert all(u.called for u in rig.unsubs)


def test_cleanup_does_not_release_a_start_listener_that_already_fired(monkeypatch):
    rig = WatchRig(monkeypatch, running=False)
    cleanup = orphans.async_setup_orphan_watch(rig.hass)
    start_unsub = rig.unsubs[1]
    rig.listeners["homeassistant_started"](None)
    cleanup()
    start_unsub.assert_not_called()


# ------------------------------------------------------------- hub and panel


@pytest.mark.asyncio
async def test_forgetting_a_board_purges_what_was_kept_for_it(monkeypatch):
    hass = MagicMock()
    hass.data = {}
    hub = OpenHVACFleetHub(hass)
    hub._store = MagicMock(async_save=AsyncMock())
    hub._metadata = {"88f15592c2d4": {"custom_notes": "attic"}, "aabbccddeeff": {"custom_notes": "keep"}}
    hub._publish_candidates = MagicMock()
    fsm = MagicMock()
    monkeypatch.setattr("custom_components.linkerlabs.core.hub.get_discovery_fsm", lambda _h: fsm)

    await hub.async_forget_node(MAC)

    assert hub._metadata == {"aabbccddeeff": {"custom_notes": "keep"}}
    hub._store.async_save.assert_awaited_once()
    fsm.forget.assert_called_once_with("88f15592c2d4")
    hub._publish_candidates.assert_called_once()


@pytest.mark.asyncio
async def test_the_panel_remove_is_refused_during_a_firmware_update(monkeypatch):
    hub = MagicMock(async_remove_node=AsyncMock())
    node = SimpleNamespace(ota_in_progress=True, entry_id="ll1")
    monkeypatch.setattr(
        "custom_components.linkerlabs.websocket.handlers.candidates.resolve_target_node", lambda *_: (hub, node)
    )
    connection = MagicMock()

    await ws_remove_node(MagicMock(), connection, {"id": 7, "entry_id": "ll1"})

    hub.async_remove_node.assert_not_awaited()
    assert connection.send_error.call_args.args[:2] == (7, "busy")


@pytest.mark.asyncio
async def test_the_panel_remove_takes_the_entry_out(monkeypatch):
    hub = MagicMock(async_remove_node=AsyncMock())
    node = SimpleNamespace(ota_in_progress=False, entry_id="ll1")
    monkeypatch.setattr(
        "custom_components.linkerlabs.websocket.handlers.candidates.resolve_target_node", lambda *_: (hub, node)
    )
    connection = MagicMock()

    await ws_remove_node(MagicMock(), connection, {"id": 7, "entry_id": "ll1"})

    hub.async_remove_node.assert_awaited_once_with("ll1")
    connection.send_result.assert_called_once_with(7, {"removed": True})
