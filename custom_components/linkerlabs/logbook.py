"""Describe OpenHVAC firmware lifecycle events in the Home Assistant logbook."""

from __future__ import annotations

from collections.abc import Callable
from typing import Any

from homeassistant.components.logbook import LOGBOOK_ENTRY_MESSAGE, LOGBOOK_ENTRY_NAME
from homeassistant.core import Event, HomeAssistant, callback

from .const import DOMAIN, EVENT_FIRMWARE_CHANGED, EVENT_RECIPE_CLEARED
from .core.firmware_log import describe_event


@callback
def async_describe_events(
    hass: HomeAssistant,
    async_describe_event: Callable[[str, str, Callable[[Event], dict[str, Any]]], None],
) -> None:
    """Register how our bus events appear in the logbook."""

    @callback
    def _describe(event: Event) -> dict[str, Any]:
        data = dict(event.data)
        return {
            LOGBOOK_ENTRY_NAME: data.get("name") or "OpenHVAC",
            LOGBOOK_ENTRY_MESSAGE: describe_event(event.event_type, data) or event.event_type,
        }

    async_describe_event(DOMAIN, EVENT_FIRMWARE_CHANGED, _describe)
    async_describe_event(DOMAIN, EVENT_RECIPE_CLEARED, _describe)
