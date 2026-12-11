"""A minimal Home Assistant event bus for tests: sync `async_fire` like the real one, awaitable for convenience."""

from __future__ import annotations

import asyncio
from typing import Any
from unittest.mock import MagicMock


class MockEventBus:
    """Supports `async_listen` and `async_fire` (fires listeners at once; the result may be awaited)."""

    def __init__(self) -> None:
        self._listeners: dict[str, list[Any]] = {}

    def async_listen(self, event_type: str, listener: Any, event_filter: Any = None) -> Any:
        original = listener
        if event_filter is not None:  # like Home Assistant: the filter sees the event data and may drop the event

            def listener(event: Any, _inner: Any = original) -> Any:  # noqa: F811
                return _inner(event) if event_filter(event.data) else None

        self._listeners.setdefault(event_type, []).append(listener)

        def _remove() -> None:
            if listener in self._listeners.get(event_type, []):
                self._listeners[event_type].remove(listener)

        return _remove

    def async_fire(self, event_type: str, event_data: dict[str, Any]) -> asyncio.Future[None]:
        event = MagicMock(data=event_data, event_type=event_type)
        for listener in list(self._listeners.get(event_type, [])):
            result = listener(event)
            if asyncio.iscoroutine(result):
                asyncio.ensure_future(result)
        done: asyncio.Future[None] = asyncio.get_running_loop().create_future()
        done.set_result(None)
        return done
