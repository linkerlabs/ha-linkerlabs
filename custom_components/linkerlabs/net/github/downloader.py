"""Firmware asset downloader and SHA-256 verification engine for OpenHVAC."""

from __future__ import annotations

import hashlib
import json
import logging
from pathlib import Path
from typing import Any

from aiohttp import ClientSession
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from ...const import (
    GITHUB_FIRMWARE_REPO,
    GITHUB_TIMEOUT_BINARY_SEC,
    GITHUB_TIMEOUT_MANIFEST_SEC,
    MANIFEST_FILENAME,
    MAX_OTA_BINARY_SIZE_BYTES,
)
from .api import GitHubApiClient
from .models import (
    BrandDescriptor,
    ChannelRelease,
    ChannelsCatalog,
    normalize_brand,
    normalize_version,
    parse_channels_catalog,
    parse_release_tag,
)

_LOGGER = logging.getLogger(__name__)


class FirmwareDownloader:
    """Manages manifest parsing, SHA-256 validation, and differential binary caching."""

    def __init__(
        self,
        hass: HomeAssistant,
        api_client: GitHubApiClient,
        cache_dir: Path,
        releases_dir: Path,
    ) -> None:
        """Initialize the downloader."""
        self.hass = hass
        self.api = api_client
        self._session: ClientSession = async_get_clientsession(hass)
        self._cache_dir = cache_dir
        self._releases_dir = releases_dir

    async def async_init(self) -> None:
        """Ensure local cache directory exists."""
        await self.hass.async_add_executor_job(
            self._cache_dir.mkdir, 0o755, True, True
        )

    async def async_get_channels(self, force_refresh: bool = False) -> ChannelsCatalog | None:
        """Fetch and parse root channels.json catalog."""
        raw_data = await self.api.async_get_channels(force_refresh=force_refresh)
        if not raw_data:
            return None
        return parse_channels_catalog(raw_data)

    async def async_get_asset_api_url(self, tag: str, filename: str) -> str | None:
        """Resolve the api.github.com asset download URL for a release asset."""
        headers = self.api.get_api_headers()
        clean_tag = tag.strip()
        url = f"https://api.github.com/repos/{GITHUB_FIRMWARE_REPO}/releases/tags/{clean_tag}"
        try:
            async with self._session.get(
                url, headers=headers, timeout=GITHUB_TIMEOUT_MANIFEST_SEC
            ) as resp:
                if resp.status == 200:
                    data = await resp.json()
                    for asset in data.get("assets", []):
                        if asset.get("name") == filename:
                            return asset.get("url")
                else:
                    _LOGGER.debug(
                        "Release tag %s lookup returned HTTP %d", clean_tag, resp.status
                    )
        except Exception as err:
            _LOGGER.debug(
                "Could not resolve asset API URL for %s/%s: %s", clean_tag, filename, err
            )
        return None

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
        releases = await self.api.async_get_releases(force_refresh=force_refresh)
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
                token = self.api.resolve_token()
                if token and manifest_asset.get("url"):
                    download_url = manifest_asset["url"]
                    headers = self.api.get_api_headers("application/octet-stream")
                else:
                    download_url = manifest_asset.get("browser_download_url") or manifest_asset.get("url")
                    headers = self.api.get_api_headers()

                if download_url:
                    try:
                        async with self._session.get(
                            download_url, headers=headers, timeout=GITHUB_TIMEOUT_MANIFEST_SEC
                        ) as resp:
                            if resp.status == 200:
                                raw_bytes = await resp.read()
                                data = json.loads(raw_bytes.decode("utf-8"))
                                tag_cache.parent.mkdir(parents=True, exist_ok=True)
                                await self.hass.async_add_executor_job(
                                    tag_cache.write_text, json.dumps(data), "utf-8"
                                )
                                return data
                            _LOGGER.warning(
                                "Downloading manifest from %s returned HTTP %d",
                                download_url,
                                resp.status,
                            )
                    except Exception as err:
                        _LOGGER.debug("Remote manifest download failed: %s", err)

        # 4. Fallback to root manifest ONLY if no specific release tag was requested
        if not release_tag:
            root_manifest = Path(__file__).parents[2] / MANIFEST_FILENAME
            if root_manifest.exists():
                try:
                    content = await self.hass.async_add_executor_job(root_manifest.read_text, "utf-8")
                    return json.loads(content)
                except Exception as err:
                    _LOGGER.debug("Error reading root manifest: %s", err)

        return None

    async def async_get_brand_descriptors(
        self,
        release_tag: str | None = None,
        brand: str | None = None,
        manifest: dict[str, Any] | None = None,
    ) -> dict[str, BrandDescriptor]:
        """Extract all brand descriptors dynamically from release_manifest.json (Git Source of Truth)."""
        if manifest is None:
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

        return ["mitsubishi"]

    async def async_download_binary(
        self,
        release_tag: str,
        brand: str,
        board_rev: str,
        manifest: dict[str, Any] | None = None,
    ) -> tuple[Path | None, str | None]:
        """Resolve matching differential .ota.bin asset, verify SHA-256, and return local path."""
        clean_brand = normalize_brand(brand)
        clean_tag = normalize_version(release_tag)

        # 0. Fast-path: Check channels.json catalog
        catalog = await self.async_get_channels()
        channel_rel: ChannelRelease | None = None
        if catalog and clean_brand in catalog.brands:
            b_channel = catalog.brands[clean_brand]
            candidates: list[ChannelRelease] = []
            if b_channel.prerelease:
                candidates.append(b_channel.prerelease)
            if b_channel.stable:
                candidates.append(b_channel.stable)
            candidates.extend(b_channel.history)

            raw_ver = release_tag.lstrip("v").strip()
            clean_ver = clean_tag.lstrip("v").strip()

            for cand in candidates:
                cand_clean = cand.version.lstrip("v").strip()
                if cand.tag == release_tag or cand_clean in (raw_ver, clean_ver):
                    channel_rel = cand
                    break

        target_filename = None
        expected_sha256 = None
        download_url = None

        if channel_rel:
            target_filename = (
                channel_rel.ota_url.split("/")[-1]
                if channel_rel.ota_url
                else f"openhvac-{clean_brand}-{channel_rel.version}.ota.bin"
            )
            expected_sha256 = channel_rel.sha256
            download_url = channel_rel.ota_url
        else:
            if manifest is None:
                manifest = await self.async_get_release_manifest(clean_tag, brand=clean_brand)
            if not manifest or "brands" not in manifest:
                _LOGGER.error(
                    "Manifest missing or invalid for brand %s release %s",
                    clean_brand,
                    clean_tag,
                )
                return None, None

            brand_info = None
            for b_key, b_data in manifest.get("brands", {}).items():
                if normalize_brand(b_key) == clean_brand or b_key == clean_brand:
                    brand_info = b_data
                    break

            if not brand_info:
                _LOGGER.error(
                    "Manifest does not contain build for brand '%s' (%s)",
                    clean_brand,
                    clean_tag,
                )
                return None, None

            ota_info = brand_info.get("home_assistant_ota", {})
            target_filename = ota_info.get("filename")
            expected_sha256 = ota_info.get("sha256")

        if not target_filename or not expected_sha256:
            _LOGGER.error(
                "Manifest or channel entry for brand '%s' missing filename or SHA-256",
                clean_brand,
            )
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
            _LOGGER.warning(
                "Cached binary %s checksum mismatch; removing invalid cache",
                storage_file.name,
            )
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
            _LOGGER.warning(
                "Flat cached binary %s checksum mismatch; removing invalid cache",
                flat_cache.name,
            )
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

        # 3. Remote download
        target_tag = (
            channel_rel.tag if channel_rel and channel_rel.tag else release_tag
        ) or clean_tag

        token = self.api.resolve_token()
        # For private repositories (or when authenticated via token), browser download URLs
        # (https://github.com/.../releases/download/...) return HTTP 404 because GitHub web downloads
        # require browser session cookies. API token downloads must use the API asset endpoint:
        # https://api.github.com/repos/{owner}/{repo}/releases/assets/{asset_id} with Accept: application/octet-stream
        if token and download_url and "api.github.com" not in download_url:
            api_asset_url = await self.async_get_asset_api_url(target_tag, target_filename)
            if api_asset_url:
                download_url = api_asset_url

        if not download_url:
            api_asset_url = await self.async_get_asset_api_url(target_tag, target_filename)
            if api_asset_url:
                download_url = api_asset_url

        if not download_url:
            releases = await self.api.async_get_releases()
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
                    if token and asset.get("url"):
                        download_url = asset["url"]
                    else:
                        download_url = asset.get("browser_download_url") or asset.get("url")

        if download_url:
            token = self.api.resolve_token()
            if token and ("api.github.com" in download_url or "raw.githubusercontent.com" in download_url):
                headers = self.api.get_api_headers("application/octet-stream")
            elif token:
                headers = self.api.get_api_headers()
            else:
                headers = {"User-Agent": "HomeAssistant-LinkerLabs"}

            _LOGGER.info("Downloading %s from: %s", target_filename, download_url)
            try:
                async with self._session.get(
                    download_url, headers=headers, timeout=GITHUB_TIMEOUT_BINARY_SEC
                ) as resp:
                    resp_status = resp.status
                    content = None
                    if resp_status == 404 and "api.github.com" not in download_url:
                        # Fallback: retry via API asset endpoint in case repository is private
                        api_asset_url = await self.async_get_asset_api_url(target_tag, target_filename)
                        if api_asset_url:
                            _LOGGER.info(
                                "Retrying download of %s via API asset endpoint: %s",
                                target_filename,
                                api_asset_url,
                            )
                            api_headers = self.api.get_api_headers("application/octet-stream")
                            async with self._session.get(
                                api_asset_url, headers=api_headers, timeout=GITHUB_TIMEOUT_BINARY_SEC
                            ) as retry_resp:
                                resp_status = retry_resp.status
                                if resp_status == 200:
                                    content = await retry_resp.read()
                    elif resp_status == 200:
                        content = await resp.read()

                    if resp_status == 200 and content:
                        if content.startswith(b"<!DOCTYPE html>") or content.startswith(b"<html"):
                            _LOGGER.error(
                                "GitHub returned HTML login page instead of binary for %s. A valid GitHub Token is required for private repositories.",
                                target_filename,
                            )
                            return None, None

                        # Gate 1: Check partition safety boundary (1,984 KB)
                        if len(content) > MAX_OTA_BINARY_SIZE_BYTES:
                            _LOGGER.error(
                                "Downloaded binary %s is oversized (%d bytes > %d limit)",
                                target_filename,
                                len(content),
                                MAX_OTA_BINARY_SIZE_BYTES,
                            )
                            return None, None

                        # Gate 2: Pre-flight SHA-256 verification
                        computed_sha = hashlib.sha256(content).hexdigest()
                        if computed_sha == expected_sha256:
                            storage_file.parent.mkdir(parents=True, exist_ok=True)
                            await self.hass.async_add_executor_job(
                                storage_file.write_bytes, content
                            )
                            _LOGGER.info(
                                "Successfully downloaded and verified %s (%d bytes)",
                                target_filename,
                                len(content),
                            )
                            return storage_file, expected_sha256
                        _LOGGER.error(
                            "SHA-256 mismatch for downloaded %s (expected %s, got %s)",
                            target_filename,
                            expected_sha256,
                            computed_sha,
                        )
                    else:
                        _LOGGER.error(
                            "Failed downloading binary %s: HTTP %d",
                            target_filename,
                            resp_status,
                        )
            except Exception as err:
                _LOGGER.error("Error downloading binary from %s: %s", download_url, err)

        _LOGGER.error(
            "Could not resolve verified binary %s for brand %s (%s)",
            target_filename,
            clean_brand,
            clean_tag,
        )
        return None, None

    @staticmethod
    def _compute_file_sha256(path: Path) -> str:
        """Synchronously compute SHA-256 of file in executor thread."""
        h = hashlib.sha256()
        with open(path, "rb") as f:
            while chunk := f.read(65536):
                h.update(chunk)
        return h.hexdigest()
