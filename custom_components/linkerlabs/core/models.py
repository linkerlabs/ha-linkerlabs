"""Data models and typed structures for LinkerLabs Firmware Manager."""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_HOST, CONF_PASSWORD

from ..const import (
    CONF_ACTIVE_SLOT,
    CONF_BOARD_REV,
    CONF_BRAND,
    CONF_FIRMWARE_VERSION,
    CONF_MAC,
    CONF_MODEL,
    CONF_OTA_PORT,
    DEFAULT_ACTIVE_SLOT,
    DEFAULT_BOARD_REV,
    DEFAULT_BRAND,
    DEFAULT_FIRMWARE_VERSION,
    DEFAULT_MAC_SUFFIX_LEN,
    DEFAULT_MODEL,
    DEFAULT_OTA_PORT,
)


@dataclass(frozen=True)
class LinkerLabsConfigData:
    """Strongly typed representation of a LinkerLabs config entry's data."""

    host: str
    mac: str
    model: str = DEFAULT_MODEL
    board_rev: str = DEFAULT_BOARD_REV
    brand: str = DEFAULT_BRAND
    firmware_version: str = DEFAULT_FIRMWARE_VERSION
    active_slot: str = DEFAULT_ACTIVE_SLOT
    ota_port: int = DEFAULT_OTA_PORT
    password: str | None = None

    @classmethod
    def from_entry(cls, entry: ConfigEntry) -> LinkerLabsConfigData:
        """Create a config data instance directly from a Home Assistant ConfigEntry."""
        return cls.from_dict(entry.data)

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> LinkerLabsConfigData:
        """Create a config data instance from a dictionary."""
        return cls(
            host=str(data.get(CONF_HOST, "")).strip(),
            mac=str(data.get(CONF_MAC, "")).strip(),
            model=str(data.get(CONF_MODEL, DEFAULT_MODEL)).strip().lower(),
            board_rev=str(data.get(CONF_BOARD_REV, DEFAULT_BOARD_REV)).strip(),
            brand=str(data.get(CONF_BRAND, DEFAULT_BRAND)).strip().lower(),
            firmware_version=str(data.get(CONF_FIRMWARE_VERSION, DEFAULT_FIRMWARE_VERSION)).strip(),
            active_slot=str(data.get(CONF_ACTIVE_SLOT, DEFAULT_ACTIVE_SLOT)).strip(),
            ota_port=int(data.get(CONF_OTA_PORT, DEFAULT_OTA_PORT)),
            password=data.get(CONF_PASSWORD),
        )

    def to_dict(self) -> dict[str, Any]:
        """Convert into a dictionary suitable for ConfigEntry storage."""
        result: dict[str, Any] = {
            CONF_HOST: self.host,
            CONF_MAC: self.mac,
            CONF_MODEL: self.model,
            CONF_BOARD_REV: self.board_rev,
            CONF_BRAND: self.brand,
            CONF_FIRMWARE_VERSION: self.firmware_version,
            CONF_ACTIVE_SLOT: self.active_slot,
            CONF_OTA_PORT: self.ota_port,
        }
        if self.password:
            result[CONF_PASSWORD] = self.password
        return result


@dataclass(frozen=True)
class OpenHVACDiscoveryCandidate:
    """Represents an adopted ESPHome OpenHVAC controller available for companion linking."""

    entry_id: str
    title: str
    host: str
    mac: str
    brand: str
    model: str = DEFAULT_MODEL
    hw_rev: str = DEFAULT_BOARD_REV

    @property
    def display_name(self) -> str:
        """Format friendly dropdown label for config flow."""
        mac_suffix = self.mac[-DEFAULT_MAC_SUFFIX_LEN:] if self.mac else ""
        mac_hint = f" - {mac_suffix}" if mac_suffix else ""
        return f"{self.title} ({self.host}{mac_hint})"


@dataclass
class NodeInventoryData:
    """Strongly typed representation of durable node inventory and field notes."""

    custom_notes: str = ""
    indoor_model: str = ""
    outdoor_model: str = ""
    location_tag: str = ""
    rollback_alert: dict[str, Any] = field(default_factory=dict)

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> NodeInventoryData:
        """Create inventory instance from storage dictionary."""
        alert = data.get("rollback_alert")
        return cls(
            custom_notes=str(data.get("custom_notes", "")),
            indoor_model=str(data.get("indoor_model", "")),
            outdoor_model=str(data.get("outdoor_model", "")),
            location_tag=str(data.get("location_tag", "")),
            rollback_alert=dict(alert) if isinstance(alert, dict) else {},
        )

    def to_dict(self) -> dict[str, Any]:
        """Convert into standard dictionary format."""
        return {
            "custom_notes": self.custom_notes,
            "indoor_model": self.indoor_model,
            "outdoor_model": self.outdoor_model,
            "location_tag": self.location_tag,
            "rollback_alert": self.rollback_alert,
        }
