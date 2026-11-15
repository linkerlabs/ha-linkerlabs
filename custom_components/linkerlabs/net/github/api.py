"""GitHub REST API Client with HTTP ETag caching and local fallback for OpenHVAC."""

from __future__ import annotations

import json
import logging
import os
from pathlib import Path
from typing import Any

from aiohttp import ClientSession
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from ...const import (
    CACHE_CHANNELS_FILE,
    CACHE_RELEASES_FILE,
    CHANNELS_FILENAME,
    CHANNELS_PAGES_URL,
    CHANNELS_RAW_URL,
    CONF_GITHUB_TOKEN,
    DOMAIN,
    ENV_GITHUB_TOKEN,
    GITHUB_API_RELEASES_URL,
    GITHUB_FIRMWARE_REPO,
    GITHUB_TIMEOUT_MANIFEST_SEC,
    GITHUB_TIMEOUT_RELEASES_SEC,
    MANIFEST_FILENAME,
)
from .models import normalize_brand, normalize_version, parse_release_tag

_LOGGER = logging.getLogger(__name__)


class GitHubApiClient:
    """Manages raw HTTP requests to GitHub Releases API with rate-limit protection."""

    def __init__(
        self,
        hass: HomeAssistant,
        cache_dir: Path,
        releases_dir: Path,
        token: str | None = None,
    ) -> None:
        """Initialize the API client."""
        self.hass = hass
        self._session: ClientSession = async_get_clientsession(hass)
        self._token: str | None = token
        self._etag: str | None = None
        self._channels_etag: str | None = None
        self._cached_releases: list[dict[str, Any]] = []
        self._cached_channels: dict[str, Any] | None = None
        self._cache_dir = cache_dir
        self._releases_dir = releases_dir

    def resolve_token(self) -> str | None:
        """Resolve token from client param, HA config entries, env, or Git Credential Manager."""
        if self._token and self._token.strip():
            return self._token.strip()

        if hasattr(self.hass, "config_entries") and self.hass.config_entries:
            for entry in self.hass.config_entries.async_entries(DOMAIN):
                t = entry.options.get(CONF_GITHUB_TOKEN) or entry.data.get(CONF_GITHUB_TOKEN)
                if t and str(t).strip():
                    return str(t).strip()

        token = (
            os.environ.get(ENV_GITHUB_TOKEN)
            or os.environ.get("GITHUB_TOKEN")
            or os.environ.get("GH_TOKEN")
        )
        if token and token.strip():
            return token.strip()

        return None

    def get_api_headers(self, accept: str = "application/vnd.github.v3+json") -> dict[str, str]:
        """Construct headers with optional bearer token for private repository support."""
        headers: dict[str, str] = {
            "Accept": accept,
            "User-Agent": "HomeAssistant-LinkerLabs-OpenHVAC",
        }
        token = self.resolve_token()
        if token:
            headers["Authorization"] = f"Bearer {token}"
        return headers

    async def async_get_releases(self, force_refresh: bool = False) -> list[dict[str, Any]]:
        """Fetch all official GitHub releases with HTTP ETag rate-limit protection and local fallback."""
        if force_refresh:
            self._etag = None

        headers = self.get_api_headers()

        if not force_refresh and self._etag:
            headers["If-None-Match"] = self._etag

        try:
            async with self._session.get(
                GITHUB_API_RELEASES_URL, headers=headers, timeout=GITHUB_TIMEOUT_RELEASES_SEC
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
                    _LOGGER.debug("Fetched %d releases from GitHub", len(self._cached_releases))
                    cache_file = self._cache_dir / CACHE_RELEASES_FILE
                    await self.hass.async_add_executor_job(
                        cache_file.write_text, json.dumps(self._cached_releases), "utf-8"
                    )
                    return self._cached_releases

                if response.status == 404:
                    token = self.resolve_token()
                    if not token:
                        _LOGGER.warning(
                            "GitHub Releases API returned HTTP 404 for repository '%s'. If the repository is private, please configure a GitHub Token in LinkerLabs integration options or set OPENHVAC_GITHUB_TOKEN.",
                            GITHUB_FIRMWARE_REPO,
                        )
                    else:
                        _LOGGER.warning(
                            "GitHub Releases API returned HTTP 404 for repository '%s' with configured token. Please check repository permissions.",
                            GITHUB_FIRMWARE_REPO,
                        )
                else:
                    _LOGGER.info(
                        "GitHub Releases API returned HTTP %d, falling back to local catalog",
                        response.status,
                    )
        except Exception as err:
            _LOGGER.debug("Could not reach GitHub Releases API (%s), checking local catalog", err)

        # 1. Fallback: check cached releases.json in .storage
        cached_file = self._cache_dir / CACHE_RELEASES_FILE
        if cached_file.exists():
            try:
                content = await self.hass.async_add_executor_job(cached_file.read_text, "utf-8")
                self._cached_releases = json.loads(content)
                return self._cached_releases
            except Exception as err:
                _LOGGER.debug("Error reading cached releases.json: %s", err)

        # 2. Fallback: dynamic scan of bundled releases/*/ directories
        dynamic_releases = await self.hass.async_add_executor_job(self._scan_local_releases_dir)
        if dynamic_releases:
            self._cached_releases = dynamic_releases
            return self._cached_releases

        return []

    async def async_get_channels(self, force_refresh: bool = False) -> dict[str, Any] | None:
        """Fetch channels.json catalog with HTTP ETag rate-limit protection and multi-tier fallbacks."""
        if force_refresh:
            self._channels_etag = None

        headers = self.get_api_headers()
        if not force_refresh and self._channels_etag:
            headers["If-None-Match"] = self._channels_etag

        # Candidate endpoints: Primary raw/authenticated endpoint -> Fastly / GitHub Pages
        urls = [CHANNELS_RAW_URL, CHANNELS_PAGES_URL]

        for url in urls:
            try:
                async with self._session.get(
                    url, headers=headers, timeout=GITHUB_TIMEOUT_MANIFEST_SEC
                ) as response:
                    if response.status == 304:
                        _LOGGER.debug("channels.json unchanged (HTTP 304 Not Modified)")
                        return self._cached_channels

                    if response.status == 200:
                        self._channels_etag = response.headers.get("ETag")
                        raw_bytes = await response.read()
                        data = json.loads(raw_bytes.decode("utf-8"))
                        self._cached_channels = data
                        _LOGGER.debug(
                            "Fetched channels.json from %s (schema_version=%s)",
                            url,
                            data.get("schema_version"),
                        )

                        # Cache to disk (.storage/openhvac_cache/channels.json)
                        cache_file = self._cache_dir / CACHE_CHANNELS_FILE
                        cache_file.parent.mkdir(parents=True, exist_ok=True)
                        await self.hass.async_add_executor_job(
                            cache_file.write_text, json.dumps(data), "utf-8"
                        )
                        return self._cached_channels

                    _LOGGER.debug(
                        "Fetching channels.json from %s returned HTTP %d", url, response.status
                    )
            except Exception as err:
                _LOGGER.debug("Could not fetch channels.json from %s: %s", url, err)

        # Tier 3 Fallback: check cached channels.json in .storage
        cached_file = self._cache_dir / CACHE_CHANNELS_FILE
        if cached_file.exists():
            try:
                content = await self.hass.async_add_executor_job(cached_file.read_text, "utf-8")
                self._cached_channels = json.loads(content)
                _LOGGER.info("Using cached channels.json from %s", cached_file.name)
                return self._cached_channels
            except Exception as err:
                _LOGGER.debug("Error reading cached channels.json: %s", err)

        # Tier 4 Fallback: check bundled dist/channels.json
        dist_channels = self._releases_dir.parent / "dist" / CHANNELS_FILENAME
        if dist_channels.exists():
            try:
                content = await self.hass.async_add_executor_job(dist_channels.read_text, "utf-8")
                self._cached_channels = json.loads(content)
                _LOGGER.info("Using bundled channels.json from %s", dist_channels.name)
                return self._cached_channels
            except Exception as err:
                _LOGGER.debug("Error reading bundled channels.json: %s", err)

        return self._cached_channels

    def _scan_local_releases_dir(self) -> list[dict[str, Any]]:
        """Synchronously scan the bundled releases/ folder structure."""
        results: list[dict[str, Any]] = []
        if not self._releases_dir.exists():
            return results

        for child in sorted(self._releases_dir.iterdir(), reverse=True):
            if child.is_dir() and (child / MANIFEST_FILENAME).exists():
                tag = child.name
                assets = [{"name": f.name} for f in child.iterdir() if f.is_file()]
                changelog_file = child / "CHANGELOG.md"
                body = f"Official differential firmware images for OpenHVAC {tag}."
                if changelog_file.exists():
                    try:
                        body = changelog_file.read_text(encoding="utf-8")
                    except Exception as err:
                        _LOGGER.debug("Could not read changelog for %s: %s", tag, err)

                results.append({
                    "tag_name": tag,
                    "name": f"{tag} — LinkerLabs OpenHVAC Release",
                    "published_at": "2026-11-10T18:00:00Z",
                    "html_url": f"https://github.com/{GITHUB_FIRMWARE_REPO}/releases/tag/{tag}",
                    "body": body,
                    "assets": assets,
                })
        return results

    async def async_get_release_notes(
        self, release_tag: str | None = None, brand: str | None = None
    ) -> str | None:
        """Fetch release body/notes for a given release tag from cache or GitHub."""
        releases = await self.async_get_releases()
        if not releases:
            return None

        clean_tag = normalize_version(release_tag) if release_tag else None
        clean_brand = normalize_brand(brand) if brand else None

        for release in releases:
            tag = release.get("tag_name", "")
            parsed = parse_release_tag(tag)
            if release_tag and tag == release_tag:
                return release.get("body") or f"Release notes for {tag}"
            if clean_tag and parsed["clean_version"] == clean_tag:
                if not clean_brand or parsed["brand"] in (clean_brand, None):
                    return release.get("body") or f"Release notes for {tag}"
            elif not release_tag:
                if not clean_brand or parsed["brand"] in (clean_brand, None):
                    return release.get("body") or f"Release notes for {tag}"

        return None
