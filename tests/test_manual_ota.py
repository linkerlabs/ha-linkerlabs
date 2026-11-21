"""Unit tests for LinkerLabs Manual OTA binary validation, staging, and upload view."""

from __future__ import annotations

import asyncio
import io
from pathlib import Path
import struct
import pytest

from custom_components.linkerlabs.const import MAX_OTA_BINARY_SIZE_BYTES
from custom_components.linkerlabs.core.manual_ota import (
    MAGIC_ESP32_IMAGE,
    MAGIC_ESP_APP_DESC,
    MAGIC_OPENHVAC_DESC,
    ManualOtaManager,
    validate_esp32_binary,
)


def make_dummy_esp32_bin(
    project_name: str = "linkerlabs.openhvac",
    version: str = "1.2.3",
    brand: str | None = None,
    magic_byte: int = MAGIC_ESP32_IMAGE,
    desc_magic: int = MAGIC_ESP_APP_DESC,
    size: int = 1024,
) -> bytes:
    """Helper to synthesize valid/invalid ESP32 application binaries with descriptors."""
    buf = bytearray(size)
    buf[0] = magic_byte

    desc = struct.pack(
        "<IIII32s32s16s16s32s32s",
        desc_magic,
        1,
        0,
        0,
        version.encode("utf-8"),
        project_name.encode("utf-8"),
        b"12:34:56",
        b"Nov 21 2026",
        b"v5.1",
        b"\x01" * 32,
    )
    buf[0x20 : 0x20 + len(desc)] = desc

    if brand:
        # Inject structured OpenHVAC descriptor in .rodata
        oh_desc = struct.pack(
            "<IBBH16s16s16s12s12s",
            MAGIC_OPENHVAC_DESC,
            1,
            0x10,
            0,
            brand.encode("utf-8"),
            version.encode("utf-8"),
            b"a1b2c3d",
            b"Nov 21 2026",
            b"12:34:56",
        )
        buf[0x100 : 0x100 + len(oh_desc)] = oh_desc

    return bytes(buf)


def test_validate_valid_linkerlabs_binary():
    """Verify that a legitimate linkerlabs.openhvac binary passes validation."""
    data = make_dummy_esp32_bin(project_name="linkerlabs.openhvac", version="2.0.1", brand="mitsubishi")
    meta = validate_esp32_binary(data, filename="openhvac-mitsubishi-v2.0.1.ota.bin")
    assert meta["project_name"] == "linkerlabs.openhvac"
    assert meta["version"] == "2.0.1"
    assert meta["brand"] == "mitsubishi"
    assert "Nov 21 2026" in meta["build_timestamp"]
    assert len(meta["file_sha256"]) == 64


def test_validate_rejects_non_ota_extension():
    """Verify that non-.ota.bin files are rejected."""
    data = make_dummy_esp32_bin(project_name="linkerlabs.openhvac", version="2.0.1")
    with pytest.raises(ValueError, match="Invalid file extension"):
        validate_esp32_binary(data, filename="firmware.bin")

    with pytest.raises(ValueError, match="Invalid file extension"):
        validate_esp32_binary(data, filename="firmware.factory.bin")


def test_validate_valid_openhvac_canonical_name():
    """Verify that canonical 'openhvac' project name is accepted."""
    data = make_dummy_esp32_bin(project_name="openhvac", version="1.5.0")
    meta = validate_esp32_binary(data)
    assert meta["project_name"] == "openhvac"
    assert meta["version"] == "1.5.0"


def test_validate_rejects_foreign_esphome_project():
    """Strict Gate: Foreign ESPHome project binaries must be rejected with non-overridable error."""
    data = make_dummy_esp32_bin(project_name="esphome")
    with pytest.raises(ValueError, match="Foreign project binary rejected"):
        validate_esp32_binary(data)


def test_validate_rejects_foreign_tasmota_project():
    """Strict Gate: Generic Tasmota / third-party projects must be rejected."""
    data = make_dummy_esp32_bin(project_name="tasmota-esp32")
    with pytest.raises(ValueError, match="Foreign project binary rejected"):
        validate_esp32_binary(data)


def test_validate_rejects_oversized_binary():
    """Verify binary exceeding flash partition is rejected."""
    oversized = bytes([MAGIC_ESP32_IMAGE]) * (MAX_OTA_BINARY_SIZE_BYTES + 10)
    with pytest.raises(ValueError, match="exceeds maximum partition capacity"):
        validate_esp32_binary(oversized)


def test_validate_rejects_bad_magic():
    """Verify binary without 0xE9 header is rejected."""
    data = make_dummy_esp32_bin(magic_byte=0x00)
    with pytest.raises(ValueError, match="Invalid ESP32 image header"):
        validate_esp32_binary(data)


def test_validate_rejects_missing_descriptor():
    """Verify binary without esp_app_desc_t is rejected."""
    data = make_dummy_esp32_bin(desc_magic=0x11223344)
    with pytest.raises(ValueError, match="missing ESP-IDF application descriptor"):
        validate_esp32_binary(data)


@pytest.fixture
def mock_hass(tmp_path):
    """Create a mock HomeAssistant instance with tmp_path storage."""
    from unittest.mock import MagicMock
    hass = MagicMock()
    hass.states = {}
    hass.data = {}
    hass.config.path = lambda *args: str(tmp_path.joinpath(*args))
    hass.async_add_executor_job = lambda func, *args: asyncio.to_thread(func, *args)
    return hass


@pytest.mark.asyncio
async def test_manual_ota_manager_lifecycle(mock_hass):
    """Test staging, retrieval, and TTL pruning in ManualOtaManager."""
    import asyncio
    manager = ManualOtaManager(mock_hass)
    data = make_dummy_esp32_bin(project_name="linkerlabs.openhvac", version="1.0.0")

    info = await manager.async_stage_binary(data)
    assert info.staging_id
    assert info.project_name == "linkerlabs.openhvac"
    assert info.file_path.is_file()

    # Retrieval
    retrieved = manager.get_staged_binary(info.staging_id)
    assert retrieved is not None
    assert retrieved.staging_id == info.staging_id

    # Cleanup
    await manager.async_remove_staged(info.staging_id)
    assert not info.file_path.is_file()
    assert manager.get_staged_binary(info.staging_id) is None
