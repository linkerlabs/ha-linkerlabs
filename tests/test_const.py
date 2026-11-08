"""Tests for OpenHVAC constants and manifest."""

from __future__ import annotations

import json
from pathlib import Path

from homeassistant.const import Platform

from custom_components.openhvac.const import (
    DEFAULT_API_PORT,
    DEFAULT_OTA_PORT,
    DOMAIN,
    MANUFACTURER,
    PLATFORMS,
)


def test_constants() -> None:
    """Verify domain constants and defaults."""
    assert DOMAIN == "openhvac"
    assert MANUFACTURER == "LinkerLabs"
    assert DEFAULT_API_PORT == 6053
    assert DEFAULT_OTA_PORT == 3232
    assert Platform.SELECT in PLATFORMS
    assert Platform.UPDATE in PLATFORMS
    assert Platform.BUTTON in PLATFORMS


def test_manifest_structure() -> None:
    """Verify manifest.json contains valid domain and zeroconf patterns."""
    manifest_path = (
        Path(__file__).parent.parent / "custom_components" / "openhvac" / "manifest.json"
    )
    assert manifest_path.exists()

    data = json.loads(manifest_path.read_text(encoding="utf-8"))
    assert data["domain"] == DOMAIN
    assert data["name"] == "LinkerLabs OpenHVAC"
    assert data["config_flow"] is True
    assert data["iot_class"] == "local_push"
    assert "aioesphomeapi" in str(data["requirements"])
    assert any(
        z.get("name") == "openhvac*" for z in data.get("zeroconf", [])
    )
