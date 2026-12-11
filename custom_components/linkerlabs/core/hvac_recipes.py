"""HVAC connection recipes: pure domain logic (no I/O).

A *recipe* is a model-specific, additive override of a brand firmware's compiled UART
profile (today: RX/TX line inversion; later baud and frame format). Recipes are published
from `openhvac-firmware/data/recipes/<brand>/<id>.yaml` into `channels.json`.

Firmware contract (see docs/hvac-recipes.md):
* static slice  `recipe_caps`  int  bit0 LAYERED (override mask honoured), bit1 UART_FORMAT
* bus slice     `recipe`       str  active recipe id ("" = brand default)
                `recipe_src`   str  "compiled" | "nvs"
                `recipe_ovr`   int  override mask, bits as `RecipeField`
                `uart_cfg`     int  effective flags: bit0 inv_rx, bit1 inv_tx, bit2-3 parity, bit4 2 stop bits
                `baud`         int  effective baud rate
* ESPHome service `apply_hvac_recipe(recipe, overrides, baud, parity, stop_bits, inv_rx, inv_tx)`
* ESPHome service `reset_hvac_config()` returns the board to its compiled profile (LAYERED firmware).
"""

from __future__ import annotations

import re
from dataclasses import dataclass
from enum import IntFlag, StrEnum
from fnmatch import fnmatchcase
from typing import Any

from ..net.github.models import (
    PARITY_VALUES,
    BrandChannelData,
    HvacRecipe,
    UartProfile,
    parse_uart_profile,
)

CUSTOM_RECIPE_ID = "custom"


class RecipeCap(IntFlag):
    """Firmware recipe capabilities (`recipe_caps`)."""

    NONE = 0
    LAYERED = 1  # apply_hvac_recipe + override mask + recipe telemetry
    UART_FORMAT = 2  # baud / parity / stop-bit overrides survive driver UART re-inits


class RecipeField(StrEnum):
    """Overridable UART fields. Order defines the `recipe_ovr` / `overrides` bit index."""

    BAUD = "baud"
    PARITY = "parity"
    STOP_BITS = "stop_bits"
    INV_RX = "inv_rx"
    INV_TX = "inv_tx"


FIELD_BIT: dict[RecipeField, int] = {f: 1 << i for i, f in enumerate(RecipeField)}
FORMAT_FIELDS = frozenset({RecipeField.BAUD, RecipeField.PARITY, RecipeField.STOP_BITS})


class RecipeSource(StrEnum):
    """Where the board's active UART profile comes from."""

    COMPILED = "compiled"
    NVS = "nvs"


class RecipeBlock(StrEnum):
    """Why a recipe cannot be applied to a given board."""

    NEEDS_FIRMWARE = "needs_firmware"  # board lacks LAYERED
    NEEDS_FORMAT_SUPPORT = "needs_format_support"  # overrides baud/format, board lacks UART_FORMAT


class RecipeState(StrEnum):
    """Recipe apply FSM (core/node_recipe.py)."""

    IDLE = "idle"
    APPLYING = "applying"
    AWAITING_AC = "awaiting_ac"
    COMPLETED = "completed"
    FAILED = "failed"


@dataclass(frozen=True)
class ActiveRecipe:
    """What the board reports it is running."""

    id: str
    source: RecipeSource
    overrides: frozenset[RecipeField]
    uart: UartProfile

    @property
    def is_default(self) -> bool:
        return self.source == RecipeSource.COMPILED or not self.overrides

    def overlay(self) -> UartProfile:
        """Only the overridden values (what must be re-sent to restore this recipe)."""
        return UartProfile(**{f.value: getattr(self.uart, f.value) for f in self.overrides})

    def as_dict(self) -> dict[str, Any]:
        return {
            "id": self.id or None,
            "source": self.source.value,
            "overrides": [f.value for f in RecipeField if f in self.overrides],
            "uart": self.uart.as_dict(),
        }


# ---------------------------------------------------------------------------
# Telemetry decoding
# ---------------------------------------------------------------------------


def _as_int(value: Any) -> int | None:
    if isinstance(value, bool):
        return None
    if isinstance(value, int):
        return value
    if isinstance(value, str) and value.strip().lstrip("-").isdigit():
        return int(value.strip())
    return None


def resolve_caps(telemetry: dict[str, Any] | None) -> RecipeCap:
    """Recipe capabilities reported by firmware. Missing key = legacy firmware = none."""
    raw = _as_int((telemetry or {}).get("recipe_caps"))
    if raw is None or raw < 0:
        return RecipeCap.NONE
    return RecipeCap(raw & (RecipeCap.LAYERED | RecipeCap.UART_FORMAT))


def decode_overrides(mask: int) -> frozenset[RecipeField]:
    return frozenset(f for f, bit in FIELD_BIT.items() if mask & bit)


def encode_overrides(fields: frozenset[RecipeField] | set[RecipeField]) -> int:
    mask = 0
    for f in fields:
        mask |= FIELD_BIT[f]
    return mask


def decode_uart_cfg(flags: int, baud: int | None) -> UartProfile:
    """Decode the firmware's packed effective UART flags (same layout as the NVS record)."""
    parity_code = (flags >> 2) & 0x03
    return UartProfile(
        baud=baud,
        parity=PARITY_VALUES[parity_code] if parity_code < len(PARITY_VALUES) else None,
        stop_bits=2 if flags & (1 << 4) else 1,
        inv_rx=bool(flags & 1),
        inv_tx=bool(flags & 2),
    )


def parse_active_recipe(telemetry: dict[str, Any] | None) -> ActiveRecipe | None:
    """Decode the active recipe from LAYERED firmware telemetry; None when not reported."""
    t = telemetry or {}
    src_raw = str(t.get("recipe_src") or "").lower()
    flags = _as_int(t.get("uart_cfg"))
    if src_raw not in (RecipeSource.COMPILED, RecipeSource.NVS) or flags is None:
        return None
    mask = _as_int(t.get("recipe_ovr")) or 0
    source = RecipeSource(src_raw)
    return ActiveRecipe(
        id=str(t.get("recipe") or "") if source == RecipeSource.NVS else "",
        source=source,
        overrides=decode_overrides(mask) if source == RecipeSource.NVS else frozenset(),
        uart=decode_uart_cfg(flags, _as_int(t.get("baud"))),
    )


# ---------------------------------------------------------------------------
# Applicability, suggestions and payloads
# ---------------------------------------------------------------------------


def overlay_fields(overlay: UartProfile) -> frozenset[RecipeField]:
    return frozenset(RecipeField(k) for k in overlay.as_dict())


def required_caps(overlay: UartProfile) -> RecipeCap:
    caps = RecipeCap.LAYERED
    if overlay_fields(overlay) & FORMAT_FIELDS:
        caps |= RecipeCap.UART_FORMAT
    return caps


def recipe_block(overlay: UartProfile, caps: RecipeCap) -> RecipeBlock | None:
    """Return why this overlay cannot be applied on a board with `caps`, or None if it can."""
    if not caps & RecipeCap.LAYERED:
        return RecipeBlock.NEEDS_FIRMWARE
    if required_caps(overlay) & RecipeCap.UART_FORMAT and not caps & RecipeCap.UART_FORMAT:
        return RecipeBlock.NEEDS_FORMAT_SUPPORT
    return None


_MODEL_NOISE = re.compile(r"[\s\-_/.]")


def normalize_model(model: str | None) -> str:
    """Model numbers are compared case-insensitively, ignoring spaces and separators."""
    return _MODEL_NOISE.sub("", (model or "").upper())


def recipe_matches_model(recipe: HvacRecipe, model: str | None) -> bool:
    """True if `model` is one of the recipe's models (`*` / `?` wildcards allowed)."""
    target = normalize_model(model)
    if not target:
        return False
    for pattern in recipe.models:
        norm = _MODEL_NOISE.sub("", pattern.upper())
        if norm and fnmatchcase(target, norm):
            return True
    return False


def suggest_recipes(brand: BrandChannelData | None, indoor_model: str | None) -> list[str]:
    """Ids of published recipes whose models match the user's indoor unit model."""
    if brand is None:
        return []
    return [r.id for r in brand.recipes if recipe_matches_model(r, indoor_model)]


def validate_custom_overlay(raw: Any) -> UartProfile:
    """Validate a user-built overlay from the panel. Raises ValueError."""
    if not isinstance(raw, dict):
        raise ValueError("Custom settings must be an object")
    unknown = set(raw) - {f.value for f in RecipeField}
    if unknown:
        raise ValueError(f"Unknown recipe fields: {', '.join(sorted(unknown))}")
    profile = parse_uart_profile({k: v for k, v in raw.items() if v is not None})
    if profile is None:
        raise ValueError("Invalid UART value")
    if not profile.as_dict():
        raise ValueError("Custom settings must override at least one field")
    return profile


def build_apply_payload(recipe_id: str, overlay: UartProfile) -> dict[str, Any]:
    """Service data for firmware `apply_hvac_recipe`. Non-overridden fields are sent as 0/false."""
    if not recipe_id or len(recipe_id) > 19:
        raise ValueError("Recipe id must be 1-19 characters")
    fields = overlay_fields(overlay)
    return {
        "recipe": recipe_id,
        "overrides": encode_overrides(fields),
        "baud": overlay.baud or 0,
        "parity": PARITY_VALUES.index(overlay.parity) if overlay.parity else 0,
        "stop_bits": overlay.stop_bits or 0,
        "inv_rx": bool(overlay.inv_rx),
        "inv_tx": bool(overlay.inv_tx),
    }


def is_recipe_confirmed(
    telemetry: dict[str, Any] | None, recipe_id: str | None, overlay: UartProfile | None
) -> bool:
    """True once the board reports the requested recipe (None = brand default) as active."""
    active = parse_active_recipe(telemetry)
    if active is None:
        return False
    if recipe_id is None:
        return active.is_default
    if active.source != RecipeSource.NVS or active.id != recipe_id:
        return False
    return overlay is None or active.overrides == overlay_fields(overlay)


def serialize_recipe(recipe: HvacRecipe) -> dict[str, Any]:
    """Catalog shape of one recipe for the panel."""
    return {
        "id": recipe.id,
        "name": recipe.name,
        "models": list(recipe.models),
        "uart": recipe.uart.as_dict(),
        "notes": recipe.notes,
        "verified": recipe.verified,
        "requires_format_support": bool(required_caps(recipe.uart) & RecipeCap.UART_FORMAT),
    }
