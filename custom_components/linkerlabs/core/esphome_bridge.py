"""The one place that reaches into Home Assistant's ESPHome integration.

ESPHome is another integration: its entry layout and `runtime_data` are not a contract we own and have changed before. Every read
of them goes through here, so a change in ESPHome breaks one module (and its tests), not nine. Everything is read only and
degrades to "unknown" (None) instead of raising.
"""

from __future__ import annotations

from typing import TYPE_CHECKING, Any

from homeassistant.config_entries import SOURCE_IGNORE

from ..const import CONF_HOST, ESPHOME_CONF_NOISE_PSK, ESPHOME_DOMAIN
from .mac import clean_mac

if TYPE_CHECKING:
    from homeassistant.config_entries import ConfigEntry
    from homeassistant.core import HomeAssistant


def esphome_entry(hass: HomeAssistant, mac: str, *, include_ignored: bool = False) -> ConfigEntry | None:
    """The ESPHome config entry of the board with this MAC.

    An "ignored" ESPHome discovery is not a board in use, so it only counts with `include_ignored`.
    """
    wanted = clean_mac(mac)
    if not wanted:
        return None
    for entry in hass.config_entries.async_entries(ESPHOME_DOMAIN):
        if not include_ignored and getattr(entry, "source", None) == SOURCE_IGNORE:
            continue
        if clean_mac(entry.unique_id or "") == wanted:
            return entry
    return None


def esphome_entry_by_host(hass: HomeAssistant, host: str) -> ConfigEntry | None:
    """The ESPHome entry that talks to this address (hand-added boards are identified by host)."""
    wanted = str(host or "").strip().lower()
    if not wanted:
        return None
    for entry in hass.config_entries.async_entries(ESPHOME_DOMAIN):
        if str(entry.data.get(CONF_HOST, "")).lower() == wanted:
            return entry
    return None


def esphome_host(hass: HomeAssistant, mac: str) -> str:
    """The address ESPHome uses for the board, or an empty string."""
    entry = esphome_entry(hass, mac)
    return str(entry.data.get(CONF_HOST, "")) if entry is not None else ""


def esphome_noise_psk(hass: HomeAssistant, mac: str) -> str | None:
    """The key of the ESPHome entry with this MAC; None without such an entry or a key.

    None does not prove that the board has no key: the entry may be gone while the board keeps it.
    """
    entry = esphome_entry(hass, mac, include_ignored=True)
    key = entry.data.get(ESPHOME_CONF_NOISE_PSK) if entry is not None else None
    return str(key) if key else None


def esphome_connected(entry: Any) -> bool | None:
    """Whether ESPHome holds a live connection to the board; None when its runtime data says nothing we can read."""
    runtime_data = getattr(entry, "runtime_data", None)
    if runtime_data is None:
        return None
    if hasattr(runtime_data, "available"):
        return bool(runtime_data.available)
    client = getattr(runtime_data, "client", None)
    if client is not None and hasattr(client, "is_connected"):
        return bool(client.is_connected)
    return None
