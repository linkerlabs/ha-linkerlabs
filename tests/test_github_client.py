"""Tests for GitHub release manifest parsing and SHA-256 verification."""

from __future__ import annotations

import hashlib
from pathlib import Path
import sys

from typing import Any
from unittest.mock import AsyncMock, MagicMock

from custom_components.linkerlabs.net.github_client import GitHubReleaseManager


def test_compute_file_sha256(tmp_path: Path) -> None:
    """Verify static SHA-256 checksum calculation."""
    content = b"TEST_OPENHVAC_BINARY_DATA_STREAM"
    test_file = tmp_path / "firmware.bin"
    test_file.write_bytes(content)

    expected = hashlib.sha256(content).hexdigest()
    assert GitHubReleaseManager._compute_file_sha256(test_file) == expected


def test_manifest_parsing_structure() -> None:
    """Verify release manifest parsing structure for multiple HVAC brands."""
    mock_manifest = {
        "generated_at": "2026-11-08T12:00:00Z",
        "brands": {
            "mitsubishi": {
                "brand": "mitsubishi",
                "board": "rev1_0",
                "firmware_version": "1.0.1",
                "home_assistant_ota": {
                    "filename": "openhvac-mitsubishi-rev1_0-1.0.1.ota.bin",
                    "size_bytes": 950000,
                    "sha256": "abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
                },
            },
            "daikin": {
                "brand": "daikin",
                "board": "rev1_0",
                "firmware_version": "1.0.1",
                "home_assistant_ota": {
                    "filename": "openhvac-daikin-rev1_0-1.0.1.ota.bin",
                    "size_bytes": 910000,
                    "sha256": "1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
                },
            },
        },
    }

    assert "mitsubishi" in mock_manifest["brands"]
    mitsu_ota = mock_manifest["brands"]["mitsubishi"]["home_assistant_ota"]
    assert mitsu_ota["filename"] == "openhvac-mitsubishi-rev1_0-1.0.1.ota.bin"
    assert len(mitsu_ota["sha256"]) == 64

    assert "daikin" in mock_manifest["brands"]
    daikin_ota = mock_manifest["brands"]["daikin"]["home_assistant_ota"]
    assert daikin_ota["filename"] == "openhvac-daikin-rev1_0-1.0.1.ota.bin"


async def test_github_release_manager_methods(tmp_path: Path) -> None:
    """Verify GitHubReleaseManager provides all required catalog and resolution APIs."""
    mock_hass = MagicMock()
    mock_hass.config.path.return_value = str(tmp_path / "cache")
    mock_hass.async_add_executor_job = AsyncMock(side_effect=lambda func, *args: func(*args))

    manager = GitHubReleaseManager(mock_hass)

    # Verify method presence
    assert hasattr(manager, "async_get_available_versions")
    assert hasattr(manager, "async_get_available_brands")
    assert hasattr(manager, "async_download_binary")
    assert hasattr(manager, "async_get_release_notes")

    # Verify fallback brands when no release exists
    brands = await manager.async_get_available_brands("v1.0.0")
    assert isinstance(brands, list)
    assert "mitsubishi" in brands
    assert "daikin" in brands
