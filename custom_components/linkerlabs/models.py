"""Data models and typed structures for LinkerLabs Firmware Manager."""

from __future__ import annotations

from dataclasses import asdict, dataclass
from typing import Any

try:
    from homeassistant.config_entries import ConfigEntry
    from homeassistant.const import CONF_HOST, CONF_PASSWORD
except ImportError:
    ConfigEntry = Any  # type: ignore
    CONF_HOST = "host"
    CONF_PASSWORD = "password"

try:
    from .const import (
        CONF_ACTIVE_SLOT,
        CONF_BOARD_REV,
        CONF_BRAND,
        CONF_FIRMWARE_VERSION,
        CONF_MAC,
        CONF_MODEL,
        CONF_OTA_PORT,
        DEFAULT_OTA_PORT,
    )
except ImportError:
    from const import (
        CONF_ACTIVE_SLOT,
        CONF_BOARD_REV,
        CONF_BRAND,
        CONF_FIRMWARE_VERSION,
        CONF_MAC,
        CONF_MODEL,
        CONF_OTA_PORT,
        DEFAULT_OTA_PORT,
    )


@dataclass(frozen=True)
class LinkerLabsConfigData:
    """Strongly typed representation of a LinkerLabs config entry's data."""

    host: str
    mac: str
    model: str = "openhvac"
    board_rev: str = "1.0"
    brand: str = "mitsubishi"
    firmware_version: str = "1.0.0"
    active_slot: str = "ota_0"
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
            model=str(data.get(CONF_MODEL, "openhvac")).strip().lower(),
            board_rev=str(data.get(CONF_BOARD_REV, "1.0")).strip(),
            brand=str(data.get(CONF_BRAND, "mitsubishi")).strip().lower(),
            firmware_version=str(data.get(CONF_FIRMWARE_VERSION, "1.0.0")).strip(),
            active_slot=str(data.get(CONF_ACTIVE_SLOT, "ota_0")).strip(),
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
    model: str = "openhvac"

    @property
    def display_name(self) -> str:
        """Format friendly dropdown label for config flow."""
        mac_suffix = self.mac[-5:] if self.mac else ""
        mac_hint = f" - {mac_suffix}" if mac_suffix else ""
        return f"{self.title} ({self.host}{mac_hint})"
