"""Wire values of the event contract: every event value may arrive as a string ("17", "true")."""

from __future__ import annotations

from typing import Any


def as_int(value: Any) -> int | None:
    """Integer from an event value (ESPHome may deliver "17"); None when it is not one."""
    if isinstance(value, bool):
        return None
    try:
        return int(value)
    except (TypeError, ValueError):
        return None


def as_bool(value: Any) -> bool | None:
    """Boolean from an event value (`True`, "true", "1"); None when it is not one."""
    if isinstance(value, bool):
        return value
    text = str(value).strip().lower()
    if text in ("true", "1", "yes", "on"):
        return True
    if text in ("false", "0", "no", "off"):
        return False
    return None
