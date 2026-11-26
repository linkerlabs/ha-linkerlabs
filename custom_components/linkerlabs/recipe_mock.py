"""DEV-ONLY: simulate HVAC connection recipes in a real Home Assistant.

Self-contained and removable: delete this file and the single marked line in `__init__.py`.
No production module imports or knows about this file.

Opt-in: put `linkerlabs_recipe_mock.json` in the HA config folder and restart HA.
Without that file this module does nothing. While it is active:
* the listed brands get the mock `uart` / `recipes` merged into the channels.json catalog;
* every adapter behaves as if its firmware supported recipes; the active recipe is held in
  memory. NOTHING is sent to the adapter (no ESPHome service calls);
* a persistent notification and a log warning say the simulation is on.

File format:
{
  "caps": 1,                 // 1 = LAYERED, 3 = LAYERED + UART_FORMAT
  "ac_response": "ok",       // verdict after apply: "ok" | "none" | "real" (use the adapter's real bus status)
  "brands": {
    "mitsubishi": {
      "uart": {"baud": 2400, "parity": "even", "stop_bits": 1, "inv_rx": false, "inv_tx": false},
      "recipes": [
        {"id": "MSZ-AP25VGK", "name": "Mock MSZ-AP", "models": ["MSZ-AP*"], "uart": {"inv_rx": true},
         "mock_ac_response": "none"}
      ]
    }
  }
}
"""

from __future__ import annotations

import asyncio
from dataclasses import dataclass, field, replace
import json
import logging
from typing import Any

from homeassistant.core import HomeAssistant

from .const import SERVICE_SUFFIX_RESET_HVAC_CONFIG
from .core.hvac_recipes import ActiveRecipe, RecipeCap, RecipeSource, overlay_fields
from .core.node_health import BusLink, resolve_bus_link
from .core.node_recipe import NodeRecipeEngine
from .net.github.models import (
    ChannelsCatalog,
    HvacRecipe,
    UartProfile,
    normalize_brand,
    parse_hvac_recipe,
    parse_uart_profile,
)
from .net.github_client import GitHubReleaseManager

_LOGGER = logging.getLogger(__name__)

MOCK_FILE = "linkerlabs_recipe_mock.json"
AC_RESPONSES = ("ok", "none", "real")
SIMULATED_APPLY_SEC = 3.0


@dataclass
class RecipeMock:
    caps: int = 1
    ac_response: str = "ok"
    brand_uart: dict[str, UartProfile] = field(default_factory=dict)
    brand_recipes: dict[str, tuple[HvacRecipe, ...]] = field(default_factory=dict)
    recipe_ac_response: dict[str, str] = field(default_factory=dict)

    def apply_to_catalog(self, catalog: ChannelsCatalog | None) -> ChannelsCatalog | None:
        if catalog is None:
            return None
        brands = dict(catalog.brands)
        for key, brand in catalog.brands.items():
            if key in self.brand_recipes or key in self.brand_uart:
                brands[key] = replace(
                    brand,
                    uart=self.brand_uart.get(key, brand.uart),
                    recipes=self.brand_recipes.get(key, brand.recipes),
                )
        return replace(catalog, brands=brands)


def parse_recipe_mock(data: Any) -> RecipeMock:
    if not isinstance(data, dict):
        raise ValueError("mock file must contain a JSON object")
    mock = RecipeMock(caps=int(data.get("caps", 1)), ac_response=str(data.get("ac_response", "ok")))
    if mock.ac_response not in AC_RESPONSES:
        raise ValueError(f"ac_response must be one of {AC_RESPONSES}")
    for raw_key, raw_brand in (data.get("brands") or {}).items():
        key = normalize_brand(raw_key)
        if not key or not isinstance(raw_brand, dict):
            continue
        uart = parse_uart_profile(raw_brand.get("uart"), strict_complete=True)
        if uart is not None:
            mock.brand_uart[key] = uart
        recipes: list[HvacRecipe] = []
        for raw in raw_brand.get("recipes") or []:
            recipe = parse_hvac_recipe(raw)
            if recipe is None:
                _LOGGER.warning("Recipe mock: skipping invalid recipe %s", raw)
                continue
            recipes.append(recipe)
            if isinstance(raw, dict) and raw.get("mock_ac_response") in AC_RESPONSES:
                mock.recipe_ac_response[recipe.id] = raw["mock_ac_response"]
        mock.brand_recipes[key] = tuple(recipes)
    return mock


_ORIGINALS: dict[tuple[type, str], Any] = {}


def _patch(cls: type, name: str, value: Any) -> None:
    _ORIGINALS.setdefault((cls, name), cls.__dict__[name])
    setattr(cls, name, value)


def uninstall() -> None:
    """Restore every patched attribute (used by tests)."""
    for (cls, name), original in _ORIGINALS.items():
        setattr(cls, name, original)
    _ORIGINALS.clear()
    if hasattr(NodeRecipeEngine, "_recipe_mock"):
        delattr(NodeRecipeEngine, "_recipe_mock")


def _install(mock: RecipeMock) -> None:
    """Patch the catalog fetch and the recipe engine's board I/O. Idempotent."""
    already = getattr(NodeRecipeEngine, "_recipe_mock", None) is not None
    NodeRecipeEngine._recipe_mock = mock  # type: ignore[attr-defined]
    if already:
        return

    # 1. Catalog: merge mock brands into whatever channels.json returned.
    real_get_channels = GitHubReleaseManager.async_get_channels

    async def _get_channels(self: GitHubReleaseManager, force_refresh: bool = False) -> Any:
        return NodeRecipeEngine._recipe_mock.apply_to_catalog(  # type: ignore[attr-defined]
            await real_get_channels(self, force_refresh=force_refresh)
        )

    _patch(GitHubReleaseManager, "async_get_channels", _get_channels)

    # 2. Engine: simulated capabilities and in-memory active recipe.
    def _base(engine: NodeRecipeEngine) -> UartProfile:
        brand = engine._brand_data()
        return getattr(brand, "uart", None) or UartProfile()

    def _active(engine: NodeRecipeEngine) -> ActiveRecipe:
        sim = engine.__dict__.get("_mock_active")
        if sim is None:
            sim = ActiveRecipe(id="", source=RecipeSource.COMPILED, overrides=frozenset(), uart=_base(engine))
        return sim

    async def _call(engine: NodeRecipeEngine, suffix: str, data: dict[str, Any] | None = None) -> None:
        base = _base(engine)
        if suffix == SERVICE_SUFFIX_RESET_HVAC_CONFIG or not data:
            engine.__dict__["_mock_active"] = None
            engine.__dict__["_mock_target"] = None
        else:
            recipe_id = str(data["recipe"])
            brand = engine._brand_data()
            published = brand.find_recipe(recipe_id) if brand else None
            overlay = published.uart if published else _overlay_from_payload(data)
            engine.__dict__["_mock_active"] = ActiveRecipe(
                id=recipe_id,
                source=RecipeSource.NVS,
                overrides=overlay_fields(overlay),
                uart=replace(base, **overlay.as_dict()),
            )
            engine.__dict__["_mock_target"] = recipe_id
        _LOGGER.info("Recipe mock: simulated %s on %s (nothing sent)", suffix, engine.node.host)

    async def _verdict(engine: NodeRecipeEngine, target_id: str | None, overlay: Any) -> tuple[bool, bool]:
        await asyncio.sleep(SIMULATED_APPLY_SEC)
        verdict = NodeRecipeEngine._recipe_mock.recipe_ac_response.get(  # type: ignore[attr-defined]
            target_id or "", NodeRecipeEngine._recipe_mock.ac_response  # type: ignore[attr-defined]
        )
        if verdict == "real":
            return True, resolve_bus_link(engine.node.advanced_telemetry) == BusLink.OK
        return True, verdict == "ok"

    _patch(
        NodeRecipeEngine,
        "caps",
        property(lambda self: RecipeCap(NodeRecipeEngine._recipe_mock.caps & 3)),  # type: ignore[attr-defined]
    )
    _patch(NodeRecipeEngine, "active", property(_active))
    _patch(NodeRecipeEngine, "_async_call", _call)
    _patch(NodeRecipeEngine, "_async_await_verdict", _verdict)


def _overlay_from_payload(data: dict[str, Any]) -> UartProfile:
    """Rebuild a custom overlay from an apply_hvac_recipe payload (HA bit layout)."""
    mask = int(data.get("overrides", 0))
    parity = ("none", "even", "odd")
    return UartProfile(
        baud=data["baud"] if mask & 1 else None,
        parity=parity[data["parity"]] if mask & 2 else None,
        stop_bits=data["stop_bits"] if mask & 4 else None,
        inv_rx=bool(data["inv_rx"]) if mask & 8 else None,
        inv_tx=bool(data["inv_tx"]) if mask & 16 else None,
    )


async def async_setup_recipe_mock(hass: HomeAssistant) -> None:
    """Activate the simulation if the mock file exists. Never raises into HA setup."""
    path = hass.config.path(MOCK_FILE)

    def _read() -> Any:
        try:
            with open(path, encoding="utf-8") as fh:
                return json.load(fh)
        except FileNotFoundError:
            return None

    try:
        data = await hass.async_add_executor_job(_read)
        if data is None:
            return
        mock = parse_recipe_mock(data)
    except Exception as err:  # noqa: BLE001 - a broken dev file must never break the integration
        _LOGGER.error("Recipe mock %s ignored: %s", path, err)
        return

    _install(mock)
    _LOGGER.warning(
        "HVAC recipe SIMULATION active (%s). Nothing is sent to adapters. Delete the file and restart to disable.",
        path,
    )
    try:
        from homeassistant.components import persistent_notification

        persistent_notification.async_create(
            hass,
            f"Connection recipes are simulated from `{MOCK_FILE}`. Nothing is sent to the adapters. "
            "Delete the file and restart Home Assistant to turn this off.",
            title="OpenHVAC: recipe simulation active",
            notification_id="linkerlabs_recipe_mock",
        )
    except Exception:  # noqa: BLE001
        pass
