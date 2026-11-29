"""HVAC connection recipes: catalog parsing, telemetry contract, payloads and RecipeState FSM."""

from __future__ import annotations

from types import SimpleNamespace
from typing import Any
from unittest.mock import AsyncMock, MagicMock, patch

import pytest

from custom_components.linkerlabs.core import node_recipe as node_recipe_mod
from custom_components.linkerlabs.core.hvac_recipes import (
    RecipeBlock,
    RecipeCap,
    RecipeField,
    RecipeSource,
    RecipeState,
    build_apply_payload,
    is_recipe_confirmed,
    parse_active_recipe,
    recipe_block,
    resolve_caps,
    suggest_recipes,
    validate_custom_overlay,
)
from custom_components.linkerlabs.core.node_health import serialize_catalog
from custom_components.linkerlabs.core.node_recipe import NodeRecipeEngine, RecipeError
from custom_components.linkerlabs.failures import FailureCode, ProcessFailures, ProcessKind
from custom_components.linkerlabs.net.github.models import UartProfile, parse_channels_catalog

HISENSE_RAW: dict[str, Any] = {
    "schema_version": 1,
    "brands": {
        "hisense": {
            "brand": "hisense",
            "brand_name": "Hisense",
            "display_name": "Hisense",
            "protocol_port": "CN3",
            "stable": {"version": "1.0.0", "channel": "stable", "tag": "hisense/v1.0.0"},
            "prerelease": None,
            "history": [],
            "uart": {"baud": 9600, "parity": "none", "stop_bits": 1, "inv_rx": False, "inv_tx": False},
            "recipes": [
                {
                    "id": "AS-12UW4RYDTV02",
                    "name": "Hisense AS-12UW4RYDTV02",
                    "models": ["AS-12UW4RYDTV02", "AS-09UW4*"],
                    "uart": {"inv_rx": True, "inv_tx": True},
                    "verified": True,
                },
                {"id": "FAST-FORMAT", "uart": {"baud": 19200}},
                {"id": "THIS-ID-IS-WAY-TOO-LONG-FOR-NVS", "uart": {"inv_rx": True}},
                {"id": "EMPTY", "uart": {}},
                {"id": "BADBAUD", "uart": {"baud": 1234}},
                {"id": "AS-12UW4RYDTV02", "uart": {"inv_rx": False}},
            ],
        }
    },
}


def _catalog():
    return parse_channels_catalog(HISENSE_RAW)


# --------------------------------------------------------------------- catalog


def test_catalog_parses_valid_recipes_and_drops_invalid_ones() -> None:
    brand = _catalog().brands["hisense"]
    assert [r.id for r in brand.recipes] == ["AS-12UW4RYDTV02", "FAST-FORMAT"]
    assert brand.uart == UartProfile(baud=9600, parity="none", stop_bits=1, inv_rx=False, inv_tx=False)
    first = brand.recipes[0]
    assert first.uart.as_dict() == {"inv_rx": True, "inv_tx": True}
    assert first.verified is True
    # Missing models default to the id.
    assert brand.recipes[1].models == ("FAST-FORMAT",)


def test_catalog_without_recipe_fields_is_backward_compatible() -> None:
    raw = {"brands": {"daikin": {"brand": "daikin", "stable": {"version": "1.0.0"}}}}
    brand = parse_channels_catalog(raw).brands["daikin"]
    assert brand.uart is None
    assert brand.recipes == ()


def test_malformed_recipe_shapes_never_break_the_catalog() -> None:
    """A bad entry from the firmware repo must drop that entry only, never the brand or other brands."""
    good = {"id": "GOOD", "uart": {"inv_rx": True}}
    junk = [
        None,
        "AS-12",
        42,
        ["list"],
        {},
        {"id": None, "uart": {"inv_rx": True}},
        {"id": "bad id with spaces", "uart": {"inv_rx": True}},
        {"id": "NO-UART"},
        {"id": "UART-STR", "uart": "inverted"},
        {"id": "FLAG-STR", "uart": {"inv_rx": "yes"}},
        {"id": "PARITY", "uart": {"parity": "mark"}},
        {"id": "STOPS", "uart": {"stop_bits": 3}},
        {"id": "MODELS-STR", "uart": {"inv_rx": True}, "models": "AS-12*"},
    ]
    raw = {
        "brands": {
            "hisense": {"brand": "hisense", "stable": {"version": "1.0.0"}, "recipes": [*junk, good]},
            "daikin": {"brand": "daikin", "stable": {"version": "1.0.0"}, "recipes": "not-a-list"},
            "midea": {"brand": "midea", "stable": {"version": "1.0.0"}, "recipes": None},
        }
    }
    brands = parse_channels_catalog(raw).brands
    assert [r.id for r in brands["hisense"].recipes] == ["GOOD"]
    assert brands["daikin"].recipes == ()
    assert brands["midea"].recipes == ()


def test_serialized_catalog_exposes_base_and_recipes() -> None:
    out = serialize_catalog(_catalog())["brands"][0]
    assert out["uart"]["baud"] == 9600
    assert out["recipes"][0]["id"] == "AS-12UW4RYDTV02"
    assert out["recipes"][0]["requires_format_support"] is False
    assert out["recipes"][1]["requires_format_support"] is True


# ------------------------------------------------------------------- telemetry


def test_caps_missing_means_legacy_firmware() -> None:
    assert resolve_caps({}) == RecipeCap.NONE
    assert resolve_caps({"recipe_caps": 1}) == RecipeCap.LAYERED
    assert resolve_caps({"recipe_caps": 3}) == RecipeCap.LAYERED | RecipeCap.UART_FORMAT
    assert resolve_caps({"recipe_caps": True}) == RecipeCap.NONE


def test_parse_active_recipe_from_bus_slice() -> None:
    # inv_rx + inv_tx overridden; effective 9600 8N1 inverted.
    t = {"recipe": "AS-12UW4RYDTV02", "recipe_src": "nvs", "recipe_ovr": 0b11000, "uart_cfg": 0b00011, "baud": 9600}
    active = parse_active_recipe(t)
    assert active is not None
    assert active.source == RecipeSource.NVS
    assert active.overrides == frozenset({RecipeField.INV_RX, RecipeField.INV_TX})
    assert active.uart == UartProfile(baud=9600, parity="none", stop_bits=1, inv_rx=True, inv_tx=True)
    assert active.overlay() == UartProfile(inv_rx=True, inv_tx=True)


def test_parse_active_recipe_compiled_and_legacy() -> None:
    compiled = parse_active_recipe({"recipe_src": "compiled", "uart_cfg": 0b00100, "baud": 2400, "recipe": "x"})
    assert compiled is not None and compiled.is_default and compiled.id == ""
    assert compiled.uart.parity == "even"
    # Legacy firmware (no recipe_src / uart_cfg): nothing is invented.
    assert parse_active_recipe({"driver": "standard", "baud": 9600}) is None


# ---------------------------------------------------------- gating & payloads


def test_recipe_block_by_capability() -> None:
    inv = UartProfile(inv_rx=True)
    fmt = UartProfile(baud=19200)
    assert recipe_block(inv, RecipeCap.NONE) == RecipeBlock.NEEDS_FIRMWARE
    assert recipe_block(inv, RecipeCap.LAYERED) is None
    assert recipe_block(fmt, RecipeCap.LAYERED) == RecipeBlock.NEEDS_FORMAT_SUPPORT
    assert recipe_block(fmt, RecipeCap.LAYERED | RecipeCap.UART_FORMAT) is None


def test_suggestions_match_models_ignoring_case_and_separators() -> None:
    brand = _catalog().brands["hisense"]
    assert suggest_recipes(brand, "as 12uw4rydtv02") == ["AS-12UW4RYDTV02"]
    assert suggest_recipes(brand, "AS-09UW4RYDTV02") == ["AS-12UW4RYDTV02"]  # wildcard
    assert suggest_recipes(brand, "") == []
    assert suggest_recipes(None, "AS-12UW4RYDTV02") == []


def test_apply_payload_encodes_override_mask() -> None:
    payload = build_apply_payload("AS-12UW4RYDTV02", UartProfile(inv_rx=True, inv_tx=True))
    assert payload == {
        "recipe": "AS-12UW4RYDTV02",
        "overrides": 0b11000,
        "baud": 0,
        "parity": 0,
        "stop_bits": 0,
        "inv_rx": True,
        "inv_tx": True,
    }
    fmt = build_apply_payload("custom", UartProfile(baud=2400, parity="even", stop_bits=2))
    assert fmt["overrides"] == 0b00111 and fmt["parity"] == 1 and fmt["stop_bits"] == 2
    with pytest.raises(ValueError):
        build_apply_payload("X" * 20, UartProfile(inv_rx=True))


def test_validate_custom_overlay() -> None:
    assert validate_custom_overlay({"inv_rx": True, "baud": None}) == UartProfile(inv_rx=True)
    for bad in ({}, {"inv_rx": None}, {"baud": 1234}, {"poll_ms": 50}, "x"):
        with pytest.raises(ValueError):
            validate_custom_overlay(bad)


def test_confirmation_requires_matching_board_report() -> None:
    overlay = UartProfile(inv_rx=True, inv_tx=True)
    nvs = {"recipe": "AS-12UW4RYDTV02", "recipe_src": "nvs", "recipe_ovr": 0b11000, "uart_cfg": 3, "baud": 9600}
    assert is_recipe_confirmed(nvs, "AS-12UW4RYDTV02", overlay)
    assert not is_recipe_confirmed(nvs, "OTHER", overlay)
    assert not is_recipe_confirmed({}, "AS-12UW4RYDTV02", overlay)
    compiled = {"recipe_src": "compiled", "uart_cfg": 0, "baud": 9600}
    assert is_recipe_confirmed(compiled, None, None)
    assert not is_recipe_confirmed(nvs, None, None)


# ------------------------------------------------------------------ FSM engine

BASE_TELEMETRY = {"recipe_caps": 1, "recipe_src": "compiled", "uart_cfg": 0, "baud": 9600, "bus_status": "synced"}


def _make_engine(board_after_apply: dict[str, Any] | None, telemetry: dict[str, Any] | None = None):
    hass = MagicMock()
    hass.services.async_call = AsyncMock()
    tele = dict(BASE_TELEMETRY if telemetry is None else telemetry)
    node = SimpleNamespace(
        advanced_telemetry=tele,
        catalog=_catalog(),
        brand="hisense",
        indoor_model="AS-12UW4RYDTV02",
        host="10.0.0.5",
        ota_in_progress=False,
        action_in_progress=False,
        hub=None,
        failures=ProcessFailures("test"),
        evaluate_is_online=lambda: True,
        async_notify_listeners=lambda: None,
        to_dict=lambda: {},
        telemetry=SimpleNamespace(rpc=SimpleNamespace(resolve_esphome_service_name=lambda s: f"openhvac_{s}")),
    )

    node.effective_telemetry = tele  # the pushed bus link is read from here
    engine = NodeRecipeEngine(hass, node)

    async def _board_applies(*_a: Any, **_kw: Any) -> None:
        """The board applies the recipe and pushes `recipe_changed` (a rejected apply sends nothing)."""
        if board_after_apply is not None:
            tele.update(board_after_apply)
            engine.on_recipe_changed("service", True)

    hass.services.async_call = AsyncMock(side_effect=_board_applies)
    return engine, hass, node


class _Clock:
    def __init__(self) -> None:
        self.now = 1000.0

    def monotonic(self) -> float:
        return self.now

    async def sleep(self, seconds: float) -> None:
        self.now += seconds


@pytest.fixture
def clock():
    c = _Clock()
    with patch.object(node_recipe_mod.time, "monotonic", c.monotonic), patch.object(
        node_recipe_mod.asyncio, "sleep", c.sleep
    ):
        yield c


INVERTED_OK = {"recipe": "AS-12UW4RYDTV02", "recipe_src": "nvs", "recipe_ovr": 0b11000, "uart_cfg": 3, "bus_status": "synced"}


@pytest.mark.asyncio
async def test_engine_applies_published_recipe_and_confirms_ac(clock: _Clock) -> None:
    engine, hass, _ = _make_engine(INVERTED_OK)
    assert await engine.async_apply(recipe_id="AS-12UW4RYDTV02") is True
    hass.services.async_call.assert_awaited_once()
    domain, service, data = hass.services.async_call.await_args.args
    assert (domain, service) == ("esphome", "openhvac_apply_hvac_recipe")
    assert data["overrides"] == 0b11000
    assert engine.state == RecipeState.COMPLETED
    assert engine.ac_response == "ok"
    assert engine.can_revert is True
    assert engine.as_dict()["suggested"] == ["AS-12UW4RYDTV02"]


@pytest.mark.asyncio
async def test_engine_reports_silent_ac_without_reverting(clock: _Clock) -> None:
    engine, hass, _ = _make_engine({**INVERTED_OK, "bus_status": "cable_disconnected"})
    assert await engine.async_apply(recipe_id="AS-12UW4RYDTV02") is True
    assert engine.state == RecipeState.COMPLETED
    assert engine.ac_response == "none"
    assert hass.services.async_call.await_count == 1  # no automatic revert


@pytest.mark.asyncio
async def test_engine_fails_when_board_never_confirms() -> None:
    engine, _, node = _make_engine(None)
    with patch.object(node_recipe_mod, "RECIPE_CONFIRM_TIMEOUT_SEC", 0.01):
        assert await engine.async_apply(recipe_id="AS-12UW4RYDTV02") is False
    assert engine.state == RecipeState.FAILED
    failure = node.failures.get(ProcessKind.RECIPE)
    assert failure is not None and failure.code == FailureCode.VERIFICATION_FAILED


@pytest.mark.asyncio
async def test_engine_revert_restores_brand_default(clock: _Clock) -> None:
    engine, hass, node = _make_engine(INVERTED_OK)
    await engine.async_apply(recipe_id="AS-12UW4RYDTV02")
    # Board goes back to compiled once reset is called, and says so with `recipe_changed`.
    async def _board_resets(*_a: Any, **_k: Any) -> None:
        node.advanced_telemetry.update({"recipe_src": "compiled", "recipe_ovr": 0, "uart_cfg": 0, "recipe": ""})
        engine.on_recipe_changed("reset", True)

    hass.services.async_call = AsyncMock(side_effect=_board_resets)
    assert await engine.async_revert() is True
    assert hass.services.async_call.await_args.args[1] == "openhvac_reset_hvac_config"
    assert engine.can_revert is False  # a revert consumes the snapshot


@pytest.mark.asyncio
async def test_engine_guards() -> None:
    legacy, _, _ = _make_engine(None, telemetry={"baud": 9600})
    with pytest.raises(RecipeError, match="does not support"):
        await legacy.async_apply(recipe_id="AS-12UW4RYDTV02")

    engine, _, node = _make_engine(None)
    with pytest.raises(RecipeError, match="baud rate"):
        await engine.async_apply(recipe_id="FAST-FORMAT")
    with pytest.raises(RecipeError, match="not published"):
        await engine.async_apply(recipe_id="NOPE")
    with pytest.raises(RecipeError, match="Choose"):
        await engine.async_apply()
    with pytest.raises(RecipeError, match="Nothing to go back"):
        await engine.async_revert()
    node.ota_in_progress = True
    with pytest.raises(RecipeError, match="busy"):
        await engine.async_apply(custom={"inv_rx": True})


def test_engine_reports_blocked_recipes() -> None:
    engine, _, _ = _make_engine(None)
    by_id = {r["id"]: r for r in engine.as_dict()["recipes"]}
    assert by_id["AS-12UW4RYDTV02"]["blocked"] is None
    assert by_id["FAST-FORMAT"]["blocked"] == "needs_format_support"
    assert engine.as_dict()["supported"] is True
    assert engine.as_dict()["format_supported"] is False
