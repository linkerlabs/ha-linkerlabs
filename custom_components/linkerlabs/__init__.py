"""LinkerLabs Companion integration."""

from __future__ import annotations

import asyncio
import hashlib
import logging
from dataclasses import dataclass
from pathlib import Path
from typing import Any

import voluptuous as vol
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EVENT_HOMEASSISTANT_STARTED, EVENT_HOMEASSISTANT_STOP
from homeassistant.core import HomeAssistant, ServiceCall, callback
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import (
    config_validation as cv,
    device_registry as dr,
    entity_registry as er,
)

from .const import (
    CONF_MAC,
    CONF_MAX_FOCUSED_NODES,
    DOMAIN,
    FRONTEND_FILE,
    LEGACY_CARD_FILE,
    PLATFORMS,
    SERVICE_FLASH_FIRMWARE,
    URL_BASE,
)
from .coordinator import OpenHVACCoordinator
from .core.activity import ActivitySource
from .core.esphome_bridge import esphome_noise_psk
from .core.esphome_key import async_watch_esphome_key
from .core.esphome_reauth import async_watch_esphome_reauth
from .core.helpers import (
    async_get_parent_device,
    async_reconcile_device_attachment,
    async_setup_companion_watcher,
    format_mac_address,
)
from .core.hub import OpenHVACFleetHub
from .core.models import is_hub_entry
from .core.node import OpenHVACNodeController
from .core.orphans import async_remember_esphome_entry, async_setup_orphan_watch
from .core.registry_events import async_registry_events
from .core.repairs import OpenHVACIssue, async_clear_node_issue, async_raise_node_issue
from .http.ota_upload import OpenHVACManualOtaUploadView
from .http.support_download import OpenHVACSupportDownloadView
from .support.collector import SupportBundleCollector
from .support.sources import build_sources
from .websocket import async_setup_websocket

_LOGGER = logging.getLogger(__name__)

# What a board that is off, slow or answering oddly raises while starting. Anything else is a bug and fails the entry.
SETUP_RECOVERABLE = (OSError, TimeoutError, ValueError, KeyError, RuntimeError)

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

PANEL_LOCK_KEY = f"{DOMAIN}_panel_lock"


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


async def async_remove_legacy_lovelace_resource(hass: HomeAssistant) -> None:
    """Remove the retired Lovelace card resource auto-created by earlier releases.

    The Lovelace card was retired; the bundle is now loaded lazily by the sidebar
    panel only. Stale resources pointing at the legacy card file would otherwise
    keep loading (or 404) on every dashboard.
    """
    lovelace_data = hass.data.get("lovelace")
    if not lovelace_data:
        return

    resources = getattr(lovelace_data, "resources", None)
    if resources is None and isinstance(lovelace_data, dict):
        resources = lovelace_data.get("resources")
    if not resources or not hasattr(resources, "async_delete_item"):
        return

    try:
        if not getattr(resources, "loaded", True) and hasattr(resources, "async_load"):
            await resources.async_load()
        items = resources.async_items() if hasattr(resources, "async_items") else []
    except Exception as err:  # noqa: BLE001 - storage collection API is best-effort
        _LOGGER.debug("Could not inspect Lovelace resources: %s", err)
        return

    legacy_prefix = f"{URL_BASE}/{LEGACY_CARD_FILE}"
    for item in list(items):
        if not str(item.get("url", "")).startswith(legacy_prefix):
            continue
        try:
            await resources.async_delete_item(item["id"])
            _LOGGER.info("Removed retired LinkerLabs Lovelace card resource: %s", item.get("url"))
        except Exception as err:  # noqa: BLE001
            _LOGGER.warning("Could not remove retired Lovelace resource: %s", err)


async def async_register_panel(hass: HomeAssistant) -> None:
    """Register the OpenHVAC sidebar panel (the bundle is loaded lazily via module_url)."""
    await async_remove_legacy_lovelace_resource(hass)

    # Every config entry (and the integration setup) asks for the panel at the same moment: without the lock they all pass the
    # "not registered yet" check before the first one has registered it, and Home Assistant refuses the rest ("Overwriting panel").
    async with hass.data.setdefault(PANEL_LOCK_KEY, asyncio.Lock()):
        await _async_register_panel_once(hass)


async def _async_register_panel_once(hass: HomeAssistant) -> None:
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
                sidebar_title="LinkerLabs Companion",
                sidebar_icon="mdi:chip",
                module_url=module_url,
                require_admin=True,
                config_panel_domain=DOMAIN,
                config={},
            )
            _LOGGER.info("Registered LinkerLabs OpenHVAC sidebar panel at /openhvac")
        except Exception as err:
            _LOGGER.warning("Could not register OpenHVAC sidebar panel: %s", err)


FLASH_FIRMWARE_SCHEMA = vol.Schema(
    {
        # `target:` in services.yaml makes HA hand these over as lists; accept a single id too.
        vol.Optional("entity_id"): cv.entity_ids,
        vol.Optional("device_id"): vol.All(cv.ensure_list, [cv.string]),
        vol.Optional("target_brand"): cv.string,
        vol.Optional("target_version"): cv.string,
    }
)


def _resolve_flash_target(
    hass: HomeAssistant, hub: OpenHVACFleetHub, data: dict[str, Any]
) -> OpenHVACNodeController | None:
    """Find the node a flash_firmware call refers to (entity first, then device, then the only node)."""
    entity_registry = er.async_get(hass)
    for entity_id in data.get("entity_id", []):
        entity_entry = entity_registry.async_get(entity_id)
        if entity_entry and entity_entry.config_entry_id:
            node = hub.get_node(entity_entry.config_entry_id)
            if node:
                return node

    device_registry = dr.async_get(hass)
    for device_id in data.get("device_id", []):
        device_entry = device_registry.async_get(device_id)
        if device_entry:
            # The device is owned by ESPHome (or by us, standalone): the board's MAC finds our node.
            for domain, identifier in device_entry.identifiers:
                if domain == DOMAIN and (node := hub.get_node(identifier)):
                    return node
            for conn_type, mac in device_entry.connections:
                if conn_type == dr.CONNECTION_NETWORK_MAC and (node := hub.get_node(mac)):
                    return node

    if len(hub.nodes) == 1:
        return next(iter(hub.nodes.values()))
    return None


async def _async_flash_firmware(hass: HomeAssistant, hub: OpenHVACFleetHub, call: ServiceCall) -> None:
    """Handle the `linkerlabs.flash_firmware` service call."""
    node = _resolve_flash_target(hass, hub, call.data)
    if node is None:
        raise ServiceValidationError(
            translation_domain=DOMAIN, translation_key="flash_firmware_no_target"
        )

    brand = call.data.get("target_brand")
    version = call.data.get("target_version")
    _LOGGER.info("Service flash_firmware invoked for node %s: brand=%s, version=%s", node.mac, brand, version)
    await node.async_flash_target_firmware(brand=brand, version=version)


async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    """Set up the LinkerLabs integration, register static assets, and register services."""
    # 1. Initialize the FleetHub domain singleton
    hub = OpenHVACFleetHub(hass)
    hass.data[DOMAIN] = hub
    await hub.async_setup()

    async def _async_stop_hub(_event: Any) -> None:
        await hub.async_teardown()  # saves metadata, ends diagnostic sessions, cancels timers and listeners

    hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STOP, _async_stop_hub)

    # 2. Register WebSocket API commands for fleet management
    async_setup_websocket(hass)

    # 3. Register HTTP upload view for manual OTA binaries
    hass.http.register_view(OpenHVACManualOtaUploadView(hub))

    # 3b. Support bundle (collect diagnostics): the job runner and its authenticated download
    hub.support = SupportBundleCollector(hass, build_sources(hass, hub))
    hass.http.register_view(OpenHVACSupportDownloadView(hub))

    # 4. Register static path hosting for the compiled Preact panel bundle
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

    # 4. Automatically register the sidebar panel once Home Assistant is started
    async def _async_register_frontend(*_: Any) -> None:
        """Register the LinkerLabs sidebar panel."""
        await async_register_panel(hass)

    if hass.is_running:
        hass.async_create_task(_async_register_frontend())
    else:
        hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STARTED, _async_register_frontend)

    # 5. Register the universal flash_firmware service
    async def _async_handle_flash_firmware(call: ServiceCall) -> None:
        await _async_flash_firmware(hass, hub, call)

    if not hass.services.has_service(DOMAIN, SERVICE_FLASH_FIRMWARE):
        hass.services.async_register(
            DOMAIN,
            SERVICE_FLASH_FIRMWARE,
            _async_handle_flash_firmware,
            schema=FLASH_FIRMWARE_SCHEMA,
        )

    # 6. Companion Watcher: Auto-discover adopted ESPHome OpenHVAC devices via Device Registry
    async_setup_companion_watcher(hass)

    # 7. A board whose ESPHome entry is removed leaves LinkerLabs with it (core/orphans.py)
    hub.keep_listener(async_setup_orphan_watch(hass))

    return True


async def async_setup_entry(hass: HomeAssistant, entry: OpenHVACConfigEntry) -> bool:
    """Set up LinkerLabs from a config entry."""
    hub: OpenHVACFleetHub = hass.data[DOMAIN]
    if is_hub_entry(entry):
        # The companion holds no device: it only keeps the integration, and so the panel, loaded.
        hass.async_create_task(async_register_panel(hass))
        return True

    node = OpenHVACNodeController(hass, entry, hub=hub)

    # HA Core Bronze Standard: Register into the FleetHub singleton early so UI snapshot always sees the node
    await hub.async_register_node(node)

    try:
        await node.async_setup()
    except SETUP_RECOVERABLE as err:
        # The board is unreachable or answered badly: keep it registered so the panel can still show and recover it,
        # and say so in the activity trail and in Repairs instead of only in a log nobody opens.
        _LOGGER.warning("Node setup failed for %s (%s); continuing with a degraded node", node.clean_mac, err)
        node.activity.record(ActivitySource.FAILURE, "setup_failed", error=type(err).__name__)
        async_raise_node_issue(
            hass,
            node,
            OpenHVACIssue.NODE_SETUP_FAILED,
            placeholders={"device_name": node.display_name, "error": type(err).__name__},
        )
    except BaseException:
        # A bug, not a board problem: let Home Assistant mark the entry as failed, and leave no ghost in the panel.
        await hub.async_unregister_node(entry.entry_id)
        raise
    else:
        async_clear_node_issue(hass, node, OpenHVACIssue.NODE_SETUP_FAILED)

    coordinator = OpenHVACCoordinator(hass, entry, node)

    # HA Core Bronze Standard: Store in entry.runtime_data
    entry.runtime_data = OpenHVACRuntimeData(node=node, coordinator=coordinator)

    # Mark node as configured in Discovery FSM
    from .core.discovery_fsm import get_discovery_fsm

    get_discovery_fsm(hass).mark_configured(node.mac)

    @callback
    def _on_key_changed() -> None:
        hub.terminal_manager.async_key_changed(node.mac)  # an open diagnostic session uses the earlier key
        node.securing.key_changed(esphome_noise_psk(hass, node.mac) is not None)  # publishes the node to the panel

    entry.async_on_unload(async_watch_esphome_key(hass, node.mac, _on_key_changed))
    entry.async_on_unload(async_watch_esphome_reauth(hass, node.mac, node.publish_state))

    # Single Device UX: Reconcile now and subscribe for late ESPHome adoption
    async_reconcile_device_attachment(hass, entry.entry_id, node.mac)
    async_remember_esphome_entry(hass, entry)

    # Apply any fleet-level options configured on this entry
    if entry.options and CONF_MAX_FOCUSED_NODES in entry.options:
        hub.max_focused_nodes = entry.options[CONF_MAX_FOCUSED_NODES]

    # Ensure the frontend sidebar panel is registered
    hass.async_create_task(async_register_panel(hass))

    @callback
    def _async_on_device_registry_change(event: Any) -> None:
        """Link companion via_device if parent ESPHome device is adopted later."""
        event_data = getattr(event, "data", {}) or {}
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
        async_registry_events(hass).subscribe(_async_on_device_registry_change, ("create", "update"))
    )

    # A changed IP is applied live (PresenceSignal.DISCOVERY); changed options reload the entry through
    # `OptionsFlowWithReload` (options_flow.py), so no update listener here: it would reload a second time.

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_reload_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Reload config entry when its options are updated."""
    await hass.config_entries.async_reload(entry.entry_id)


async def async_remove_entry(hass: HomeAssistant, entry: OpenHVACConfigEntry) -> None:
    """A board's entry was removed (by the user, the panel or its ESPHome entry going away): purge what we kept."""
    hub = hass.data.get(DOMAIN)
    if hub is not None and not is_hub_entry(entry):
        await hub.async_forget_node(str(entry.data.get(CONF_MAC, "")))


async def async_unload_entry(hass: HomeAssistant, entry: OpenHVACConfigEntry) -> bool:
    """Unload a LinkerLabs config entry."""
    if is_hub_entry(entry):
        return True
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unload_ok:
        hub: OpenHVACFleetHub = hass.data.get(DOMAIN)
        if hub:
            await hub.async_unregister_node(entry.entry_id)
    return unload_ok
