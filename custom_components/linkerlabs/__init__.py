"""LinkerLabs Firmware Manager integration."""

from __future__ import annotations

import logging
from pathlib import Path
from typing import Any

from homeassistant.components.http import StaticPathConfig
from homeassistant import config_entries
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_HOST
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import (
    device_registry as dr,
    entity_registry as er,
)
from homeassistant.helpers.device_registry import EVENT_DEVICE_REGISTRY_UPDATED

from .const import (
    DOMAIN,
    FRONTEND_FILE,
    PLATFORMS,
    SERVICE_FLASH_FIRMWARE,
    URL_BASE,
)
from .coordinator import OpenHVACCoordinator
from .helpers import (
    async_get_unmanaged_openhvac_candidates,
    async_reconcile_device_attachment,
)
from .models import LinkerLabsConfigData

_LOGGER = logging.getLogger(__name__)


async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    """Set up the LinkerLabs integration, register static assets, and register services."""
    hass.data.setdefault(DOMAIN, {})

    # 1. Register static path hosting for compiled Lit frontend cards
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

    # 2. Automatically register Lovelace resource if Lovelace is active
    async def _async_register_lovelace_card() -> None:
        """Register the LinkerLabs card as a Lovelace resource."""
        card_url = f"{URL_BASE}/{FRONTEND_FILE}"
        if "lovelace" not in hass.data:
            return

        lovelace_data = hass.data["lovelace"]
        resources = getattr(lovelace_data, "resources", None)
        if resources is None and isinstance(lovelace_data, dict):
            resources = lovelace_data.get("resources")

        if resources and hasattr(resources, "async_get_items"):
            try:
                items = resources.async_get_items()
                already_registered = any(
                    str(item.get("url", "")).startswith(card_url) for item in items
                )
                if not already_registered:
                    await resources.async_create_item(
                        {"res_type": "module", "url": card_url}
                    )
                    _LOGGER.info("Auto-registered LinkerLabs Lovelace resource: %s", card_url)
            except Exception as err:
                _LOGGER.debug("Could not auto-register Lovelace resource: %s", err)

    hass.async_create_task(_async_register_lovelace_card())

    # 3. Register the universal flash_firmware service
    async def _async_handle_flash_firmware(call: ServiceCall) -> None:
        """Handle the flash_firmware service call."""
        entity_id: str | None = call.data.get("entity_id")
        target_brand: str | None = call.data.get("target_brand")
        target_version: str | None = call.data.get("target_version")

        if not entity_id:
            raise HomeAssistantError("entity_id parameter is required for flash_firmware")

        registry = er.async_get(hass)
        entity_entry = registry.async_get(entity_id)
        if not entity_entry or not entity_entry.config_entry_id:
            raise HomeAssistantError(f"Entity {entity_id} is not associated with an active LinkerLabs entry")

        coordinator: OpenHVACCoordinator | None = hass.data.get(DOMAIN, {}).get(entity_entry.config_entry_id)
        if not coordinator:
            raise HomeAssistantError(f"No active LinkerLabs coordinator for {entity_id}")

        _LOGGER.info(
            "Service flash_firmware invoked for %s: brand=%s, version=%s",
            entity_id,
            target_brand,
            target_version,
        )
        await coordinator.async_flash_target_firmware(
            brand=target_brand, version=target_version
        )

    if not hass.services.has_service(DOMAIN, SERVICE_FLASH_FIRMWARE):
        hass.services.async_register(
            DOMAIN,
            SERVICE_FLASH_FIRMWARE,
            _async_handle_flash_firmware,
        )

    # 4. Proactively discover adopted ESPHome OpenHVAC devices missing LinkerLabs supervisor
    async def _async_discover_unattached_openhvac() -> None:
        """Scan adopted ESPHome entries and register discovery flows for unmanaged OpenHVAC devices."""
        candidates = async_get_unmanaged_openhvac_candidates(hass)
        for candidate in candidates:
            _LOGGER.info(
                "Detected unmanaged ESPHome OpenHVAC device at %s (%s); triggering LinkerLabs companion discovery",
                candidate.host,
                candidate.mac,
            )
            config_data = LinkerLabsConfigData(
                host=candidate.host,
                mac=candidate.mac,
                brand=candidate.brand,
            )
            hass.async_create_task(
                hass.config_entries.flow.async_init(
                    DOMAIN,
                    context={"source": config_entries.SOURCE_INTEGRATION_DISCOVERY},
                    data=config_data.to_dict(),
                )
            )

    hass.async_create_task(_async_discover_unattached_openhvac())

    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up LinkerLabs from a config entry."""
    coordinator = OpenHVACCoordinator(hass, entry)
    await coordinator.async_setup()

    hass.data.setdefault(DOMAIN, {})[entry.entry_id] = coordinator

    # Single Device UX: Reconcile now and subscribe for late ESPHome adoption
    async_reconcile_device_attachment(hass, entry.entry_id, coordinator.mac)

    async def _async_on_device_registry_change(event: Any) -> None:
        """Dynamically attach if ESPHome OpenHVAC device is adopted later."""
        if getattr(event, "data", {}).get("action") in ("create", "update"):
            async_reconcile_device_attachment(hass, entry.entry_id, coordinator.mac)

    entry.async_on_unload(
        hass.bus.async_listen(EVENT_DEVICE_REGISTRY_UPDATED, _async_on_device_registry_change)
    )

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a LinkerLabs config entry."""
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unload_ok:
        coordinator: OpenHVACCoordinator = hass.data[DOMAIN].pop(entry.entry_id)
        await coordinator.async_disconnect()
    return unload_ok
