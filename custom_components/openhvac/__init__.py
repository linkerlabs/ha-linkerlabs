"""LinkerLabs OpenHVAC companion integration."""

from __future__ import annotations

import logging
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .const import CONF_MAC, DOMAIN, PLATFORMS
from .coordinator import OpenHVACCoordinator

_LOGGER = logging.getLogger(__name__)


async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    """Set up the OpenHVAC component and enable automatic ESPHome pairing."""
    hass.data.setdefault(DOMAIN, {})

    async def _async_auto_pair_openhvac_devices() -> None:
        """Scan active ESPHome entries and auto-pair unmanaged OpenHVAC controllers."""
        esphome_entries = hass.config_entries.async_entries("esphome")
        managed_macs = {
            str(entry.data.get(CONF_MAC, "")).lower().replace(":", "").replace("-", "")
            for entry in hass.config_entries.async_entries(DOMAIN)
        }

        for esphome_entry in esphome_entries:
            title = esphome_entry.title.lower()
            is_openhvac = (
                "openhvac" in title
                or "openhvac" in str(esphome_entry.data).lower()
                or "linkerlabs" in title
            )
            mac = str(esphome_entry.unique_id or "").lower().replace(":", "").replace("-", "")

            if is_openhvac and mac and mac not in managed_macs:
                _LOGGER.info(
                    "Auto-pairing LinkerLabs Companion for detected ESPHome device: %s (%s)",
                    esphome_entry.title,
                    mac,
                )
                hass.async_create_task(
                    hass.config_entries.flow.async_init(
                        DOMAIN,
                        context={"source": "auto_esphome"},
                        data={"device_entry": esphome_entry.entry_id},
                    )
                )

    # Check for unmanaged OpenHVAC devices at startup
    hass.async_create_task(_async_auto_pair_openhvac_devices())
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up OpenHVAC from a config entry."""
    coordinator = OpenHVACCoordinator(hass, entry)
    await coordinator.async_setup()

    hass.data.setdefault(DOMAIN, {})[entry.entry_id] = coordinator

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload an OpenHVAC config entry."""
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unload_ok:
        coordinator: OpenHVACCoordinator = hass.data[DOMAIN].pop(entry.entry_id)
        await coordinator.async_disconnect()
    return unload_ok
