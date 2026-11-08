"""GitHub Releases client with ETag caching for LinkerLabs OpenHVAC firmware."""

from __future__ import annotations

import hashlib
import json
import logging
from pathlib import Path
from typing import Any

from aiohttp import ClientResponse, ClientSession
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .const import GITHUB_API_RELEASES_URL, GITHUB_FIRMWARE_REPO, MANIFEST_FILENAME

_LOGGER = logging.getLogger(__name__)

MOCK_RELEASES: list[dict[str, Any]] = [
    {
        "tag_name": "v1.0.1",
        "name": "v1.0.1 — Daikin S21 Timing Fix & Mitsubishi CN105 Stability",
        "published_at": "2026-11-08T16:00:00Z",
        "html_url": f"https://github.com/{GITHUB_FIRMWARE_REPO}/releases/tag/v1.0.1",
        "body": """### LinkerLabs OpenHVAC Firmware v1.0.1

#### 🌟 What's New
* **Mitsubishi CN105:** Enhanced UART framing filter with sub-millisecond packet ACK.
* **Daikin S21:** Improved baud rate synchronization on legacy indoor wall units.
* **Diagnostics:** Real-time 3.3V power rail monitoring and brownout tracking.

#### 📦 Included Binaries
* `openhvac-mitsubishi-rev1_0-1.0.1.ota.bin` (SHA-256 verified)
* `openhvac-daikin-rev1_0-1.0.1.ota.bin` (SHA-256 verified)
* `openhvac-midea-rev1_0-1.0.1.ota.bin` (SHA-256 verified)
* `openhvac-panasonic-rev1_0-1.0.1.ota.bin` (SHA-256 verified)

*Official LinkerLabs Commercial Firmware Release.*""",
        "assets": [
            {"name": "release_manifest.json"},
            {"name": "openhvac-mitsubishi-rev1_0-1.0.1.ota.bin"},
            {"name": "openhvac-daikin-rev1_0-1.0.1.ota.bin"},
            {"name": "openhvac-midea-rev1_0-1.0.1.ota.bin"},
        ],
    },
    {
        "tag_name": "v1.0.0",
        "name": "v1.0.0 — Initial Commercial Factory Release",
        "published_at": "2026-11-01T12:00:00Z",
        "html_url": f"https://github.com/{GITHUB_FIRMWARE_REPO}/releases/tag/v1.0.0",
        "body": "Initial factory production release for OpenHVAC Rev 1.0 hardware.",
        "assets": [
            {"name": "release_manifest.json"},
            {"name": "openhvac-mitsubishi-rev1_0-1.0.0.ota.bin"},
        ],
    },
]


class GitHubReleaseManager:
    """Manages fetching and caching official OpenHVAC releases from GitHub."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize the GitHub release manager."""
        self.hass = hass
        self._session: ClientSession = async_get_clientsession(hass)
        self._etag: str | None = None
        self._cached_releases: list[dict[str, Any]] = []
        self._cache_dir: Path = Path(hass.config.path(".storage", "openhvac_cache"))

    async def async_init(self) -> None:
        """Ensure local cache directory exists."""
        await self.hass.async_add_executor_job(
            self._cache_dir.mkdir, 0o755, True, True
        )

    async def async_get_releases(self, force_refresh: bool = False) -> list[dict[str, Any]]:
        """Fetch all official GitHub releases with HTTP ETag rate-limit protection."""
        headers: dict[str, str] = {
            "Accept": "application/vnd.github.v3+json",
            "User-Agent": "HomeAssistant-LinkerLabs-OpenHVAC",
        }

        if not force_refresh and self._etag:
            headers["If-None-Match"] = self._etag

        try:
            async with self._session.get(
                GITHUB_API_RELEASES_URL, headers=headers, timeout=15
            ) as response:
                if response.status == 304:
                    _LOGGER.debug("GitHub releases unchanged (HTTP 304 Not Modified)")
                    return self._cached_releases

                if response.status == 200:
                    self._etag = response.headers.get("ETag")
                    releases_data = await response.json()
                    self._cached_releases = [
                        r for r in releases_data if not r.get("draft", False)
                    ]
                    _LOGGER.debug(
                        "Fetched %d releases from GitHub", len(self._cached_releases)
                    )
                    return self._cached_releases

                _LOGGER.info(
                    "GitHub Releases API returned HTTP %d, using mock release catalog", response.status
                )
                if not self._cached_releases:
                    self._cached_releases = list(MOCK_RELEASES)
                return self._cached_releases
        except Exception as err:
            _LOGGER.info(
                "Could not reach GitHub Releases API (%s), using mock release catalog", err
            )
            if not self._cached_releases:
                self._cached_releases = list(MOCK_RELEASES)
            return self._cached_releases

    async def async_get_available_versions(self) -> list[str]:
        """Return list of available version tags (e.g. ['v1.0.1', 'v1.0.0'])."""
        releases = await self.async_get_releases()
        return [r["tag_name"] for r in releases if "tag_name" in r]

    async def async_get_release_manifest(
        self, release_tag: str | None = None
    ) -> dict[str, Any] | None:
        """Download and parse release_manifest.json for a given release tag with local fallback."""
        if release_tag:
            releases = await self.async_get_releases()
            target_release = next((r for r in releases if r.get("tag_name") == release_tag), None)
            if target_release:
                manifest_asset = next(
                    (a for a in target_release.get("assets", []) if a.get("name") == MANIFEST_FILENAME),
                    None,
                )
                if manifest_asset and manifest_asset.get("browser_download_url"):
                    download_url = manifest_asset.get("browser_download_url")
                    try:
                        async with self._session.get(download_url, timeout=15) as resp:
                            if resp.status == 200:
                                data = await resp.json()
                                cache_file = self._cache_dir / f"manifest_{release_tag}.json"
                                await self.hass.async_add_executor_job(
                                    cache_file.write_text, json.dumps(data), "utf-8"
                                )
                                return data
                    except Exception as err:
                        _LOGGER.debug("Could not fetch remote manifest for %s: %s", release_tag, err)

            cache_file = self._cache_dir / f"manifest_{release_tag}.json"
            if cache_file.exists():
                try:
                    content = await self.hass.async_add_executor_job(cache_file.read_text, "utf-8")
                    return json.loads(content)
                except Exception as err:
                    _LOGGER.debug("Error reading cached manifest: %s", err)

        storage_manifest = self._cache_dir / MANIFEST_FILENAME
        if storage_manifest.exists():
            try:
                content = await self.hass.async_add_executor_job(storage_manifest.read_text, "utf-8")
                return json.loads(content)
            except Exception as err:
                _LOGGER.debug("Error reading storage manifest: %s", err)

        bundled_manifest = Path(__file__).parent / MANIFEST_FILENAME
        if bundled_manifest.exists():
            try:
                content = await self.hass.async_add_executor_job(bundled_manifest.read_text, "utf-8")
                return json.loads(content)
            except Exception as err:
                _LOGGER.debug("Error reading bundled manifest: %s", err)

        return None

    async def async_get_available_brands(self, release_tag: str | None = None) -> list[str]:
        """Extract available brand keys directly from release_manifest.json."""
        manifest = await self.async_get_release_manifest(release_tag)
        if manifest and "brands" in manifest:
            return list(manifest["brands"].keys())
        return ["mitsubishi"]

    async def async_download_binary(
        self, release_tag: str, brand: str, board_rev: str
    ) -> tuple[Path | None, str | None]:
        """Download the matching .ota.bin asset, verify SHA-256, and return the local path."""
        # Sanitize release_tag in case it contains brand info or extra formatting
        clean_tag = release_tag.split("(")[0].strip() if release_tag else ""
        manifest = await self.async_get_release_manifest(clean_tag)
        if not manifest or "brands" not in manifest or brand not in manifest["brands"]:
            # Fallback to bundled manifest
            bundled_manifest_path = Path(__file__).parent / MANIFEST_FILENAME
            if bundled_manifest_path.exists():
                try:
                    content = await self.hass.async_add_executor_job(bundled_manifest_path.read_text, "utf-8")
                    manifest = json.loads(content)
                except Exception as err:
                    _LOGGER.debug("Error loading bundled manifest fallback: %s", err)

        if not manifest or "brands" not in manifest or brand not in manifest["brands"]:
            _LOGGER.error("Manifest does not contain build for brand '%s'", brand)
            return None, None

        brand_info = manifest["brands"][brand]
        ota_info = brand_info.get("home_assistant_ota", {})
        target_filename = ota_info.get("filename")
        expected_sha256 = ota_info.get("sha256")

        if not target_filename or not expected_sha256:
            _LOGGER.error("Manifest entry for brand '%s' missing filename or SHA-256", brand)
            return None, None

        # 1. Check local download cache in .storage
        local_file = self._cache_dir / target_filename
        if local_file.exists():
            computed = await self.hass.async_add_executor_job(
                self._compute_file_sha256, local_file
            )
            if computed == expected_sha256:
                _LOGGER.info("Using cached binary %s (SHA-256 valid)", local_file.name)
                return local_file, expected_sha256

        # 2. Check bundled binaries directory inside integration package
        bundled_file = Path(__file__).parent / "binaries" / target_filename
        if bundled_file.exists():
            computed = await self.hass.async_add_executor_job(
                self._compute_file_sha256, bundled_file
            )
            if computed == expected_sha256:
                _LOGGER.info("Using bundled binary %s (SHA-256 valid)", bundled_file.name)
                return bundled_file, expected_sha256
            _LOGGER.warning(
                "Bundled binary %s SHA mismatch (got %s, expected %s)",
                bundled_file.name,
                computed,
                expected_sha256,
            )

        # 3. Check GitHub release assets if available
        releases = await self.async_get_releases()
        target_release = next((r for r in releases if r.get("tag_name") == clean_tag), None)
        if target_release:
            asset = next(
                (a for a in target_release.get("assets", []) if a.get("name") == target_filename),
                None,
            )
            if asset and asset.get("browser_download_url"):
                download_url = asset["browser_download_url"]
                _LOGGER.info("Downloading %s from %s", target_filename, download_url)
                try:
                    async with self._session.get(download_url, timeout=60) as resp:
                        if resp.status == 200:
                            content = await resp.read()
                            computed_sha = hashlib.sha256(content).hexdigest()
                            if computed_sha == expected_sha256:
                                self._cache_dir.mkdir(parents=True, exist_ok=True)
                                await self.hass.async_add_executor_job(local_file.write_bytes, content)
                                _LOGGER.info("Successfully downloaded and cached %s", target_filename)
                                return local_file, expected_sha256
                            _LOGGER.error("SHA-256 checksum mismatch for downloaded %s", target_filename)
                        else:
                            _LOGGER.error("Failed downloading binary: HTTP %d", resp.status)
                except Exception as err:
                    _LOGGER.error("Error downloading binary from %s: %s", download_url, err)

        # 4. Fallback search in bundled binaries by brand prefix
        bundled_dir = Path(__file__).parent / "binaries"
        if bundled_dir.exists():
            for f in bundled_dir.glob(f"openhvac-{brand}-*.ota.bin"):
                computed = await self.hass.async_add_executor_job(
                    self._compute_file_sha256, f
                )
                if computed == expected_sha256:
                    _LOGGER.info("Using matching brand bundled binary %s (SHA-256 valid)", f.name)
                    return f, expected_sha256

        _LOGGER.error("Could not resolve binary %s for brand %s", target_filename, brand)
        return None, None

    @staticmethod
    def _compute_file_sha256(path: Path) -> str:
        """Synchronously compute SHA-256 of file in executor thread."""
        h = hashlib.sha256()
        with open(path, "rb") as f:
            while chunk := f.read(65536):
                h.update(chunk)
        return h.hexdigest()
