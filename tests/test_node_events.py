"""NodeEventRouter: event attribution, flood throttling and handler dispatch, without a full node."""

from __future__ import annotations

from types import SimpleNamespace
from unittest.mock import MagicMock

from custom_components.linkerlabs.core.node_events import (
    PRIORITY_LIFECYCLE_EVENTS,
    THROTTLE_MAX_EVENTS,
    NodeEventRouter,
)


def _router() -> NodeEventRouter:
    node = MagicMock()
    node.clean_mac = "a0a3b3974b30"
    node.node_id = "openhvac_a0a3b3974b30"
    return NodeEventRouter(node)


def _event(**data) -> SimpleNamespace:
    return SimpleNamespace(data=data)


def test_events_are_attributed_by_mac_then_node_id() -> None:
    router = _router()
    assert router._targets_this_node({"mac": "A0:A3:B3:97:4B:30"}) is True
    assert router._targets_this_node({"device_id": "a0a3b3974b30"}) is True
    assert router._targets_this_node({"mac": "11:22:33:44:55:66"}) is False
    assert router._targets_this_node({"node_id": "openhvac_a0a3b3974b30"}) is True
    assert router._targets_this_node({"node_id": "other"}) is False
    # No MAC and no node id cannot be attributed in a multi-node fleet.
    assert router._targets_this_node({"event": "bus_connected"}) is False


def test_flood_is_throttled_but_lifecycle_events_never_are() -> None:
    router = _router()
    assert [router._throttled("bus_link") for _ in range(THROTTLE_MAX_EVENTS)] == [False] * THROTTLE_MAX_EVENTS
    assert router._throttled("bus_link") is True
    for evt in PRIORITY_LIFECYCLE_EVENTS:
        assert router._throttled(evt) is False


def test_matching_event_confirms_presence_and_runs_its_handler() -> None:
    router = _router()
    seen = []
    router._handlers["bus_link"] = lambda data: seen.append(data["bus_status"])

    router._on_bus_event(_event(mac="a0a3b3974b30", event="BUS_LINK", bus_status="synced"))

    router.node.presence.signal.assert_called_once()
    router.node.ota.handle_lifecycle_event.assert_called_once()
    assert seen == ["synced"]


def test_foreign_and_unknown_events_do_nothing() -> None:
    router = _router()
    router._on_bus_event(_event(mac="11:22:33:44:55:66", event="bus_link"))
    router.node.presence.signal.assert_not_called()

    router._on_bus_event(_event(mac="a0a3b3974b30", event="something_new"))
    router.node.presence.signal.assert_called_once()  # still proves liveness; no handler to run


def test_start_and_stop_manage_both_bus_subscriptions() -> None:
    router = _router()
    unsubs = [MagicMock(), MagicMock()]
    router.node.hass.bus.async_listen.side_effect = unsubs
    router.start()
    assert router.node.hass.bus.async_listen.call_count == 2
    router.stop()
    for u in unsubs:
        u.assert_called_once()
