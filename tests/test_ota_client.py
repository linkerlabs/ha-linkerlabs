"""Tests for hardened asynchronous ESPHome OTA v2 and HTTP client."""

from __future__ import annotations

import hashlib
from pathlib import Path
import sys
import pytest

# Ensure direct import without triggering Home Assistant package dependencies
_COMPONENT_PATH = Path(__file__).parents[1] / "custom_components" / "linkerlabs"
if str(_COMPONENT_PATH) not in sys.path:
    sys.path.insert(0, str(_COMPONENT_PATH))

from ota_client import OpenHVACOTAClient, OpenHVACOTAError
from tests.conftest import MockESPHomeOTAServer, MockHTTPServer


async def test_ota_successful_upload(
    tmp_path: Path, mock_ota_server: MockESPHomeOTAServer
) -> None:
    """Test streaming a binary payload successfully over mock port 3232."""
    payload = b"LINKERLABS_OPENHVAC_TEST_FIRMWARE_PAYLOAD_" * 500  # ~21.5 KB
    test_bin = tmp_path / "test_firmware.ota.bin"
    test_bin.write_bytes(payload)

    client = OpenHVACOTAClient(host="127.0.0.1", port=mock_ota_server.port)
    progress_records: list[float] = []

    def _on_progress(pct: float) -> None:
        progress_records.append(pct)

    success = await client.async_flash_binary(test_bin, progress_callback=_on_progress)
    assert success is True
    assert bytes(mock_ota_server.received_bytes) == payload
    assert mock_ota_server.received_md5 == hashlib.md5(payload).hexdigest()
    assert progress_records[-1] == 100.0


async def test_ota_extended_feature_flags(
    tmp_path: Path, mock_ota_server: MockESPHomeOTAServer
) -> None:
    """Test handling controllers responding with extended protocol flags (0x48)."""
    payload = b"EXTENDED_FLAGS_TEST_PAYLOAD" * 300
    test_bin = tmp_path / "test.bin"
    test_bin.write_bytes(payload)

    mock_ota_server.send_extended_flags = True
    client = OpenHVACOTAClient(host="127.0.0.1", port=mock_ota_server.port)

    success = await client.async_flash_binary(test_bin)
    assert success is True
    assert bytes(mock_ota_server.received_bytes) == payload


async def test_ota_reject_prepare(
    tmp_path: Path, mock_ota_server: MockESPHomeOTAServer
) -> None:
    """Test handling controller rejection during flash prepare."""
    payload = b"TEST_PAYLOAD"
    test_bin = tmp_path / "test.bin"
    test_bin.write_bytes(payload)

    mock_ota_server.reject_prepare = True
    client = OpenHVACOTAClient(host="127.0.0.1", port=mock_ota_server.port)

    with pytest.raises(OpenHVACOTAError, match="Flash erase / update prepare failed"):
        await client.async_flash_binary(test_bin)


async def test_ota_reject_md5(
    tmp_path: Path, mock_ota_server: MockESPHomeOTAServer
) -> None:
    """Test handling controller rejection during MD5 verification."""
    payload = b"TEST_PAYLOAD"
    test_bin = tmp_path / "test.bin"
    test_bin.write_bytes(payload)

    mock_ota_server.reject_md5 = True
    client = OpenHVACOTAClient(host="127.0.0.1", port=mock_ota_server.port)

    with pytest.raises(OpenHVACOTAError, match="MD5 checksum mismatch"):
        await client.async_flash_binary(test_bin)


async def test_ota_connection_refused(tmp_path: Path) -> None:
    """Test error handling when connecting to a non-existent port."""
    payload = b"TEST_PAYLOAD"
    test_bin = tmp_path / "test.bin"
    test_bin.write_bytes(payload)

    # Port 59999 should not have a listening server
    client = OpenHVACOTAClient(host="127.0.0.1", port=59999)

    with pytest.raises(OpenHVACOTAError, match="after 3 attempts"):
        await client.async_flash_binary(test_bin)


async def test_ota_file_not_found() -> None:
    """Test error when binary file does not exist."""
    client = OpenHVACOTAClient(host="127.0.0.1", port=3232)
    with pytest.raises(OpenHVACOTAError, match="Firmware binary not found"):
        await client.async_flash_binary(Path("/non/existent/path/firmware.bin"))


async def test_ota_http_upload(
    tmp_path: Path, mock_http_server: MockHTTPServer
) -> None:
    """Test HTTP POST (/update) upload transport."""
    payload = b"WEB_SERVER_HTTP_UPLOAD_TEST_BIN_" * 100
    test_bin = tmp_path / "test.bin"
    test_bin.write_bytes(payload)

    client = OpenHVACOTAClient(
        host="127.0.0.1", port=3232, web_port=mock_http_server.port
    )
    progress: list[float] = []

    success = await client.async_flash_binary_http(
        test_bin, progress_callback=lambda p: progress.append(p)
    )
    assert success is True
    assert bytes(mock_http_server.received_payload) == payload
    assert progress[-1] == 100.0


async def test_ota_resilient_fallback_to_http(
    tmp_path: Path, mock_http_server: MockHTTPServer
) -> None:
    """Test resilient transport falls back to Port 80 HTTP when Port 3232 is unreachable."""
    payload = b"RESILIENT_FALLBACK_PAYLOAD" * 100
    test_bin = tmp_path / "test.bin"
    test_bin.write_bytes(payload)

    # Primary port 59998 is closed, secondary port is mock HTTP server
    client = OpenHVACOTAClient(
        host="127.0.0.1", port=59998, web_port=mock_http_server.port
    )
    progress: list[float] = []

    success = await client.async_flash_binary_resilient(
        test_bin, progress_callback=lambda p: progress.append(p)
    )
    assert success is True
    assert bytes(mock_http_server.received_payload) == payload
    assert progress[-1] == 100.0


async def test_ota_resilient_primary_success(
    tmp_path: Path,
    mock_ota_server: MockESPHomeOTAServer,
    mock_http_server: MockHTTPServer,
) -> None:
    """Test resilient transport uses primary port 3232 when available."""
    payload = b"PRIMARY_SUCCESS_PAYLOAD" * 100
    test_bin = tmp_path / "test.bin"
    test_bin.write_bytes(payload)

    client = OpenHVACOTAClient(
        host="127.0.0.1",
        port=mock_ota_server.port,
        web_port=mock_http_server.port,
    )

    success = await client.async_flash_binary_resilient(test_bin)
    assert success is True
    assert bytes(mock_ota_server.received_bytes) == payload
    # Mock HTTP server should not have received anything
    assert len(mock_http_server.received_payload) == 0
