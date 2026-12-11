"""The sidebar panel is registered once, however many entries ask for it at the same moment.

A real Home Assistant log showed "Could not register OpenHVAC sidebar panel: Overwriting panel openhvac" three times at start:
the integration setup and every config entry each asked, all passed the "not registered yet" check before the first had registered.
"""

from __future__ import annotations

import asyncio
import sys
from types import SimpleNamespace
from typing import Any
from unittest.mock import AsyncMock, patch

import pytest

import custom_components.linkerlabs as integration


@pytest.mark.asyncio
async def test_concurrent_requests_register_the_panel_once() -> None:
    hass = SimpleNamespace(data={"frontend_panels": {}})
    calls: list[str] = []

    async def register(**kwargs: Any) -> None:
        await asyncio.sleep(0)  # a real registration yields; this is what let the others slip through
        if kwargs["frontend_url_path"] in hass.data["frontend_panels"]:
            raise ValueError("Overwriting panel openhvac")
        calls.append(kwargs["frontend_url_path"])
        hass.data["frontend_panels"][kwargs["frontend_url_path"]] = object()

    panel_custom = SimpleNamespace(async_register_panel=register)
    with (
        patch.object(integration, "async_remove_legacy_lovelace_resource", AsyncMock()),
        patch.object(integration, "async_get_frontend_cache_key", AsyncMock(return_value="k")),
        patch.dict(sys.modules, {"homeassistant.components.panel_custom": panel_custom}),
        patch.object(sys.modules["homeassistant.components"], "panel_custom", panel_custom, create=True),
        patch.object(integration._LOGGER, "warning") as warning,
    ):
        await asyncio.gather(*(integration.async_register_panel(hass) for _ in range(4)))

    assert calls == ["openhvac"]
    warning.assert_not_called()
