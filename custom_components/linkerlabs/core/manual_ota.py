"""Manual OTA firmware binary validation and staging manager for LinkerLabs OpenHVAC."""

from __future__ import annotations

import asyncio
from dataclasses import asdict, dataclass
import hashlib
import logging
from pathlib import Path
import struct
import time
from typing import Any
import uuid

from homeassistant.core import HomeAssistant

from ..const import MAX_OTA_BINARY_SIZE_BYTES

_LOGGER = logging.getLogger(__name__)

# ESP32 and ESP-IDF Binary Image Headers
MAGIC_ESP32_IMAGE = 0xE9
MAGIC_ESP_APP_DESC = 0xABCD5432
MAGIC_OPENHVAC_DESC = 0x4F485643  # "OHVC" ASCII

# Authoritative Allowed Project Signatures (Strict Non-Overridable Gate)
ALLOWED_PROJECT_PREFIXES = ("linkerlabs.openhvac", "openhvac")

# Staging TTL in seconds (binaries expire after 30 minutes)
STAGING_TTL_SEC = 1800.0


@dataclass(frozen=True)
class StagedBinaryInfo:
    """Strongly typed metadata for a validated and staged manual OTA binary."""

    staging_id: str
    file_path: Path
    project_name: str
    version: str
    brand: str
    build_timestamp: str
    idf_version: str
    elf_sha256: str
    file_sha256: str
    file_size: int
    created_at: float

    def to_dict(self) -> dict[str, Any]:
        """Convert metadata to JSON-serializable dictionary."""
        res = asdict(self)
        res["file_path"] = str(self.file_path)
        return res


def _clean_null_term_string(b: bytes) -> str:
    """Extract null-terminated UTF-8 string."""
    return b.split(b"\x00")[0].decode("utf-8", "replace").strip()


def validate_esp32_binary(data: bytes, filename: str | None = None) -> dict[str, Any]:
    """
    Synchronously validate the low-level ESP-IDF application descriptor
    and OpenHVAC metadata in an ESP32 binary image.

    Raises ValueError with a clear, user-facing error message if the binary is invalid,
    corrupt, oversized, or belongs to a foreign project.
    """
    # 0. Strict Extension Check
    if filename and not filename.lower().endswith(".ota.bin"):
        raise ValueError(
            f"Invalid file extension ('{filename}'). Only differential OTA images ending strictly in '.ota.bin' are accepted."
        )

    file_size = len(data)

    # 1. Size Constraints Gate
    if file_size < 0x100:
        raise ValueError("File is too small to be a valid ESP32 firmware binary")
    if file_size > MAX_OTA_BINARY_SIZE_BYTES:
        raise ValueError(
            f"Firmware binary size ({file_size:,} bytes) exceeds maximum partition capacity "
            f"({MAX_OTA_BINARY_SIZE_BYTES:,} bytes)"
        )

    # 2. ESP32 Image Magic Byte Gate
    if data[0] != MAGIC_ESP32_IMAGE:
        raise ValueError(
            f"Invalid ESP32 image header: expected magic byte 0x{MAGIC_ESP32_IMAGE:02X}, "
            f"found 0x{data[0]:02X}"
        )

    # 3. Locate ESP-IDF esp_app_desc_t in the first 384 KB
    search_limit = min(file_size, 0x60000)
    magic_bytes = struct.pack("<I", MAGIC_ESP_APP_DESC)
    offset = data.find(magic_bytes, 0, search_limit)

    if offset == -1 or len(data) < offset + 176:
        raise ValueError(
            "Invalid firmware binary: missing ESP-IDF application descriptor (esp_app_desc_t)"
        )

    desc_bytes = data[offset : offset + 176]
    magic, sec_ver, r1, r2, ver_raw, proj_raw, c_time, c_date, idf_ver_raw, elf_sha_raw = (
        struct.unpack("<IIII32s32s16s16s32s32s", desc_bytes)
    )

    project_name = _clean_null_term_string(proj_raw)
    version = _clean_null_term_string(ver_raw)
    compile_time = _clean_null_term_string(c_time)
    compile_date = _clean_null_term_string(c_date)
    idf_version = _clean_null_term_string(idf_ver_raw)
    elf_sha256 = elf_sha_raw.hex()

    # 4. Strict Non-Overridable Project Gate
    low_proj = project_name.lower()
    is_compatible = any(
        low_proj == allowed or low_proj.startswith(f"{allowed}.") or low_proj.startswith(f"{allowed}-")
        for allowed in ALLOWED_PROJECT_PREFIXES
    )

    if not is_compatible:
        _LOGGER.warning(
            "Rejected foreign manual OTA firmware binary: project_name='%s'",
            project_name,
        )
        raise ValueError(
            f"Foreign project binary rejected ('{project_name or 'unknown'}'). "
            "Only official LinkerLabs OpenHVAC firmware ('linkerlabs.openhvac') is allowed."
        )

    # 5. Check for structured OpenHVAC binary descriptor in .rodata
    brand = "universal"
    desc_magic = struct.pack("<I", MAGIC_OPENHVAC_DESC)
    oh_offset = data.find(desc_magic, 0, search_limit)
    if oh_offset != -1 and len(data) >= oh_offset + 80:
        try:
            d_magic, d_sver, d_hw, d_flags, d_brand, d_ver, d_git, d_date, d_time = (
                struct.unpack("<IBBH16s16s16s12s12s", data[oh_offset : oh_offset + 80])
            )
            brand_str = _clean_null_term_string(d_brand)
            ver_str = _clean_null_term_string(d_ver)
            if d_magic == MAGIC_OPENHVAC_DESC and d_sver == 1 and brand_str:
                brand = brand_str
            if ver_str:
                version = ver_str
        except Exception as err:  # noqa: BLE001 - an unreadable descriptor just means "no metadata"
            _LOGGER.debug("Could not read the firmware descriptor: %s", err)

    # 6. Cryptographic Hashes
    file_sha256 = hashlib.sha256(data).hexdigest()

    return {
        "project_name": project_name,
        "version": version or "custom",
        "brand": brand,
        "build_timestamp": f"{compile_date} {compile_time}".strip() or "Unknown",
        "idf_version": idf_version,
        "elf_sha256": elf_sha256,
        "file_sha256": file_sha256,
        "file_size": file_size,
    }


class ManualOtaManager:
    """Manages manual OTA upload staging, validation, and lifecycle pruning."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize the manual OTA manager."""
        self.hass = hass
        self._staged: dict[str, StagedBinaryInfo] = {}
        self._staging_dir = Path(hass.config.path(".storage", "linkerlabs", "manual_ota"))

    def _ensure_staging_dir(self) -> Path:
        """Ensure staging directory exists on disk."""
        self._staging_dir.mkdir(parents=True, exist_ok=True)
        return self._staging_dir

    def _sync_stage_binary(self, data: bytes, filename: str | None = None) -> StagedBinaryInfo:
        """Validate and write binary to disk inside executor thread."""
        validated = validate_esp32_binary(data, filename=filename)
        staging_id = str(uuid.uuid4())
        staging_dir = self._ensure_staging_dir()
        target_path = staging_dir / f"{staging_id}.bin"

        target_path.write_bytes(data)

        info = StagedBinaryInfo(
            staging_id=staging_id,
            file_path=target_path,
            project_name=validated["project_name"],
            version=validated["version"],
            brand=validated["brand"],
            build_timestamp=validated["build_timestamp"],
            idf_version=validated["idf_version"],
            elf_sha256=validated["elf_sha256"],
            file_sha256=validated["file_sha256"],
            file_size=validated["file_size"],
            created_at=time.time(),
        )
        return info

    async def async_stage_binary(self, data: bytes, filename: str | None = None) -> StagedBinaryInfo:
        """Validate binary in executor and stage it to local cache."""
        self.prune_expired()
        info = await self.hass.async_add_executor_job(self._sync_stage_binary, data, filename)
        self._staged[info.staging_id] = info
        _LOGGER.info(
            "Staged manual OTA binary %s (%s, %s, %d bytes) to %s",
            info.staging_id,
            info.project_name,
            info.version,
            info.file_size,
            info.file_path,
        )
        return info

    def get_staged_binary(self, staging_id: str) -> StagedBinaryInfo | None:
        """Return staged binary metadata if valid and not expired."""
        info = self._staged.get(staging_id)
        if not info:
            return None
        if time.time() - info.created_at > STAGING_TTL_SEC:
            self._cleanup_single(staging_id)
            return None
        if not info.file_path.is_file():
            self._staged.pop(staging_id, None)
            return None
        return info

    def _cleanup_single(self, staging_id: str) -> None:
        """Remove a staged file from disk and memory."""
        info = self._staged.pop(staging_id, None)
        if info and info.file_path.is_file():
            try:
                info.file_path.unlink(missing_ok=True)
            except OSError as err:
                _LOGGER.warning("Could not delete staged OTA file %s: %s", info.file_path, err)

    async def async_remove_staged(self, staging_id: str) -> None:
        """Asynchronously remove a staged file."""
        await self.hass.async_add_executor_job(self._cleanup_single, staging_id)

    def prune_expired(self) -> None:
        """Prune binaries older than STAGING_TTL_SEC."""
        now = time.time()
        expired = [sid for sid, info in self._staged.items() if now - info.created_at > STAGING_TTL_SEC]
        for sid in expired:
            self._cleanup_single(sid)
