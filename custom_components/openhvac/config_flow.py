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
    host: str, port: int, noise_psk: str | None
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
        return await client.device_info()
    finally:
        await client.disconnect()


class OpenHVACConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Handle a config flow for LinkerLabs OpenHVAC."""

    VERSION = 1

    async def async_step_auto_esphome(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Handle automatic pairing initiated by ESPHome device discovery listener."""
        return await self.async_step_user(user_input)

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Handle configuration by selecting an existing ESPHome OpenHVAC device."""
        errors: dict[str, str] = {}

        # Scan active ESPHome entries in Home Assistant
        esphome_entries = self.hass.config_entries.async_entries("esphome")
        managed_macs = {
            str(e.data.get(CONF_MAC, "")).lower().replace(":", "").replace("-", "")
            for e in self.hass.config_entries.async_entries(DOMAIN)
        }
        managed_hosts = {
            str(e.data.get(CONF_HOST, "")).lower()
            for e in self.hass.config_entries.async_entries(DOMAIN)
        }

        candidates: dict[str, str] = {}
        for entry in esphome_entries:
            title = entry.title
            host = entry.data.get("host")
            mac = str(entry.unique_id or "").lower().replace(":", "").replace("-", "")

            is_openhvac = (
                "openhvac" in title.lower()
                or "openhvac" in str(entry.data).lower()
                or "linkerlabs" in title.lower()
            )
            already_managed = mac in managed_macs or (host and str(host).lower() in managed_hosts)

            if is_openhvac and not already_managed and host:
                candidates[entry.entry_id] = f"{title} ({host})"

        # Handle form submission
        if user_input is not None:
            if "device_entry" in user_input:
                esphome_entry = self.hass.config_entries.async_get_entry(user_input["device_entry"])
                if esphome_entry:
                    return await self._async_create_companion_entry(
                        host=esphome_entry.data.get(CONF_HOST),
                        port=esphome_entry.data.get(CONF_PORT, DEFAULT_API_PORT),
                        noise_psk=esphome_entry.data.get(CONF_NOISE_PSK),
                        mac=esphome_entry.unique_id,
                        title_fallback=esphome_entry.title,
                        esphome_entry_id=esphome_entry.entry_id,
                    )

            elif CONF_HOST in user_input:
                return await self._async_create_companion_entry(
                    host=user_input[CONF_HOST],
                    port=user_input.get(CONF_PORT, DEFAULT_API_PORT),
                    noise_psk=user_input.get(CONF_NOISE_PSK),
                    mac=None,
                    errors_out=errors,
                )

        if candidates:
            return self.async_show_form(
                step_id="user",
                data_schema=vol.Schema({vol.Required("device_entry"): vol.In(candidates)}),
                errors=errors,
            )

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

    async def _async_create_companion_entry(
        self,
        host: str,
        port: int,
        noise_psk: str | None,
        mac: str | None = None,
        title_fallback: str | None = None,
        esphome_entry_id: str | None = None,
        errors_out: dict[str, str] | None = None,
    ) -> FlowResult:
        """Validate connection, deduce hardware profile, and create config entry."""
        brand = "mitsubishi"
        version = "1.0.0"

        try:
            device_info = await _validate_api_connection(host, port, noise_psk)
            if device_info.mac_address:
                mac = device_info.mac_address
            if device_info.project_version:
                version = device_info.project_version
            if "." in device_info.project_name:
                brand = device_info.project_name.split(".", 1)[1]
            title = device_info.friendly_name or title_fallback or f"OpenHVAC {brand.title()}"
        except aioesphomeapi.InvalidAuthAPIError:
            if errors_out is not None:
                errors_out["base"] = "invalid_auth"
            return self.async_show_form(step_id="manual", errors={"base": "invalid_auth"})
        except Exception as err:
            _LOGGER.debug("Direct API probe failed, using fallbacks: %s", err)
            if not title_fallback:
                if errors_out is not None:
                    errors_out["base"] = "cannot_connect"
                return self.async_show_form(step_id="manual", errors={"base": "cannot_connect"})
            title = title_fallback

        clean_mac = (mac or host).lower().replace(":", "").replace("-", "")
        await self.async_set_unique_id(f"openhvac_companion_{clean_mac}")
        self._abort_if_unique_id_configured()

        return self.async_create_entry(
            title=f"{title} (Firmware Manager)",
            data={
                CONF_HOST: host,
                CONF_PORT: port,
                CONF_NOISE_PSK: noise_psk,
                CONF_MAC: mac or host,
                CONF_BRAND: brand,
                CONF_BOARD_REV: "1.0",
                CONF_FIRMWARE_VERSION: version,
                CONF_ESPHOME_ENTRY_ID: esphome_entry_id,
            },
        )
