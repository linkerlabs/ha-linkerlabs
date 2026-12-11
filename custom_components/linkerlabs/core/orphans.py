"""A board leaves LinkerLabs when its ESPHome entry leaves Home Assistant.

LinkerLabs holds no device of its own (its entities sit on the board's ESPHome device), so Home Assistant never
asks us when the user deletes the board: the owner of the device is ESPHome. We remember which ESPHome entry a
board was paired with and follow it. Only that proven pairing counts, so an entry added by hand for a bare host
(never paired with ESPHome) is never touched, and a board whose ESPHome entry was removed while Home Assistant
was stopped is still caught at the next start.
"""

from __future__ import annotations

import logging
from datetime import datetime
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EVENT_HOMEASSISTANT_STARTED
from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers.event import async_call_later

from ..const import CONF_ESPHOME_ENTRY_ID, CONF_MAC, DOMAIN
from .esphome_bridge import esphome_entry
from .models import is_hub_entry
from .registry_events import async_registry_events

_LOGGER = logging.getLogger(__name__)

# Removing an ESPHome entry clears its devices in several steps; look only once they have settled.
PRUNE_DELAY_SEC = 5.0


def async_find_esphome_entry(hass: HomeAssistant, mac: str) -> ConfigEntry | None:
    """The live ESPHome entry of a board (an "ignored" ESPHome discovery is not a board in use)."""
    return esphome_entry(hass, mac)


@callback
def async_remember_esphome_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Record which ESPHome entry this board is paired with (once it has one)."""
    esphome_entry = async_find_esphome_entry(hass, str(entry.data.get(CONF_MAC, "")))
    if esphome_entry is not None and entry.data.get(CONF_ESPHOME_ENTRY_ID) != esphome_entry.entry_id:
        hass.config_entries.async_update_entry(entry, data={**entry.data, CONF_ESPHOME_ENTRY_ID: esphome_entry.entry_id})


async def async_prune_orphans(hass: HomeAssistant) -> list[str]:
    """Remove the entries of boards whose ESPHome entry is gone. Returns the removed entry ids."""
    removed: list[str] = []
    for entry in list(hass.config_entries.async_entries(DOMAIN)):
        paired_with = entry.data.get(CONF_ESPHOME_ENTRY_ID)
        if is_hub_entry(entry) or not paired_with:
            continue
        if hass.config_entries.async_get_entry(paired_with) is not None:
            continue
        if async_find_esphome_entry(hass, str(entry.data.get(CONF_MAC, ""))) is not None:
            # The board was set up in ESPHome again under a new entry: follow it, keep ours.
            async_remember_esphome_entry(hass, entry)
            continue
        _LOGGER.info("ESPHome entry of %s is gone; removing its LinkerLabs entry", entry.data.get(CONF_MAC))
        await hass.config_entries.async_remove(entry.entry_id)
        removed.append(entry.entry_id)
    return removed


@callback
def async_setup_orphan_watch(hass: HomeAssistant) -> CALLBACK_TYPE:
    """Prune after a device is removed from the registry and once at start. Returns the cleanup."""
    cancel_timer: CALLBACK_TYPE | None = None

    async def _run(_now: datetime) -> None:
        nonlocal cancel_timer
        cancel_timer = None
        await async_prune_orphans(hass)

    @callback
    def _schedule() -> None:
        nonlocal cancel_timer
        if cancel_timer is None:
            cancel_timer = async_call_later(hass, PRUNE_DELAY_SEC, _run)

    @callback
    def _on_registry_update(_event: Any) -> None:
        _schedule()

    @callback
    def _on_started(_event: Any) -> None:
        nonlocal unsub_started
        unsub_started = None  # a one-shot listener is gone once it has fired
        _schedule()

    unsub_started: CALLBACK_TYPE | None = None
    unsub_registry = async_registry_events(hass).subscribe(_on_registry_update, ("remove",))
    if hass.is_running:
        _schedule()
    else:
        unsub_started = hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STARTED, _on_started)

    @callback
    def _cleanup() -> None:
        if cancel_timer is not None:
            cancel_timer()
        if unsub_started is not None:
            unsub_started()
        unsub_registry()

    return _cleanup
