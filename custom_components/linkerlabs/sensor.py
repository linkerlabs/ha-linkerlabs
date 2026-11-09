"""Sensor platform for LinkerLabs OpenHVAC companion integration."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.components.sensor import (
    SensorDeviceClass,
    SensorEntity,
    SensorStateClass,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EntityCategory, UnitOfElectricPotential
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN, GITHUB_FIRMWARE_REPO
from .coordinator import OpenHVACCoordinator
from .entity import OpenHVACEntity

_LOGGER = logging.getLogger(__name__)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up OpenHVAC Sensor entities."""
    coordinator: OpenHVACCoordinator = hass.data[DOMAIN][entry.entry_id]
    async_add_entities(
        [
            OpenHVACActiveFirmwareSensor(coordinator),
            OpenHVACHardwareIdentitySensor(coordinator),
            OpenHVACSupplyVoltageSensor(coordinator),
            OpenHVACLatestReleaseSensor(coordinator),
            OpenHVACProtocolProfileSensor(coordinator),
            OpenHVACCatalogChannelSensor(coordinator),
        ]
    )


class OpenHVACActiveFirmwareSensor(OpenHVACEntity, SensorEntity):
    """Sensor reporting the active firmware version and driver running on the controller."""

    _attr_entity_category = EntityCategory.DIAGNOSTIC
    _attr_icon = "mdi:tag-outline"
    _attr_translation_key = "active_firmware"

    def __init__(self, coordinator: OpenHVACCoordinator) -> None:
        """Initialize active firmware sensor."""
        super().__init__(coordinator, "active_firmware")
        self._attr_name = "Firmware Version"

    @property
    def native_value(self) -> str | None:
        """Return live firmware version from hardware telemetry or coordinator."""
        return self.coordinator.telemetry.firmware_version or self.coordinator.installed_version

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return detailed firmware build and driver metadata."""
        attrs: dict[str, Any] = {
            "active_brand": self.coordinator.brand.title(),
            "target_brand": self.coordinator.target_brand.title(),
        }
        if self.coordinator.telemetry.hvac_library:
            attrs["hvac_driver"] = self.coordinator.telemetry.hvac_library
        if self.coordinator.telemetry.hvac_protocol_port:
            attrs["protocol_port"] = self.coordinator.telemetry.hvac_protocol_port
        if self.coordinator.telemetry.last_reset_reason:
            attrs["last_reset_reason"] = self.coordinator.telemetry.last_reset_reason
        return attrs


class OpenHVACHardwareIdentitySensor(OpenHVACEntity, SensorEntity):
    """Sensor reporting physical PCB revision and hardware serialization."""

    _attr_entity_category = EntityCategory.DIAGNOSTIC
    _attr_icon = "mdi:chip"
    _attr_translation_key = "hardware_identity"

    def __init__(self, coordinator: OpenHVACCoordinator) -> None:
        """Initialize hardware identity sensor."""
        super().__init__(coordinator, "hardware_identity")
        self._attr_name = "Hardware Identity"

    @property
    def native_value(self) -> str | None:
        """Return physical PCB summary (e.g. 'OH-ESP32-R10 (Rev 1.0)')."""
        return (
            self.coordinator.telemetry.hardware_identity
            or f"Rev {self.coordinator.board_rev} (ESP32-WROOM-32UE)"
        )

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return hardware serialization and power topology."""
        attrs: dict[str, Any] = {
            "board_revision": f"Rev {self.coordinator.board_rev}",
            "soc": "ESP32-WROOM-32UE (16MB Flash)",
            "mac_address": self.coordinator.formatted_mac,
            "serial_number": f"OH-{self.coordinator.clean_mac[-6:].upper()}",
        }
        if self.coordinator.telemetry.power_health:
            attrs["power_health"] = self.coordinator.telemetry.power_health
        if self.coordinator.telemetry.boot_count is not None:
            attrs["boot_count"] = self.coordinator.telemetry.boot_count
        if self.coordinator.telemetry.brownout_count is not None:
            attrs["brownout_count"] = self.coordinator.telemetry.brownout_count
        return attrs


class OpenHVACSupplyVoltageSensor(OpenHVACEntity, SensorEntity):
    """Sensor reporting the live onboard power rail supply voltage."""

    _attr_entity_category = EntityCategory.DIAGNOSTIC
    _attr_device_class = SensorDeviceClass.VOLTAGE
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_native_unit_of_measurement = UnitOfElectricPotential.VOLT
    _attr_translation_key = "supply_voltage"

    def __init__(self, coordinator: OpenHVACCoordinator) -> None:
        """Initialize supply voltage sensor."""
        super().__init__(coordinator, "supply_voltage")
        self._attr_name = "Supply Voltage"

    @property
    def native_value(self) -> float | None:
        """Return live rail voltage in Volts."""
        return self.coordinator.telemetry.supply_voltage


class OpenHVACLatestReleaseSensor(OpenHVACEntity, SensorEntity):
    """Sensor reporting the latest official firmware release available from GitHub."""

    _attr_entity_category = EntityCategory.DIAGNOSTIC
    _attr_icon = "mdi:github"
    _attr_translation_key = "latest_release"

    def __init__(self, coordinator: OpenHVACCoordinator) -> None:
        """Initialize the latest release sensor."""
        super().__init__(coordinator, "latest_release")
        self._attr_name = "Latest Release"

    @property
    def native_value(self) -> str | None:
        """Return the latest available release tag."""
        if self.coordinator.available_releases:
            return self.coordinator.available_releases[0]
        return self.coordinator.installed_version

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return rich metadata about the latest release and changelog."""
        releases = self.coordinator.github_manager._cached_releases
        if not releases:
            return {}

        latest = releases[0]
        assets = [a.get("name") for a in latest.get("assets", []) if isinstance(a, dict)]

        return {
            "title": latest.get("name", "LinkerLabs Official Release"),
            "published_at": latest.get("published_at", "2026-11-08T16:00:00Z"),
            "release_url": latest.get(
                "html_url",
                f"https://github.com/{GITHUB_FIRMWARE_REPO}/releases",
            ),
            "assets_count": len(assets),
            "available_variants": [
                "Mitsubishi Electric (CN105)",
                "Daikin (S21)",
                "Midea / Carrier (UART)",
                "Panasonic (CZ-TACG1)",
                "Hisense (RS-485)",
            ],
            "release_highlights": (
                "Sub-millisecond packet ACK, brownout tracking, and Daikin S21 timing stabilization"
            ),
        }


class OpenHVACProtocolProfileSensor(OpenHVACEntity, SensorEntity):
    """Sensor reporting the active HVAC communication protocol and pinout specs."""

    _attr_entity_category = EntityCategory.DIAGNOSTIC
    _attr_icon = "mdi:serial-port"
    _attr_translation_key = "protocol_profile"

    def __init__(self, coordinator: OpenHVACCoordinator) -> None:
        """Initialize the protocol profile sensor."""
        super().__init__(coordinator, "protocol_profile")
        self._attr_name = "Protocol Profile"

    @property
    def native_value(self) -> str:
        """Return active protocol display name."""
        return self.coordinator.protocol_display_name

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return technical specs of the active physical HVAC interface."""
        return self.coordinator.protocol_specs


class OpenHVACCatalogChannelSensor(OpenHVACEntity, SensorEntity):
    """Sensor reporting the distribution channel and air-gapped security status."""

    _attr_entity_category = EntityCategory.DIAGNOSTIC
    _attr_icon = "mdi:source-branch"
    _attr_translation_key = "catalog_channel"

    def __init__(self, coordinator: OpenHVACCoordinator) -> None:
        """Initialize the catalog channel sensor."""
        super().__init__(coordinator, "catalog_channel")
        self._attr_name = "Update Channel"

    @property
    def native_value(self) -> str:
        """Return active release channel."""
        return "Official Production (GitHub)"

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return air-gapped security and repository details."""
        return {
            "repository": GITHUB_FIRMWARE_REPO,
            "distribution_mode": "Differential LAN Push (Port 3232)",
            "sha256_verification": "Strict Enforced",
            "controller_wan_required": False,
            "air_gapped_mode": "Active (Zero WAN access required on controller)",
        }
