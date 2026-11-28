"""Per-node HVAC connection recipe engine (RecipeState FSM).

Applies a published (or custom) recipe through the firmware's `apply_hvac_recipe`
service, then checks that the board confirms it and that the AC still answers.
A silent AC never auto-reverts: the result is `ac_response = "none"` and the user
decides (revert / keep). Isolated from OTA and maintenance actions.
"""

from __future__ import annotations

import asyncio
import logging
import time
from typing import TYPE_CHECKING, Any

from homeassistant.core import HomeAssistant

from ..const import (
    AC_RESPONSE_TIMEOUT_SEC,
    ESPHOME_DOMAIN,
    RECIPE_POLL_SEC,
    RECIPE_SETTLE_SEC,
    SERVICE_SUFFIX_APPLY_HVAC_RECIPE,
    SERVICE_SUFFIX_RESET_HVAC_CONFIG,
)
from ..failures import FailureCode, ProcessKind
from ..net.github.models import UartProfile
from .hvac_recipes import (
    CUSTOM_RECIPE_ID,
    ActiveRecipe,
    RecipeCap,
    RecipeState,
    build_apply_payload,
    is_recipe_confirmed,
    parse_active_recipe,
    recipe_block,
    resolve_caps,
    serialize_recipe,
    suggest_recipes,
    validate_custom_overlay,
)
from .node_health import BusLink, resolve_bus_link
from .telemetry_pipeline import TelemetrySubpath

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)

BUSY_STATES = frozenset({RecipeState.APPLYING, RecipeState.AWAITING_AC})


class RecipeError(Exception):
    """User-facing reason a recipe request was rejected."""


class NodeRecipeEngine:
    """Owns RecipeState for one node."""

    def __init__(self, hass: HomeAssistant, node: OpenHVACNodeController) -> None:
        self.hass = hass
        self.node = node
        self._state = RecipeState.IDLE
        self._lock = asyncio.Lock()
        self.ac_response: str | None = None  # "ok" | "none"
        self.target_id: str | None = None  # None = brand default
        self._previous: ActiveRecipe | None = None

    # ------------------------------------------------------------------ state

    @property
    def state(self) -> RecipeState:
        return self._state

    @property
    def in_progress(self) -> bool:
        return self._state in BUSY_STATES

    @property
    def caps(self) -> RecipeCap:
        return resolve_caps(self.node.advanced_telemetry)

    @property
    def active(self) -> ActiveRecipe | None:
        return parse_active_recipe(self.node.advanced_telemetry)

    @property
    def can_revert(self) -> bool:
        return self._previous is not None and self._state in (RecipeState.COMPLETED, RecipeState.FAILED)

    def _brand_data(self) -> Any:
        catalog = self.node.catalog
        brands = getattr(catalog, "brands", None) or {}
        return brands.get((self.node.brand or "").lower())

    def _set_state(self, state: RecipeState) -> None:
        self._state = state
        self.node.async_notify_listeners()
        hub = getattr(self.node, "hub", None)
        if hub:
            hub.async_dispatch("node_updated", {"node": self.node.to_dict()})

    def as_dict(self) -> dict[str, Any]:
        caps = self.caps
        active = self.active
        brand = self._brand_data()
        recipes = []
        for r in getattr(brand, "recipes", ()) or ():
            entry = serialize_recipe(r)
            block = recipe_block(r.uart, caps)
            entry["blocked"] = block.value if block else None
            recipes.append(entry)
        return {
            "supported": bool(caps & RecipeCap.LAYERED),
            "format_supported": bool(caps & RecipeCap.UART_FORMAT),
            "active": active.as_dict() if active else None,
            "recipes": recipes,
            "suggested": suggest_recipes(brand, self.node.indoor_model),
            "state": self._state.value,
            "target_id": self.target_id,
            "ac_response": self.ac_response,
            "can_revert": self.can_revert,
        }

    # ---------------------------------------------------------------- actions

    def _guard(self, overlay: UartProfile | None) -> None:
        if not self.node.evaluate_is_online():
            raise RecipeError("The adapter is offline")
        if self.node.ota_in_progress or self.node.action_in_progress or self.in_progress:
            raise RecipeError("The adapter is busy")
        caps = self.caps
        if overlay is None:
            if not caps & RecipeCap.LAYERED:
                raise RecipeError("This firmware does not support connection recipes yet")
            return
        block = recipe_block(overlay, caps)
        if block is not None:
            raise RecipeError(
                "This firmware does not support connection recipes yet"
                if block.value == "needs_firmware"
                else "This firmware cannot change the baud rate or data format yet"
            )

    def _plan_apply(
        self, recipe_id: str | None, custom: dict[str, Any] | None
    ) -> tuple[str | None, UartProfile | None, bool]:
        if (recipe_id is None) == (custom is None):
            raise RecipeError("Choose a recipe or custom settings")
        if custom is not None:
            try:
                overlay = validate_custom_overlay(custom)
            except ValueError as err:
                raise RecipeError(str(err)) from err
            target_id = CUSTOM_RECIPE_ID
        else:
            brand = self._brand_data()
            recipe = brand.find_recipe(recipe_id) if brand else None
            if recipe is None:
                raise RecipeError(f"Recipe '{recipe_id}' is not published for this AC brand")
            overlay, target_id = recipe.uart, recipe.id
        self._guard(overlay)
        return target_id, overlay, True

    def _plan_default(self) -> tuple[str | None, UartProfile | None, bool]:
        self._guard(None)
        return None, None, True

    def _plan_revert(self) -> tuple[str | None, UartProfile | None, bool]:
        previous = self._previous
        if previous is None or not self.can_revert:
            raise RecipeError("Nothing to go back to")
        if previous.is_default:
            self._guard(None)
            return None, None, False
        overlay = previous.overlay()
        self._guard(overlay)
        return previous.id or CUSTOM_RECIPE_ID, overlay, False

    # Awaitable variants (run to completion) ---------------------------------

    async def async_apply(self, recipe_id: str | None = None, custom: dict[str, Any] | None = None) -> bool:
        """Apply a published recipe (`recipe_id`) or a custom overlay (`custom`)."""
        return await self._async_run(*self._plan_apply(recipe_id, custom))

    async def async_use_brand_default(self) -> bool:
        """Drop any saved recipe; the board returns to its compiled UART profile."""
        return await self._async_run(*self._plan_default())

    async def async_revert(self) -> bool:
        """Go back to what the board ran before the last apply."""
        return await self._async_run(*self._plan_revert())

    # Fire-and-forget variants for the panel (validate now, progress via node_updated)

    def start_apply(self, recipe_id: str | None = None, custom: dict[str, Any] | None = None) -> None:
        self._start(self._plan_apply(recipe_id, custom))

    def start_use_brand_default(self) -> None:
        self._start(self._plan_default())

    def start_revert(self) -> None:
        self._start(self._plan_revert())

    def _start(self, plan: tuple[str | None, UartProfile | None, bool]) -> None:
        if self._lock.locked():
            raise RecipeError("The adapter is busy")
        # Enter APPLYING synchronously so a second request is rejected immediately.
        self._state = RecipeState.APPLYING
        self.hass.async_create_task(self._async_run(*plan))

    # --------------------------------------------------------------- internals

    async def _async_call(self, suffix: str, data: dict[str, Any] | None = None) -> None:
        rpc = getattr(getattr(self.node, "telemetry", None), "rpc", None)
        service = rpc.resolve_esphome_service_name(suffix) if rpc else None
        if not service:
            raise RecipeError("The adapter does not expose the recipe service")
        await self.hass.services.async_call(ESPHOME_DOMAIN, service, data or {}, blocking=True)

    async def _async_run(
        self, target_id: str | None, overlay: UartProfile | None, remember_previous: bool = True
    ) -> bool:
        if self._lock.locked():
            raise RecipeError("The adapter is busy")
        async with self._lock:
            # A revert consumes the snapshot; a normal apply records what it replaces.
            self._previous = self.active if remember_previous else None
            self.target_id = target_id
            self.ac_response = None
            self.node.failures.clear(ProcessKind.RECIPE)
            self._set_state(RecipeState.APPLYING)
            try:
                if target_id is None:
                    await self._async_call(SERVICE_SUFFIX_RESET_HVAC_CONFIG)
                else:
                    await self._async_call(
                        SERVICE_SUFFIX_APPLY_HVAC_RECIPE, build_apply_payload(target_id, overlay or UartProfile())
                    )
                self._set_state(RecipeState.AWAITING_AC)
                confirmed, link_ok = await self._async_await_verdict(target_id, overlay)
            except RecipeError as err:
                self._fail(FailureCode.NOT_AVAILABLE, str(err))
                return False
            except Exception as err:  # noqa: BLE001 - surfaced to the user, never raised into HA
                self._fail(FailureCode.BOARD_REJECTED, str(err))
                return False

            if not confirmed:
                self._fail(FailureCode.VERIFICATION_FAILED)
                return False
            self.ac_response = "ok" if link_ok else "none"
            self._set_state(RecipeState.COMPLETED)
            return True

    def _fail(self, code: FailureCode, detail: str | None = None) -> None:
        """Record the failure (typed, see `failures.py`), then enter FAILED."""
        self.node.failures.report(
            ProcessKind.RECIPE, code, stage=self._state.value, detail=detail
        )
        self._set_state(RecipeState.FAILED)

    async def _async_fetch_bus(self) -> dict[str, Any]:
        telemetry = getattr(self.node, "_telemetry", None)
        if telemetry is not None:
            try:
                await telemetry.async_request_advanced_telemetry(subpath=TelemetrySubpath.BUS, force=True)
            except Exception as err:  # noqa: BLE001 - a missed poll is retried
                _LOGGER.debug("Bus telemetry poll failed on %s: %s", self.node.host, err)
        return self.node.advanced_telemetry or {}

    async def _async_await_verdict(
        self, target_id: str | None, overlay: UartProfile | None
    ) -> tuple[bool, bool]:
        """Return (board confirmed the recipe, AC answers). Never trusts pre-apply readings."""
        start = time.monotonic()
        confirmed = False
        link = BusLink.UNKNOWN
        while time.monotonic() - start < AC_RESPONSE_TIMEOUT_SEC:
            await asyncio.sleep(RECIPE_POLL_SEC)
            data = await self._async_fetch_bus()
            confirmed = confirmed or is_recipe_confirmed(data, target_id, overlay)
            if not confirmed:
                continue
            link = resolve_bus_link(data)
            settled = time.monotonic() - start >= RECIPE_SETTLE_SEC
            if settled and link == BusLink.OK:
                return True, True
            if link == BusLink.SILENT and time.monotonic() - start >= 2 * RECIPE_SETTLE_SEC:
                return True, False
        return confirmed, confirmed and link == BusLink.OK
