"""Firmware history of one node: what is in the other OTA slot and what changed at the last boot.

The board reports this in the telemetry `history` slice (contract: `prev_*`, `last_change`,
`changed_from_*`, `recipe_cleared`). This module is a pure typed view of that slice; it holds no
state and invents nothing: a value the board does not send stays `None` and the panel shows "—".
"""

from __future__ import annotations

from dataclasses import dataclass
from enum import StrEnum
from typing import Any

from ..net.github_client import normalize_version


class PrevSlotStatus(StrEnum):
    """State of the other OTA slot (telemetry `prev_status`)."""

    PENDING = "pending"  # not inspected yet (about 30 s after Wi-Fi)
    BOOTABLE = "bootable"
    EMPTY = "empty"
    INVALID = "invalid"
    CONDEMNED = "condemned"  # holds the image that failed its trial


class FirmwareChangeKind(StrEnum):
    """Kind of firmware change detected at the last boot (`last_change`, event `firmware_changed.kind`)."""

    NONE = "none"
    ROLLBACK = "rollback"
    REVERT = "revert"
    FIRST_INSTALL = "first_install"
    BRAND_SWITCH = "brand_switch"
    UPDATE = "update"
    DOWNGRADE = "downgrade"
    REBUILD = "rebuild"


def _enum[E: StrEnum](cls: type[E], value: Any) -> E | None:
    """Parse a contract enum; an unknown value is not guessed at."""
    try:
        return cls(str(value).strip().lower())
    except ValueError:
        return None


def _text(value: Any) -> str | None:
    text = str(value).strip() if value is not None else ""
    return text or None


def _brand(value: Any) -> str | None:
    text = _text(value)
    return text.lower() if text else None


def _version(value: Any) -> str | None:
    text = _text(value)
    return normalize_version(text) if text else None


def _flag(value: Any) -> bool | None:
    if isinstance(value, bool):
        return value
    return None


def _number(value: Any) -> int | None:
    if isinstance(value, bool):
        return None
    try:
        return int(value)
    except (TypeError, ValueError):
        return None


@dataclass(frozen=True, slots=True)
class PreviousFirmware:
    """The firmware in the other slot plus the last detected change (every field optional)."""

    slot: str | None
    status: PrevSlotStatus | None
    brand: str | None
    version: str | None
    commit: str | None
    sha: str | None
    built: int | None  # unix seconds
    official: bool | None
    last_change: FirmwareChangeKind | None
    changed_from_brand: str | None
    changed_from_version: str | None
    changed_from_commit: str | None
    changed_from_sha: str | None
    recipe_cleared: bool | None

    @classmethod
    def from_telemetry(cls, telemetry: dict[str, Any]) -> PreviousFirmware | None:
        """Build the view from board telemetry; None until the board has sent the `history` slice."""
        if "prev_status" not in telemetry:
            return None
        return cls(
            slot=_text(telemetry.get("prev_slot")),
            status=_enum(PrevSlotStatus, telemetry["prev_status"]),
            brand=_brand(telemetry.get("prev_brand")),
            version=_version(telemetry.get("prev_version")),
            commit=_text(telemetry.get("prev_commit")),
            sha=_text(telemetry.get("prev_sha")),
            built=_number(telemetry.get("prev_built")),
            official=_flag(telemetry.get("prev_official")),
            last_change=_enum(FirmwareChangeKind, telemetry.get("last_change")),
            changed_from_brand=_brand(telemetry.get("changed_from_brand")),
            changed_from_version=_version(telemetry.get("changed_from_version")),
            changed_from_commit=_text(telemetry.get("changed_from_commit")),
            changed_from_sha=_text(telemetry.get("changed_from_sha")),
            recipe_cleared=_flag(telemetry.get("recipe_cleared")),
        )

    @property
    def can_revert(self) -> bool:
        """Only a bootable other slot can be switched back to."""
        return self.status == PrevSlotStatus.BOOTABLE

    def as_dict(self, running_brand: str | None = None) -> dict[str, Any]:
        """Wire shape for the panel. `revert_changes_brand` is None when either brand is unknown."""
        changes_brand = (
            self.brand != running_brand.lower() if self.brand and running_brand else None
        )
        return {
            "slot": self.slot,
            "status": self.status.value if self.status else None,
            "brand": self.brand,
            "version": self.version,
            "commit": self.commit,
            "sha": self.sha,
            "built": self.built,
            "official": self.official,
            "last_change": self.last_change.value if self.last_change else None,
            "changed_from_brand": self.changed_from_brand,
            "changed_from_version": self.changed_from_version,
            "changed_from_commit": self.changed_from_commit,
            "changed_from_sha": self.changed_from_sha,
            "recipe_cleared": self.recipe_cleared,
            "can_revert": self.can_revert,
            "revert_changes_brand": changes_brand if self.can_revert else None,
        }
