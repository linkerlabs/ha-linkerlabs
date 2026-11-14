"""Config flow for LinkerLabs Firmware Manager."""

from __future__ import annotations

import asyncio
import logging
from typing import Any
import voluptuous as vol

from homeassistant import config_entries
from homeassistant.const import CONF_HOST, CONF_PASSWORD
from homeassistant.data_entry_flow import FlowResult
from homeassistant.helpers import selector
from homeassistant.helpers.service_info.dhcp import DhcpServiceInfo
from homeassistant.helpers.service_info.zeroconf import ZeroconfServiceInfo

from .const import (
    CHANNEL_PRERELEASE,
    CHANNEL_STABLE,
    CONF_ACTIVE_SLOT,
    CONF_BOARD_REV,
    CONF_BRAND,
    CONF_FIRMWARE_VERSION,
    CONF_GITHUB_REPO,
    CONF_GITHUB_TOKEN,
    CONF_HOST,
    CONF_MAC,
    CONF_MODEL,
    CONF_OTA_PORT,
    CONF_PASSWORD,
    CONF_RELEASE_CHANNEL,
    CONF_TARGET_BRAND,
    CONF_TELEMETRY_MODE,
    CONF_MAX_FOCUSED_NODES,
    DEFAULT_ACTIVE_SLOT,
    DEFAULT_BOARD_REV,
    DEFAULT_BRAND,
    DEFAULT_FIRMWARE_VERSION,
    DEFAULT_MAC_SUFFIX_LEN,
    DEFAULT_MAX_FOCUSED_NODES,
    DEFAULT_MODEL,
    DEFAULT_OTA_PORT,
    DEFAULT_RELEASE_CHANNEL,
    DEFAULT_TELEMETRY_MODE,
    DOMAIN,
    GITHUB_FIRMWARE_REPO,
    PORT_ESPHOME_API,
    PROBE_TIMEOUT_DISCOVERY,
    TELEMETRY_MODE_ECO,
    TELEMETRY_MODE_RESPONSIVE,
)
from .core.discovery_fsm import DiscoveryState, get_discovery_fsm
from .core.helpers import (
    async_get_parent_device,
    async_get_unmanaged_openhvac_candidates,
    clean_mac,
    format_mac_address,
    mac_suffix,
)
from .core.models import LinkerLabsConfigData
from .core.node_presence import PresenceSignal
from .net.github_client import normalize_brand, normalize_version

_LOGGER = logging.getLogger(__name__)


class LinkerLabsConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Handle a config flow for LinkerLabs devices."""

    VERSION = 1

    def __init__(self) -> None:
        """Initialize the config flow."""
        super().__init__()
        self._discovered_device: dict[str, Any] = {}

    async def async_step_zeroconf(
        self, discovery_info: ZeroconfServiceInfo
    ) -> FlowResult:
        """Handle LinkerLabs mDNS discovery (_linkerlabs._tcp.local.)."""
        props = discovery_info.properties
        mac_raw = props.get("mac")
        if isinstance(mac_raw, bytes):
            mac_raw = mac_raw.decode("utf-8", errors="ignore")
        if not mac_raw:
            mac_raw = discovery_info.hostname or ""
        formatted_mac = format_mac_address(mac_raw) if clean_mac(mac_raw) else discovery_info.host

        _LOGGER.info(
            "mDNS Zeroconf discovery received for %s (%s) via %s",
            discovery_info.host,
            formatted_mac,
            discovery_info.type,
        )

        await self.async_set_unique_id(formatted_mac)
        updates_to_apply: dict[str, Any] = {
            CONF_HOST: discovery_info.host,
            CONF_OTA_PORT: discovery_info.port or DEFAULT_OTA_PORT,
        }
        # ESPHome mDNS advertises project_version (e.g. 0.1.0-alpha.6) alongside framework version (2026.10.2).
        # We strictly prioritize project_version / firmware_version over generic compiler framework version.
        raw_fw = props.get("project_version") or props.get("firmware_version") or props.get("version")
        if isinstance(raw_fw, bytes):
            raw_fw = raw_fw.decode("utf-8", errors="ignore")
        if raw_fw:
            updates_to_apply[CONF_FIRMWARE_VERSION] = normalize_version(str(raw_fw))
        if props.get("brand"):
            raw_brand = props["brand"]
            if isinstance(raw_brand, bytes):
                raw_brand = raw_brand.decode("utf-8", errors="ignore")
            updates_to_apply[CONF_BRAND] = normalize_brand(str(raw_brand))
        if props.get("hw_rev"):
            raw_hw_rev = props["hw_rev"]
            if isinstance(raw_hw_rev, bytes):
                raw_hw_rev = raw_hw_rev.decode("utf-8", errors="ignore")
            updates_to_apply[CONF_BOARD_REV] = str(raw_hw_rev)
        if props.get("model"):
            raw_model = props["model"]
            if isinstance(raw_model, bytes):
                raw_model = raw_model.decode("utf-8", errors="ignore")
            updates_to_apply[CONF_MODEL] = str(raw_model)
        slot = props.get("slot") or props.get("active_slot")
        if slot:
            if isinstance(slot, bytes):
                slot = slot.decode("utf-8", errors="ignore")
            updates_to_apply[CONF_ACTIVE_SLOT] = str(slot)

        # Direct discovery signal wiring: If already configured, notify running node of mDNS arrival & IP
        hub = self.hass.data.get(DOMAIN)
        if hub and hasattr(hub, "get_node"):
            node = (
                hub.get_node(formatted_mac)
                or hub.get_node(discovery_info.host)
                or (hub.get_node(discovery_info.hostname) if discovery_info.hostname else None)
            )
            if node:
                if hasattr(node, "presence"):
                    node.presence.signal(PresenceSignal.DISCOVERY, {"host": discovery_info.host})
                if updates_to_apply.get(CONF_FIRMWARE_VERSION):
                    node.installed_version = updates_to_apply[CONF_FIRMWARE_VERSION]

        self._abort_if_unique_id_configured(updates=updates_to_apply)

        config_data = LinkerLabsConfigData(
            host=discovery_info.host,
            mac=formatted_mac,
            model=str(updates_to_apply.get(CONF_MODEL, DEFAULT_MODEL)),
            board_rev=str(updates_to_apply.get(CONF_BOARD_REV, DEFAULT_BOARD_REV)),
            brand=str(updates_to_apply.get(CONF_BRAND, DEFAULT_BRAND)),
            firmware_version=str(updates_to_apply.get(CONF_FIRMWARE_VERSION, DEFAULT_FIRMWARE_VERSION)),
            active_slot=str(updates_to_apply.get(CONF_ACTIVE_SLOT, DEFAULT_ACTIVE_SLOT)),
            ota_port=discovery_info.port or DEFAULT_OTA_PORT,
        )
        self._discovered_device = config_data.to_dict()

        # Gate on Discovery FSM: If underlying ESPHome controller is not yet adopted,
        # transition state to WAITING_ESPHOME and abort to prevent competing discovery popups.
        fsm = get_discovery_fsm(self.hass)
        state = fsm.record_pending(
            mac=formatted_mac,
            data=self._discovered_device,
            source="zeroconf",
        )
        if state == DiscoveryState.WAITING_ESPHOME:
            _LOGGER.info(
                "OpenHVAC controller at %s (%s) detected via mDNS, waiting for ESPHome adoption before presenting LinkerLabs card",
                discovery_info.host,
                formatted_mac,
            )
            return self.async_abort(reason="esphome_not_adopted")

        fsm.mark_flow_active(formatted_mac)
        suffix = mac_suffix(formatted_mac, DEFAULT_MAC_SUFFIX_LEN)
        self.context["title_placeholders"] = {
            "name": f"LinkerLabs {config_data.model.upper()} ({suffix})",
        }

        return await self.async_step_zeroconf_confirm()

    async def async_step_dhcp(
        self, discovery_info: DhcpServiceInfo
    ) -> FlowResult:
        """Handle LinkerLabs DHCP discovery for dynamic IP healing and initial discovery."""
        mac_raw = discovery_info.macaddress or ""
        formatted_mac = format_mac_address(mac_raw) if clean_mac(mac_raw) else ""
        if not formatted_mac:
            return self.async_abort(reason="invalid_mac")

        # Direct discovery signal wiring: If already configured, notify running node of new IP
        hub = self.hass.data.get(DOMAIN)
        if hub and hasattr(hub, "get_node"):
            node = (
                hub.get_node(formatted_mac)
                or hub.get_node(discovery_info.ip)
                or (hub.get_node(discovery_info.hostname) if getattr(discovery_info, "hostname", None) else None)
            )
            if node and hasattr(node, "presence"):
                node.presence.signal(PresenceSignal.DISCOVERY, {"host": discovery_info.ip})

        await self.async_set_unique_id(formatted_mac)
        self._abort_if_unique_id_configured(
            updates={
                CONF_HOST: discovery_info.ip,
            }
        )

        config_data = LinkerLabsConfigData(
            host=discovery_info.ip,
            mac=formatted_mac,
            model=DEFAULT_MODEL,
            board_rev=DEFAULT_BOARD_REV,
            brand=DEFAULT_BRAND,
            firmware_version=DEFAULT_FIRMWARE_VERSION,
            active_slot=DEFAULT_ACTIVE_SLOT,
            ota_port=DEFAULT_OTA_PORT,
        )
        self._discovered_device = config_data.to_dict()

        # Gate on Discovery FSM: If underlying ESPHome controller is not yet adopted,
        # transition state to WAITING_ESPHOME and abort.
        fsm = get_discovery_fsm(self.hass)
        state = fsm.record_pending(
            mac=formatted_mac,
            data=self._discovered_device,
            source="dhcp",
        )
        if state == DiscoveryState.WAITING_ESPHOME:
            return self.async_abort(reason="esphome_not_adopted")

        fsm.mark_flow_active(formatted_mac)
        suffix = mac_suffix(formatted_mac, DEFAULT_MAC_SUFFIX_LEN)
        self.context["title_placeholders"] = {
            "name": f"LinkerLabs {config_data.model.upper()} ({suffix})",
        }
        return await self.async_step_zeroconf_confirm()

    async def async_step_zeroconf_confirm(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Confirm discovery of a LinkerLabs device with a single click."""
        mac = self._discovered_device.get(CONF_MAC, "")
        if user_input is not None:
            fsm = get_discovery_fsm(self.hass)
            if mac:
                fsm.mark_configured(mac)
            model = self._discovered_device.get(CONF_MODEL, DEFAULT_MODEL).upper()
            suffix = mac_suffix(mac, DEFAULT_MAC_SUFFIX_LEN)
            return self.async_create_entry(
                title=f"LinkerLabs {model} ({suffix})",
                data=self._discovered_device,
            )

        model = self._discovered_device.get(CONF_MODEL, DEFAULT_MODEL).upper()
        hw_rev = self._discovered_device.get(CONF_BOARD_REV, DEFAULT_BOARD_REV)
        _LOGGER.info(
            "Presenting LinkerLabs discovery confirmation card for %s (%s)",
            self._discovered_device.get(CONF_HOST),
            mac,
        )
        return self.async_show_form(
            step_id="zeroconf_confirm",
            description_placeholders={
                "model": model,
                "hw_rev": hw_rev,
                "host": self._discovered_device.get(CONF_HOST, ""),
            },
        )

    async def async_step_integration_discovery(
        self, discovery_info: dict[str, Any]
    ) -> FlowResult:
        """Handle discovery initiated by the LinkerLabs companion watcher."""
        mac = discovery_info.get(CONF_MAC, "")
        if mac:
            hub = self.hass.data.get(DOMAIN)
            if hub and hasattr(hub, "get_node"):
                node = hub.get_node(mac)
                if node and hasattr(node, "presence") and discovery_info.get(CONF_HOST):
                    node.presence.signal(PresenceSignal.DISCOVERY, {"host": discovery_info.get(CONF_HOST)})

            fsm = get_discovery_fsm(self.hass)
            fsm.mark_flow_active(mac)

            await self.async_set_unique_id(mac)
            self._abort_if_unique_id_configured(
                updates={
                    CONF_HOST: discovery_info.get(CONF_HOST),
                    CONF_OTA_PORT: discovery_info.get(CONF_OTA_PORT, DEFAULT_OTA_PORT),
                }
            )

        self._discovered_device = discovery_info
        model = discovery_info.get(CONF_MODEL, DEFAULT_MODEL).upper()
        suffix = mac_suffix(mac, DEFAULT_MAC_SUFFIX_LEN)
        self.context["title_placeholders"] = {
            "name": f"LinkerLabs {model} ({suffix})",
        }
        return await self.async_step_zeroconf_confirm()

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Handle setup by selecting an adopted ESPHome OpenHVAC device."""
        errors: dict[str, str] = {}
        candidates = async_get_unmanaged_openhvac_candidates(self.hass)
        candidate_map = {c.entry_id: c for c in candidates}

        if user_input is not None:
            selected = user_input.get("device_entry")
            if selected == "manual" or not selected:
                return await self.async_step_manual()

            if selected in candidate_map:
                candidate = candidate_map[selected]
                await self.async_set_unique_id(candidate.mac)
                self._abort_if_unique_id_configured(updates={CONF_HOST: candidate.host})

                fsm = get_discovery_fsm(self.hass)
                fsm.mark_configured(candidate.mac)

                config_data = LinkerLabsConfigData(
                    host=candidate.host,
                    mac=candidate.mac,
                    brand=candidate.brand,
                )
                suffix = mac_suffix(candidate.mac, DEFAULT_MAC_SUFFIX_LEN)
                return self.async_create_entry(
                    title=f"LinkerLabs OPENHVAC ({suffix})",
                    data=config_data.to_dict(),
                )

        if candidate_map:
            options = {c.entry_id: c.display_name for c in candidates}
            options["manual"] = "Enter IP address manually..."
            return self.async_show_form(
                step_id="user",
                data_schema=vol.Schema(
                    {
                        vol.Required("device_entry", default=next(iter(options))): vol.In(options),
                    }
                ),
                errors=errors,
            )

        return await self.async_step_manual()

    async def async_step_manual(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Handle manual IP configuration for LinkerLabs devices."""
        errors: dict[str, str] = {}

        if user_input is not None:
            host = user_input[CONF_HOST].strip()
            ota_port = user_input.get(CONF_OTA_PORT, DEFAULT_OTA_PORT)
            password = user_input.get(CONF_PASSWORD) or None

            # Look up physical MAC from existing ESPHome entry or fallback to host
            mac = host
            companion_found = False
            for entry in self.hass.config_entries.async_entries(ESPHOME_DOMAIN):
                if str(entry.data.get("host")).lower() == host.lower():
                    mac = entry.unique_id or host
                    companion_found = True
                    break

            # Pre-flight LAN reachability check when adding standalone
            if not companion_found:
                reachable = False
                for port in (ota_port, PORT_ESPHOME_API):
                    writer = None
                    try:
                        reader, writer = await asyncio.wait_for(
                            asyncio.open_connection(host, port),
                            timeout=PROBE_TIMEOUT_DISCOVERY,
                        )
                        reachable = True
                        break
                    except (OSError, asyncio.TimeoutError):
                        continue
                    finally:
                        if writer is not None:
                            try:
                                writer.close()
                                await writer.wait_closed()
                            except (OSError, asyncio.TimeoutError):
                                pass

                if not reachable:
                    errors["base"] = "cannot_connect"

            if not errors:
                formatted_mac = format_mac_address(mac)

                await self.async_set_unique_id(formatted_mac)
                self._abort_if_unique_id_configured(updates={CONF_HOST: host, CONF_OTA_PORT: ota_port})

                config_data = LinkerLabsConfigData(
                    host=host,
                    mac=formatted_mac,
                    ota_port=ota_port,
                    password=password,
                )
                suffix = mac_suffix(formatted_mac, DEFAULT_MAC_SUFFIX_LEN)
                return self.async_create_entry(
                    title=f"LinkerLabs Device ({suffix})",
                    data=config_data.to_dict(),
                )

        schema = vol.Schema(
            {
                vol.Required(CONF_HOST): str,
                vol.Optional(CONF_OTA_PORT, default=DEFAULT_OTA_PORT): int,
                vol.Optional(CONF_PASSWORD): str,
                vol.Optional(CONF_GITHUB_TOKEN): str,
            }
        )

        return self.async_show_form(step_id="manual", data_schema=schema, errors=errors)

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
