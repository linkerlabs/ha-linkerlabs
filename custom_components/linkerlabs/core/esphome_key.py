"""The adapter's ESPHome API encryption key, read from its ESPHome config entry.

Read it fresh for every use: the key appears, disappears and changes while Home Assistant runs. The key itself is never
stored, shown or logged by this integration (`docs/encryption_handoff.md`); only that there is one, or that it changed, is
logged. The ESPHome integration creates it and sends it to the board; we only watch its entry.
"""

from __future__ import annotations

import hashlib
import logging
from collections.abc import Callable
from typing import TYPE_CHECKING, Any

from homeassistant.config_entries import SIGNAL_CONFIG_ENTRY_CHANGED
from homeassistant.core import callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect

from ..const import ESPHOME_CONF_NOISE_PSK, ESPHOME_DOMAIN
from .mac import clean_mac

if TYPE_CHECKING:
    from homeassistant.core import HomeAssistant

_LOGGER = logging.getLogger(__name__)


def esphome_entry(hass: HomeAssistant, mac: str) -> Any:
    """The ESPHome config entry of the adapter with this MAC, or None."""
    wanted = clean_mac(mac)
    if not wanted:
        return None
    for entry in hass.config_entries.async_entries(ESPHOME_DOMAIN):
        if clean_mac(entry.unique_id or "") == wanted:
            return entry
    return None


def esphome_noise_psk(hass: HomeAssistant, mac: str) -> str | None:
    """The key of the ESPHome entry with this MAC; None without such an entry or a key.

    None does not prove that the board has no key: the entry may be gone while the board keeps it.
    """
    entry = esphome_entry(hass, mac)
    key = entry.data.get(ESPHOME_CONF_NOISE_PSK) if entry is not None else None
    return str(key) if key else None


def key_fingerprint(key: str | None) -> bytes | None:
    """Enough to notice another key without keeping the key."""
    return hashlib.sha256(key.encode()).digest() if key else None


def async_watch_esphome_key(
    hass: HomeAssistant, mac: str, on_change: Callable[[], None] | None = None
) -> Callable[[], None]:
    """Log whether ESPHome holds a key for this adapter, now and whenever that changes. Returns the unsubscribe.

    `on_change` runs after each change, for whoever holds a session that was opened with the earlier key (or without one).
    """
    seen = key_fingerprint(esphome_noise_psk(hass, mac))
    _LOGGER.info(
        "%s: ESPHome holds %s security key for this adapter, updates are sent %s",
        mac,
        "a" if seen else "no",
        "encrypted" if seen else "unencrypted",
    )

    @callback
    def _on_entry_changed(_change: Any, entry: Any) -> None:
        nonlocal seen
        if entry.domain != ESPHOME_DOMAIN or clean_mac(entry.unique_id or "") != clean_mac(mac):
            return
        now = key_fingerprint(esphome_noise_psk(hass, mac))
        if now == seen:
            return
        if now is None:
            _LOGGER.warning("%s: ESPHome no longer holds a security key for this adapter, updates are sent unencrypted", mac)
        else:
            what = "stored a" if seen is None else "changed the"
            _LOGGER.info("%s: ESPHome %s security key for this adapter, updates are sent encrypted", mac, what)
        seen = now
        if on_change is not None:
            on_change()

    return async_dispatcher_connect(hass, SIGNAL_CONFIG_ENTRY_CHANGED, _on_entry_changed)
