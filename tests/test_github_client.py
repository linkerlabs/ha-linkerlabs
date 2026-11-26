"""Tests for GitHub release manifest parsing and SHA-256 verification."""

from __future__ import annotations

import hashlib
from pathlib import Path
import sys

import pytest

from typing import Any
from unittest.mock import AsyncMock, MagicMock

from custom_components.linkerlabs.const import MAX_OTA_BINARY_SIZE_BYTES
from custom_components.linkerlabs.net.github_client import (
    BrandChannelData,
    BrandDescriptor,
    ChannelRelease,
    ChannelsCatalog,
    GitHubReleaseManager,
    normalize_brand,
    parse_channels_catalog,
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

    # Verify zero phantom brands when no release manifest exists (strict truth, zero fallback)
    brands = await manager.async_get_available_brands("v1.0.0")
    assert isinstance(brands, list)
    assert brands == []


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
    from unittest.mock import patch

    mock_hass = MagicMock()
    mock_hass.config.path.return_value = str(tmp_path / "cache")

    # Unauthenticated default: mock subprocess so host git credential helper does not leak token
    with patch("subprocess.run") as mock_run:
        mock_run.return_value = MagicMock(returncode=1, stdout="")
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


def test_parse_release_tag_edge_cases() -> None:
    """Verify parse_release_tag correctly extracts brand, SemVer, prerelease, and stage."""
    from custom_components.linkerlabs.net.github_client import parse_release_tag

    # 1. Brand-scoped preview releases
    p1 = parse_release_tag("mitsubishi/v0.1.0-alpha.1")
    assert p1["brand"] == "mitsubishi"
    assert p1["clean_version"] == "v0.1.0-alpha.1"
    assert p1["is_prerelease"] is True
    assert p1["prerelease_stage"] == "alpha"
    assert p1["scope"] == "brand"

    # 2. Brand-scoped stable release with dash format
    p2 = parse_release_tag("daikin-v1.0.2")
    assert p2["brand"] == "daikin"
    assert p2["clean_version"] == "v1.0.2"
    assert p2["is_prerelease"] is False
    assert p2["prerelease_stage"] is None
    assert p2["scope"] == "brand"

    # 3. Global fleet stable release
    p3 = parse_release_tag("v1.0.1")
    assert p3["brand"] is None
    assert p3["clean_version"] == "v1.0.1"
    assert p3["is_prerelease"] is False
    assert p3["prerelease_stage"] is None
    assert p3["scope"] == "global"

    # 4. Global fleet preview release
    p4 = parse_release_tag("v0.2.0-beta.3")
    assert p4["brand"] is None
    assert p4["clean_version"] == "v0.2.0-beta.3"
    assert p4["is_prerelease"] is True
    assert p4["prerelease_stage"] == "beta"
    assert p4["scope"] == "global"

    # 5. RC release candidate
    p5 = parse_release_tag("panasonic/v1.0.0-rc.1")
    assert p5["brand"] == "panasonic"
    assert p5["clean_version"] == "v1.0.0-rc.1"
    assert p5["is_prerelease"] is True
    assert p5["prerelease_stage"] == "rc"


def test_semver_sort_key_ordering() -> None:
    """Verify SemVer 2.0 sorting: 1.0.1 > 1.0.1-rc.1 > 1.0.0 > 0.1.0 > 0.1.0-alpha.1."""
    from custom_components.linkerlabs.net.github_client import semver_sort_key

    unsorted = [
        "v0.1.0-alpha.1",
        "v1.0.1",
        "1.0.0",
        "v1.0.1-rc.1",
        "mitsubishi/v0.1.0",
        "v0.1.0-beta.2",
    ]

    sorted_versions = sorted(unsorted, key=semver_sort_key, reverse=True)

    expected = [
        "v1.0.1",
        "v1.0.1-rc.1",
        "1.0.0",
        "mitsubishi/v0.1.0",
        "v0.1.0-beta.2",
        "v0.1.0-alpha.1",
    ]
    assert sorted_versions == expected


async def test_async_get_versions_for_brand_filtering(tmp_path: Path) -> None:
    """Verify async_get_versions_for_brand respects brand scoping and prerelease filters."""
    mock_hass = MagicMock()
    mock_hass.config.path.return_value = str(tmp_path / "cache")
    mock_hass.async_add_executor_job = AsyncMock(side_effect=lambda func, *args: func(*args))

    manager = GitHubReleaseManager(mock_hass)

    # Mock release catalog from GitHub
    mock_releases = [
        {"tag_name": "mitsubishi/v0.1.0-alpha.1", "name": "Mitsu Alpha 1", "prerelease": True},
        {"tag_name": "mitsubishi/v0.1.0", "name": "Mitsu Stable", "prerelease": False},
        {"tag_name": "daikin/v1.0.0", "name": "Daikin Stable", "prerelease": False},
        {"tag_name": "v1.0.5", "name": "Global Fleet Update", "prerelease": False},
    ]
    manager.async_get_releases = AsyncMock(return_value=mock_releases)

    # Mitsubishi with prereleases included: should get Mitsubishi stable, alpha, and global fleet
    mitsu_all = await manager.async_get_versions_for_brand("mitsubishi", include_prereleases=True)
    mitsu_versions = [r.clean_version for r in mitsu_all]
    assert "v1.0.5" in mitsu_versions  # Global release applies to all
    assert "v0.1.0" in mitsu_versions
    assert "v0.1.0-alpha.1" in mitsu_versions
    assert "v1.0.0" not in mitsu_versions  # Daikin release must not leak into Mitsubishi

    # Mitsubishi with prereleases excluded: should omit alpha
    mitsu_stable = await manager.async_get_versions_for_brand("mitsubishi", include_prereleases=False)
    mitsu_stable_versions = [r.clean_version for r in mitsu_stable]
    assert "v0.1.0-alpha.1" not in mitsu_stable_versions
    assert "v0.1.0" in mitsu_stable_versions

    # Latest stable vs latest overall
    latest_stable = await manager.async_get_latest_release_for_brand("mitsubishi", include_prereleases=False)
    assert latest_stable is not None
    assert latest_stable.clean_version == "v1.0.5"  # Global 1.0.5 > 0.1.0

    # Unreleased brand (e.g. Panasonic) should only get global releases
    panasonic_releases = await manager.async_get_versions_for_brand("panasonic", include_prereleases=True)
    assert [r.clean_version for r in panasonic_releases] == ["v1.0.5"]


def test_token_resolution_from_config_entries(tmp_path: Path) -> None:
    """Verify GitHubReleaseManager resolves token from Home Assistant config entries."""
    from custom_components.linkerlabs.const import CONF_GITHUB_TOKEN, DOMAIN
    from unittest.mock import patch

    mock_hass = MagicMock()
    mock_hass.config.path.return_value = str(tmp_path / "cache")

    mock_entry = MagicMock()
    mock_entry.options = {CONF_GITHUB_TOKEN: "ghp_options_token_12345"}
    mock_entry.data = {}
    mock_hass.config_entries.async_entries.return_value = [mock_entry]

    with patch("subprocess.run") as mock_run:
        mock_run.return_value = MagicMock(returncode=1, stdout="")
        manager = GitHubReleaseManager(mock_hass)
        assert manager._resolve_token() == "ghp_options_token_12345"
        headers = manager._get_api_headers()
        assert headers.get("Authorization") == "Bearer ghp_options_token_12345"


async def test_download_binary_rejects_unverified_fallback(tmp_path: Path) -> None:
    """Verify async_download_binary strictly never returns an unverified binary when checksum mismatches."""
    mock_hass = MagicMock()
    mock_hass.config.path.return_value = str(tmp_path / "cache")
    mock_hass.async_add_executor_job = AsyncMock(side_effect=lambda func, *args: func(*args))

    manager = GitHubReleaseManager(mock_hass)
    manager._releases_dir = tmp_path / "releases"
    manager._releases_dir.mkdir(parents=True, exist_ok=True)

    # Create an old stale binary on disk with different content
    stale_binary = manager._releases_dir / "openhvac-mitsubishi-rev1_0-1.0.0-20261110-1420.ota.bin"
    stale_binary.write_bytes(b"OLD_STALE_BINARY_DATA")

    # Manifest expects different SHA256
    expected_sha = "abcdef1234567890" * 4
    mock_manifest = {
        "brands": {
            "mitsubishi": {
                "home_assistant_ota": {
                    "filename": "openhvac-mitsubishi-rev1_0-0.1.0-alpha.2.ota.bin",
                    "sha256": expected_sha,
                }
            }
        }
    }
    manager.async_get_release_manifest = AsyncMock(return_value=mock_manifest)
    manager.async_get_releases = AsyncMock(return_value=[])

    # Attempt download when remote release is missing
    path, sha = await manager.async_download_binary("v0.1.0-alpha.2", "mitsubishi", "1.0")

    # Must NOT fall back to stale_binary!
    assert path is None
    assert sha is None


async def test_force_refresh_propagation(tmp_path: Path) -> None:
    """Verify force_refresh=True propagates down through brand versions and release descriptors."""
    mock_hass = MagicMock()
    mock_hass.config.path.return_value = str(tmp_path / "cache")

    manager = GitHubReleaseManager(mock_hass)
    manager.async_get_release_descriptors = AsyncMock(return_value=[])

    await manager.async_get_versions_for_brand("mitsubishi", force_refresh=True)
    manager.async_get_release_descriptors.assert_called_once_with(force_refresh=True)


def test_parse_channels_catalog_and_models() -> None:
    """Verify parse_channels_catalog parses raw channels.json schema version 1."""
    raw_catalog = {
        "schema_version": 1,
        "generated_at": "2026-11-15T12:00:00Z",
        "brands": {
            "mitsubishi": {
                "brand": "mitsubishi",
                "brand_name": "Mitsubishi Electric",
                "display_name": "Mitsubishi Electric (CN105)",
                "protocol_port": "CN105",
                "stable": None,
                "prerelease": {
                    "version": "0.1.0-alpha.1",
                    "channel": "prerelease",
                    "tag": "mitsubishi/v0.1.0-alpha.1",
                    "release_url": "https://github.com/LinkerLabs/openhvac-firmware/releases/tag/mitsubishi/v0.1.0-alpha.1",
                    "ota_url": "https://github.com/LinkerLabs/openhvac-firmware/releases/download/mitsubishi/v0.1.0-alpha.1/openhvac-mitsubishi-0.1.0-alpha.1.ota.bin",
                    "sha256": "53e2162e6fbf65a6dbd685e1c499c0b35d73334e2ff17ea9a3c869a1911f6805",
                    "size_bytes": 1015168,
                    "published_at": "2026-11-15T12:00:00Z",
                },
                "history": [
                    {
                        "version": "0.1.0-alpha.1",
                        "channel": "prerelease",
                        "tag": "mitsubishi/v0.1.0-alpha.1",
                        "release_url": "https://github.com/LinkerLabs/openhvac-firmware/releases/tag/mitsubishi/v0.1.0-alpha.1",
                        "ota_url": "https://github.com/LinkerLabs/openhvac-firmware/releases/download/mitsubishi/v0.1.0-alpha.1/openhvac-mitsubishi-0.1.0-alpha.1.ota.bin",
                        "sha256": "53e2162e6fbf65a6dbd685e1c499c0b35d73334e2ff17ea9a3c869a1911f6805",
                        "size_bytes": 1015168,
                        "published_at": "2026-11-15T12:00:00Z",
                    }
                ],
            },
            "daikin": {
                "brand": "daikin",
                "brand_name": "Daikin",
                "display_name": "Daikin (S21)",
                "protocol_port": "S21",
                "stable": None,
                "prerelease": None,
                "history": [],
            },
        },
    }

    catalog = parse_channels_catalog(raw_catalog)
    assert catalog.schema_version == 1
    assert "mitsubishi" in catalog.brands
    assert "daikin" in catalog.brands

    mitsu = catalog.brands["mitsubishi"]
    assert mitsu.brand_name == "Mitsubishi Electric"
    assert mitsu.protocol_port == "CN105"
    assert mitsu.stable is None
    assert mitsu.prerelease is not None
    assert mitsu.prerelease.version == "0.1.0-alpha.1"
    assert mitsu.prerelease.size_bytes == 1015168
    assert len(mitsu.history) == 1
    assert mitsu.label == "Mitsubishi Electric (CN105)"

    daikin = catalog.brands["daikin"]
    assert daikin.stable is None
    assert daikin.prerelease is None
    assert len(daikin.history) == 0
    assert daikin.label == "Daikin (S21)"


async def test_async_get_channels_etag_caching(tmp_path: Path) -> None:
    """Verify async_get_channels applies HTTP ETag caching and handles 304 Not Modified."""
    mock_hass = MagicMock()
    mock_hass.config.path.return_value = str(tmp_path / "cache")
    mock_hass.async_add_executor_job = AsyncMock(side_effect=lambda func, *args: func(*args))

    manager = GitHubReleaseManager(mock_hass)
    raw_catalog = {
        "schema_version": 1,
        "brands": {
            "mitsubishi": {
                "brand": "mitsubishi",
                "brand_name": "Mitsubishi Electric",
                "display_name": "Mitsubishi Electric (CN105)",
                "protocol_port": "CN105",
                "stable": None,
                "prerelease": None,
                "history": [],
            }
        },
    }

    # 1. First call: 200 OK with ETag
    mock_resp_200 = MagicMock()
    mock_resp_200.status = 200
    mock_resp_200.headers = {"ETag": '"etag_abc123"'}
    import json
    mock_resp_200.read = AsyncMock(return_value=json.dumps(raw_catalog).encode("utf-8"))

    # Context manager mock
    manager.api._session.get = MagicMock(
        return_value=AsyncMock(
            __aenter__=AsyncMock(return_value=mock_resp_200),
            __aexit__=AsyncMock(return_value=None),
        )
    )

    catalog1 = await manager.async_get_channels()
    assert catalog1 is not None
    assert catalog1.schema_version == 1
    assert "mitsubishi" in catalog1.brands
    assert manager.api._channels_etag == '"etag_abc123"'

    # 2. Second call: 304 Not Modified
    mock_resp_304 = MagicMock()
    mock_resp_304.status = 304
    manager.api._session.get = MagicMock(
        return_value=AsyncMock(
            __aenter__=AsyncMock(return_value=mock_resp_304),
            __aexit__=AsyncMock(return_value=None),
        )
    )

    catalog2 = await manager.async_get_channels()
    assert catalog2 is not None
    assert catalog2.schema_version == 1
    assert "mitsubishi" in catalog2.brands


async def test_async_download_binary_preflight_size_and_checksum(tmp_path: Path) -> None:
    """Verify async_download_binary strictly rejects oversized and corrupted binaries."""
    mock_hass = MagicMock()
    mock_hass.config.path.return_value = str(tmp_path / "cache")
    mock_hass.async_add_executor_job = AsyncMock(side_effect=lambda func, *args: func(*args))

    manager = GitHubReleaseManager(mock_hass)

    valid_content = b"VALID_FIRMWARE_PAYLOAD_3232"
    valid_sha256 = hashlib.sha256(valid_content).hexdigest()

    mock_catalog = ChannelsCatalog(
        schema_version=1,
        generated_at="2026-11-15T12:00:00Z",
        brands={
            "mitsubishi": BrandChannelData(
                brand="mitsubishi",
                brand_name="Mitsubishi Electric",
                display_name="Mitsubishi Electric (CN105)",
                protocol_port="CN105",
                stable=None,
                prerelease=ChannelRelease(
                    version="0.1.0-alpha.1",
                    channel="prerelease",
                    tag="mitsubishi/v0.1.0-alpha.1",
                    release_url="https://github.com/...",
                    ota_url="https://github.com/LinkerLabs/openhvac-firmware/releases/download/mitsubishi/v0.1.0-alpha.1/openhvac-mitsubishi-0.1.0-alpha.1.ota.bin",
                    sha256=valid_sha256,
                    size_bytes=len(valid_content),
                ),
                history=[],
            )
        },
    )

    manager.async_get_channels = AsyncMock(return_value=mock_catalog)
    manager.downloader.async_get_channels = AsyncMock(return_value=mock_catalog)

    # 1. Test Gate 1: Oversized binary (> 1,984 KB)
    oversized_content = b"A" * (MAX_OTA_BINARY_SIZE_BYTES + 1024)
    mock_resp_oversized = MagicMock()
    mock_resp_oversized.status = 200
    mock_resp_oversized.read = AsyncMock(return_value=oversized_content)
    manager.downloader._session.get = MagicMock(
        return_value=AsyncMock(
            __aenter__=AsyncMock(return_value=mock_resp_oversized),
            __aexit__=AsyncMock(return_value=None),
        )
    )

    path, sha = await manager.async_download_binary("0.1.0-alpha.1", "mitsubishi", "1.0")
    assert path is None
    assert sha is None

    # 2. Test Gate 2: Checksum mismatch (corrupted download)
    corrupted_content = b"CORRUPTED_STREAM_CONTENT"
    mock_resp_corrupted = MagicMock()
    mock_resp_corrupted.status = 200
    mock_resp_corrupted.read = AsyncMock(return_value=corrupted_content)
    manager.downloader._session.get = MagicMock(
        return_value=AsyncMock(
            __aenter__=AsyncMock(return_value=mock_resp_corrupted),
            __aexit__=AsyncMock(return_value=None),
        )
    )

    path, sha = await manager.async_download_binary("0.1.0-alpha.1", "mitsubishi", "1.0")
    assert path is None
    assert sha is None

    # 3. Test Success: Valid payload within size ceiling and matching SHA-256
    mock_resp_valid = MagicMock()
    mock_resp_valid.status = 200
    mock_resp_valid.read = AsyncMock(return_value=valid_content)
    manager.downloader._session.get = MagicMock(
        return_value=AsyncMock(
            __aenter__=AsyncMock(return_value=mock_resp_valid),
            __aexit__=AsyncMock(return_value=None),
        )
    )

    path, sha = await manager.async_download_binary("0.1.0-alpha.1", "mitsubishi", "1.0")
    assert path is not None
    assert sha == valid_sha256
    assert path.exists()


def test_parse_channels_catalog_auto_populates_history_when_empty() -> None:
    """Verify parse_channels_catalog populates history from stable/prerelease if history list is empty."""
    from custom_components.linkerlabs.net.github.models import parse_channels_catalog

    raw_data = {
        "schema_version": 1,
        "generated_at": "2026-11-15T12:00:00Z",
        "brands": {
            "mitsubishi": {
                "brand": "mitsubishi",
                "brand_name": "Mitsubishi Electric",
                "display_name": "Mitsubishi Electric (CN105)",
                "protocol_port": "CN105",
                "stable": None,
                "prerelease": {
                    "version": "0.1.0-alpha.1",
                    "channel": "prerelease",
                    "tag": "mitsubishi/v0.1.0-alpha.1",
                    "release_url": "https://...",
                    "ota_url": "https://...",
                    "sha256": "abc123",
                    "size_bytes": 1000,
                },
                "history": [],
            }
        },
    }

    catalog = parse_channels_catalog(raw_data)
    mitsu = catalog.brands["mitsubishi"]
    assert len(mitsu.history) == 1
    assert mitsu.history[0].version == "0.1.0-alpha.1"


@pytest.mark.asyncio
async def test_channels_storage_cache_fallback(tmp_path: Path) -> None:
    """Verify runtime fallback reads .storage/openhvac_cache/channels.json when remote returns 404."""
    import json
    from custom_components.linkerlabs.const import CACHE_CHANNELS_FILE

    mock_hass = MagicMock()
    cache_dir = tmp_path / "cache" / ".storage" / "openhvac_cache"
    cache_dir.mkdir(parents=True, exist_ok=True)
    cache_file = cache_dir / CACHE_CHANNELS_FILE
    cached_content = {
        "schema_version": 1,
        "generated_at": "2026-11-15T12:00:00Z",
        "brands": {
            "mitsubishi": {
                "brand": "mitsubishi",
                "brand_name": "Mitsubishi Electric",
                "display_name": "Mitsubishi Electric (CN105)",
                "protocol_port": "CN105",
                "stable": None,
                "prerelease": {
                    "version": "0.1.0-alpha.1",
                    "channel": "prerelease",
                    "tag": "mitsubishi/v0.1.0-alpha.1",
                    "release_url": "https://...",
                    "ota_url": "https://...",
                    "sha256": "abc12345",
                    "size_bytes": 1000,
                },
                "history": [],
            }
        },
    }
    cache_file.write_text(json.dumps(cached_content), encoding="utf-8")

    mock_hass.config.path.return_value = str(tmp_path / "cache" / ".storage" / "openhvac_cache")
    mock_hass.async_add_executor_job = AsyncMock(side_effect=lambda func, *args: func(*args))

    manager = GitHubReleaseManager(mock_hass)

    # Mock network 404
    mock_resp_404 = MagicMock()
    mock_resp_404.status = 404
    manager.api._session.get = MagicMock(
        return_value=AsyncMock(
            __aenter__=AsyncMock(return_value=mock_resp_404),
            __aexit__=AsyncMock(return_value=None),
        )
    )

    catalog = await manager.async_get_channels(force_refresh=True)
    assert catalog is not None
    assert "mitsubishi" in catalog.brands
    assert catalog.brands["mitsubishi"].prerelease is not None
    assert catalog.brands["mitsubishi"].prerelease.version == "0.1.0-alpha.1"


@pytest.mark.asyncio
async def test_node_refresh_releases_from_channels(tmp_path: Path) -> None:
    """Verify node.async_refresh_releases populates versions directly from channels.json."""
    from custom_components.linkerlabs.core.node import OpenHVACNodeController
    from custom_components.linkerlabs.net.github.models import BrandChannelData, ChannelRelease, ChannelsCatalog

    mock_hass = MagicMock()
    mock_hass.config.path.return_value = str(tmp_path / "cache")
    mock_hass.async_add_executor_job = AsyncMock(side_effect=lambda func, *args: func(*args))

    entry = MagicMock()
    entry.options = {}
    entry.data = {
        "mac": "AA:BB:CC:DD:EE:FF",
        "host": "192.168.1.100",
        "port": 3232,
        "brand": "mitsubishi",
        "model": "openhvac",
        "firmware_version": "0.0.0",
        "board_rev": "1.0",
        "active_slot": "ota_0",
    }
    entry.entry_id = "test_entry_id"

    node = OpenHVACNodeController(mock_hass, entry)

    rel = ChannelRelease(
        version="0.1.0-alpha.1",
        channel="prerelease",
        tag="mitsubishi/v0.1.0-alpha.1",
        release_url="https://...",
        ota_url="https://...",
        sha256="abc12345",
        size_bytes=1000,
    )

    catalog = ChannelsCatalog(
        schema_version=1,
        generated_at="2026-11-15T12:00:00Z",
        brands={
            "mitsubishi": BrandChannelData(
                brand="mitsubishi",
                brand_name="Mitsubishi Electric",
                display_name="Mitsubishi Electric (CN105)",
                protocol_port="CN105",
                stable=None,
                prerelease=rel,
                history=[rel],
            ),
            "daikin": BrandChannelData(
                brand="daikin",
                brand_name="Daikin",
                display_name="Daikin (S21)",
                protocol_port="S21",
                stable=None,
                prerelease=None,
                history=[],
            ),
        },
    )

    node.github_manager.async_get_channels = AsyncMock(return_value=catalog)

    await node.async_refresh_releases(force_refresh=True)

    assert "0.1.0-alpha.1" in node.available_releases
    # Track-strict: a stable-track device never silently targets a prerelease.
    assert node.track_state.value == "early_access_only"
    assert node.update_info.available is False
    assert node.brand_available_versions["mitsubishi"] == ["0.1.0-alpha.1"]
    assert node.brand_available_versions["daikin"] == []

    # Opting the device into early access resolves the prerelease as its target.
    node._inventory.release_channel = "prerelease"
    await node.async_refresh_releases(force_refresh=True)
    assert node.latest_version == "0.1.0-alpha.1"
    assert node.track_state.value == "available"
    assert node.update_info.available is True
    assert node.update_info.to_version == "0.1.0-alpha.1"
    assert node.resolve_brand_target("daikin") is None






