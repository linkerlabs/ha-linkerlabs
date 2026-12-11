"""core/registry_events.py: one bus listener for the whole integration."""

from __future__ import annotations

from types import SimpleNamespace
from unittest.mock import MagicMock

from homeassistant.helpers.device_registry import EVENT_DEVICE_REGISTRY_UPDATED

from custom_components.linkerlabs.core.registry_events import async_registry_events


def _hass():
    hass = MagicMock()
    hass.data = {}
    hass.bus.async_listen.side_effect = lambda *_a, **_k: MagicMock()
    return hass


def _event(action):
    return SimpleNamespace(data={"action": action, "device_id": "d"})


def test_many_subscribers_share_one_bus_listener():
    hass = _hass()
    events = async_registry_events(hass)
    for _ in range(5):
        events.subscribe(MagicMock())
    hass.bus.async_listen.assert_called_once()
    assert hass.bus.async_listen.call_args.args[0] == EVENT_DEVICE_REGISTRY_UPDATED
    assert async_registry_events(hass) is events


def test_the_bus_drops_events_nobody_handles_before_they_are_scheduled():
    hass = _hass()
    async_registry_events(hass).subscribe(MagicMock())
    event_filter = hass.bus.async_listen.call_args.kwargs["event_filter"]
    assert event_filter({"action": "update"}) and event_filter({"action": "remove"})
    assert not event_filter({"action": "something_new"}) and not event_filter({})


def test_a_handler_hears_only_its_actions():
    hass = _hass()
    events = async_registry_events(hass)
    on_remove, on_any = MagicMock(), MagicMock()
    events.subscribe(on_remove, ("remove",))
    events.subscribe(on_any)
    dispatch = hass.bus.async_listen.call_args.args[1]
    dispatch(_event("update"))
    dispatch(_event("remove"))
    assert on_remove.call_count == 1
    assert on_any.call_count == 2


def test_one_failing_handler_does_not_stop_the_others():
    hass = _hass()
    events = async_registry_events(hass)
    events.subscribe(MagicMock(side_effect=RuntimeError("boom")))
    healthy = MagicMock()
    events.subscribe(healthy)
    hass.bus.async_listen.call_args.args[1](_event("create"))
    healthy.assert_called_once()


def test_the_bus_listener_goes_with_the_last_subscriber_and_comes_back():
    hass = _hass()
    events = async_registry_events(hass)
    unsub_a = events.subscribe(MagicMock())
    unsub_b = events.subscribe(MagicMock())
    unsub_a()
    unsub_a()  # twice is harmless
    assert events.subscribers == 1
    unsub_b()
    assert events.subscribers == 0
    events.subscribe(MagicMock())
    assert hass.bus.async_listen.call_count == 2


def test_the_bus_filter_is_marked_as_a_callback():
    """Home Assistant refuses `event_filter` that is not a @callback (found on the rig: the test stubs hide it)."""
    import ast
    from pathlib import Path

    from custom_components.linkerlabs.core import registry_events

    tree = ast.parse(Path(registry_events.__file__).read_text(encoding="utf-8"))
    fn = next(n for n in ast.walk(tree) if isinstance(n, ast.FunctionDef) and n.name == "_is_known_action")
    assert [getattr(d, "id", None) for d in fn.decorator_list] == ["callback"]
