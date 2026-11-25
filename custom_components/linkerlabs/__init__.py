"""LinkerLabs Firmware Manager integration."""

from __future__ import annotations

from dataclasses import dataclass
import hashlib
import logging
from pathlib import Path
from typing import Any

from homeassistant import config_entries
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EVENT_HOMEASSISTANT_STARTED
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import (
    config_validation as cv,
    device_registry as dr,
    entity_registry as er,
)
from homeassistant.helpers.device_registry import EVENT_DEVICE_REGISTRY_UPDATED

from .const import (
    CONF_MAX_FOCUSED_NODES,
    DOMAIN,
    FRONTEND_FILE,
    PLATFORMS,
    SERVICE_FLASH_FIRMWARE,
    URL_BASE,
)
from .coordinator import OpenHVACCoordinator
from .core.helpers import (
    async_get_parent_device,
    async_reconcile_device_attachment,
    async_setup_companion_watcher,
    format_mac_address,
)
from .core.hub import OpenHVACFleetHub
from .core.models import LinkerLabsConfigData
from .core.node import OpenHVACNodeController
from .http.ota_upload import OpenHVACManualOtaUploadView
from .websocket import async_setup_websocket

_LOGGER = logging.getLogger(__name__)

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


@dataclass
class OpenHVACRuntimeData:
    """Strongly typed runtime data stored in ConfigEntry.runtime_data (HA Core standard)."""

    node: OpenHVACNodeController
    coordinator: OpenHVACCoordinator


type OpenHVACConfigEntry = ConfigEntry[OpenHVACRuntimeData]


def _sync_get_frontend_cache_key() -> str:
    """Read dist file and compute SHA-256 hash in thread pool (non-blocking)."""
    dist_file = Path(__file__).parent / "dist" / FRONTEND_FILE
    if dist_file.is_file():
        try:
            return hashlib.sha256(dist_file.read_bytes()).hexdigest()[:8]
        except OSError:
            pass
    return "1.0.0"


async def async_get_frontend_cache_key(hass: HomeAssistant) -> str:
    """Return a content-derived SHA-256 short hash without blocking the event loop."""
    return await hass.async_add_executor_job(_sync_get_frontend_cache_key)


async def async_register_lovelace_resource(hass: HomeAssistant) -> None:
    """Register the LinkerLabs card as a Lovelace resource with dynamic content hash."""
    cache_key = await async_get_frontend_cache_key(hass)
    card_url = f"{URL_BASE}/{FRONTEND_FILE}?v={cache_key}"
    base_prefix = f"{URL_BASE}/{FRONTEND_FILE}"

    # 1. Register via global frontend extra module URL (bulletproof for all dashboards & YAML mode)
    try:
        from homeassistant.components.frontend import add_extra_js_url

        add_extra_js_url(hass, card_url)
        _LOGGER.debug("Registered LinkerLabs card in frontend extra_js_url: %s", card_url)
    except Exception as err:
        _LOGGER.debug("Could not add LinkerLabs card to frontend extra_js_url: %s", err)

    # 2. Register into Lovelace resource storage collection if available
    lovelace_data = hass.data.get("lovelace")
    if not lovelace_data:
        _LOGGER.debug("Lovelace not loaded yet; skipping card storage registration")
        return

    resources = getattr(lovelace_data, "resources", None)
    if resources is None and isinstance(lovelace_data, dict):
        resources = lovelace_data.get("resources")

    if resources:
        if not getattr(resources, "loaded", True) and hasattr(resources, "async_load"):
            await resources.async_load()

        items = resources.async_items() if hasattr(resources, "async_items") else []
        matched_item = next(
            (item for item in items if str(item.get("url", "")).startswith(base_prefix)),
            None,
        )

        if matched_item and hasattr(resources, "async_update_item"):
            if matched_item.get("url") != card_url:
                try:
                    await resources.async_update_item(matched_item["id"], {"url": card_url})
                    _LOGGER.info("Updated LinkerLabs Lovelace resource to %s", card_url)
                except Exception as err:
                    _LOGGER.warning("Could not update Lovelace resource: %s", err)
        elif not matched_item and hasattr(resources, "async_create_item"):
            try:
                await resources.async_create_item(
                    {"res_type": "module", "url": card_url}
                )
                _LOGGER.info("Auto-registered LinkerLabs Lovelace resource: %s", card_url)
            except Exception as err:
                _LOGGER.warning("Could not auto-register Lovelace resource: %s", err)


async def async_register_panel(hass: HomeAssistant) -> None:
    """Register the OpenHVAC supervisor panel in the sidebar and ensure Lovelace resource is active."""
    await async_register_lovelace_resource(hass)

    frontend_panels = hass.data.get("frontend_panels", {})
    if "openhvac" not in frontend_panels:
        try:
            from homeassistant.components import panel_custom

            cache_key = await async_get_frontend_cache_key(hass)
            module_url = f"{URL_BASE}/{FRONTEND_FILE}?v={cache_key}"

            await panel_custom.async_register_panel(
                hass=hass,
                frontend_url_path="openhvac",
                webcomponent_name="openhvac-panel",
                sidebar_title="LL Firmware Manager",
                sidebar_icon="mdi:chip",
                module_url=module_url,
                require_admin=True,
                config_panel_domain=DOMAIN,
                config={},
            )
            _LOGGER.info("Registered LinkerLabs OpenHVAC sidebar panel at /openhvac")
        except Exception as err:
            _LOGGER.warning("Could not register OpenHVAC sidebar panel: %s", err)


async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    """Set up the LinkerLabs integration, register static assets, and register services."""
    # 1. Initialize the FleetHub domain singleton
    hub = OpenHVACFleetHub(hass)
    hass.data[DOMAIN] = hub
    await hub.async_setup()

    # 2. Register WebSocket API commands for fleet management
    async_setup_websocket(hass)

    # 3. Register HTTP upload view for manual OTA binaries
    hass.http.register_view(OpenHVACManualOtaUploadView(hub))

    # 4. Register static path hosting for compiled Preact frontend cards and panel
    dist_dir = Path(__file__).parent / "dist"
    if dist_dir.exists():
        await hass.http.async_register_static_paths(
            [
                StaticPathConfig(
                    url_path=URL_BASE,
                    path=str(dist_dir),
                    cache_headers=False,
                )
            ]
        )
        _LOGGER.debug("Registered LinkerLabs static assets at %s -> %s", URL_BASE, dist_dir)

    # 4. Automatically register sidebar panel and Lovelace card once Home Assistant is started
    async def _async_register_frontend(*_: Any) -> None:
        """Register the LinkerLabs sidebar panel and Lovelace resource."""
        await async_register_panel(hass)

    if hass.is_running:
        hass.async_create_task(_async_register_frontend())
    else:
        hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STARTED, _async_register_frontend)

    # 5. Register the universal flash_firmware service
    async def _async_handle_flash_firmware(call: ServiceCall) -> None:
        """Handle the flash_firmware service call."""
        entity_id: str | None = call.data.get("entity_id")
        device_id: str | None = call.data.get("device_id")
        target_brand: str | None = call.data.get("target_brand")
        target_version: str | None = call.data.get("target_version")

        target_node = None
        if entity_id:
            registry = er.async_get(hass)
            entity_entry = registry.async_get(entity_id)
            if entity_entry and entity_entry.config_entry_id:
                target_node = hub.get_node(entity_entry.config_entry_id)
        elif device_id:
            dev_reg = dr.async_get(hass)
            dev_entry = dev_reg.async_get(device_id)
            if dev_entry:
                entry_ids: set[str] = set()
                cfg_id = getattr(dev_entry, "config_entry_id", None)
                if isinstance(cfg_id, str):
                    entry_ids.add(cfg_id)
                cfgs = getattr(dev_entry, "config_entries", None)
                if isinstance(cfgs, (set, list, tuple)):
                    entry_ids.update(x for x in cfgs if isinstance(x, str))
                for eid in entry_ids:
                    target_node = hub.get_node(eid)
                    if target_node:
                        break

        if not target_node and len(hub.nodes) == 1:
            target_node = next(iter(hub.nodes.values()))

        if not target_node:
            raise HomeAssistantError("Could not resolve an active LinkerLabs node for flash_firmware")

        _LOGGER.info(
            "Service flash_firmware invoked for node %s: brand=%s, version=%s",
            target_node.mac,
            target_brand,
            target_version,
        )
        await target_node.async_flash_target_firmware(
            brand=target_brand, version=target_version
        )

    if not hass.services.has_service(DOMAIN, SERVICE_FLASH_FIRMWARE):
        hass.services.async_register(
            DOMAIN,
            SERVICE_FLASH_FIRMWARE,
            _async_handle_flash_firmware,
        )

    # 6. Companion Watcher: Auto-discover adopted ESPHome OpenHVAC devices via Device Registry
    async_setup_companion_watcher(hass)

    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up LinkerLabs from a config entry."""
    hub: OpenHVACFleetHub = hass.data[DOMAIN]
    node = OpenHVACNodeController(hass, entry, hub=hub)

    # HA Core Bronze Standard: Register into the FleetHub singleton early so UI snapshot always sees the node
    await hub.async_register_node(node)

    try:
        await node.async_setup()
    except Exception as err:
        _LOGGER.warning("Non-fatal error during node setup for %s: %s", getattr(node, "clean_mac", entry.entry_id), err)

    coordinator = OpenHVACCoordinator(hass, entry, node=node, hub=hub)

    # HA Core Bronze Standard: Store in entry.runtime_data
    entry.runtime_data = OpenHVACRuntimeData(node=node, coordinator=coordinator)

    # Mark node as configured in Discovery FSM
    from .core.discovery_fsm import get_discovery_fsm

    get_discovery_fsm(hass).mark_configured(node.mac)

    # Single Device UX: Reconcile now and subscribe for late ESPHome adoption
    async_reconcile_device_attachment(hass, entry.entry_id, node.mac)

    # Apply any fleet-level options configured on this entry
    if entry.options and CONF_MAX_FOCUSED_NODES in entry.options:
        hub.max_focused_nodes = entry.options[CONF_MAX_FOCUSED_NODES]

    # Ensure frontend sidebar panel and Lovelace card are registered
    hass.async_create_task(async_register_panel(hass))

    async def _async_on_device_registry_change(event: Any) -> None:
        """Link companion via_device if parent ESPHome device is adopted later."""
        event_data = getattr(event, "data", {}) or {}
        if event_data.get("action") not in ("create", "update"):
            return

        dev_id = event_data.get("device_id")
        if not dev_id:
            return

        target_mac = format_mac_address(node.mac)
        parent = async_get_parent_device(hass, node.mac)

        if parent:
            if dev_id != parent.id:
                return
        else:
            dev = dr.async_get(hass).async_get(dev_id)
            if not dev or (dr.CONNECTION_NETWORK_MAC, target_mac) not in dev.connections:
                return

        async_reconcile_device_attachment(hass, entry.entry_id, node.mac)
        node.async_setup_state_tracking()

    entry.async_on_unload(
        hass.bus.async_listen(EVENT_DEVICE_REGISTRY_UPDATED, _async_on_device_registry_change)
    )

    # Dynamic IP updates are handled live via PresenceSignal.DISCOVERY in config_flow without reloading.
    # Strictly reload entry only when entry.options (user configuration) changes, ignoring live entry.data updates.
    cached_options = dict(entry.options)

    async def _async_on_entry_update(hass_inst: HomeAssistant, updated_entry: ConfigEntry) -> None:
        nonlocal cached_options
        if updated_entry.options != cached_options:
            _LOGGER.info("OpenHVAC entry options updated; reloading entry %s", updated_entry.entry_id)
            cached_options = dict(updated_entry.options)
            await hass_inst.config_entries.async_reload(updated_entry.entry_id)

    entry.async_on_unload(entry.add_update_listener(_async_on_entry_update))

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_reload_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Reload config entry when its options are updated."""
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a LinkerLabs config entry."""
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unload_ok:
        hub: OpenHVACFleetHub = hass.data.get(DOMAIN)
        if hub:
            await hub.async_unregister_node(entry.entry_id)
    return unload_ok
