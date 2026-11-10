"""GitHub Releases client and Firmware Catalog for LinkerLabs OpenHVAC."""

from __future__ import annotations

from dataclasses import dataclass
import hashlib
import json
import logging
from pathlib import Path
from typing import Any

from aiohttp import ClientSession
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from ..const import GITHUB_API_RELEASES_URL, GITHUB_FIRMWARE_REPO, MANIFEST_FILENAME

_LOGGER = logging.getLogger(__name__)

SUPPORTED_CANONICAL_BRANDS: tuple[str, ...] = (
    "mitsubishi",
    "daikin",
    "hisense",
    "midea",
    "panasonic",
)


def normalize_brand(raw_brand: str | None) -> str:
    """Normalize any raw brand slug, project name, or label to canonical key."""
    if not raw_brand:
        return "mitsubishi"
    s = raw_brand.lower().strip()
    if "." in s:
        s = s.split(".")[-1]
    if s.startswith("openhvac-"):
        s = s.replace("openhvac-", "")
    if "(" in s:
        s = s.split("(")[0].strip()
    for brand_key in SUPPORTED_CANONICAL_BRANDS:
        if brand_key in s:
            return brand_key
    return s


def normalize_version(raw_version: str | None) -> str:
    """Normalize version string by stripping display decorations and whitespace."""
    if not raw_version:
        return "v1.0.0"
    v = raw_version.split("(")[0].strip()
    if not v.startswith("v") and v and v[0].isdigit():
        v = f"v{v}"
    return v


@dataclass
class ResolvedFirmware:
    """Resolved firmware binary metadata and local path."""

    brand: str
    version: str
    filename: str
    sha256: str
    path: Path


class GitHubReleaseManager:
    """Manages fetching, caching, and resolving OpenHVAC firmware releases."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize the GitHub release and catalog manager."""
        self.hass = hass
        self._session: ClientSession = async_get_clientsession(hass)
        self._etag: str | None = None
        self._cached_releases: list[dict[str, Any]] = []
        self._cache_dir: Path = Path(hass.config.path(".storage", "openhvac_cache"))
        self._releases_dir: Path = Path(__file__).parents[1] / "releases"

    async def async_init(self) -> None:
        """Ensure local cache directory exists."""
        await self.hass.async_add_executor_job(
            self._cache_dir.mkdir, 0o755, True, True
        )

    async def async_get_releases(self, force_refresh: bool = False) -> list[dict[str, Any]]:
        """Fetch all official GitHub releases with HTTP ETag rate-limit protection and local fallback."""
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
                    cache_file = self._cache_dir / "releases.json"
                    await self.hass.async_add_executor_job(
                        cache_file.write_text, json.dumps(self._cached_releases), "utf-8"
                    )
                    return self._cached_releases

                _LOGGER.info(
                    "GitHub Releases API returned HTTP %d, falling back to local catalog", response.status
                )
        except Exception as err:
            _LOGGER.debug("Could not reach GitHub Releases API (%s), checking local catalog", err)

        # 1. Fallback: check cached releases.json in .storage
        cached_file = self._cache_dir / "releases.json"
        if cached_file.exists():
            try:
                content = await self.hass.async_add_executor_job(cached_file.read_text, "utf-8")
                self._cached_releases = json.loads(content)
                return self._cached_releases
            except Exception as err:
                _LOGGER.debug("Error reading cached releases: %s", err)

        # 2. Fallback: check bundled releases directory
        if self._releases_dir.exists():
            bundled_tags = [
                d.name for d in self._releases_dir.iterdir() if d.is_dir()
            ]
            if bundled_tags:
                self._cached_releases = [
                    {
                        "tag_name": tag,
                        "name": f"OpenHVAC Release {tag}",
                        "body": "Bundled local release catalog",
                        "assets": [],
                    }
                    for tag in sorted(bundled_tags, reverse=True)
                ]
                return self._cached_releases

        # 3. Last fallback: root release_manifest.json
        root_manifest = Path(__file__).parents[1] / MANIFEST_FILENAME
        if root_manifest.exists():
            try:
                content = await self.hass.async_add_executor_job(root_manifest.read_text, "utf-8")
                manifest_data = json.loads(content)
                tag = manifest_data.get("version", "v1.0.0")
                if not tag.startswith("v"):
                    tag = f"v{tag}"
                self._cached_releases = [
                    {
                        "tag_name": tag,
                        "name": f"OpenHVAC Release {tag}",
                        "body": "Bundled local release manifest",
                        "assets": [],
                    }
                ]
                return self._cached_releases
            except Exception as err:
                _LOGGER.debug("Error reading root manifest fallback: %s", err)

        return self._cached_releases

    async def async_get_latest_release(self) -> dict[str, Any] | None:
        """Return the latest release dict from GitHub or local cache."""
        releases = await self.async_get_releases()
        if not releases:
            return None
        return releases[0]

    async def async_get_available_version_tags(self) -> list[str]:
        """Return clean sorted list of release tags."""
        releases = await self.async_get_releases()
        tags = [r.get("tag_name") for r in releases if r.get("tag_name")]
        return tags

    async def async_get_release_manifest(self, release_tag: str) -> dict[str, Any] | None:
        """Download or resolve release_manifest.json for a release tag."""
        clean_tag = normalize_version(release_tag)
        await self.async_init()

        # 1. Check cached release manifest in .storage
        cached_manifest = self._cache_dir / f"manifest_{clean_tag}.json"
        if cached_manifest.exists():
            try:
                content = await self.hass.async_add_executor_job(cached_manifest.read_text, "utf-8")
                return json.loads(content)
            except Exception as err:
                _LOGGER.debug("Error reading cached tag manifest: %s", err)

        # 2. Check bundled release structure: releases/{tag}/release_manifest.json
        bundled_tag_manifest = self._releases_dir / clean_tag / MANIFEST_FILENAME
        if bundled_tag_manifest.exists():
            try:
                content = await self.hass.async_add_executor_job(bundled_tag_manifest.read_text, "utf-8")
                return json.loads(content)
            except Exception as err:
                _LOGGER.debug("Error reading bundled tag manifest: %s", err)

        # 3. Check integration root release_manifest.json
        root_manifest = Path(__file__).parents[1] / MANIFEST_FILENAME
        if root_manifest.exists():
            try:
                content = await self.hass.async_add_executor_job(root_manifest.read_text, "utf-8")
                return json.loads(content)
            except Exception as err:
                _LOGGER.debug("Error reading root manifest: %s", err)

        # 4. Check if remote download is possible from GitHub Releases
        releases = await self.async_get_releases()
        target_release = next((r for r in releases if r.get("tag_name") == clean_tag), None)
        if target_release:
            manifest_asset = next(
                (a for a in target_release.get("assets", []) if a.get("name") == MANIFEST_FILENAME),
                None,
            )
            if manifest_asset and manifest_asset.get("browser_download_url"):
                url = manifest_asset["browser_download_url"]
                try:
                    async with self._session.get(url, timeout=30) as resp:
                        if resp.status == 200:
                            data = await resp.json()
                            await self.hass.async_add_executor_job(
                                cached_manifest.write_text, json.dumps(data), "utf-8"
                            )
                            return data
                except Exception as err:
                    _LOGGER.warning("Could not download release manifest from %s: %s", url, err)

        return None

    async def async_get_available_brands_for_release(self, release_tag: str) -> list[str]:
        """Extract available brand keys dynamically from release_manifest.json."""
        manifest = await self.async_get_release_manifest(release_tag)
        if not manifest:
            return list(SUPPORTED_CANONICAL_BRANDS)

        brands: list[str] = []
        for asset in manifest.get("assets", []):
            brand = asset.get("brand")
            if brand and brand not in brands:
                brands.append(brand)
        return brands or list(SUPPORTED_CANONICAL_BRANDS)

    async def async_get_release_notes(self, release_tag: str | None = None) -> str | None:
        """Fetch changelog / release notes description for a release."""
        releases = await self.async_get_releases()
        if not releases:
            return None

        clean_tag = normalize_version(release_tag) if release_tag else None
        target_release = None
        if clean_tag:
            target_release = next((r for r in releases if r.get("tag_name") == clean_tag), None)

        if not target_release and releases:
            target_release = releases[0]

        return target_release.get("body") if target_release else None

    async def async_resolve_firmware_binary(
        self,
        brand: str,
        version: str,
        board_rev: str = "rev1_0",
    ) -> ResolvedFirmware:
        """Resolve, download (if needed), and SHA-256 verify a target differential firmware binary."""
        canonical_brand = normalize_brand(brand)
        canonical_version = normalize_version(version)

        manifest = await self.async_get_release_manifest(canonical_version)
        if not manifest:
            raise FileNotFoundError(
                f"Release manifest for {canonical_version} could not be resolved or downloaded."
            )

        target_asset: dict[str, Any] | None = None
        for asset in manifest.get("assets", []):
            asset_brand = normalize_brand(asset.get("brand"))
            asset_rev = asset.get("hardware_revision", "rev1_0")
            if asset_brand == canonical_brand and (asset_rev == board_rev or asset_rev == "rev1_0"):
                target_asset = asset
                break

        if not target_asset:
            raise FileNotFoundError(
                f"No matching firmware binary found in manifest {canonical_version} for brand '{canonical_brand}' ({board_rev})"
            )

        filename: str = target_asset["filename"]
        expected_sha256: str = target_asset["sha256"]

        # 1. Check local cache directory
        cache_path = self._cache_dir / filename
        if cache_path.exists():
            if await self._async_verify_sha256(cache_path, expected_sha256):
                _LOGGER.debug("Resolved valid cached firmware binary: %s", cache_path)
                return ResolvedFirmware(
                    brand=canonical_brand,
                    version=canonical_version,
                    filename=filename,
                    sha256=expected_sha256,
                    path=cache_path,
                )

        # 2. Check bundled local releases directory
        bundled_path = self._releases_dir / canonical_version / filename
        if bundled_path.exists():
            if await self._async_verify_sha256(bundled_path, expected_sha256):
                _LOGGER.debug("Resolved valid bundled firmware binary: %s", bundled_path)
                return ResolvedFirmware(
                    brand=canonical_brand,
                    version=canonical_version,
                    filename=filename,
                    sha256=expected_sha256,
                    path=bundled_path,
                )

        # 3. Download from GitHub Releases
        releases = await self.async_get_releases()
        target_release = next((r for r in releases if r.get("tag_name") == canonical_version), None)
        if not target_release:
            raise FileNotFoundError(f"GitHub release tag '{canonical_version}' not found")

        asset_meta = next(
            (a for a in target_release.get("assets", []) if a.get("name") == filename),
            None,
        )
        if not asset_meta or not asset_meta.get("browser_download_url"):
            raise FileNotFoundError(
                f"Binary asset '{filename}' not found on GitHub release '{canonical_version}'"
            )

        download_url = asset_meta["browser_download_url"]
        _LOGGER.info(
            "Downloading firmware binary %s from %s...",
            filename,
            download_url,
        )

        async with self._session.get(download_url, timeout=60) as resp:
            if resp.status != 200:
                raise RuntimeError(
                    f"Download of {filename} failed with HTTP status {resp.status}"
                )
            binary_bytes = await resp.read()

        temp_path = self._cache_dir / f"{filename}.part"
        await self.hass.async_add_executor_job(temp_path.write_bytes, binary_bytes)

        if not await self._async_verify_sha256(temp_path, expected_sha256):
            await self.hass.async_add_executor_job(temp_path.unlink, True)
            raise ValueError(
                f"SHA-256 verification failed for downloaded binary {filename}"
            )

        await self.hass.async_add_executor_job(temp_path.rename, cache_path)
        _LOGGER.info(
            "Successfully downloaded and verified %s (SHA-256: %s)",
            filename,
            expected_sha256[:12],
        )

        return ResolvedFirmware(
            brand=canonical_brand,
            version=canonical_version,
            filename=filename,
            sha256=expected_sha256,
            path=cache_path,
        )

    async def _async_verify_sha256(self, path: Path, expected_sha: str) -> bool:
        """Verify file SHA-256 hash in a background thread."""
        def _calc() -> str:
            h = hashlib.sha256()
            with path.open("rb") as f:
                for chunk in iter(lambda: f.read(65536), b""):
                    h.update(chunk)
            return h.hexdigest().lower()

        try:
            actual = await self.hass.async_add_executor_job(_calc)
            return actual == expected_sha.lower()
        except OSError as err:
            _LOGGER.debug("Could not verify SHA-256 for %s: %s", path, err)
            return False

    @staticmethod
    def _compute_file_sha256(path: Path) -> str:
        """Synchronously compute SHA-256 of file in executor thread."""
        h = hashlib.sha256()
        with open(path, "rb") as f:
            while chunk := f.read(65536):
                h.update(chunk)
        return h.hexdigest()

    async def async_get_release_notes(self, release_tag: str | None = None) -> str | None:
        """Fetch release body/notes for a given release tag from cache or GitHub."""
        releases = await self.async_get_releases()
        if not releases:
            return None

        clean_tag = normalize_version(release_tag) if release_tag else None
        for release in releases:
            tag = release.get("tag_name")
            if not clean_tag or tag == clean_tag or normalize_version(tag) == clean_tag:
                return release.get("body") or f"Release notes for {tag or clean_tag}"

        return None
