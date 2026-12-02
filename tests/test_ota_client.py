"""Tests for hardened asynchronous ESPHome OTA v2 and HTTP client."""

from __future__ import annotations

import hashlib
from pathlib import Path

import pytest

from custom_components.linkerlabs.failures import FailureCode
from custom_components.linkerlabs.net.ota_client import OpenHVACOTAClient, OpenHVACOTAError
from tests.conftest import MockESPHomeOTAServer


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


# --- typed failures (what the panel reports) -------------------------------------------------


def _bin(tmp_path: Path, chunks: int = 4) -> Path:
    path = tmp_path / "fw.bin"
    path.write_bytes(b"\xa5" * (8192 * chunks))
    return path


async def test_ota_stall_mid_transfer_is_a_typed_timeout(
    tmp_path: Path, mock_ota_server: MockESPHomeOTAServer, monkeypatch: pytest.MonkeyPatch
) -> None:
    """A board that stops acking fails as TIMEOUT in the transfer stage, not as free text."""
    monkeypatch.setattr("custom_components.linkerlabs.net.ota_client.CHUNK_TIMEOUT", 0.2)
    mock_ota_server.stall_after_chunks = 1
    client = OpenHVACOTAClient(host="127.0.0.1", port=mock_ota_server.port)

    with pytest.raises(OpenHVACOTAError) as exc:
        await client.async_flash_binary(_bin(tmp_path))

    assert exc.value.code == FailureCode.TIMEOUT
    assert exc.value.stage == "transfer"


async def test_ota_peer_hangup_mid_transfer_is_connection_lost(
    tmp_path: Path, mock_ota_server: MockESPHomeOTAServer
) -> None:
    mock_ota_server.drop_after_chunks = 1
    client = OpenHVACOTAClient(host="127.0.0.1", port=mock_ota_server.port)

    with pytest.raises(OpenHVACOTAError) as exc:
        await client.async_flash_binary(_bin(tmp_path))

    assert exc.value.code == FailureCode.CONNECTION_LOST
    assert exc.value.stage == "transfer"


async def test_ota_board_error_byte_mid_transfer_is_board_rejected(
    tmp_path: Path, mock_ota_server: MockESPHomeOTAServer
) -> None:
    mock_ota_server.error_after_chunks = (1, 0x83)  # "Error writing to flash"
    client = OpenHVACOTAClient(host="127.0.0.1", port=mock_ota_server.port)

    with pytest.raises(OpenHVACOTAError) as exc:
        await client.async_flash_binary(_bin(tmp_path))

    assert exc.value.code == FailureCode.BOARD_REJECTED
    assert exc.value.stage == "transfer"


async def test_ota_error_codes_map_to_specific_failures(
    tmp_path: Path, mock_ota_server: MockESPHomeOTAServer
) -> None:
    mock_ota_server.reject_md5 = True  # board answers 0x8B
    client = OpenHVACOTAClient(host="127.0.0.1", port=mock_ota_server.port)

    with pytest.raises(OpenHVACOTAError) as exc:
        await client.async_flash_binary(_bin(tmp_path, 1))

    assert exc.value.code == FailureCode.CHECKSUM_MISMATCH
    assert exc.value.stage == "checksum"


async def test_ota_connect_and_missing_file_codes(tmp_path: Path) -> None:
    with pytest.raises(OpenHVACOTAError) as missing:
        await OpenHVACOTAClient("127.0.0.1", 3232).async_flash_binary(tmp_path / "nope.bin")
    assert missing.value.code == FailureCode.FILE_NOT_FOUND

    with pytest.raises(OpenHVACOTAError) as refused:
        await OpenHVACOTAClient("127.0.0.1", 59999).async_flash_binary(_bin(tmp_path, 1))
    assert refused.value.code == FailureCode.CONNECT_FAILED
    assert refused.value.stage == "connect"


async def test_ota_progress_callback_errors_never_abort_the_flash(
    tmp_path: Path, mock_ota_server: MockESPHomeOTAServer
) -> None:
    def broken(_pct: float) -> None:
        raise RuntimeError("listener bug")

    client = OpenHVACOTAClient(host="127.0.0.1", port=mock_ota_server.port)
    assert await client.async_flash_binary(_bin(tmp_path, 2), progress_callback=broken) is True


@pytest.mark.parametrize("answer", [0x82, 0x01, 0x02])
async def test_ota_a_board_with_a_password_refuses_the_unencrypted_upload(
    tmp_path: Path, mock_ota_server: MockESPHomeOTAServer, answer: int
) -> None:
    """A locked board answers 0x82; one that asks for a password gets none. Nothing is sent after the refusal."""
    mock_ota_server.auth_response = answer
    client = OpenHVACOTAClient(host="127.0.0.1", port=mock_ota_server.port)

    with pytest.raises(OpenHVACOTAError) as exc:
        await client.async_flash_binary(_bin(tmp_path, 1))

    assert exc.value.code == FailureCode.AUTH_FAILED
    assert exc.value.stage == "handshake"
    assert mock_ota_server.received_size == 0
