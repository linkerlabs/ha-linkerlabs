"""One listener on the device registry for the whole integration.

Every board, the hub, discovery, the orphan watch and the adoption wait used to put their own listener on the event bus, so every
device change in Home Assistant woke all of them (one more per board). Now there is one bus listener; the others subscribe here
with the actions they care about. A handler that raises is logged and does not stop the rest.
"""

from __future__ import annotations

import logging
from collections.abc import Callable, Iterable
from typing import Any, Final

from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers.device_registry import EVENT_DEVICE_REGISTRY_UPDATED

_LOGGER = logging.getLogger(__name__)

_KEY: Final = "linkerlabs_device_registry_events"
ACTIONS: Final = frozenset({"create", "update", "remove"})

Handler = Callable[[Any], None]


class DeviceRegistryEvents:
    """Fan one `device_registry_updated` listener out to subscribers."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass
        self._subs: list[tuple[frozenset[str], Handler]] = []
        self._unsub: CALLBACK_TYPE | None = None

    @callback
    def subscribe(self, handler: Handler, actions: Iterable[str] = ACTIONS) -> CALLBACK_TYPE:
        """Call `handler(event)` for events whose action is in `actions`. Returns the unsubscribe function."""
        item = (frozenset(actions), handler)
        self._subs.append(item)
        if self._unsub is None:
            self._unsub = self._hass.bus.async_listen(
                EVENT_DEVICE_REGISTRY_UPDATED, self._dispatch, event_filter=_is_known_action
            )

        @callback
        def _unsubscribe() -> None:
            if item in self._subs:
                self._subs.remove(item)
            if not self._subs and self._unsub is not None:
                self._unsub()
                self._unsub = None

        return _unsubscribe

    @property
    def subscribers(self) -> int:
        return len(self._subs)

    @callback
    def _dispatch(self, event: Any) -> None:
        action = (getattr(event, "data", None) or {}).get("action")
        for actions, handler in list(self._subs):
            if action in actions:
                try:
                    handler(event)
                except Exception:
                    _LOGGER.exception("Device registry handler %r failed", handler)


@callback
def _is_known_action(event_data: Any) -> bool:
    """Runs in the bus before an event is scheduled: drop the events nobody here handles."""
    return (event_data or {}).get("action") in ACTIONS


@callback
def async_registry_events(hass: HomeAssistant) -> DeviceRegistryEvents:
    """The integration's single dispatcher (created on first use)."""
    dispatcher = hass.data.get(_KEY)
    if not isinstance(dispatcher, DeviceRegistryEvents):
        dispatcher = hass.data[_KEY] = DeviceRegistryEvents(hass)
    return dispatcher
