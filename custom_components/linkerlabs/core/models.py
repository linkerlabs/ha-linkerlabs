"""Data models and typed structures for LinkerLabs Companion."""

from __future__ import annotations

from dataclasses import dataclass, field
from enum import StrEnum
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_HOST

from ..const import (
    CONF_ACTIVE_SLOT,
    CONF_API_PORT,
    CONF_BOARD_REV,
    CONF_BRAND,
    CONF_DIAG_PORT,
    CONF_ENTRY_KIND,
    CONF_FIRMWARE_VERSION,
    CONF_MAC,
    CONF_MODEL,
    CONF_OTA_PORT,
    DEFAULT_API_PORT,
    DEFAULT_DIAG_PORT,
    DEFAULT_MAC_SUFFIX_LEN,
    DEFAULT_OTA_PORT,
    ENTRY_KIND_HUB,
)
from .mac import mac_suffix


@dataclass(frozen=True)
class LinkerLabsConfigData:
    """Strongly typed representation of a LinkerLabs config entry's data."""

    host: str
    mac: str
    model: str | None = None
    board_rev: str | None = None
    brand: str | None = None
    firmware_version: str | None = None
    active_slot: str | None = None
    ota_port: int = DEFAULT_OTA_PORT
    diag_port: int = DEFAULT_DIAG_PORT
    api_port: int = DEFAULT_API_PORT

    @classmethod
    def from_entry(cls, entry: ConfigEntry) -> LinkerLabsConfigData:
        """Create a config data instance directly from a Home Assistant ConfigEntry."""
        return cls.from_dict(entry.data)

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> LinkerLabsConfigData:
        """Create a config data instance from a dictionary."""
        raw_model = data.get(CONF_MODEL)
        raw_rev = data.get(CONF_BOARD_REV)
        raw_brand = data.get(CONF_BRAND)
        raw_fw = data.get(CONF_FIRMWARE_VERSION)
        raw_slot = data.get(CONF_ACTIVE_SLOT)

        return cls(
            host=str(data.get(CONF_HOST, "")).strip(),
            mac=str(data.get(CONF_MAC, "")).strip(),
            model=str(raw_model).strip().lower() if raw_model else None,
            board_rev=str(raw_rev).strip() if raw_rev else None,
            brand=str(raw_brand).strip().lower() if raw_brand else None,
            firmware_version=str(raw_fw).strip() if raw_fw else None,
            active_slot=str(raw_slot).strip() if raw_slot else None,
            ota_port=int(data.get(CONF_OTA_PORT, DEFAULT_OTA_PORT)),
            diag_port=int(data.get(CONF_DIAG_PORT, DEFAULT_DIAG_PORT)),
            api_port=int(data.get(CONF_API_PORT, DEFAULT_API_PORT)),
        )

    def to_dict(self) -> dict[str, Any]:
        """Convert into a dictionary suitable for ConfigEntry storage."""
        result: dict[str, Any] = {
            CONF_HOST: self.host,
            CONF_MAC: self.mac,
            CONF_OTA_PORT: self.ota_port,
            CONF_DIAG_PORT: self.diag_port,
            CONF_API_PORT: self.api_port,
        }
        if self.model:
            result[CONF_MODEL] = self.model
        if self.board_rev:
            result[CONF_BOARD_REV] = self.board_rev
        if self.brand:
            result[CONF_BRAND] = self.brand
        if self.firmware_version:
            result[CONF_FIRMWARE_VERSION] = self.firmware_version
        if self.active_slot:
            result[CONF_ACTIVE_SLOT] = self.active_slot
        return result


def is_hub_entry(entry: ConfigEntry) -> bool:
    """True for the device-less companion entry (see `ENTRY_KIND_HUB`)."""
    return entry.data.get(CONF_ENTRY_KIND) == ENTRY_KIND_HUB


class CandidateStage(StrEnum):
    """How far a discovered OpenHVAC board is from being managed (1:1 with `CandidateStage` in the panel)."""

    ESPHOME_PENDING = "esphome_pending"  # announced on the network; ESPHome has not been set up for it yet
    READY = "ready"  # set up in ESPHome; only LinkerLabs is missing


@dataclass(frozen=True)
class OpenHVACDiscoveryCandidate:
    """A discovered OpenHVAC controller that LinkerLabs does not manage yet."""

    entry_id: str  # the ESPHome config entry (READY) or the pending ESPHome flow id (ESPHOME_PENDING)
    title: str
    host: str
    mac: str
    brand: str | None = None
    model: str | None = None
    hw_rev: str | None = None
    stage: CandidateStage = CandidateStage.READY

    @property
    def display_name(self) -> str:
        """Format friendly dropdown label for config flow."""
        suffix = mac_suffix(self.mac, DEFAULT_MAC_SUFFIX_LEN) if self.mac else ""
        mac_hint = f" - {suffix}" if suffix else ""
        return f"{self.title} ({self.host}{mac_hint})"


@dataclass
class NodeInventoryData:
    """Strongly typed representation of durable node inventory and field notes."""

    custom_notes: str = ""
    indoor_model: str = ""
    outdoor_model: str = ""
    location_tag: str = ""
    rollback_alert: dict[str, Any] = field(default_factory=dict)
    # Last `device_boot` seen: {"boot_id": str, "change": [kind, from_sha, commit] | None}. Persisted so an HA
    # restart (same boot) and a repeated change report (new boot_id) do not log the same change twice.
    boot: dict[str, Any] = field(default_factory=dict)
    # Restart history (`core/restart_history.py`): since, boot_count, entries, and the latest reading of the running boot.
    restarts: dict[str, Any] = field(default_factory=dict)
    # Per-device release track override ("stable" | "prerelease"); None follows the entry option.
    release_channel: str | None = None

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> NodeInventoryData:
        """Create inventory instance from storage dictionary."""
        alert = data.get("rollback_alert")
        boot = data.get("boot")
        restarts = data.get("restarts")
        return cls(
            custom_notes=str(data.get("custom_notes", "")),
            indoor_model=str(data.get("indoor_model", "")),
            outdoor_model=str(data.get("outdoor_model", "")),
            location_tag=str(data.get("location_tag", "")),
            rollback_alert=dict(alert) if isinstance(alert, dict) else {},
            boot=dict(boot) if isinstance(boot, dict) else {},
            restarts=dict(restarts) if isinstance(restarts, dict) else {},
            release_channel=(
                data.get("release_channel")
                if data.get("release_channel") in ("stable", "prerelease")
                else None
            ),
        )

    def to_dict(self) -> dict[str, Any]:
        """Convert into standard dictionary format."""
        return {
            "custom_notes": self.custom_notes,
            "indoor_model": self.indoor_model,
            "outdoor_model": self.outdoor_model,
            "location_tag": self.location_tag,
            "rollback_alert": self.rollback_alert,
            "boot": self.boot,
            "restarts": self.restarts,
            "release_channel": self.release_channel,
        }
