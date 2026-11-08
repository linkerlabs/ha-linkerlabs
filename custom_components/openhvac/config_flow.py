"""Config flow for LinkerLabs OpenHVAC firmware companion integration."""

from __future__ import annotations

import logging
from typing import Any

import aioesphomeapi
import voluptuous as vol

from homeassistant import config_entries
try:
    from homeassistant.helpers.service_info.zeroconf import ZeroconfServiceInfo
except ImportError:
    from homeassistant.components.zeroconf import ZeroconfServiceInfo
from homeassistant.const import CONF_HOST, CONF_PORT
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResult
from homeassistant.helpers import config_validation as cv

from .const import (
    CONF_BOARD_REV,
    CONF_BRAND,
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

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Handle a manual user configuration by IP."""
        errors: dict[str, str] = {}

        if user_input is not None:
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
                unique_id = f"openhvac_firmware_{clean_mac}"

                await self.async_set_unique_id(unique_id)
                self._abort_if_unique_id_configured()

                brand = "mitsubishi"
                if "." in device_info.project_name:
                    brand = device_info.project_name.split(".", 1)[1]

                title = device_info.friendly_name or f"OpenHVAC {brand.title()}"
                self._discovered_name = title
                await self._async_suppress_esphome_discovery(mac, host)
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
                    },
                )

        schema = vol.Schema(
            {
                vol.Required(CONF_HOST): str,
                vol.Optional(CONF_PORT, default=DEFAULT_API_PORT): cv.port,
                vol.Optional(CONF_NOISE_PSK): str,
            }
        )
        return self.async_show_form(step_id="user", data_schema=schema, errors=errors)

    async def async_step_zeroconf(
        self, discovery_info: ZeroconfServiceInfo
    ) -> FlowResult:
        """Handle Zeroconf auto-discovery for openhvac* instances."""
        instance_name = discovery_info.name.lower()
        if not instance_name.startswith("openhvac"):
            return self.async_abort(reason="not_openhvac")

        host = discovery_info.host
        port = discovery_info.port or DEFAULT_API_PORT
        properties = discovery_info.properties

        # Extract MAC address from Zeroconf properties or fallback to query
        mac = properties.get("mac") or properties.get("mac_address")
        if not mac:
            try:
                device_info = await _validate_api_connection(
                    self.hass, host, port, noise_psk=None
                )
                mac = device_info.mac_address
            except Exception:
                mac = host

        clean_mac = mac.lower().replace(":", "").replace("-", "")
        unique_id = f"openhvac_firmware_{clean_mac}"

        await self.async_set_unique_id(unique_id)
        self._abort_if_unique_id_configured(updates={CONF_HOST: host, CONF_PORT: port})

        self._discovered_host = host
        self._discovered_port = port
        self._discovered_mac = mac

        # Parse brand from instance name (e.g., 'openhvac-mitsubishi')
        brand = "mitsubishi"
        short_name = discovery_info.name.split(".")[0].lower()
        if "-" in short_name:
            brand = short_name.split("-", 1)[1]

        self._discovered_brand = brand
        self._discovered_name = f"OpenHVAC {brand.replace('_', ' ').title()}"
        
        # Dynamically retrieve the real OpenHVAC project version (e.g. '1.0.0')
        # rather than the upstream ESPHome compiler framework version (e.g. '2026.10.2').
        version = properties.get("project_version")
        if not version or version.startswith("202"):
            try:
                device_info = await _validate_api_connection(
                    self.hass, host, port, noise_psk=None
                )
                if device_info.project_version:
                    version = device_info.project_version
            except Exception:
                pass

        self._discovered_version = version or "1.0.0"

        self.context["title_placeholders"] = {
            "name": self._discovered_name,
            "host": host,
        }

        # ----------------------------------------------------------------------
        # TECHNICAL DEBT: TD-DISCOVERY-001
        # Programmatically suppress competing core ESPHome discovery dialogs
        # Target fix: Move to _openhvac._tcp in firmware v1.1.0 and retire this.
        # ----------------------------------------------------------------------
        await self._async_suppress_esphome_discovery(mac, host)

        return await self.async_step_zeroconf_confirm()

    async def _async_suppress_esphome_discovery(self, mac: str, host: str) -> None:
        """Suppress competing core ESPHome discovery flows for this OpenHVAC device.

        TECHNICAL DEBT [TD-DISCOVERY-001]:
        This method reaches into Home Assistant Core's internal config entry flow manager
        to abort pending generic ESPHome discovery flows and creates a SOURCE_IGNORE entry.
        This prevents duplicate card prompts while the firmware still advertises
        '_esphomelib._tcp'. Once the firmware moves to a custom mDNS beacon ('_openhvac._tcp'),
        this entire method should be deleted.
        """
        clean_mac = mac.lower().replace(":", "").replace("-", "")
        formatted_mac = (
            ":".join(clean_mac[i : i + 2] for i in range(0, 12, 2))
            if len(clean_mac) == 12
            else mac.lower()
        )
        possible_macs = {mac.lower(), clean_mac, formatted_mac}

        # 1. Abort any active or pending esphome discovery flows for this physical board
        try:
            for flow in self.hass.config_entries.flow.async_progress_by_handler("esphome"):
                flow_id = flow.get("flow_id")
                flow_ctx = flow.get("context", {})
                flow_uid = str(flow.get("unique_id") or flow_ctx.get("unique_id", "")).lower()
                flow_host = str(flow_ctx.get("host", "")).lower()

                if flow_uid in possible_macs or (host and flow_host == host.lower()):
                    _LOGGER.info(
                        "Suppressing competing ESPHome discovery flow %s for OpenHVAC device (%s)",
                        flow_id,
                        mac,
                    )
                    self.hass.config_entries.flow.async_abort(flow_id)
        except Exception:
            _LOGGER.debug("Could not inspect/abort pending ESPHome flows", exc_info=True)

        # 2. Register SOURCE_IGNORE under 'esphome' domain so HA never prompts for it
        try:
            existing_entries = [
                entry
                for entry in self.hass.config_entries.async_entries("esphome")
                if str(entry.unique_id).lower() in possible_macs
            ]
            if not existing_entries:
                await self.hass.config_entries.flow.async_init(
                    "esphome",
                    context={"source": config_entries.SOURCE_IGNORE},
                    data={
                        "unique_id": formatted_mac,
                        "title": f"OpenHVAC ({self._discovered_name or 'Controller'})",
                    },
                )
        except Exception:
            _LOGGER.debug("Could not register ESPHome ignore flow", exc_info=True)

    async def async_step_zeroconf_confirm(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Confirm adopting the OpenHVAC firmware manager."""
        if user_input is not None:
            return self.async_create_entry(
                title=f"{self._discovered_name} (Firmware Manager)",
                data={
                    CONF_HOST: self._discovered_host,
                    CONF_PORT: self._discovered_port,
                    CONF_NOISE_PSK: None,
                    CONF_MAC: self._discovered_mac,
                    CONF_BRAND: self._discovered_brand,
                    CONF_BOARD_REV: self._discovered_board_rev,
                    CONF_FIRMWARE_VERSION: self._discovered_version,
                },
            )

        model_desc = f"LinkerLabs OpenHVAC Rev {self._discovered_board_rev} ({self._discovered_brand.title()})"
        clean_version = self._discovered_version
        if not clean_version.lower().startswith("openhvac"):
            display_version = f"OpenHVAC v{clean_version}"
        else:
            display_version = clean_version

        return self.async_show_form(
            step_id="zeroconf_confirm",
            description_placeholders={
                "name": self._discovered_name or "OpenHVAC",
                "host": self._discovered_host or "unknown",
                "model": model_desc,
                "version": display_version,
            },
        )
