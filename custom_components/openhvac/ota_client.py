"""Asynchronous ESPHome OTA Protocol v2 client for LinkerLabs OpenHVAC."""

from __future__ import annotations

import asyncio
import hashlib
import logging
from pathlib import Path
from typing import Callable

_LOGGER = logging.getLogger(__name__)

# ESPHome OTA Protocol v2 Constants
MAGIC_BYTES = bytes([0x6C, 0x26, 0xF7, 0x5C, 0x45])
OTA_VERSION_1_0 = 1
OTA_VERSION_2_0 = 2

OTA_TYPE_UPDATE_APP = 0x00

# Client & Server Feature Flags
CLIENT_FEATURE_SUPPORTS_COMPRESSION = 0x01
CLIENT_FEATURE_SUPPORTS_SHA256_AUTH = 0x02
CLIENT_FEATURE_SUPPORTS_EXTENDED_PROTOCOL = 0x04

RESPONSE_OK = 0x00
RESPONSE_UPDATE_PREPARE_OK = 0x01
RESPONSE_BIN_MD5_OK = 0x01
RESPONSE_CHUNK_OK = 0x01
RESPONSE_RECEIVE_OK = 0x01
RESPONSE_UPDATE_END_OK = 0x00

CHUNK_SIZE = 4096
CONNECT_TIMEOUT = 10.0
SOCKET_DATA_TIMEOUT = 25.0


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

        file_contents = binary_path.read_bytes()
        file_size = len(file_contents)
        file_md5 = hashlib.md5(file_contents).hexdigest()

        _LOGGER.info(
            "Initiating OTA push of %s (%d bytes) to %s:%d",
            binary_path.name,
            file_size,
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

            # 2. Read Protocol Version Response (Expects [RESPONSE_OK, version])
            resp = await self._read_exactly(2, "magic preamble response")
            if resp[0] != RESPONSE_OK or resp[1] not in (OTA_VERSION_1_0, OTA_VERSION_2_0):
                raise OpenHVACOTAError(
                    f"Unexpected handshake response: {resp.hex()} (expected OK + OTA v1/v2)"
                )
            version = resp[1]
            _LOGGER.debug("OTA session established; device supports protocol v%d", version)

            # 3. Send Feature Flags
            features = (
                CLIENT_FEATURE_SUPPORTS_COMPRESSION
                | CLIENT_FEATURE_SUPPORTS_SHA256_AUTH
                | CLIENT_FEATURE_SUPPORTS_EXTENDED_PROTOCOL
            )
            self._writer.write(bytes([features]))
            await self._writer.drain()

            # Read features acknowledge
            await self._read_exactly(1, "feature acknowledgment")

            # 4. Extended Protocol: Send OTA Type + Image Size (4 bytes big-endian)
            self._writer.write(bytes([OTA_TYPE_UPDATE_APP]))
            self._writer.write(file_size.to_bytes(4, byteorder="big"))
            await self._writer.drain()

            # 5. Await Flash Erase / Update Prepare Response
            prepare_resp = await self._read_exactly(1, "update prepare result")
            if prepare_resp[0] != RESPONSE_UPDATE_PREPARE_OK:
                raise OpenHVACOTAError(
                    f"Controller rejected update preparation: {prepare_resp.hex()}"
                )

            # 6. Send File MD5 Hex Digest
            self._writer.write(file_md5.encode("ascii"))
            await self._writer.drain()

            md5_resp = await self._read_exactly(1, "MD5 checksum acknowledgment")
            if md5_resp[0] != RESPONSE_BIN_MD5_OK:
                raise OpenHVACOTAError(
                    f"Controller rejected MD5 checksum: {md5_resp.hex()}"
                )

            # 7. Stream Binary Chunks with Progress Reporting
            offset = 0
            while offset < file_size:
                chunk = file_contents[offset : offset + CHUNK_SIZE]
                self._writer.write(chunk)
                await self._writer.drain()
                offset += len(chunk)

                if version >= OTA_VERSION_2_0:
                    chunk_ack = await self._read_exactly(1, "chunk acknowledgment")
                    if chunk_ack[0] != RESPONSE_CHUNK_OK:
                        raise OpenHVACOTAError(
                            f"Chunk acknowledgment failed at byte offset {offset}"
                        )

                if progress_callback:
                    pct = round((offset / file_size) * 100.0, 1)
                    progress_callback(pct)

            # 8. Finalize Commit
            commit_resp = await self._read_exactly(1, "receive result")
            end_resp = await self._read_exactly(1, "end update result")
            if end_resp[0] != RESPONSE_UPDATE_END_OK:
                raise OpenHVACOTAError(f"Firmware commit failed: {end_resp.hex()}")

            # 9. Send End Acknowledgement
            self._writer.write(bytes([RESPONSE_OK]))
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
