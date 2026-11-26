"""DEV-ONLY recipe simulation (custom_components/linkerlabs/recipe_mock.py). Delete with that file."""

from __future__ import annotations

import json
from pathlib import Path
from types import SimpleNamespace
from typing import Any
from unittest.mock import AsyncMock, MagicMock, patch

import pytest

from custom_components.linkerlabs import recipe_mock
from custom_components.linkerlabs.core.hvac_recipes import RecipeCap, RecipeState
from custom_components.linkerlabs.core.node_recipe import NodeRecipeEngine
from custom_components.linkerlabs.net.github.models import parse_channels_catalog
from custom_components.linkerlabs.net.github_client import GitHubReleaseManager

MOCK = {
    "caps": 1,
    "ac_response": "ok",
    "brands": {
        "mitsubishi": {
            "uart": {"baud": 2400, "parity": "even", "stop_bits": 1, "inv_rx": False, "inv_tx": False},
            "recipes": [
                {"id": "MSZ-AP25VGK", "models": ["MSZ-AP*"], "uart": {"inv_rx": True}},
                {"id": "SILENT", "uart": {"inv_tx": True}, "mock_ac_response": "none"},
            ],
        }
    },
}
REAL = {"brands": {"mitsubishi": {"brand": "mitsubishi", "stable": {"version": "1.0.0"}}}}


@pytest.fixture
def mock_hass(tmp_path: Path) -> Any:
    hass = MagicMock()
    hass.config.path = lambda name: str(tmp_path / name)
    hass.async_add_executor_job = AsyncMock(side_effect=lambda fn, *a: fn(*a))
    hass.services.async_call = AsyncMock()
    return hass


@pytest.fixture(autouse=True)
def _restore() -> Any:
    yield
    recipe_mock.uninstall()


@pytest.mark.asyncio
async def test_no_file_means_no_patching(mock_hass: Any) -> None:
    original = GitHubReleaseManager.__dict__["async_get_channels"]
    await recipe_mock.async_setup_recipe_mock(mock_hass)
    assert GitHubReleaseManager.__dict__["async_get_channels"] is original
    assert not hasattr(NodeRecipeEngine, "_recipe_mock")


@pytest.mark.asyncio
async def test_invalid_file_is_ignored(mock_hass: Any, tmp_path: Path) -> None:
    (tmp_path / recipe_mock.MOCK_FILE).write_text("{not json", encoding="utf-8")
    await recipe_mock.async_setup_recipe_mock(mock_hass)
    assert not hasattr(NodeRecipeEngine, "_recipe_mock")


@pytest.mark.asyncio
async def test_simulation_merges_catalog_and_never_calls_the_board(mock_hass: Any, tmp_path: Path) -> None:
    (tmp_path / recipe_mock.MOCK_FILE).write_text(json.dumps(MOCK), encoding="utf-8")
    with patch.object(
        GitHubReleaseManager, "async_get_channels", AsyncMock(return_value=parse_channels_catalog(REAL))
    ):
        await recipe_mock.async_setup_recipe_mock(mock_hass)
        catalog = await GitHubReleaseManager.async_get_channels(MagicMock())
    brand = catalog.brands["mitsubishi"]
    assert [r.id for r in brand.recipes] == ["MSZ-AP25VGK", "SILENT"]

    node = SimpleNamespace(
        advanced_telemetry={},
        catalog=catalog,
        brand="mitsubishi",
        indoor_model="MSZ-AP25VGK",
        host="10.0.0.9",
        ota_in_progress=False,
        action_in_progress=False,
        hub=None,
        evaluate_is_online=lambda: True,
        async_notify_listeners=lambda: None,
        to_dict=lambda: {},
    )
    engine = NodeRecipeEngine(mock_hass, node)
    assert engine.caps == RecipeCap.LAYERED
    assert engine.active.is_default and engine.active.uart.baud == 2400

    with patch.object(recipe_mock, "SIMULATED_APPLY_SEC", 0):
        assert await engine.async_apply(recipe_id="MSZ-AP25VGK") is True
        assert engine.ac_response == "ok"
        assert engine.active.id == "MSZ-AP25VGK"
        assert engine.active.uart.inv_rx is True and engine.active.uart.parity == "even"

        await engine.async_apply(recipe_id="SILENT")
        assert engine.state == RecipeState.COMPLETED and engine.ac_response == "none"

        await engine.async_revert()
        assert engine.active.id == "MSZ-AP25VGK"

    assert engine.as_dict()["suggested"] == ["MSZ-AP25VGK"]
    mock_hass.services.async_call.assert_not_awaited()  # nothing reached ESPHome


def test_example_mock_file_is_valid() -> None:
    path = Path(__file__).parent.parent / "docs" / "examples" / recipe_mock.MOCK_FILE
    mock = recipe_mock.parse_recipe_mock(json.loads(path.read_text(encoding="utf-8")))
    assert [r.id for r in mock.brand_recipes["mitsubishi"]] == ["MSZ-AP25VGK", "MSZ-LN25VG", "PCA-RP71KAQ"]
    assert mock.recipe_ac_response == {"MSZ-LN25VG": "none"}
