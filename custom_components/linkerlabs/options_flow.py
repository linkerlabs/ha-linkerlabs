"""Options flow handler for LinkerLabs OpenHVAC."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant import config_entries
from homeassistant.data_entry_flow import FlowResult
from homeassistant.helpers import selector

from .const import (
    CHANNEL_PRERELEASE,
    CHANNEL_STABLE,
    CONF_API_PORT,
    CONF_DIAG_PORT,
    CONF_FIRMWARE_VERSION,
    CONF_GITHUB_REPO,
    CONF_GITHUB_TOKEN,
    CONF_MAX_FOCUSED_NODES,
    CONF_OTA_PORT,
    CONF_RELEASE_CHANNEL,
    CONF_TARGET_BRAND,
    CONF_TELEMETRY_MODE,
    DEFAULT_API_PORT,
    DEFAULT_DIAG_PORT,
    DEFAULT_MAX_FOCUSED_NODES,
    DEFAULT_OTA_PORT,
    DEFAULT_RELEASE_CHANNEL,
    DEFAULT_TELEMETRY_MODE,
    GITHUB_FIRMWARE_REPO,
    TELEMETRY_MODE_ECO,
    TELEMETRY_MODE_RESPONSIVE,
)
from .core.helpers import async_get_entry_node
from .core.models import is_hub_entry
from .net.github_client import normalize_brand, normalize_version

# The panel, and the panel opened on its "Add an adapter" walkthrough (frontend/src/features/devices/addAdapter/walkthrough.ts)
PANEL_URL = "/openhvac"
PANEL_ADD_URL = "/openhvac?add=1"


class LinkerLabsOptionsFlowHandler(config_entries.OptionsFlowWithReload):
    """Handle options for LinkerLabs device configuration."""

    async def async_step_hub(self, user_input: dict[str, Any] | None = None) -> FlowResult:
        """The companion entry has no settings of its own: point at the panel and at adding an adapter."""
        if user_input is not None:
            return self.async_abort(reason="closed")  # nothing changed, so no reload of the entry either
        return self.async_show_form(
            step_id="hub",
            data_schema=vol.Schema({}),
            description_placeholders={"panel_url": PANEL_URL, "add_url": PANEL_ADD_URL},
        )

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Manage LinkerLabs supervisor options."""
        if is_hub_entry(self.config_entry):
            return await self.async_step_hub()
        node = async_get_entry_node(self.config_entry)
        if not node:
            return self.async_abort(reason="unknown")

        if user_input is not None:
            target_brand = normalize_brand(user_input.get(CONF_TARGET_BRAND, node.brand))
            target_ver = normalize_version(user_input.get(CONF_FIRMWARE_VERSION, node.installed_version))
            token = str(user_input.get(CONF_GITHUB_TOKEN, "")).strip()
            release_channel = user_input.get(CONF_RELEASE_CHANNEL, DEFAULT_RELEASE_CHANNEL)
            telemetry_mode = user_input.get(CONF_TELEMETRY_MODE, DEFAULT_TELEMETRY_MODE)
            github_repo = str(user_input.get(CONF_GITHUB_REPO, GITHUB_FIRMWARE_REPO)).strip() or GITHUB_FIRMWARE_REPO
            max_focused = int(user_input.get(CONF_MAX_FOCUSED_NODES, DEFAULT_MAX_FOCUSED_NODES))
            ota_port = int(user_input.get(CONF_OTA_PORT, node.ota_port))
            diag_port = int(user_input.get(CONF_DIAG_PORT, node.diag_port))
            api_port = int(user_input.get(CONF_API_PORT, node.api_port))

            node.target_brand = target_brand
            node.target_firmware_version = target_ver
            node.ota_port = ota_port
            node.diag_port = diag_port
            node.api_port = api_port

            data: dict[str, Any] = {
                CONF_TARGET_BRAND: target_brand,
                CONF_FIRMWARE_VERSION: target_ver,
                CONF_RELEASE_CHANNEL: release_channel,
                CONF_TELEMETRY_MODE: telemetry_mode,
                CONF_MAX_FOCUSED_NODES: max_focused,
                CONF_GITHUB_REPO: github_repo,
                CONF_OTA_PORT: ota_port,
                CONF_DIAG_PORT: diag_port,
                CONF_API_PORT: api_port,
            }
            if token:
                data[CONF_GITHUB_TOKEN] = token
            elif CONF_GITHUB_TOKEN in self.config_entry.options:
                data[CONF_GITHUB_TOKEN] = ""

            return self.async_create_entry(title="", data=data)

        brands = node.available_brands or ([node.brand] if node.brand else ["mitsubishi"])
        versions = node.available_releases or ([node.installed_version] if node.installed_version else ["v1.0.0"])
        current_token = (
            self.config_entry.options.get(CONF_GITHUB_TOKEN)
            or self.config_entry.data.get(CONF_GITHUB_TOKEN)
            or ""
        )
        current_channel = self.config_entry.options.get(
            CONF_RELEASE_CHANNEL, DEFAULT_RELEASE_CHANNEL
        )
        current_telemetry_mode = self.config_entry.options.get(
            CONF_TELEMETRY_MODE, DEFAULT_TELEMETRY_MODE
        )
        current_max_focused = self.config_entry.options.get(
            CONF_MAX_FOCUSED_NODES, DEFAULT_MAX_FOCUSED_NODES
        )
        current_repo = self.config_entry.options.get(
            CONF_GITHUB_REPO, GITHUB_FIRMWARE_REPO
        )
        current_ota_port = int(
            self.config_entry.options.get(CONF_OTA_PORT)
            or self.config_entry.data.get(CONF_OTA_PORT)
            or DEFAULT_OTA_PORT
        )
        current_diag_port = int(
            self.config_entry.options.get(CONF_DIAG_PORT)
            or self.config_entry.data.get(CONF_DIAG_PORT)
            or DEFAULT_DIAG_PORT
        )
        current_api_port = int(
            self.config_entry.options.get(CONF_API_PORT)
            or self.config_entry.data.get(CONF_API_PORT)
            or DEFAULT_API_PORT
        )

        schema = vol.Schema(
            {
                vol.Required(
                    CONF_TARGET_BRAND,
                    default=node.target_brand or node.brand,
                ): selector.SelectSelector(
                    selector.SelectSelectorConfig(
                        options=brands,
                        mode=selector.SelectSelectorMode.DROPDOWN,
                    )
                ),
                vol.Required(
                    CONF_FIRMWARE_VERSION,
                    default=node.target_firmware_version or node.installed_version,
                ): selector.SelectSelector(
                    selector.SelectSelectorConfig(
                        options=versions,
                        mode=selector.SelectSelectorMode.DROPDOWN,
                    )
                ),
                vol.Required(
                    CONF_RELEASE_CHANNEL,
                    default=current_channel,
                ): selector.SelectSelector(
                    selector.SelectSelectorConfig(
                        options=[
                            {"value": CHANNEL_STABLE, "label": "Stable Releases (Official)"},
                            {"value": CHANNEL_PRERELEASE, "label": "Include Pre-releases (Alpha / Beta)"},
                        ],
                        mode=selector.SelectSelectorMode.DROPDOWN,
                    )
                ),
                vol.Required(
                    CONF_TELEMETRY_MODE,
                    default=current_telemetry_mode,
                ): selector.SelectSelector(
                    selector.SelectSelectorConfig(
                        options=[
                            {"value": TELEMETRY_MODE_RESPONSIVE, "label": "Responsive (1 s focused / 5 s others)"},
                            {"value": TELEMETRY_MODE_ECO, "label": "Eco Mode (2.5 s focused / 10 s others)"},
                        ],
                        mode=selector.SelectSelectorMode.DROPDOWN,
                    )
                ),
                vol.Required(
                    CONF_MAX_FOCUSED_NODES,
                    default=current_max_focused,
                ): selector.NumberSelector(
                    selector.NumberSelectorConfig(
                        min=1,
                        max=10,
                        step=1,
                        mode=selector.NumberSelectorMode.BOX,
                    )
                ),
                vol.Optional(
                    CONF_GITHUB_TOKEN,
                    default=current_token,
                ): selector.TextSelector(
                    selector.TextSelectorConfig(
                        type=selector.TextSelectorType.PASSWORD,
                    )
                ),
                vol.Optional(
                    CONF_GITHUB_REPO,
                    default=current_repo,
                ): selector.TextSelector(
                    selector.TextSelectorConfig(
                        type=selector.TextSelectorType.TEXT,
                    )
                ),
                vol.Required(
                    CONF_OTA_PORT,
                    default=current_ota_port,
                ): selector.NumberSelector(
                    selector.NumberSelectorConfig(
                        min=1,
                        max=65535,
                        step=1,
                        mode=selector.NumberSelectorMode.BOX,
                    )
                ),
                vol.Required(
                    CONF_DIAG_PORT,
                    default=current_diag_port,
                ): selector.NumberSelector(
                    selector.NumberSelectorConfig(
                        min=1,
                        max=65535,
                        step=1,
                        mode=selector.NumberSelectorMode.BOX,
                    )
                ),
                vol.Required(
                    CONF_API_PORT,
                    default=current_api_port,
                ): selector.NumberSelector(
                    selector.NumberSelectorConfig(
                        min=1,
                        max=65535,
                        step=1,
                        mode=selector.NumberSelectorMode.BOX,
                    )
                ),
            }
        )

        return self.async_show_form(step_id="init", data_schema=schema)
