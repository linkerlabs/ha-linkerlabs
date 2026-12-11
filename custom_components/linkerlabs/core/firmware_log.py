"""Logbook wording for firmware lifecycle events (pure: no Home Assistant imports).

The bus events are fired by `FirmwareLifecycle` once the board has reported what it now runs. A part
the board did not report is left out of the sentence, never replaced by a guess.

`DESCRIBERS` is the single registry: `logbook.py` registers exactly these event types, so a new
logged event is one describer and one entry here.
"""

from __future__ import annotations

from collections.abc import Callable
from typing import Any

from ..const import (
    EVENT_ADAPTER_RESTARTED,
    EVENT_FIRMWARE_CHANGED,
    EVENT_FIRMWARE_ROLLED_BACK,
    EVENT_FIRMWARE_VERIFIED,
    EVENT_RECIPE_CLEARED,
    EVENT_SLOT_SWAP_REFUSED,
)
from .firmware_reasons import rollback_reason_text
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
    """One logbook sentence for a firmware change (`device_boot.kind` + `from_*`); None for a kind that is not logged."""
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
    """`recipe_changed source=brand_switch`: the saved recipe of the previous AC brand was discarded."""
    return "Saved connection recipe of the previous AC brand was discarded"


# `flash_stability_sealed.reason`: some seals carry advice for the user.
_SEAL_ADVICE = {
    "router_absent": "Firmware verified without Wi-Fi: the router was not visible",
    "credentials_changed": (
        "Firmware verified; the Wi-Fi password seems to have changed, update it via the setup hotspot"
    ),
}
_SETUP_HOTSPOT_HINT = "Updated through the setup hotspot; set up Wi-Fi to bring the device online."


def describe_firmware_verified(data: dict[str, Any]) -> str:
    """The running image passed its trial (`probation_passed`, `ota_started`, `setup_ap_ok`, ...)."""
    reason = _text(data.get("reason"))
    if reason in _SEAL_ADVICE:
        return _SEAL_ADVICE[reason]
    version = _text(data.get("version"))
    verified = f"New firmware {version} verified" if version else "New firmware verified"
    return f"{verified}. {_SETUP_HOTSPOT_HINT}" if reason == "setup_ap_ok" else verified


def describe_firmware_rolled_back(data: dict[str, Any]) -> str:
    """The new image failed its trial and the board went back to the previous firmware."""
    failed = _join("Firmware", _text(data.get("failed_ver")))
    return f"{failed} was rolled back: {rollback_reason_text(data.get('reason'))}"


_REFUSALS = {
    "trial_active": "the running firmware is still being verified, try again in a minute",
    "inactive_slot_invalid": "the other firmware slot is not bootable",
    "image_verify_failed": (
        "the previous firmware on the adapter is damaged (an earlier update was interrupted) and cannot be started"
    ),
}


def describe_slot_swap_refused(data: dict[str, Any]) -> str:
    """The board refused a revert; informational, not an error."""
    why = _REFUSALS.get(str(data.get("reason")))
    return f"Revert refused: {why}" if why else "Revert refused by the adapter"


def describe_adapter_restarted(data: dict[str, Any]) -> str:
    """A restart Home Assistant did not ask for and that brought no new firmware."""
    reason = _text(data.get("reason"))
    text = f"Adapter restarted unexpectedly: {reason}" if reason else "Adapter restarted unexpectedly"
    if missed := data.get("missed"):
        text = f"{text} (and {missed} earlier restarts Home Assistant did not see)"
    return text


DESCRIBERS: dict[str, Callable[[dict[str, Any]], str | None]] = {
    EVENT_ADAPTER_RESTARTED: describe_adapter_restarted,
    EVENT_FIRMWARE_CHANGED: describe_firmware_changed,
    EVENT_RECIPE_CLEARED: describe_recipe_cleared,
    EVENT_FIRMWARE_VERIFIED: describe_firmware_verified,
    EVENT_FIRMWARE_ROLLED_BACK: describe_firmware_rolled_back,
    EVENT_SLOT_SWAP_REFUSED: describe_slot_swap_refused,
}


def describe_event(event_type: str, data: dict[str, Any]) -> str | None:
    """Sentence for one of our firmware bus events (None when the event is not described)."""
    describer = DESCRIBERS.get(event_type)
    return describer(data) if describer else None
