"""Logbook wording for firmware lifecycle events (pure: no Home Assistant imports).

The bus events are fired by `NodeEventRouter` once the board has reported what it now runs. A part the
board did not report is left out of the sentence, never replaced by a guess.
"""

from __future__ import annotations

from typing import Any

from ..const import EVENT_FIRMWARE_CHANGED, EVENT_RECIPE_CLEARED
from .node_history import FirmwareChangeKind


def _title(brand: Any) -> str | None:
    text = str(brand).strip() if brand else ""
    return text.title() if text else None


def _text(value: Any) -> str | None:
    text = str(value).strip() if value else ""
    return text or None


def _join(*parts: str | None) -> str:
    return " ".join(p for p in parts if p)


def describe_firmware_changed(data: dict[str, Any]) -> str | None:
    """One logbook sentence for a `firmware_changed` event; None for a kind that is not logged."""
    kind = _text(data.get("kind"))
    current = _text(data.get("version"))
    from_brand = _title(data.get("from_brand"))
    from_version = _text(data.get("from_version"))
    brand = _title(data.get("brand"))

    match kind:
        case FirmwareChangeKind.ROLLBACK:
            failed = _join("Firmware", from_version)
            back = f"; rolled back to {current}" if current else "; rolled back"
            return f"{failed} failed its trial{back}"
        case FirmwareChangeKind.REVERT:
            previous = _join(from_brand, from_version)
            target = _join(brand, current)
            if previous and target:
                return f"Reverted from {previous} to {target}"
            return f"Reverted to {target}" if target else "Reverted to the previous firmware"
        case FirmwareChangeKind.FIRST_INSTALL:
            return f"Firmware {current} installed" if current else "Firmware installed"
        case FirmwareChangeKind.BRAND_SWITCH:
            if from_brand and brand:
                return f"AC brand changed from {from_brand} to {brand}"
            return f"AC brand changed to {brand}" if brand else "AC brand changed"
        case FirmwareChangeKind.UPDATE | FirmwareChangeKind.DOWNGRADE:
            verb = "Updated" if kind == FirmwareChangeKind.UPDATE else "Downgraded"
            if from_version and current:
                return f"{verb} from {from_version} to {current}"
            return f"{verb} to {current}" if current else verb
        case FirmwareChangeKind.REBUILD:
            from_commit = _text(data.get("from_commit"))
            commit = _text(data.get("commit"))
            build = _join("Rebuilt", current)
            if from_commit and commit:
                return f"{build} ({from_commit} → {commit})"
            return build
    return None


def describe_recipe_cleared(data: dict[str, Any]) -> str:
    """The new firmware erased a saved recipe that belonged to another AC brand."""
    return "Saved connection recipe of the previous AC brand was reset"


def describe_event(event_type: str, data: dict[str, Any]) -> str | None:
    """Sentence for one of our firmware bus events."""
    if event_type == EVENT_FIRMWARE_CHANGED:
        return describe_firmware_changed(data)
    if event_type == EVENT_RECIPE_CLEARED:
        return describe_recipe_cleared(data)
    return None
