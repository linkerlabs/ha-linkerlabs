"""Config flow for LinkerLabs OpenHVAC companion integration."""

from __future__ import annotations

import logging
from typing import Any

import aioesphomeapi
import voluptuous as vol

from homeassistant import config_entries
from homeassistant.const import CONF_HOST, CONF_PORT
from homeassistant.core import HomeAssistant, callback
from homeassistant.data_entry_flow import FlowResult
from homeassistant.helpers import config_validation as cv, selector
from homeassistant.helpers.device_registry import format_mac
from homeassistant.helpers.service_info.zeroconf import ZeroconfServiceInfo

from .const import (
    CONF_ACTIVE_SLOT,
    CONF_BOARD_REV,
    CONF_BRAND,
    CONF_ESPHOME_ENTRY_ID,
    CONF_FIRMWARE_VERSION,
    CONF_MAC,
    CONF_MODEL,
    CONF_NOISE_PSK,
    CONF_OTA_PORT,
    CONF_TARGET_BRAND,
    DEFAULT_API_PORT,
    DEFAULT_OTA_PORT,
    DOMAIN,
)
from .github_client import normalize_brand, normalize_version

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
                CONF_OTA_PORT: discovery_info.port,
            }
        )

        model = str(props.get("model", "openhvac")).lower()
        hw_rev = str(props.get("hw_rev", "1.0"))
        brand = str(props.get("brand", "mitsubishi")).lower()
        version = str(props.get("version", "1.0.0"))
        slot = str(props.get("active_slot", "ota_0"))

        self._discovered_device = {
            CONF_HOST: discovery_info.host,
            CONF_PORT: DEFAULT_API_PORT,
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
        """Confirm discovery of a LinkerLabs device."""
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
                brand = normalize_brand(device_info.project_name)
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

    @staticmethod
    @callback
    def async_get_options_flow(
        config_entry: config_entries.ConfigEntry,
    ) -> config_entries.OptionsFlow:
        """Create the options flow for LinkerLabs OpenHVAC."""
        return OpenHVACOptionsFlowHandler()


class OpenHVACOptionsFlowHandler(config_entries.OptionsFlowWithReload):
    """Handle a multi-step options wizard for switching HVAC brands and firmware releases."""

    def __init__(self) -> None:
        """Initialize the options flow."""
        super().__init__()
        self.selected_brand: str | None = None
        self.selected_version: str | None = None

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Step 1: Choose target brand profile and firmware version from release manifest."""
        coordinator = self.hass.data[DOMAIN][self.config_entry.entry_id]

        if user_input is not None:
            self.selected_brand = normalize_brand(user_input["target_brand"])
            self.selected_version = normalize_version(user_input["target_version"])
            return await self.async_step_safety()

        brands = coordinator.available_brands or [coordinator.brand]
        versions = coordinator.available_releases or [coordinator.installed_version]

        schema = vol.Schema(
            {
                vol.Required(
                    "target_brand",
                    default=coordinator.target_brand or coordinator.brand,
                ): selector.SelectSelector(
                    selector.SelectSelectorConfig(
                        options=brands,
                        translation_key="target_brand",
                        mode=selector.SelectSelectorMode.DROPDOWN,
                    )
                ),
                vol.Required(
                    "target_version",
                    default=coordinator.target_firmware_version or coordinator.installed_version,
                ): selector.SelectSelector(
                    selector.SelectSelectorConfig(
                        options=versions,
                        mode=selector.SelectSelectorMode.DROPDOWN,
                    )
                ),
            }
        )

        return self.async_show_form(
            step_id="init",
            data_schema=schema,
        )

    async def async_step_safety(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Step 2: Pre-flight safety review, wiring check, and OTA flash confirmation."""
        coordinator = self.hass.data[DOMAIN][self.config_entry.entry_id]
        errors: dict[str, str] = {}

        if user_input is not None:
            if user_input.get("confirm_wiring"):
                _LOGGER.info(
                    "User confirmed wiring safety. Triggering OTA update to %s (%s)",
                    self.selected_brand,
                    self.selected_version,
                )
                coordinator.target_brand = self.selected_brand
                coordinator.target_firmware_version = self.selected_version
                self.hass.async_create_task(
                    coordinator.async_flash_target_firmware(
                        self.selected_brand, self.selected_version
                    )
                )
                return self.async_create_entry(
                    title="",
                    data={
                        CONF_TARGET_BRAND: self.selected_brand,
                        CONF_FIRMWARE_VERSION: self.selected_version,
                    },
                )
            errors["base"] = "wiring_not_confirmed"

        schema = vol.Schema(
            {
                vol.Required("confirm_wiring", default=False): selector.BooleanSelector(),
            }
        )

        return self.async_show_form(
            step_id="safety",
            data_schema=schema,
            errors=errors,
            description_placeholders={
                "brand": (self.selected_brand or coordinator.brand).title(),
                "version": self.selected_version or coordinator.installed_version,
                "current_brand": coordinator.brand.title(),
            },
        )
