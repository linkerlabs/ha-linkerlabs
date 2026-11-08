"""Asynchronous ESPHome OTA Protocol v2 client for LinkerLabs OpenHVAC."""

from __future__ import annotations

import asyncio
import hashlib
import logging
from pathlib import Path
from typing import Callable

_LOGGER = logging.getLogger(__name__)

# ESPHome OTA Protocol Magic Bytes (5 bytes)
MAGIC_BYTES = bytes([0x6C, 0x26, 0xF7, 0x5C, 0x45])

OTA_VERSION_1_0 = 1
OTA_VERSION_2_0 = 2

# ESPHome OTA Protocol Response Codes (from esphome/components/ota/ota_backend.h)
OTA_RESPONSE_OK = 0x00
OTA_RESPONSE_REQUEST_AUTH = 0x01
OTA_RESPONSE_REQUEST_SHA256_AUTH = 0x02

OTA_RESPONSE_HEADER_OK = 0x40
OTA_RESPONSE_AUTH_OK = 0x41
OTA_RESPONSE_UPDATE_PREPARE_OK = 0x42
OTA_RESPONSE_BIN_MD5_OK = 0x43
OTA_RESPONSE_RECEIVE_OK = 0x44
OTA_RESPONSE_UPDATE_END_OK = 0x45
OTA_RESPONSE_SUPPORTS_COMPRESSION = 0x46
OTA_RESPONSE_CHUNK_OK = 0x47
OTA_RESPONSE_FEATURE_FLAGS = 0x48

# ESPHome Error Codes
ERROR_DESCRIPTIONS: dict[int, str] = {
    0x80: "Magic bytes mismatch",
    0x81: "Flash erase / update prepare failed",
    0x82: "Authentication invalid",
    0x83: "Error writing to flash",
    0x84: "Update end failed",
    0x85: "Invalid bootstrapping",
    0x86: "Wrong current flash config",
    0x87: "Wrong new flash config",
    0x88: "ESP8266 not enough space",
    0x89: "ESP32 not enough space",
    0x8A: "No update partition available",
    0x8B: "MD5 checksum mismatch on board",
    0x8C: "RP2040 not enough space",
    0x8D: "Signature invalid",
    0x8E: "Unsupported OTA type",
    0x8F: "Partition table verify failed",
    0x90: "Partition table update failed",
    0x91: "Bootloader verify failed",
    0x92: "Bootloader update failed",
    0x93: "Version downgrade rejected",
    0x94: "OTA encryption required by device",
    0xFF: "Unknown OTA error",
}

# ESPHome OTA v2 transmits and acknowledges in 8192-byte blocks
CHUNK_SIZE = 8192
CONNECT_TIMEOUT = 10.0
SOCKET_DATA_TIMEOUT = 45.0


class OpenHVACOTAError(Exception):
    """Base exception for OpenHVAC OTA failures."""


class OpenHVACOTAClient:
    """Async socket streaming client for ESPHome OTA Protocol v2 (Port 3232)."""

    def __init__(self, host: str, port: int = 3232) -> None:
        """Initialize the OTA client."""
        self.host = host
        self.port = port
        self._reader: asyncio.StreamReader | None = None
        self._writer: asyncio.StreamWriter | None = None

    async def async_flash_binary(
        self,
        binary_path: Path,
        progress_callback: Callable[[float], None] | None = None,
    ) -> bool:
        """Stream a differential .ota.bin image to the OpenHVAC controller over port 3232."""
        if not binary_path.exists():
            raise OpenHVACOTAError(f"Firmware binary not found: {binary_path}")

        loop = asyncio.get_running_loop()
        file_contents = await loop.run_in_executor(None, binary_path.read_bytes)
        file_size = len(file_contents)
        file_md5 = hashlib.md5(file_contents).hexdigest()

        _LOGGER.info(
            "Initiating OTA push of %s (%d bytes, MD5: %s) to %s:%d",
            binary_path.name,
            file_size,
            file_md5,
            self.host,
            self.port,
        )

        try:
            connect_coro = asyncio.open_connection(self.host, self.port)
            self._reader, self._writer = await asyncio.wait_for(
                connect_coro, timeout=CONNECT_TIMEOUT
            )
        except Exception as err:
            raise OpenHVACOTAError(
                f"Failed to connect to OpenHVAC OTA port {self.port} on {self.host}: {err}"
            ) from err

        try:
            # 1. Send Magic Bytes
            self._writer.write(MAGIC_BYTES)
            await self._writer.drain()

            # 2. Read Protocol Version Response (Expects [OTA_RESPONSE_OK, version])
            resp = await self._read_exactly(2, "magic preamble response")
            if resp[0] != OTA_RESPONSE_OK or resp[1] not in (OTA_VERSION_1_0, OTA_VERSION_2_0):
                self._check_error_code(resp[0], "magic handshake")
                raise OpenHVACOTAError(
                    f"Unexpected handshake response: {resp.hex()} (expected OK + OTA v1/v2)"
                )
            version = resp[1]
            _LOGGER.debug("OTA session established; device supports protocol v%d", version)

            # 3. Send Feature Flags (0x00 for standard uncompressed stream)
            self._writer.write(bytes([0x00]))
            await self._writer.drain()

            # 4. Read Feature Acknowledgment (Expects OTA_RESPONSE_HEADER_OK = 0x40)
            feat_ack = await self._read_exactly(1, "feature acknowledgment")
            if feat_ack[0] != OTA_RESPONSE_HEADER_OK:
                self._check_error_code(feat_ack[0], "feature negotiation")
                raise OpenHVACOTAError(
                    f"Controller rejected features: 0x{feat_ack[0]:02X} (expected 0x40)"
                )

            # 5. Read Authentication Acknowledgment (Expects OTA_RESPONSE_AUTH_OK = 0x41)
            auth_ack = await self._read_exactly(1, "authentication acknowledgment")
            if auth_ack[0] != OTA_RESPONSE_AUTH_OK:
                self._check_error_code(auth_ack[0], "authentication")
                raise OpenHVACOTAError(
                    f"Controller authentication failed: 0x{auth_ack[0]:02X} (expected 0x41)"
                )

            # 6. Send Firmware Image Size (4 bytes MSB first / big-endian)
            self._writer.write(file_size.to_bytes(4, byteorder="big"))
            await self._writer.drain()

            # 7. Await Flash Erase / Update Prepare Response (Expects OTA_RESPONSE_UPDATE_PREPARE_OK = 0x42)
            prepare_resp = await self._read_exactly(1, "update prepare result")
            if prepare_resp[0] != OTA_RESPONSE_UPDATE_PREPARE_OK:
                self._check_error_code(prepare_resp[0], "flash erase / prepare")
                raise OpenHVACOTAError(
                    f"Controller rejected update preparation: 0x{prepare_resp[0]:02X} (expected 0x42)"
                )

            # 8. Send File MD5 Hex Digest (32 bytes ASCII)
            self._writer.write(file_md5.encode("ascii"))
            await self._writer.drain()

            # 9. Await MD5 Checksum Acknowledgment (Expects OTA_RESPONSE_BIN_MD5_OK = 0x43)
            md5_resp = await self._read_exactly(1, "MD5 checksum acknowledgment")
            if md5_resp[0] != OTA_RESPONSE_BIN_MD5_OK:
                self._check_error_code(md5_resp[0], "MD5 verification")
                raise OpenHVACOTAError(
                    f"Controller rejected MD5 checksum: 0x{md5_resp[0]:02X} (expected 0x43)"
                )

            # 10. Stream Binary Chunks with Progress Reporting
            # ESPHome OTA v2 sends OTA_RESPONSE_CHUNK_OK (0x47) every 8192 bytes and at stream end
            offset = 0
            while offset < file_size:
                chunk = file_contents[offset : offset + CHUNK_SIZE]
                self._writer.write(chunk)
                await self._writer.drain()
                offset += len(chunk)

                if version >= OTA_VERSION_2_0:
                    chunk_ack = await self._read_exactly(1, f"chunk ack at {offset}/{file_size}")
                    if chunk_ack[0] != OTA_RESPONSE_CHUNK_OK:
                        self._check_error_code(chunk_ack[0], f"streaming chunk at {offset}")
                        raise OpenHVACOTAError(
                            f"Chunk acknowledgment failed at byte offset {offset}: 0x{chunk_ack[0]:02X}"
                        )

                if progress_callback:
                    pct = round((offset / file_size) * 100.0, 1)
                    progress_callback(pct)

            # 11. Finalize Commit
            commit_resp = await self._read_exactly(1, "receive result")
            if commit_resp[0] != OTA_RESPONSE_RECEIVE_OK:
                self._check_error_code(commit_resp[0], "receive result")
                raise OpenHVACOTAError(f"Firmware receive check failed: 0x{commit_resp[0]:02X}")

            end_resp = await self._read_exactly(1, "end update result")
            if end_resp[0] != OTA_RESPONSE_UPDATE_END_OK:
                self._check_error_code(end_resp[0], "firmware commit / end")
                raise OpenHVACOTAError(f"Firmware commit failed: 0x{end_resp[0]:02X}")

            # 12. Send End Acknowledgement (OTA_RESPONSE_OK = 0x00)
            self._writer.write(bytes([OTA_RESPONSE_OK]))
            await self._writer.drain()

            _LOGGER.info("OTA transfer of %s complete. Board is rebooting.", binary_path.name)
            return True

        finally:
            if self._writer:
                try:
                    self._writer.close()
                    await self._writer.wait_closed()
                except Exception:
                    pass

    @staticmethod
    def _check_error_code(code: int, context: str) -> None:
        """Raise descriptive OpenHVACOTAError if response code is an error."""
        if code in ERROR_DESCRIPTIONS:
            raise OpenHVACOTAError(
                f"Controller reported error during {context}: {ERROR_DESCRIPTIONS[code]} (0x{code:02X})"
            )
        if code >= 0x80:
            raise OpenHVACOTAError(
                f"Controller reported unknown error during {context}: 0x{code:02X}"
            )

    async def _read_exactly(self, n: int, step_desc: str) -> bytes:
        """Read exact byte count with safety timeout."""
        if not self._reader:
            raise OpenHVACOTAError("Reader not initialized")
        try:
            data = await asyncio.wait_for(
                self._reader.readexactly(n), timeout=SOCKET_DATA_TIMEOUT
            )
            return data
        except asyncio.TimeoutError as err:
            raise OpenHVACOTAError(
                f"Socket timed out waiting for {step_desc} on {self.host}:{self.port}"
            ) from err
        except asyncio.IncompleteReadError as err:
            raise OpenHVACOTAError(
                f"Connection closed prematurely waiting for {step_desc} on {self.host}"
            ) from err
