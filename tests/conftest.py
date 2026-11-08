"""Shared test fixtures and mock ESPHome OTA server for ha-openhvac."""

from __future__ import annotations

import asyncio
from typing import AsyncGenerator
import pytest

# ESPHome OTA Protocol Constants
MAGIC_BYTES = bytes([0x6C, 0x26, 0xF7, 0x5C, 0x45])
OTA_VERSION_2_0 = 2

RESPONSE_OK = 0x00
RESPONSE_UPDATE_PREPARE_OK = 0x01
RESPONSE_BIN_MD5_OK = 0x01
RESPONSE_CHUNK_OK = 0x01
RESPONSE_RECEIVE_OK = 0x01
RESPONSE_UPDATE_END_OK = 0x00


class MockESPHomeOTAServer:
    """Mock TCP server simulating ESPHome OTA Protocol v2 on port 3232."""

    def __init__(self) -> None:
        """Initialize mock server."""
        self.server: asyncio.Server | None = None
        self.port: int = 0
        self.received_bytes = bytearray()
        self.received_md5: str | None = None
        self.received_size: int = 0
        self.reject_prepare: bool = False
        self.reject_md5: bool = False

    async def start(self) -> None:
        """Start listening on an ephemeral loopback port."""
        self.server = await asyncio.start_server(
            self._handle_client, "127.0.0.1", 0
        )
        self.port = self.server.sockets[0].getsockname()[1]

    async def stop(self) -> None:
        """Stop server and close all sockets."""
        if self.server:
            self.server.close()
            await self.server.wait_closed()

    async def _handle_client(
        self, reader: asyncio.StreamReader, writer: asyncio.StreamWriter
    ) -> None:
        """Handle incoming OTA update connection."""
        try:
            # 1. Read magic bytes
            magic = await reader.readexactly(len(MAGIC_BYTES))
            if magic != MAGIC_BYTES:
                writer.close()
                return

            # 2. Respond OK + OTA v2
            writer.write(bytes([RESPONSE_OK, OTA_VERSION_2_0]))
            await writer.drain()

            # 3. Read client features
            await reader.readexactly(1)
            # Acknowledge features
            writer.write(bytes([RESPONSE_OK]))
            await writer.drain()

            # 4. Read OTA type + Image size (4 bytes)
            await reader.readexactly(1)  # ota_type
            size_bytes = await reader.readexactly(4)
            self.received_size = int.from_bytes(size_bytes, byteorder="big")

            if self.reject_prepare:
                writer.write(bytes([0xFF]))  # Reject
                await writer.drain()
                writer.close()
                return

            # Acknowledge prepare
            writer.write(bytes([RESPONSE_UPDATE_PREPARE_OK]))
            await writer.drain()

            # 5. Read MD5 hex (32 bytes)
            md5_raw = await reader.readexactly(32)
            self.received_md5 = md5_raw.decode("ascii")

            if self.reject_md5:
                writer.write(bytes([0xFF]))  # Reject MD5
                await writer.drain()
                writer.close()
                return

            writer.write(bytes([RESPONSE_BIN_MD5_OK]))
            await writer.drain()

            # 6. Read binary chunks
            total_read = 0
            while total_read < self.received_size:
                to_read = min(4096, self.received_size - total_read)
                chunk = await reader.readexactly(to_read)
                self.received_bytes.extend(chunk)
                total_read += len(chunk)
                # Send chunk ack
                writer.write(bytes([RESPONSE_CHUNK_OK]))
                await writer.drain()

            # 7. End of update responses
            writer.write(bytes([RESPONSE_RECEIVE_OK]))
            writer.write(bytes([RESPONSE_UPDATE_END_OK]))
            await writer.drain()

            # 8. Read end ack
            await reader.readexactly(1)

        finally:
            writer.close()
            await writer.wait_closed()


@pytest.fixture
async def mock_ota_server() -> AsyncGenerator[MockESPHomeOTAServer, None]:
    """Provide a running mock ESPHome OTA server."""
    server = MockESPHomeOTAServer()
    await server.start()
    yield server
    await server.stop()
