"""GitHub Releases client and Firmware Catalog for LinkerLabs OpenHVAC."""

from __future__ import annotations

from dataclasses import dataclass
import hashlib
import json
import logging
import os
from pathlib import Path
import re
from typing import Any

from aiohttp import ClientSession
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from ..const import (
    CONF_GITHUB_TOKEN,
    DOMAIN,
    GITHUB_API_RELEASES_URL,
    GITHUB_FIRMWARE_REPO,
    MANIFEST_FILENAME,
)

_LOGGER = logging.getLogger(__name__)


def normalize_brand(raw_brand: str | None) -> str:
    """Normalize any raw brand slug, project name, or label to canonical key.

    Examples:
        'linkerlabs.openhvac-mitsubishi' -> 'mitsubishi'
        'openhvac-hisense' -> 'hisense'
        'Daikin (S21)' -> 'daikin'
        'openhvac-hisense_druidblack' -> 'hisense_druidblack'
        'Carrier' -> 'carrier'
    """
    if not raw_brand:
        return "mitsubishi"
    s = raw_brand.lower().strip()
    if "." in s:
        s = s.split(".")[-1]
    if s.startswith("openhvac-"):
        s = s.replace("openhvac-", "")
    if "(" in s:
        s = s.split("(")[0].strip()
    return s.strip()


def normalize_version(raw_version: str | None) -> str:
    """Normalize version string by stripping display decorations and whitespace.

    Examples:
        'v1.0.0 (Hisense)' -> 'v1.0.0'
        '1.0.0' -> 'v1.0.0'
        'v1.0.1' -> 'v1.0.1'
        'mitsubishi/v0.1.0-alpha.1' -> 'v0.1.0-alpha.1'
    """
    if not raw_version:
        return "v1.0.0"
    v = raw_version.split("(")[0].strip()
    if "/" in v:
        v = v.split("/")[-1].strip()
    if not v.startswith("v") and v and v[0].isdigit():
        v = f"v{v}"
    return v


def parse_release_tag(tag: str) -> dict[str, Any]:
    """Parse tag into brand, clean SemVer version, prerelease flag, and scope.

    Examples:
        'mitsubishi/v0.1.0-alpha.1' -> brand='mitsubishi', version='v0.1.0-alpha.1', is_prerelease=True, stage='alpha', scope='brand'
        'daikin-v1.0.2' -> brand='daikin', version='v1.0.2', is_prerelease=False, stage=None, scope='brand'
        'v1.0.1' -> brand=None, version='v1.0.1', is_prerelease=False, stage=None, scope='global'
        'v0.1.0-beta.2' -> brand=None, version='v0.1.0-beta.2', is_prerelease=True, stage='beta', scope='global'
    """
    clean_tag = tag.strip()
    m_brand = re.match(r"^([a-zA-Z0-9_]+)[/-]v?(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)$", clean_tag)
    if m_brand:
        brand = normalize_brand(m_brand.group(1))
        ver = "v" + m_brand.group(2).lstrip("v")
        is_pre = "-" in ver
        stage = None
        if is_pre:
            pre_part = ver.split("-", 1)[1]
            m_stage = re.match(r"^([a-zA-Z]+)", pre_part)
            stage = m_stage.group(1).lower() if m_stage else "pre"
        return {
            "tag": clean_tag,
            "brand": brand,
            "clean_version": ver,
            "is_prerelease": is_pre,
            "prerelease_stage": stage,
            "scope": "brand",
        }

    m_global = re.match(r"^v?(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)$", clean_tag)
    if m_global:
        ver = "v" + m_global.group(1).lstrip("v")
        is_pre = "-" in ver
        stage = None
        if is_pre:
            pre_part = ver.split("-", 1)[1]
            m_stage = re.match(r"^([a-zA-Z]+)", pre_part)
            stage = m_stage.group(1).lower() if m_stage else "pre"
        return {
            "tag": clean_tag,
            "brand": None,
            "clean_version": ver,
            "is_prerelease": is_pre,
            "prerelease_stage": stage,
            "scope": "global",
        }

    return {
        "tag": clean_tag,
        "brand": None,
        "clean_version": clean_tag,
        "is_prerelease": "-" in clean_tag,
        "prerelease_stage": None,
        "scope": "unknown",
    }


def semver_sort_key(version_str: str) -> tuple[int, int, int, int, str]:
    """Parse SemVer into a sortable tuple: major, minor, patch, is_stable, prerelease_suffix.

    In Semantic Versioning:
        1.0.1 > 1.0.1-rc.1 > 1.0.0 > 0.1.0-alpha.1
    """
    clean = version_str.strip().lstrip("v")
    if "/" in clean:
        clean = clean.split("/")[-1].lstrip("v")
    if "(" in clean:
        clean = clean.split("(")[0].strip().lstrip("v")
    m = re.match(r"^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$", clean)
    if not m:
        return (0, 0, 0, 0, "")
    major, minor, patch = int(m.group(1)), int(m.group(2)), int(m.group(3))
    prerelease = m.group(4)
    # In SemVer, stable version (no prerelease) is higher than prerelease with identical major.minor.patch
    has_pre = 0 if prerelease else 1
    pre_str = prerelease or ""
    return (major, minor, patch, has_pre, pre_str)


@dataclass(frozen=True)
class ReleaseDescriptor:
    """Structured release item with brand scope and stability metadata."""

    tag: str
    clean_version: str
    brand: str | None
    is_prerelease: bool
    prerelease_stage: str | None
    scope: str  # "brand" or "global"
    name: str
    body: str
    published_at: str | None
    assets: list[str]


@dataclass(frozen=True)
class BrandDescriptor:
    """Dynamic brand metadata extracted from release manifest."""

    key: str
    display_name: str
    protocol_port: str
    filename: str
    sha256: str
    size_bytes: int = 0

    @property
    def label(self) -> str:
        """Formatted display label including communication port."""
        if self.protocol_port and self.protocol_port.upper() not in ("UART", "UNKNOWN"):
            return f"{self.display_name} ({self.protocol_port})"
        return self.display_name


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

    def __init__(self, hass: HomeAssistant, token: str | None = None) -> None:
        """Initialize the GitHub release and catalog manager."""
        self.hass = hass
        self._session: ClientSession = async_get_clientsession(hass)
        self._token: str | None = token
        self._etag: str | None = None
        self._cached_releases: list[dict[str, Any]] = []
        self._cache_dir: Path = Path(hass.config.path(".storage", "openhvac_cache"))
        self._releases_dir: Path = Path(__file__).parents[1] / "releases"

    def _resolve_token(self) -> str | None:
        """Resolve token from client param, HA config entries, env, or Git Credential Manager."""
        # 1. Explicitly configured token on this client instance
        if self._token and self._token.strip():
            return self._token.strip()

        # 2. Config entries in Home Assistant
        if hasattr(self.hass, "config_entries") and self.hass.config_entries:
            for entry in self.hass.config_entries.async_entries(DOMAIN):
                t = entry.options.get(CONF_GITHUB_TOKEN) or entry.data.get(CONF_GITHUB_TOKEN)
                if t and str(t).strip():
                    return str(t).strip()

        # 3. Environment variables
        token = (
            os.environ.get("OPENHVAC_GITHUB_TOKEN")
            or os.environ.get("GITHUB_TOKEN")
            or os.environ.get("GH_TOKEN")
        )
        if token and token.strip():
            return token.strip()

        # 4. Host Git Credential Manager (dev bench fallback)
        try:
            import subprocess
            proc = subprocess.run(
                ["git", "credential", "fill"],
                input="protocol=https\nhost=github.com\n",
                text=True,
                capture_output=True,
                timeout=3,
            )
            if proc.returncode == 0:
                creds = dict(line.split("=", 1) for line in proc.stdout.splitlines() if "=" in line)
                pwd = creds.get("password")
                if pwd and (pwd.startswith("ghp_") or pwd.startswith("gho_") or pwd.startswith("github_pat_")):
                    return pwd.strip()
        except Exception:
            pass

        return None

    def _get_api_headers(self, accept: str = "application/vnd.github.v3+json") -> dict[str, str]:
        """Construct headers with optional bearer token for private repository support."""
        headers: dict[str, str] = {
            "Accept": accept,
            "User-Agent": "HomeAssistant-LinkerLabs-OpenHVAC",
        }
        token = self._resolve_token()
        if token:
            headers["Authorization"] = f"Bearer {token}"
        return headers

    async def async_init(self) -> None:
        """Ensure local cache directory exists."""
        await self.hass.async_add_executor_job(
            self._cache_dir.mkdir, 0o755, True, True
        )

    async def async_get_releases(self, force_refresh: bool = False) -> list[dict[str, Any]]:
        """Fetch all official GitHub releases with HTTP ETag rate-limit protection and local fallback."""
        if force_refresh:
            self._etag = None

        headers = self._get_api_headers()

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
                    # Cache to .storage
                    cache_file = self._cache_dir / "releases.json"
                    await self.hass.async_add_executor_job(
                        cache_file.write_text, json.dumps(self._cached_releases), "utf-8"
                    )
                    return self._cached_releases

                if response.status == 404:
                    token = self._resolve_token()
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
                _LOGGER.debug("Error reading cached releases.json: %s", err)

        # 2. Fallback: dynamic scan of bundled releases/*/ directories
        dynamic_releases = await self.hass.async_add_executor_job(self._scan_local_releases_dir)
        if dynamic_releases:
            self._cached_releases = dynamic_releases
            return self._cached_releases

        return []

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
            # Match 1: Brand-scoped release targeting this brand
            if d.brand and d.brand == target_brand:
                brand_releases.append(d)
            # Match 2: Global fleet release (applies to all brands)
            elif d.brand is None:
                brand_releases.append(d)

        # Sort by SemVer descending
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
        raw_tag = release_tag or ""
        clean_tag = normalize_version(release_tag)
        clean_brand = normalize_brand(brand) if brand else None

        # 1. Check .storage cache for this specific tag
        tag_cache = self._cache_dir / clean_tag / MANIFEST_FILENAME
        if not force_refresh and tag_cache.exists():
            try:
                content = await self.hass.async_add_executor_job(tag_cache.read_text, "utf-8")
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

        # 3. Check if remote download is possible from GitHub Releases
        releases = await self.async_get_releases(force_refresh=force_refresh)
        target_release = next((r for r in releases if r.get("tag_name") == raw_tag), None)
        if not target_release:
            target_release = next((r for r in releases if r.get("tag_name") == clean_tag), None)
        if not target_release and release_tag:
            if clean_brand:
                target_release = next(
                    (
                        r for r in releases
                        if parse_release_tag(r.get("tag_name", ""))["clean_version"] == clean_tag
                        and parse_release_tag(r.get("tag_name", ""))["brand"] in (clean_brand, None)
                    ),
                    None,
                )
            if not target_release:
                target_release = next(
                    (
                        r for r in releases
                        if parse_release_tag(r.get("tag_name", ""))["clean_version"] == clean_tag
                    ),
                    None,
                )

        if target_release:
            manifest_asset = next(
                (a for a in target_release.get("assets", []) if a.get("name") == MANIFEST_FILENAME),
                None,
            )
            if manifest_asset:
                token = self._resolve_token()
                if token and manifest_asset.get("url"):
                    download_url = manifest_asset["url"]
                    headers = self._get_api_headers("application/octet-stream")
                else:
                    download_url = manifest_asset.get("browser_download_url") or manifest_asset.get("url")
                    headers = self._get_api_headers()

                if download_url:
                    try:
                        async with self._session.get(download_url, headers=headers, timeout=20) as resp:
                            if resp.status == 200:
                                raw_bytes = await resp.read()
                                data = json.loads(raw_bytes.decode("utf-8"))
                                tag_cache.parent.mkdir(parents=True, exist_ok=True)
                                await self.hass.async_add_executor_job(
                                    tag_cache.write_text, json.dumps(data), "utf-8"
                                )
                                return data
                            _LOGGER.warning("Downloading manifest from %s returned HTTP %d", download_url, resp.status)
                    except Exception as err:
                        _LOGGER.debug("Remote manifest download failed: %s", err)

        # 4. Fallback to root manifest ONLY if no specific release tag was requested
        if not release_tag:
            root_manifest = Path(__file__).parents[1] / MANIFEST_FILENAME
            if root_manifest.exists():
                try:
                    content = await self.hass.async_add_executor_job(root_manifest.read_text, "utf-8")
                    return json.loads(content)
                except Exception as err:
                    _LOGGER.debug("Error reading root manifest: %s", err)

        return None

    async def async_get_brand_descriptors(
        self, release_tag: str | None = None, brand: str | None = None
    ) -> dict[str, BrandDescriptor]:
        """Extract all brand descriptors dynamically from release_manifest.json (Git Source of Truth)."""
        manifest = await self.async_get_release_manifest(release_tag, brand=brand)
        if not manifest or "brands" not in manifest:
            return {}

        descriptors: dict[str, BrandDescriptor] = {}
        for raw_key, brand_data in manifest.get("brands", {}).items():
            key = normalize_brand(raw_key)
            embedded = brand_data.get("embedded_descriptor", {})
            ota = brand_data.get("home_assistant_ota", {})

            variant_suffix = ""
            if "_" in raw_key:
                variant_name = raw_key.split("_", 1)[1].replace("_", " ").title()
                variant_suffix = f" [{variant_name}]"

            display_name = (
                brand_data.get("display_name")
                or (
                    f"{embedded.get('brand_name')}{variant_suffix}"
                    if embedded.get("brand_name")
                    else None
                )
                or (
                    f"{brand_data.get('brand_name')}{variant_suffix}"
                    if brand_data.get("brand_name")
                    else None
                )
                or raw_key.replace("_", " ").title()
            )
            protocol_port = (
                brand_data.get("protocol_port")
                or embedded.get("protocol_port")
                or "UART"
            )
            filename = ota.get("filename") or ""
            sha256 = ota.get("sha256") or ""
            size_bytes = int(ota.get("size_bytes", 0))

            descriptors[key] = BrandDescriptor(
                key=key,
                display_name=display_name,
                protocol_port=protocol_port,
                filename=filename,
                sha256=sha256,
                size_bytes=size_bytes,
            )

        return descriptors

    async def async_get_available_brands(
        self, release_tag: str | None = None, brand: str | None = None
    ) -> list[str]:
        """Extract available brand keys dynamically from release_manifest.json."""
        descriptors = await self.async_get_brand_descriptors(release_tag, brand=brand)
        if descriptors:
            return list(descriptors.keys())

        # Fallback: dynamic scan of bundled directory if manifest is absent
        if self._releases_dir.exists():
            clean_tag = normalize_version(release_tag)
            tag_dir = self._releases_dir / clean_tag
            search_dir = tag_dir if tag_dir.exists() else self._releases_dir
            found_brands: set[str] = set()
            for f in search_dir.rglob("openhvac-*.ota.bin"):
                parts = f.name.replace(".ota.bin", "").split("-")
                if len(parts) >= 2:
                    found_brands.add(normalize_brand(parts[1]))
            if found_brands:
                return sorted(found_brands)

        return ["mitsubishi"]

    async def async_get_available_brands_for_release(self, release_tag: str) -> list[str]:
        """Alias for async_get_available_brands."""
        return await self.async_get_available_brands(release_tag)

    async def async_download_binary(
        self, release_tag: str, brand: str, board_rev: str
    ) -> tuple[Path | None, str | None]:
        """Resolve matching differential .ota.bin asset, verify SHA-256, and return local path."""
        clean_brand = normalize_brand(brand)
        clean_tag = normalize_version(release_tag)

        manifest = await self.async_get_release_manifest(clean_tag, brand=clean_brand)
        if not manifest or "brands" not in manifest:
            _LOGGER.error("Manifest missing or invalid for brand %s release %s", clean_brand, clean_tag)
            return None, None

        brand_info = None
        for b_key, b_data in manifest.get("brands", {}).items():
            if normalize_brand(b_key) == clean_brand or b_key == clean_brand:
                brand_info = b_data
                break

        if not brand_info:
            _LOGGER.error("Manifest does not contain build for brand '%s' (%s)", clean_brand, clean_tag)
            return None, None

        ota_info = brand_info.get("home_assistant_ota", {})
        target_filename = ota_info.get("filename")
        expected_sha256 = ota_info.get("sha256")

        if not target_filename or not expected_sha256:
            _LOGGER.error("Manifest entry for brand '%s' missing filename or SHA-256", clean_brand)
            return None, None

        # 1. Tier 1: Check runtime storage cache (.storage/openhvac_cache/{tag}/{filename})
        storage_file = self._cache_dir / clean_tag / target_filename
        if storage_file.exists():
            computed = await self.hass.async_add_executor_job(
                self._compute_file_sha256, storage_file
            )
            if computed == expected_sha256:
                _LOGGER.info("Using cached binary %s (SHA-256 valid)", storage_file.name)
                return storage_file, expected_sha256
            _LOGGER.warning("Cached binary %s checksum mismatch; removing invalid cache", storage_file.name)
            try:
                storage_file.unlink()
            except OSError:
                pass

        flat_cache = self._cache_dir / target_filename
        if flat_cache.exists():
            computed = await self.hass.async_add_executor_job(
                self._compute_file_sha256, flat_cache
            )
            if computed == expected_sha256:
                _LOGGER.info("Using cached binary %s (SHA-256 valid)", flat_cache.name)
                return flat_cache, expected_sha256
            _LOGGER.warning("Flat cached binary %s checksum mismatch; removing invalid cache", flat_cache.name)
            try:
                flat_cache.unlink()
            except OSError:
                pass

        # 2. Tier 2: Check bundled release folder structure (releases/{tag}/{filename})
        bundled_file = self._releases_dir / clean_tag / target_filename
        if bundled_file.exists():
            computed = await self.hass.async_add_executor_job(
                self._compute_file_sha256, bundled_file
            )
            if computed == expected_sha256:
                _LOGGER.info(
                    "Using bundled release binary %s (SHA-256 valid: %s...)",
                    bundled_file.name,
                    expected_sha256[:10],
                )
                return bundled_file, expected_sha256
            _LOGGER.warning(
                "Bundled binary %s checksum mismatch (got %s, expected %s)",
                bundled_file.name,
                computed,
                expected_sha256,
            )

        # 3. Tier 3: Remote download from GitHub Releases
        releases = await self.async_get_releases()
        target_release = next((r for r in releases if r.get("tag_name") == release_tag), None)
        if not target_release:
            target_release = next((r for r in releases if r.get("tag_name") == clean_tag), None)
        if not target_release:
            target_release = next(
                (
                    r for r in releases
                    if parse_release_tag(r.get("tag_name", ""))["clean_version"] == clean_tag
                    and parse_release_tag(r.get("tag_name", ""))["brand"] in (clean_brand, None)
                ),
                None,
            )
        if target_release:
            asset = next(
                (a for a in target_release.get("assets", []) if a.get("name") == target_filename),
                None,
            )
            if asset:
                token = self._resolve_token()
                if token and asset.get("url"):
                    download_url = asset["url"]
                    headers = self._get_api_headers("application/octet-stream")
                else:
                    download_url = asset.get("browser_download_url") or asset.get("url")
                    headers = self._get_api_headers()

                if download_url:
                    _LOGGER.info("Downloading %s from GitHub: %s", target_filename, download_url)
                    try:
                        async with self._session.get(download_url, headers=headers, timeout=90) as resp:
                            if resp.status == 200:
                                content = await resp.read()
                                if content.startswith(b"<!DOCTYPE html>") or content.startswith(b"<html"):
                                    _LOGGER.error(
                                        "GitHub returned HTML login page instead of binary for %s. A valid GitHub Token is required for private repositories.",
                                        target_filename,
                                    )
                                    return None, None

                                computed_sha = hashlib.sha256(content).hexdigest()
                                if computed_sha == expected_sha256:
                                    storage_file.parent.mkdir(parents=True, exist_ok=True)
                                    await self.hass.async_add_executor_job(storage_file.write_bytes, content)
                                    _LOGGER.info("Successfully downloaded and verified %s", target_filename)
                                    return storage_file, expected_sha256
                                _LOGGER.error(
                                    "SHA-256 mismatch for downloaded %s (expected %s, got %s)",
                                    target_filename,
                                    expected_sha256,
                                    computed_sha,
                                )
                            else:
                                _LOGGER.error("Failed downloading binary %s: HTTP %d", target_filename, resp.status)
                    except Exception as err:
                        _LOGGER.error("Error downloading binary from %s: %s", download_url, err)

        # 4. Tier 4: Brand prefix scan in releases/ with strict checksum verification only
        if self._releases_dir.exists():
            for f in self._releases_dir.rglob(f"openhvac-{clean_brand}-*.ota.bin"):
                computed = await self.hass.async_add_executor_job(
                    self._compute_file_sha256, f
                )
                if computed == expected_sha256:
                    _LOGGER.info("Resolved binary via brand scan: %s (SHA-256 valid)", f.name)
                    return f, expected_sha256

        _LOGGER.error(
            "Could not resolve verified binary %s for brand %s (%s)",
            target_filename,
            clean_brand,
            clean_tag,
        )
        return None, None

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

    @staticmethod
    def _compute_file_sha256(path: Path) -> str:
        """Synchronously compute SHA-256 of file in executor thread."""
        h = hashlib.sha256()
        with open(path, "rb") as f:
            while chunk := f.read(65536):
                h.update(chunk)
        return h.hexdigest()
