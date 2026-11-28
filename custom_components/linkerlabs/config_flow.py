"""Config flow for LinkerLabs Companion."""

from __future__ import annotations

import asyncio
import logging
from typing import Any

import voluptuous as vol
from homeassistant import config_entries
from homeassistant.data_entry_flow import FlowResult
from homeassistant.helpers.service_info.dhcp import DhcpServiceInfo
from homeassistant.helpers.service_info.zeroconf import ZeroconfServiceInfo

from .const import (
    CONF_ACTIVE_SLOT,
    CONF_API_PORT,
    CONF_BOARD_REV,
    CONF_BRAND,
    CONF_DIAG_PORT,
    CONF_ENTRY_KIND,
    CONF_FIRMWARE_VERSION,
    CONF_GITHUB_TOKEN,
    CONF_HOST,
    CONF_MAC,
    CONF_MODEL,
    CONF_OTA_PORT,
    CONF_PASSWORD,
    DEFAULT_API_PORT,
    DEFAULT_DIAG_PORT,
    DEFAULT_MAC_SUFFIX_LEN,
    DEFAULT_OTA_PORT,
    DOMAIN,
    ENTRY_KIND_HUB,
    ESPHOME_DOMAIN,
    HUB_UNIQUE_ID,
    PROBE_TIMEOUT_DISCOVERY,
)
from .core.discovery_fsm import (
    DiscoveryState,
    async_get_unmanaged_openhvac_candidates,
    get_discovery_fsm,
)
from .core.helpers import (
    clean_mac,
    format_mac_address,
    mac_suffix,
)
from .core.models import LinkerLabsConfigData
from .core.node_presence import PresenceSignal
from .net.github_client import normalize_brand, normalize_version
from .options_flow import LinkerLabsOptionsFlowHandler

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
        slot = props.get("slot") or props.get("active_slot") or props.get("running_slot")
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

        self._abort_if_unique_id_configured(updates=updates_to_apply, reload_on_update=False)

        config_data = LinkerLabsConfigData(
            host=discovery_info.host,
            mac=formatted_mac,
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
            if not self._async_current_entries(include_ignore=False):
                return await self._async_offer_companion(formatted_mac)
            _LOGGER.info(
                "OpenHVAC controller at %s (%s) detected via mDNS, waiting for ESPHome adoption before presenting LinkerLabs card",
                discovery_info.host,
                formatted_mac,
            )
            return self.async_abort(reason="esphome_not_adopted")

        fsm.mark_flow_active(formatted_mac)
        suffix = mac_suffix(formatted_mac, DEFAULT_MAC_SUFFIX_LEN)
        self.context["title_placeholders"] = {
            "name": f"LinkerLabs OpenHVAC ({suffix})",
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
            if not self._async_current_entries(include_ignore=False):
                return await self._async_offer_companion(formatted_mac)
            return self.async_abort(reason="esphome_not_adopted")

        fsm.mark_flow_active(formatted_mac)
        suffix = mac_suffix(formatted_mac, DEFAULT_MAC_SUFFIX_LEN)
        self.context["title_placeholders"] = {
            "name": f"LinkerLabs OpenHVAC ({suffix})",
        }
        return await self.async_step_zeroconf_confirm()

    async def _async_offer_companion(self, mac: str) -> FlowResult:
        """A board was heard before anything of ours is set up: offer the companion (and so the panel).

        Boards that are not in ESPHome yet cannot get a card of their own. The companion entry loads the
        integration and its sidebar panel, where each one is added in a click. One card covers every board:
        the flow is keyed by the companion's unique id, so the next announcement aborts as in-progress.
        """
        _LOGGER.info("OpenHVAC controller %s heard before any setup: offering the LinkerLabs companion", mac)
        await self.async_set_unique_id(HUB_UNIQUE_ID)
        self._abort_if_unique_id_configured()
        self.context["title_placeholders"] = {"name": "LinkerLabs Companion"}
        return await self.async_step_hub_confirm()

    async def _async_forget_ignored_companion(self) -> None:
        """The user asks for the companion: an earlier "Ignore" of its card must not turn that into an abort."""
        for entry in self._async_current_entries(include_ignore=True):
            if entry.source == config_entries.SOURCE_IGNORE and entry.unique_id == HUB_UNIQUE_ID:
                await self.hass.config_entries.async_remove(entry.entry_id)

    async def async_step_hub_confirm(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Set up the device-less LinkerLabs companion: the sidebar panel, where boards are added."""
        if user_input is not None:
            await self._async_forget_ignored_companion()
            await self.async_set_unique_id(HUB_UNIQUE_ID)
            self._abort_if_unique_id_configured()
            return self.async_create_entry(
                title="LinkerLabs Companion",
                data={CONF_ENTRY_KIND: ENTRY_KIND_HUB},
            )
        return self.async_show_form(step_id="hub_confirm")

    async def async_step_zeroconf_confirm(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Confirm discovery of a LinkerLabs device with a single click."""
        mac = self._discovered_device.get(CONF_MAC, "")
        if user_input is not None:
            fsm = get_discovery_fsm(self.hass)
            if mac:
                fsm.mark_configured(mac)
            suffix = mac_suffix(mac, DEFAULT_MAC_SUFFIX_LEN)
            return self.async_create_entry(
                title=f"LinkerLabs OpenHVAC ({suffix})",
                data=self._discovered_device,
            )

        hw_rev = self._discovered_device.get(CONF_BOARD_REV) or "—"
        _LOGGER.info(
            "Presenting LinkerLabs discovery confirmation card for %s (%s)",
            self._discovered_device.get(CONF_HOST),
            mac,
        )
        return self.async_show_form(
            step_id="zeroconf_confirm",
            description_placeholders={
                "model": "OpenHVAC",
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
        raw_model = discovery_info.get(CONF_MODEL)
        model = str(raw_model).upper() if raw_model else "OPENHVAC"
        suffix = mac_suffix(mac, DEFAULT_MAC_SUFFIX_LEN)
        self.context["title_placeholders"] = {
            "name": f"LinkerLabs {model} ({suffix})",
        }
        return await self.async_step_zeroconf_confirm()

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Entry point of "Add integration": the companion first, or a device when one is already set up."""
        if user_input is None and not self._async_current_entries(include_ignore=False):
            return self.async_show_menu(step_id="user", menu_options=["hub_confirm", "device"])
        return await self.async_step_device(user_input)

    async def async_step_device(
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
            diag_port = user_input.get(CONF_DIAG_PORT, DEFAULT_DIAG_PORT)
            api_port = user_input.get(CONF_API_PORT, DEFAULT_API_PORT)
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
                for port in (ota_port, api_port):
                    writer = None
                    try:
                        reader, writer = await asyncio.wait_for(
                            asyncio.open_connection(host, port),
                            timeout=PROBE_TIMEOUT_DISCOVERY,
                        )
                        reachable = True
                        break
                    except (TimeoutError, OSError):
                        continue
                    finally:
                        if writer is not None:
                            try:
                                writer.close()
                                await writer.wait_closed()
                            except (TimeoutError, OSError):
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
                    diag_port=diag_port,
                    api_port=api_port,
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
                vol.Optional(CONF_DIAG_PORT, default=DEFAULT_DIAG_PORT): int,
                vol.Optional(CONF_API_PORT, default=DEFAULT_API_PORT): int,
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
