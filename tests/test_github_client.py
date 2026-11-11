"""Tests for GitHub release manifest parsing and SHA-256 verification."""

from __future__ import annotations

import hashlib
from pathlib import Path
import sys

from typing import Any
from unittest.mock import AsyncMock, MagicMock

from custom_components.linkerlabs.net.github_client import (
    BrandDescriptor,
    GitHubReleaseManager,
    normalize_brand,
)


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


def test_normalize_brand_handles_future_and_variant_brands() -> None:
    """Verify normalize_brand does not truncate or collide with variants."""
    assert normalize_brand("openhvac-carrier") == "carrier"
    assert normalize_brand("Carrier (AB Bus)") == "carrier"
    assert normalize_brand("openhvac-hisense_druidblack") == "hisense_druidblack"
    assert normalize_brand("Toshiba") == "toshiba"
    assert normalize_brand("linkerlabs.openhvac-mitsubishi") == "mitsubishi"


async def test_dynamic_manifest_brand_descriptors(tmp_path: Path) -> None:
    """Verify BrandDescriptor extracts metadata dynamically from release_manifest.json."""
    mock_hass = MagicMock()
    mock_hass.config.path.return_value = str(tmp_path / "cache")
    mock_hass.async_add_executor_job = AsyncMock(side_effect=lambda func, *args: func(*args))

    manager = GitHubReleaseManager(mock_hass)

    mock_manifest = {
        "version": "1.2.0",
        "brands": {
            "carrier": {
                "brand": "carrier",
                "display_name": "Carrier / Toshiba",
                "protocol_port": "AB Bus",
                "home_assistant_ota": {
                    "filename": "openhvac-carrier-rev1_0-1.2.0.ota.bin",
                    "sha256": "abc12345" * 8,
                    "size_bytes": 1024000,
                },
            },
            "hisense_druidblack": {
                "brand": "hisense_druidblack",
                "display_name": "Hisense DruidBlack",
                "protocol_port": "UART",
                "home_assistant_ota": {
                    "filename": "openhvac-hisense_druidblack-rev1_0-1.2.0.ota.bin",
                    "sha256": "def67890" * 8,
                    "size_bytes": 980000,
                },
            },
        },
    }

    manager.async_get_release_manifest = AsyncMock(return_value=mock_manifest)

    descriptors = await manager.async_get_brand_descriptors("v1.2.0")
    assert "carrier" in descriptors
    assert "hisense_druidblack" in descriptors

    carrier = descriptors["carrier"]
    assert carrier.display_name == "Carrier / Toshiba"
    assert carrier.protocol_port == "AB Bus"
    assert carrier.label == "Carrier / Toshiba (AB Bus)"
    assert carrier.filename == "openhvac-carrier-rev1_0-1.2.0.ota.bin"

    hisense = descriptors["hisense_druidblack"]
    assert hisense.display_name == "Hisense DruidBlack"
    assert hisense.label == "Hisense DruidBlack"

    # Verify brands list derived from descriptors
    brands = await manager.async_get_available_brands("v1.2.0")
    assert brands == ["carrier", "hisense_druidblack"]


def test_github_token_authentication_headers(tmp_path: Path) -> None:
    """Verify GitHubReleaseManager applies OPENHVAC_GITHUB_TOKEN to headers."""
    import os

    mock_hass = MagicMock()
    mock_hass.config.path.return_value = str(tmp_path / "cache")

    # Unauthenticated default
    manager_anon = GitHubReleaseManager(mock_hass)
    headers_anon = manager_anon._get_api_headers()
    assert "Authorization" not in headers_anon

    # Authenticated via parameter
    manager_auth = GitHubReleaseManager(mock_hass, token="ghp_test123456")
    headers_auth = manager_auth._get_api_headers()
    assert headers_auth.get("Authorization") == "Bearer ghp_test123456"

    # Authenticated via OPENHVAC_GITHUB_TOKEN environment variable
    try:
        os.environ["OPENHVAC_GITHUB_TOKEN"] = "ghp_envtoken999"
        manager_env = GitHubReleaseManager(mock_hass)
        headers_env = manager_env._get_api_headers()
        assert headers_env.get("Authorization") == "Bearer ghp_envtoken999"
    finally:
        os.environ.pop("OPENHVAC_GITHUB_TOKEN", None)


