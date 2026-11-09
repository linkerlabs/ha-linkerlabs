"""Tests for LinkerLabs constants and manifest."""

from __future__ import annotations

import json
from pathlib import Path
import sys

_COMPONENT_PATH = Path(__file__).parents[1] / "custom_components" / "linkerlabs"
if str(_COMPONENT_PATH) not in sys.path:
    sys.path.insert(0, str(_COMPONENT_PATH))

from const import (
    DEFAULT_API_PORT,
    DEFAULT_OTA_PORT,
    DOMAIN,
    MANUFACTURER,
    PLATFORMS,
)


def test_constants() -> None:
    """Verify domain constants and defaults."""
    assert DOMAIN == "linkerlabs"
    assert MANUFACTURER == "LinkerLabs"
    assert DEFAULT_API_PORT == 6053
    assert DEFAULT_OTA_PORT == 3232


def test_manifest_structure() -> None:
    """Verify manifest.json contains valid domain and zeroconf patterns."""
    manifest_path = (
        Path(__file__).parent.parent / "custom_components" / "linkerlabs" / "manifest.json"
    )
    assert manifest_path.exists()

    data = json.loads(manifest_path.read_text(encoding="utf-8"))
    assert data["domain"] == DOMAIN
    assert data["name"] == "LinkerLabs Firmware Manager"
    assert data["config_flow"] is True
    assert data["iot_class"] == "local_push"
    assert any(
        z.get("type") == "_linkerlabs._tcp.local." for z in data.get("zeroconf", [])
    )
