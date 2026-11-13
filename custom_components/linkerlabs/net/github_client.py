"""GitHub Releases client and Firmware Catalog Facade for LinkerLabs OpenHVAC."""

from __future__ import annotations

import logging
from pathlib import Path
from typing import Any

from homeassistant.core import HomeAssistant

from ..const import CACHE_DIR_NAME
from .github.api import GitHubApiClient
from .github.downloader import FirmwareDownloader
from .github.models import (
    BrandDescriptor,
    ReleaseDescriptor,
    ResolvedFirmware,
    normalize_brand,
    normalize_version,
    parse_release_tag,
    semver_sort_key,
)

_LOGGER = logging.getLogger(__name__)

# Re-export public models and normalization utilities for 100% backward compatibility
__all__ = [
    "BrandDescriptor",
    "ReleaseDescriptor",
    "ResolvedFirmware",
    "GitHubReleaseManager",
    "normalize_brand",
    "normalize_version",
    "parse_release_tag",
    "semver_sort_key",
]


class GitHubReleaseManager:
    """Facade orchestrating GitHub API queries, local release caching, and binary downloading."""

    def __init__(self, hass: HomeAssistant, token: str | None = None) -> None:
        """Initialize the release manager facade."""
        self.hass = hass
        self._cache_dir: Path = Path(hass.config.path(".storage", CACHE_DIR_NAME))
        self._releases_dir: Path = Path(__file__).parents[1] / "releases"

        self.api = GitHubApiClient(
            hass=hass,
            cache_dir=self._cache_dir,
            releases_dir=self._releases_dir,
            token=token,
        )
        self.downloader = FirmwareDownloader(
            hass=hass,
            api_client=self.api,
            cache_dir=self._cache_dir,
            releases_dir=self._releases_dir,
        )

    def _resolve_token(self) -> str | None:
        return self.api.resolve_token()

    def _get_api_headers(self, accept: str = "application/vnd.github.v3+json") -> dict[str, str]:
        return self.api.get_api_headers(accept)

    async def async_init(self) -> None:
        """Ensure local cache directory exists."""
        await self.downloader.async_init()

    async def async_get_releases(self, force_refresh: bool = False) -> list[dict[str, Any]]:
        """Fetch all official GitHub releases with HTTP ETag rate-limit protection and local fallback."""
        return await self.api.async_get_releases(force_refresh=force_refresh)

    async def async_get_release_descriptors(
        self, force_refresh: bool = False
    ) -> list[ReleaseDescriptor]:
        """Fetch all releases converted into structured ReleaseDescriptors."""
        releases = await self.async_get_releases(force_refresh=force_refresh)
        descriptors: list[ReleaseDescriptor] = []
        for r in releases:
            tag = r.get("tag_name", "")
            if not tag:
                continue
            parsed = parse_release_tag(tag)
            is_pre = parsed["is_prerelease"] or bool(r.get("prerelease", False))
            assets = [
                a.get("name", "")
                for a in r.get("assets", [])
                if isinstance(a, dict) and a.get("name")
            ]
            descriptors.append(
                ReleaseDescriptor(
                    tag=tag,
                    clean_version=parsed["clean_version"],
                    brand=parsed["brand"],
                    is_prerelease=is_pre,
                    prerelease_stage=parsed["prerelease_stage"],
                    scope=parsed["scope"],
                    name=r.get("name") or tag,
                    body=r.get("body") or "",
                    published_at=r.get("published_at"),
                    assets=assets,
                )
            )
        return descriptors

    async def async_get_versions_for_brand(
        self,
        brand: str,
        include_prereleases: bool = True,
        force_refresh: bool = False,
    ) -> list[ReleaseDescriptor]:
        """Return all matching releases for a specific brand, sorted latest first."""
        target_brand = normalize_brand(brand)
        descriptors = await self.async_get_release_descriptors(force_refresh=force_refresh)
        brand_releases: list[ReleaseDescriptor] = []

        for d in descriptors:
            if not include_prereleases and d.is_prerelease:
                continue
            if d.brand and d.brand == target_brand:
                brand_releases.append(d)
            elif d.brand is None:
                brand_releases.append(d)

        brand_releases.sort(
            key=lambda x: semver_sort_key(x.clean_version), reverse=True
        )
        return brand_releases

    async def async_get_latest_release_for_brand(
        self,
        brand: str,
        include_prereleases: bool = False,
        force_refresh: bool = False,
    ) -> ReleaseDescriptor | None:
        """Resolve the latest available release for a specific brand."""
        releases = await self.async_get_versions_for_brand(
            brand,
            include_prereleases=include_prereleases,
            force_refresh=force_refresh,
        )
        return releases[0] if releases else None

    async def async_get_available_versions(
        self,
        brand: str | None = None,
        include_prereleases: bool = True,
        force_refresh: bool = False,
    ) -> list[str]:
        """Return clean list of available versions for a brand or fleet directly from Git."""
        if brand:
            brand_releases = await self.async_get_versions_for_brand(
                brand,
                include_prereleases=include_prereleases,
                force_refresh=force_refresh,
            )
            return [r.clean_version for r in brand_releases]

        releases = await self.async_get_releases(force_refresh=force_refresh)
        return [
            parse_release_tag(r["tag_name"])["clean_version"]
            for r in releases
            if "tag_name" in r
        ]

    async def async_get_available_version_tags(self) -> list[str]:
        """Alias for async_get_available_versions."""
        return await self.async_get_available_versions()

    async def async_get_release_manifest(
        self,
        release_tag: str | None = None,
        brand: str | None = None,
        force_refresh: bool = False,
    ) -> dict[str, Any] | None:
        """Download or resolve release_manifest.json for a release tag."""
        return await self.downloader.async_get_release_manifest(
            release_tag=release_tag, brand=brand, force_refresh=force_refresh
        )

    async def async_get_brand_descriptors(
        self, release_tag: str | None = None, brand: str | None = None
    ) -> dict[str, BrandDescriptor]:
        """Extract all brand descriptors dynamically from release_manifest.json."""
        manifest = await self.async_get_release_manifest(release_tag, brand=brand)
        return await self.downloader.async_get_brand_descriptors(
            release_tag=release_tag, brand=brand, manifest=manifest
        )

    async def async_get_available_brands(
        self, release_tag: str | None = None, brand: str | None = None
    ) -> list[str]:
        """Extract available brand keys dynamically from release_manifest.json."""
        descriptors = await self.async_get_brand_descriptors(release_tag, brand=brand)
        if descriptors:
            return list(descriptors.keys())
        return await self.downloader.async_get_available_brands(release_tag, brand)

    async def async_get_available_brands_for_release(self, release_tag: str) -> list[str]:
        """Alias for async_get_available_brands."""
        return await self.async_get_available_brands(release_tag)

    async def async_download_binary(
        self, release_tag: str, brand: str, board_rev: str
    ) -> tuple[Path | None, str | None]:
        """Resolve matching differential .ota.bin asset, verify SHA-256, and return local path."""
        manifest = await self.async_get_release_manifest(release_tag, brand=brand)
        return await self.downloader.async_download_binary(
            release_tag=release_tag, brand=brand, board_rev=board_rev, manifest=manifest
        )

    async def async_get_release_notes(
        self, release_tag: str | None = None, brand: str | None = None
    ) -> str | None:
        """Fetch release body/notes for a given release tag from cache or GitHub."""
        return await self.api.async_get_release_notes(release_tag=release_tag, brand=brand)

    @staticmethod
    def _compute_file_sha256(path: Path) -> str:
        """Synchronously compute SHA-256 of file in executor thread."""
        return FirmwareDownloader._compute_file_sha256(path)
