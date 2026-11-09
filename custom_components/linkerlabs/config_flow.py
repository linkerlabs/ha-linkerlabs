"""Config flow for LinkerLabs Firmware Manager."""

from __future__ import annotations

import logging
from typing import Any
import voluptuous as vol

from homeassistant import config_entries
from homeassistant.const import CONF_HOST, CONF_PASSWORD
from homeassistant.data_entry_flow import FlowResult
from homeassistant.helpers import selector
from homeassistant.helpers.device_registry import format_mac
from homeassistant.helpers.service_info.zeroconf import ZeroconfServiceInfo

from .const import (
    CONF_ACTIVE_SLOT,
    CONF_BOARD_REV,
    CONF_BRAND,
    CONF_FIRMWARE_VERSION,
    CONF_MAC,
    CONF_MODEL,
    CONF_OTA_PORT,
    CONF_TARGET_BRAND,
    DEFAULT_OTA_PORT,
    DOMAIN,
)
from .github_client import normalize_brand, normalize_version

_LOGGER = logging.getLogger(__name__)


class LinkerLabsConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Handle a config flow for LinkerLabs devices."""

    VERSION = 1

    def __init__(self) -> None:
        """Initialize the config flow."""
        self._discovered_device: dict[str, Any] = {}

    async def async_step_zeroconf(
        self, discovery_info: ZeroconfServiceInfo
    ) -> FlowResult:
        """Handle LinkerLabs mDNS discovery (_linkerlabs._tcp.local.)."""
        props = discovery_info.properties
        mac_raw = props.get("mac") or discovery_info.hostname or ""
        clean_mac = str(mac_raw).lower().replace(":", "").replace("-", "")
        if len(clean_mac) >= 12:
            clean_mac = clean_mac[:12]
            formatted_mac = ":".join(clean_mac[i : i + 2] for i in range(0, 12, 2))
        else:
            formatted_mac = format_mac(clean_mac) if clean_mac else discovery_info.host

        await self.async_set_unique_id(formatted_mac)
        self._abort_if_unique_id_configured(
            updates={
                CONF_HOST: discovery_info.host,
                CONF_OTA_PORT: discovery_info.port or DEFAULT_OTA_PORT,
            }
        )

        model = str(props.get("model", "openhvac")).lower()
        hw_rev = str(props.get("hw_rev", "1.0"))
        brand = str(props.get("brand", "mitsubishi")).lower()
        version = str(props.get("version", "1.0.0"))
        slot = str(props.get("active_slot", "ota_0"))

        self._discovered_device = {
            CONF_HOST: discovery_info.host,
            CONF_OTA_PORT: discovery_info.port or DEFAULT_OTA_PORT,
            CONF_MAC: formatted_mac,
            CONF_MODEL: model,
            CONF_BOARD_REV: hw_rev,
            CONF_BRAND: brand,
            CONF_FIRMWARE_VERSION: version,
            CONF_ACTIVE_SLOT: slot,
        }

        self.context["title_placeholders"] = {
            "name": f"LinkerLabs {model.upper()} ({formatted_mac[-5:]})",
        }

        return await self.async_step_zeroconf_confirm()

    async def async_step_zeroconf_confirm(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Confirm discovery of a LinkerLabs device with a single click."""
        if user_input is not None:
            model = self._discovered_device.get(CONF_MODEL, "openhvac").upper()
            mac_suffix = self._discovered_device.get(CONF_MAC, "")[-5:]
            return self.async_create_entry(
                title=f"LinkerLabs {model} ({mac_suffix})",
                data=self._discovered_device,
            )

        model = self._discovered_device.get(CONF_MODEL, "openhvac").upper()
        hw_rev = self._discovered_device.get(CONF_BOARD_REV, "1.0")
        return self.async_show_form(
            step_id="zeroconf_confirm",
            description_placeholders={
                "model": model,
                "hw_rev": hw_rev,
                "host": self._discovered_device.get(CONF_HOST, ""),
            },
        )

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Handle manual IP configuration for LinkerLabs devices."""
        errors: dict[str, str] = {}

        if user_input is not None:
            host = user_input[CONF_HOST].strip()
            ota_port = user_input.get(CONF_OTA_PORT, DEFAULT_OTA_PORT)
            password = user_input.get(CONF_PASSWORD) or None

            # Generate synthetic unique id from host if manual
            clean_host = host.lower().replace(".", "_")
            await self.async_set_unique_id(f"linkerlabs_{clean_host}")
            self._abort_if_unique_id_configured(updates={CONF_HOST: host, CONF_OTA_PORT: ota_port})

            return self.async_create_entry(
                title=f"LinkerLabs Device ({host})",
                data={
                    CONF_HOST: host,
                    CONF_OTA_PORT: ota_port,
                    CONF_PASSWORD: password,
                    CONF_MAC: clean_host,
                    CONF_MODEL: "openhvac",
                    CONF_BOARD_REV: "1.0",
                    CONF_BRAND: "mitsubishi",
                    CONF_FIRMWARE_VERSION: "1.0.0",
                    CONF_ACTIVE_SLOT: "ota_0",
                },
            )

        schema = vol.Schema(
            {
                vol.Required(CONF_HOST): str,
                vol.Optional(CONF_OTA_PORT, default=DEFAULT_OTA_PORT): int,
                vol.Optional(CONF_PASSWORD): str,
            }
        )

        return self.async_show_form(step_id="user", data_schema=schema, errors=errors)

    @staticmethod
    def async_get_options_flow(
        config_entry: config_entries.ConfigEntry,
    ) -> config_entries.OptionsFlow:
        """Create the options flow for LinkerLabs."""
        return LinkerLabsOptionsFlowHandler()


class LinkerLabsOptionsFlowHandler(config_entries.OptionsFlowWithReload):
    """Handle options for LinkerLabs device configuration."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Manage LinkerLabs supervisor options."""
        coordinator = self.hass.data[DOMAIN][self.config_entry.entry_id]

        if user_input is not None:
            target_brand = normalize_brand(user_input.get(CONF_TARGET_BRAND, coordinator.brand))
            target_ver = normalize_version(user_input.get(CONF_FIRMWARE_VERSION, coordinator.installed_version))
            coordinator.target_brand = target_brand
            coordinator.target_firmware_version = target_ver
            return self.async_create_entry(
                title="",
                data={
                    CONF_TARGET_BRAND: target_brand,
                    CONF_FIRMWARE_VERSION: target_ver,
                },
            )

        brands = coordinator.available_brands or [coordinator.brand]
        versions = coordinator.available_releases or [coordinator.installed_version]

        schema = vol.Schema(
            {
                vol.Required(
                    CONF_TARGET_BRAND,
                    default=coordinator.target_brand or coordinator.brand,
                ): selector.SelectSelector(
                    selector.SelectSelectorConfig(
                        options=brands,
                        mode=selector.SelectSelectorMode.DROPDOWN,
                    )
                ),
                vol.Required(
                    CONF_FIRMWARE_VERSION,
                    default=coordinator.target_firmware_version or coordinator.installed_version,
                ): selector.SelectSelector(
                    selector.SelectSelectorConfig(
                        options=versions,
                        mode=selector.SelectSelectorMode.DROPDOWN,
                    )
                ),
            }
        )

        return self.async_show_form(step_id="init", data_schema=schema)
