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
    CONF_FIRMWARE_VERSION,
    CONF_GITHUB_REPO,
    CONF_GITHUB_TOKEN,
    CONF_MAX_FOCUSED_NODES,
    CONF_RELEASE_CHANNEL,
    CONF_TARGET_BRAND,
    CONF_TELEMETRY_MODE,
    DEFAULT_MAX_FOCUSED_NODES,
    DEFAULT_RELEASE_CHANNEL,
    DEFAULT_TELEMETRY_MODE,
    DOMAIN,
    GITHUB_FIRMWARE_REPO,
    TELEMETRY_MODE_ECO,
    TELEMETRY_MODE_RESPONSIVE,
)
from .net.github_client import normalize_brand, normalize_version


class LinkerLabsOptionsFlowHandler(config_entries.OptionsFlowWithReload):
    """Handle options for LinkerLabs device configuration."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Manage LinkerLabs supervisor options."""
        if hasattr(self.config_entry, "runtime_data") and getattr(self.config_entry, "runtime_data", None) is not None:
            coordinator = self.config_entry.runtime_data.coordinator
        else:
            hub = self.hass.data.get(DOMAIN)
            coordinator = hub.get_node(self.config_entry.entry_id) if hub else None

        if not coordinator:
            return self.async_abort(reason="unknown")

        if user_input is not None:
            target_brand = normalize_brand(user_input.get(CONF_TARGET_BRAND, coordinator.brand))
            target_ver = normalize_version(user_input.get(CONF_FIRMWARE_VERSION, coordinator.installed_version))
            token = str(user_input.get(CONF_GITHUB_TOKEN, "")).strip()
            release_channel = user_input.get(CONF_RELEASE_CHANNEL, DEFAULT_RELEASE_CHANNEL)
            telemetry_mode = user_input.get(CONF_TELEMETRY_MODE, DEFAULT_TELEMETRY_MODE)
            github_repo = str(user_input.get(CONF_GITHUB_REPO, GITHUB_FIRMWARE_REPO)).strip() or GITHUB_FIRMWARE_REPO
            max_focused = int(user_input.get(CONF_MAX_FOCUSED_NODES, DEFAULT_MAX_FOCUSED_NODES))

            coordinator.target_brand = target_brand
            coordinator.target_firmware_version = target_ver

            data: dict[str, Any] = {
                CONF_TARGET_BRAND: target_brand,
                CONF_FIRMWARE_VERSION: target_ver,
                CONF_RELEASE_CHANNEL: release_channel,
                CONF_TELEMETRY_MODE: telemetry_mode,
                CONF_MAX_FOCUSED_NODES: max_focused,
                CONF_GITHUB_REPO: github_repo,
            }
            if token:
                data[CONF_GITHUB_TOKEN] = token
            elif CONF_GITHUB_TOKEN in self.config_entry.options:
                data[CONF_GITHUB_TOKEN] = ""

            return self.async_create_entry(title="", data=data)

        brands = coordinator.available_brands or [coordinator.brand]
        versions = coordinator.available_releases or [coordinator.installed_version]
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
                vol.Required(
                    CONF_RELEASE_CHANNEL,
                    default=current_channel,
                ): selector.SelectSelector(
                    selector.SelectSelectorConfig(
                        options=[
                            {"value": CHANNEL_STABLE, "label": "Stable Releases Only"},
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
                            {"value": TELEMETRY_MODE_RESPONSIVE, "label": "Responsive (1.0s focused / 15s fleet)"},
                            {"value": TELEMETRY_MODE_ECO, "label": "Eco Mode (2.5s focused / 30s fleet)"},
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
            }
        )

        return self.async_show_form(step_id="init", data_schema=schema)
