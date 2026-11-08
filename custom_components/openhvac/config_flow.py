"""Config flow for LinkerLabs OpenHVAC companion integration."""

from __future__ import annotations

import logging
from typing import Any

import aioesphomeapi
import voluptuous as vol

from homeassistant import config_entries
from homeassistant.const import CONF_HOST, CONF_PORT
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResult
from homeassistant.helpers import config_validation as cv

from .const import (
    CONF_BOARD_REV,
    CONF_BRAND,
    CONF_ESPHOME_ENTRY_ID,
    CONF_FIRMWARE_VERSION,
    CONF_MAC,
    CONF_NOISE_PSK,
    DEFAULT_API_PORT,
    DOMAIN,
)

_LOGGER = logging.getLogger(__name__)


async def _validate_api_connection(
    hass: HomeAssistant, host: str, port: int, noise_psk: str | None
) -> aioesphomeapi.DeviceInfo:
    """Validate connection to the OpenHVAC controller via ESPHome Native API."""
    client = aioesphomeapi.APIClient(
        address=host,
        port=port,
        password="",
        noise_psk=noise_psk,
    )
    try:
        await client.connect(login=True)
        device_info = await client.device_info()
        return device_info
    finally:
        await client.disconnect()


class OpenHVACConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Handle a config flow for LinkerLabs OpenHVAC."""

    VERSION = 1

    def __init__(self) -> None:
        """Initialize flow state."""
        self._discovered_host: str | None = None
        self._discovered_port: int = DEFAULT_API_PORT
        self._discovered_name: str | None = None
        self._discovered_mac: str | None = None
        self._discovered_brand: str = "generic"
        self._discovered_board_rev: str = "1.0"
        self._discovered_version: str = "1.0.0"
        self._esphome_entry_id: str | None = None

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Handle user-initiated configuration by selecting an existing ESPHome OpenHVAC device."""
        errors: dict[str, str] = {}

        # 1. Inspect all active ESPHome entries in Home Assistant
        esphome_entries = self.hass.config_entries.async_entries("esphome")
        existing_companion_macs = {
            entry.data.get(CONF_MAC, "").lower().replace(":", "").replace("-", "")
            for entry in self.hass.config_entries.async_entries(DOMAIN)
        }
        existing_companion_hosts = {
            str(entry.data.get(CONF_HOST)).lower()
            for entry in self.hass.config_entries.async_entries(DOMAIN)
        }

        candidates: dict[str, str] = {}
        for entry in esphome_entries:
            title = entry.title
            host = entry.data.get("host")
            mac = str(entry.unique_id or "").lower().replace(":", "").replace("-", "")

            # Match any ESPHome entry belonging to OpenHVAC
            is_openhvac = (
                "openhvac" in title.lower()
                or "openhvac" in str(entry.data).lower()
                or "linkerlabs" in title.lower()
            )

            # Avoid offering devices already managed by LinkerLabs Companion
            already_managed = (
                mac in existing_companion_macs
                or (host and str(host).lower() in existing_companion_hosts)
            )

            if is_openhvac and not already_managed and host:
                candidates[entry.entry_id] = f"{title} ({host})"

        # If user made a selection from the dropdown
        if user_input is not None:
            if "device_entry" in user_input:
                selected_entry_id = user_input["device_entry"]
                esphome_entry = self.hass.config_entries.async_get_entry(selected_entry_id)

                if esphome_entry:
                    host = esphome_entry.data.get(CONF_HOST)
                    port = esphome_entry.data.get(CONF_PORT, DEFAULT_API_PORT)
                    noise_psk = esphome_entry.data.get(CONF_NOISE_PSK)
                    mac = esphome_entry.unique_id or host

                    brand = "mitsubishi"
                    version = "1.0.0"

                    try:
                        device_info = await _validate_api_connection(
                            self.hass, host, port, noise_psk
                        )
                        if device_info.mac_address:
                            mac = device_info.mac_address
                        if device_info.project_version:
                            version = device_info.project_version
                        if "." in device_info.project_name:
                            brand = device_info.project_name.split(".", 1)[1]
                    except Exception as err:
                        _LOGGER.debug(
                            "Could not query device info live, using fallback from entry: %s",
                            err,
                        )
                        # Fallback brand parsing from title
                        short_title = esphome_entry.title.lower()
                        for known_brand in ("mitsubishi", "daikin", "midea", "panasonic", "hisense"):
                            if known_brand in short_title:
                                brand = known_brand
                                break

                    clean_mac = mac.lower().replace(":", "").replace("-", "")
                    unique_id = f"openhvac_companion_{clean_mac}"
                    await self.async_set_unique_id(unique_id)
                    self._abort_if_unique_id_configured()

                    return self.async_create_entry(
                        title=f"{esphome_entry.title} (Firmware Manager)",
                        data={
                            CONF_HOST: host,
                            CONF_PORT: port,
                            CONF_NOISE_PSK: noise_psk,
                            CONF_MAC: mac,
                            CONF_BRAND: brand,
                            CONF_BOARD_REV: "1.0",
                            CONF_FIRMWARE_VERSION: version,
                            CONF_ESPHOME_ENTRY_ID: esphome_entry.entry_id,
                        },
                    )

            # Manual IP submission fallback
            elif CONF_HOST in user_input:
                host = user_input[CONF_HOST]
                port = user_input.get(CONF_PORT, DEFAULT_API_PORT)
                noise_psk = user_input.get(CONF_NOISE_PSK)

                try:
                    device_info = await _validate_api_connection(
                        self.hass, host, port, noise_psk
                    )
                except aioesphomeapi.InvalidAuthAPIError:
                    errors["base"] = "invalid_auth"
                except (aioesphomeapi.APIConnectionError, TimeoutError, OSError):
                    errors["base"] = "cannot_connect"
                except Exception:
                    _LOGGER.exception("Unexpected error connecting to OpenHVAC at %s", host)
                    errors["base"] = "unknown"
                else:
                    mac = device_info.mac_address
                    clean_mac = mac.lower().replace(":", "").replace("-", "")
                    unique_id = f"openhvac_companion_{clean_mac}"

                    await self.async_set_unique_id(unique_id)
                    self._abort_if_unique_id_configured()

                    brand = "mitsubishi"
                    if "." in device_info.project_name:
                        brand = device_info.project_name.split(".", 1)[1]

                    title = device_info.friendly_name or f"OpenHVAC {brand.title()}"
                    return self.async_create_entry(
                        title=f"{title} (Firmware Manager)",
                        data={
                            CONF_HOST: host,
                            CONF_PORT: port,
                            CONF_NOISE_PSK: noise_psk,
                            CONF_MAC: mac,
                            CONF_BRAND: brand,
                            CONF_BOARD_REV: "1.0",
                            CONF_FIRMWARE_VERSION: device_info.project_version or "1.0.0",
                            CONF_ESPHOME_ENTRY_ID: None,
                        },
                    )

        # If we have candidates from ESPHome, present dropdown selection
        if candidates:
            return self.async_show_form(
                step_id="user",
                data_schema=vol.Schema(
                    {
                        vol.Required("device_entry"): vol.In(candidates),
                    }
                ),
                errors=errors,
            )

        # Fallback to manual host entry if no unmanaged ESPHome devices found
        return await self.async_step_manual(user_input)

    async def async_step_manual(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Handle manual IP configuration if no ESPHome entries were found."""
        errors: dict[str, str] = {}

        if user_input is not None and CONF_HOST in user_input:
            return await self.async_step_user(user_input)

        schema = vol.Schema(
            {
                vol.Required(CONF_HOST): str,
                vol.Optional(CONF_PORT, default=DEFAULT_API_PORT): cv.port,
                vol.Optional(CONF_NOISE_PSK): str,
            }
        )
        return self.async_show_form(step_id="manual", data_schema=schema, errors=errors)
