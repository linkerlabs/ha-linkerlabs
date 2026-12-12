"""Data models, normalization utilities, and SemVer sorting for OpenHVAC releases."""

from __future__ import annotations

import re
from dataclasses import dataclass
from pathlib import Path
from typing import Any


def normalize_brand(raw_brand: str | None) -> str | None:
    """Normalize any raw brand slug, project name, or label to canonical key.

    Examples:
        'linkerlabs.openhvac-mitsubishi' -> 'mitsubishi'
        'openhvac-hisense' -> 'hisense'
        'Daikin (S21)' -> 'daikin'
        'openhvac-hisense_druidblack' -> 'hisense_druidblack'
        'Carrier' -> 'carrier'
    """
    if not raw_brand:
        return None
    s = raw_brand.lower().strip()
    if "." in s:
        s = s.split(".")[-1]
    if s.startswith("openhvac-"):
        s = s.replace("openhvac-", "")
    if "(" in s:
        s = s.split("(")[0].strip()
    return s.strip() or None


def normalize_version(raw_version: str | None) -> str | None:
    """Normalize version string by stripping display decorations and whitespace.

    Examples:
        'v1.0.0 (Hisense)' -> 'v1.0.0'
        '1.0.0' -> 'v1.0.0'
        'v1.0.1' -> 'v1.0.1'
        'mitsubishi/v0.1.0-alpha.1' -> 'v0.1.0-alpha.1'
    """
    if not raw_version:
        return None
    v = raw_version.split("(")[0].strip()
    if "/" in v:
        v = v.split("/")[-1].strip()
    if not v.startswith("v") and v and v[0].isdigit():
        v = f"v{v}"
    return v or None


def parse_release_tag(tag: str) -> dict[str, Any]:
    """Parse tag into brand, clean SemVer version, prerelease flag, and scope.

    Examples:
        'mitsubishi/v0.1.0-alpha.1' -> brand='mitsubishi', version='v0.1.0-alpha.1', is_prerelease=True, stage='alpha', scope='brand'
        'daikin-v1.0.2' -> brand='daikin', version='v1.0.2', is_prerelease=False, stage=None, scope='brand'
        'v1.0.1' -> brand=None, version='v1.0.1', is_prerelease=False, stage=None, scope='global'
        'v0.1.0-beta.2' -> brand=None, version='v0.1.0-beta.2', is_prerelease=True, stage='beta', scope='global'
    """
    clean_tag = tag.strip()
    m_brand = re.match(r"^([a-zA-Z0-9_]+)[/-]v?(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)$", clean_tag)
    if m_brand:
        brand = normalize_brand(m_brand.group(1))
        ver = "v" + m_brand.group(2).lstrip("v")
        is_pre = "-" in ver
        stage = None
        if is_pre:
            pre_part = ver.split("-", 1)[1]
            m_stage = re.match(r"^([a-zA-Z]+)", pre_part)
            stage = m_stage.group(1).lower() if m_stage else "pre"
        return {
            "tag": clean_tag,
            "brand": brand,
            "clean_version": ver,
            "is_prerelease": is_pre,
            "prerelease_stage": stage,
            "scope": "brand",
        }

    m_global = re.match(r"^v?(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)$", clean_tag)
    if m_global:
        ver = "v" + m_global.group(1).lstrip("v")
        is_pre = "-" in ver
        stage = None
        if is_pre:
            pre_part = ver.split("-", 1)[1]
            m_stage = re.match(r"^([a-zA-Z]+)", pre_part)
            stage = m_stage.group(1).lower() if m_stage else "pre"
        return {
            "tag": clean_tag,
            "brand": None,
            "clean_version": ver,
            "is_prerelease": is_pre,
            "prerelease_stage": stage,
            "scope": "global",
        }

    return {
        "tag": clean_tag,
        "brand": None,
        "clean_version": clean_tag,
        "is_prerelease": "-" in clean_tag,
        "prerelease_stage": None,
        "scope": "unknown",
    }


def semver_sort_key(version_str: str) -> tuple[int, int, int, int, str]:
    """Parse SemVer into a sortable tuple: major, minor, patch, is_stable, prerelease_suffix.

    In Semantic Versioning:
        1.0.1 > 1.0.1-rc.1 > 1.0.0 > 0.1.0-alpha.1
    """
    clean = version_str.strip().lstrip("v")
    if "/" in clean:
        clean = clean.split("/")[-1].lstrip("v")
    if "(" in clean:
        clean = clean.split("(")[0].strip().lstrip("v")
    m = re.match(r"^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$", clean)
    if not m:
        return (0, 0, 0, 0, "")
    major, minor, patch = int(m.group(1)), int(m.group(2)), int(m.group(3))
    prerelease = m.group(4)
    # In SemVer, stable version (no prerelease) is higher than prerelease with identical major.minor.patch
    has_pre = 0 if prerelease else 1
    pre_str = prerelease or ""
    return (major, minor, patch, has_pre, pre_str)


@dataclass(frozen=True)
class ReleaseDescriptor:
    """Structured release item with brand scope and stability metadata."""

    tag: str
    clean_version: str
    brand: str | None
    is_prerelease: bool
    prerelease_stage: str | None
    scope: str  # "brand" or "global"
    name: str
    body: str
    published_at: str | None
    assets: list[str]


@dataclass(frozen=True)
class BrandDescriptor:
    """Dynamic brand metadata extracted from release manifest."""

    key: str
    display_name: str
    protocol_port: str
    filename: str
    sha256: str
    size_bytes: int = 0

    @property
    def label(self) -> str:
        """Formatted display label including communication port."""
        if (
            self.protocol_port
            and self.protocol_port.upper() not in ("UART", "UNKNOWN")
            and f"({self.protocol_port})" not in self.display_name
        ):
            return f"{self.display_name} ({self.protocol_port})"
        return self.display_name


@dataclass
class ResolvedFirmware:
    """Resolved firmware binary metadata and local path."""

    brand: str
    version: str
    filename: str
    sha256: str
    path: Path


@dataclass(frozen=True)
class ChannelRelease:
    """A specific firmware release entry inside channels.json."""

    version: str
    channel: str  # "stable" | "prerelease"
    tag: str
    release_url: str
    ota_url: str
    sha256: str
    size_bytes: int
    published_at: str | None = None
    # Short user-facing notes, one point per line (not the commit list of the GitHub release).
    notes: str = ""


# ---------------------------------------------------------------------------
# HVAC connection recipes (channels.json `brands.<brand>.uart` / `.recipes`)
# ---------------------------------------------------------------------------

# Firmware NVS record stores the recipe id in a 20-byte, NUL-terminated field.
MAX_RECIPE_ID_LEN = 19
# Mirrors firmware `is_valid_hvac_baud()`.
VALID_HVAC_BAUDS = frozenset({1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200})
PARITY_VALUES = ("none", "even", "odd")
_RECIPE_ID_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._+-]*$")


@dataclass(frozen=True)
class UartProfile:
    """UART settings. In a recipe every field is optional: only set fields override the brand."""

    baud: int | None = None
    parity: str | None = None  # "none" | "even" | "odd"
    stop_bits: int | None = None  # 1 | 2
    inv_rx: bool | None = None
    inv_tx: bool | None = None

    def as_dict(self) -> dict[str, Any]:
        """Only the fields that are set."""
        return {k: v for k, v in self.__dict__.items() if v is not None}


@dataclass(frozen=True)
class HvacRecipe:
    """A model-specific override of a brand's UART profile (data/recipes/<brand>/<id>.yaml)."""

    id: str
    name: str
    models: tuple[str, ...]
    uart: UartProfile
    notes: str = ""
    verified: bool = False


def parse_uart_profile(data: Any, *, strict_complete: bool = False) -> UartProfile | None:
    """Parse and validate a UART profile. Returns None if any present value is invalid."""
    if not isinstance(data, dict):
        return None
    baud = data.get("baud", data.get("baud_rate"))
    parity = data.get("parity")
    stop_bits = data.get("stop_bits")
    inv_rx = data.get("inv_rx")
    inv_tx = data.get("inv_tx")

    if baud is not None:
        if isinstance(baud, bool) or not isinstance(baud, int) or baud not in VALID_HVAC_BAUDS:
            return None
    if parity is not None:
        parity = str(parity).lower()
        if parity not in PARITY_VALUES:
            return None
    if stop_bits is not None:
        if isinstance(stop_bits, bool) or stop_bits not in (1, 2):
            return None
    for flag in (inv_rx, inv_tx):
        if flag is not None and not isinstance(flag, bool):
            return None

    profile = UartProfile(baud=baud, parity=parity, stop_bits=stop_bits, inv_rx=inv_rx, inv_tx=inv_tx)
    if strict_complete and None in (profile.baud, profile.parity, profile.stop_bits):
        return None
    return profile


def parse_hvac_recipe(data: Any) -> HvacRecipe | None:
    """Parse one published recipe; invalid entries are dropped rather than guessed at."""
    if not isinstance(data, dict):
        return None
    recipe_id = str(data.get("id") or "").strip()
    if not recipe_id or len(recipe_id) > MAX_RECIPE_ID_LEN or not _RECIPE_ID_RE.match(recipe_id):
        return None
    uart = parse_uart_profile(data.get("uart"))
    if uart is None or not uart.as_dict():
        return None
    raw_models = data.get("models") or [recipe_id]
    if not isinstance(raw_models, list):
        return None
    models = tuple(str(m).strip() for m in raw_models if str(m).strip())
    return HvacRecipe(
        id=recipe_id,
        name=str(data.get("name") or recipe_id),
        models=models or (recipe_id,),
        uart=uart,
        notes=str(data.get("notes") or ""),
        verified=data.get("verified") is True,
    )


@dataclass(frozen=True)
class BrandChannelData:
    """Brand metadata and release tracks from channels.json."""

    brand: str
    brand_name: str
    display_name: str
    protocol_port: str
    stable: ChannelRelease | None
    prerelease: ChannelRelease | None
    history: list[ChannelRelease]
    # Compiled UART profile of the brand firmware (the base a recipe overrides).
    uart: UartProfile | None = None
    recipes: tuple[HvacRecipe, ...] = ()

    def find_recipe(self, recipe_id: str | None) -> HvacRecipe | None:
        """Look up a published recipe by id (case-sensitive, as stored on the board)."""
        if not recipe_id:
            return None
        return next((r for r in self.recipes if r.id == recipe_id), None)

    @property
    def label(self) -> str:
        """Formatted display label including communication port."""
        if (
            self.protocol_port
            and self.protocol_port.upper() not in ("UART", "UNKNOWN")
            and f"({self.protocol_port})" not in self.display_name
        ):
            return f"{self.display_name} ({self.protocol_port})"
        return self.display_name


@dataclass(frozen=True)
class ChannelsCatalog:
    """Root channels.json schema version 1 catalog."""

    schema_version: int
    generated_at: str
    brands: dict[str, BrandChannelData]


def parse_channel_release(data: dict[str, Any] | None) -> ChannelRelease | None:
    """Parse raw release dictionary into ChannelRelease."""
    if not isinstance(data, dict):
        return None
    version = data.get("version")
    if not version:
        return None
    return ChannelRelease(
        version=str(version),
        channel=str(data.get("channel", "stable")),
        tag=str(data.get("tag", "")),
        release_url=str(data.get("release_url", "")),
        ota_url=str(data.get("ota_url", "")),
        sha256=str(data.get("sha256", "")),
        size_bytes=int(data.get("size_bytes", 0)),
        published_at=data.get("published_at"),
        notes=str(data.get("notes") or ""),
    )


def parse_channels_catalog(data: dict[str, Any]) -> ChannelsCatalog:
    """Parse raw channels.json dictionary into strongly typed ChannelsCatalog."""
    schema_ver = int(data.get("schema_version", 1))
    generated_at = str(data.get("generated_at", ""))
    raw_brands = data.get("brands", {})
    brands_map: dict[str, BrandChannelData] = {}

    if isinstance(raw_brands, dict):
        for b_key, b_val in raw_brands.items():
            if not isinstance(b_val, dict):
                continue
            canonical_brand = normalize_brand(b_val.get("brand") or b_key)
            if not canonical_brand:
                continue
            stable_rel = parse_channel_release(b_val.get("stable"))
            pre_rel = parse_channel_release(b_val.get("prerelease"))
            history_list: list[ChannelRelease] = []
            for h_item in b_val.get("history", []):
                rel = parse_channel_release(h_item)
                if rel:
                    history_list.append(rel)

            if not history_list:
                for rel in (stable_rel, pre_rel):
                    if rel and rel not in history_list:
                        history_list.append(rel)

            recipes: list[HvacRecipe] = []
            seen_ids: set[str] = set()
            raw_recipes = b_val.get("recipes")
            for raw_recipe in raw_recipes if isinstance(raw_recipes, list) else []:
                recipe = parse_hvac_recipe(raw_recipe)
                if recipe and recipe.id not in seen_ids:
                    seen_ids.add(recipe.id)
                    recipes.append(recipe)

            brands_map[canonical_brand] = BrandChannelData(
                brand=canonical_brand,
                brand_name=str(b_val.get("brand_name", canonical_brand.title())),
                display_name=str(b_val.get("display_name", canonical_brand.title())),
                protocol_port=str(b_val.get("protocol_port", "UART")),
                stable=stable_rel,
                prerelease=pre_rel,
                history=history_list,
                uart=parse_uart_profile(b_val.get("uart"), strict_complete=True),
                recipes=tuple(recipes),
            )

    return ChannelsCatalog(
        schema_version=schema_ver,
        generated_at=generated_at,
        brands=brands_map,
    )
