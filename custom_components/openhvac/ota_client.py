"""Asynchronous hardened ESPHome OTA Protocol v2 & HTTP client for LinkerLabs OpenHVAC."""

from __future__ import annotations

import asyncio
import hashlib
import logging
from pathlib import Path
import socket
from typing import Callable

import aiohttp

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

# Differentiated stage timeouts (seconds)
CONNECT_TIMEOUT = 10.0
HANDSHAKE_TIMEOUT = 15.0
PREPARE_TIMEOUT = 45.0  # SPI flash sector erase can pause network responses
CHUNK_TIMEOUT = 15.0    # Per-chunk write and ACK
COMMIT_TIMEOUT = 30.0   # Final MD5 verification and partition boot flag commit
MAX_CONNECT_ATTEMPTS = 3


class OpenHVACOTAError(Exception):
    """Base exception for OpenHVAC OTA failures."""


class OpenHVACOTAClient:
    """Hardened async OTA client supporting ESPHome Protocol v2 (Port 3232) and Web Server HTTP (Port 80)."""

    def __init__(
        self,
        host: str,
        port: int = 3232,
        web_port: int = 80,
        password: str | None = None,
    ) -> None:
        """Initialize the hardened OTA client."""
        self.host = host
        self.port = port
        self.web_port = web_port
        self.password = password
        self._reader: asyncio.StreamReader | None = None
        self._writer: asyncio.StreamWriter | None = None

    async def async_flash_binary_resilient(
        self,
        binary_path: Path | str,
        session: aiohttp.ClientSession | None = None,
        progress_callback: Callable[[float], None] | None = None,
    ) -> bool:
        """Flash firmware with automatic transport fallback (Native Port 3232 -> Web Server Port 80 HTTP)."""
        try:
            _LOGGER.info(
                "Attempting primary native socket OTA (port %d) to %s",
                self.port,
                self.host,
            )
            return await self.async_flash_binary(
                binary_path, progress_callback=progress_callback
            )
        except OpenHVACOTAError as err:
            _LOGGER.warning(
                "Primary OTA port %d push failed on %s (%s). Attempting Port %d HTTP fallback...",
                self.port,
                self.host,
                err,
                self.web_port,
            )
            try:
                return await self.async_flash_binary_http(
                    binary_path,
                    session=session,
                    progress_callback=progress_callback,
                )
            except Exception as http_err:
                _LOGGER.error(
                    "Both primary socket OTA (port %d) and HTTP fallback (port %d) failed on %s: %s",
                    self.port,
                    self.web_port,
                    self.host,
                    http_err,
                )
                raise OpenHVACOTAError(
                    f"OTA flashing failed across all transports (port {self.port}: {err}; port {self.web_port}: {http_err})"
                ) from http_err

    async def async_flash_binary(
        self,
        binary_path: Path | str,
        progress_callback: Callable[[float], None] | None = None,
    ) -> bool:
        """Stream a differential .ota.bin image to the OpenHVAC controller over port 3232."""
        path_obj = Path(binary_path)
        if not path_obj.exists():
            raise OpenHVACOTAError(f"Firmware binary not found: {path_obj}")

        loop = asyncio.get_running_loop()
        file_contents = await loop.run_in_executor(None, path_obj.read_bytes)
        file_size = len(file_contents)
        file_md5 = hashlib.md5(file_contents).hexdigest()

        _LOGGER.info(
            "Initiating hardened OTA push of %s (%d bytes, MD5: %s) to %s:%d",
            path_obj.name,
            file_size,
            file_md5,
            self.host,
            self.port,
        )

        # 1. Connect with multi-attempt retry and socket hardening
        self._reader, self._writer = await self._async_connect_with_retry()

        try:
            # 2. Send Magic Bytes
            self._writer.write(MAGIC_BYTES)
            await self._writer.drain()

            # 3. Read Protocol Version Response (Expects [OTA_RESPONSE_OK, version])
            resp = await self._read_exactly(2, "magic preamble response", timeout=HANDSHAKE_TIMEOUT)
            if resp[0] != OTA_RESPONSE_OK or resp[1] not in (OTA_VERSION_1_0, OTA_VERSION_2_0):
                self._check_error_code(resp[0], "magic handshake")
                raise OpenHVACOTAError(
                    f"Unexpected handshake response: {resp.hex()} (expected OK + OTA v1/v2)"
                )
            version = resp[1]
            _LOGGER.debug("OTA session established; device supports protocol v%d", version)

            # 4. Send Feature Flags (0x00 for standard uncompressed stream)
            self._writer.write(bytes([0x00]))
            await self._writer.drain()

            # 5. Read Feature Acknowledgment
            # Supports OTA_RESPONSE_HEADER_OK (0x40), OTA_RESPONSE_SUPPORTS_COMPRESSION (0x46), or OTA_RESPONSE_FEATURE_FLAGS (0x48)
            feat_ack = await self._read_exactly(1, "feature acknowledgment", timeout=HANDSHAKE_TIMEOUT)
            if feat_ack[0] == OTA_RESPONSE_FEATURE_FLAGS:
                # Extended protocol: server sends a 2nd byte of feature flags
                await self._read_exactly(1, "server feature flags", timeout=HANDSHAKE_TIMEOUT)
            elif feat_ack[0] not in (OTA_RESPONSE_HEADER_OK, OTA_RESPONSE_SUPPORTS_COMPRESSION):
                self._check_error_code(feat_ack[0], "feature negotiation")
                raise OpenHVACOTAError(
                    f"Controller rejected features: 0x{feat_ack[0]:02X} (expected 0x40 or 0x48)"
                )

            # 6. Read Authentication Acknowledgment
            auth_ack = await self._read_exactly(1, "authentication acknowledgment", timeout=HANDSHAKE_TIMEOUT)
            if auth_ack[0] in (OTA_RESPONSE_REQUEST_AUTH, OTA_RESPONSE_REQUEST_SHA256_AUTH):
                await self._handle_auth_challenge(auth_ack[0])
            elif auth_ack[0] != OTA_RESPONSE_AUTH_OK:
                self._check_error_code(auth_ack[0], "authentication")
                raise OpenHVACOTAError(
                    f"Controller authentication failed: 0x{auth_ack[0]:02X} (expected 0x41)"
                )

            # 7. Send Firmware Image Size (4 bytes MSB first / big-endian)
            self._writer.write(file_size.to_bytes(4, byteorder="big"))
            await self._writer.drain()

            # 8. Await Flash Erase / Update Prepare Response (Expects OTA_RESPONSE_UPDATE_PREPARE_OK = 0x42)
            prepare_resp = await self._read_exactly(
                1, "update prepare result (erasing flash)", timeout=PREPARE_TIMEOUT
            )
            if prepare_resp[0] != OTA_RESPONSE_UPDATE_PREPARE_OK:
                self._check_error_code(prepare_resp[0], "flash erase / prepare")
                raise OpenHVACOTAError(
                    f"Controller rejected update preparation: 0x{prepare_resp[0]:02X} (expected 0x42)"
                )

            # 9. Send File MD5 Hex Digest (32 bytes ASCII)
            self._writer.write(file_md5.encode("ascii"))
            await self._writer.drain()

            # 10. Await MD5 Checksum Acknowledgment (Expects OTA_RESPONSE_BIN_MD5_OK = 0x43)
            md5_resp = await self._read_exactly(
                1, "MD5 checksum acknowledgment", timeout=HANDSHAKE_TIMEOUT
            )
            if md5_resp[0] != OTA_RESPONSE_BIN_MD5_OK:
                self._check_error_code(md5_resp[0], "MD5 verification")
                raise OpenHVACOTAError(
                    f"Controller rejected MD5 checksum: 0x{md5_resp[0]:02X} (expected 0x43)"
                )

            # 11. Stream Binary Chunks with Paced Acknowledgment
            # ESPHome OTA v2 transmits and sends OTA_RESPONSE_CHUNK_OK (0x47) for every 8192 bytes
            offset = 0
            while offset < file_size:
                chunk = file_contents[offset : offset + CHUNK_SIZE]
                self._writer.write(chunk)
                await self._writer.drain()
                offset += len(chunk)

                if version >= OTA_VERSION_2_0:
                    chunk_ack = await self._read_exactly(
                        1, f"chunk ack at {offset}/{file_size}", timeout=CHUNK_TIMEOUT
                    )
                    if chunk_ack[0] != OTA_RESPONSE_CHUNK_OK:
                        self._check_error_code(chunk_ack[0], f"streaming chunk at {offset}")
                        raise OpenHVACOTAError(
                            f"Chunk acknowledgment failed at byte offset {offset}: 0x{chunk_ack[0]:02X}"
                        )

                if progress_callback:
                    pct = round((offset / file_size) * 100.0, 1)
                    progress_callback(pct)

            # 12. Finalize Commit & Verification
            commit_resp = await self._read_exactly(
                1, "receive result", timeout=COMMIT_TIMEOUT
            )
            if commit_resp[0] != OTA_RESPONSE_RECEIVE_OK:
                self._check_error_code(commit_resp[0], "receive result")
                raise OpenHVACOTAError(f"Firmware receive check failed: 0x{commit_resp[0]:02X}")

            end_resp = await self._read_exactly(
                1, "end update result", timeout=COMMIT_TIMEOUT
            )
            if end_resp[0] != OTA_RESPONSE_UPDATE_END_OK:
                self._check_error_code(end_resp[0], "firmware commit / end")
                raise OpenHVACOTAError(f"Firmware commit failed: 0x{end_resp[0]:02X}")

            # 13. Send End Acknowledgement (OTA_RESPONSE_OK = 0x00)
            self._writer.write(bytes([OTA_RESPONSE_OK]))
            await self._writer.drain()

            if progress_callback:
                progress_callback(100.0)

            _LOGGER.info(
                "OTA transfer of %s complete on %s:%d. Controller rebooting.",
                path_obj.name,
                self.host,
                self.port,
            )
            return True

        finally:
            await self._async_close_socket()

    async def async_flash_binary_http(
        self,
        binary_path: Path | str,
        session: aiohttp.ClientSession | None = None,
        progress_callback: Callable[[float], None] | None = None,
    ) -> bool:
        """Stream firmware binary to OpenHVAC via Port 80 Web Server HTTP POST (/update)."""
        path_obj = Path(binary_path)
        if not path_obj.exists():
            raise OpenHVACOTAError(f"Firmware binary not found: {path_obj}")

        loop = asyncio.get_running_loop()
        file_contents = await loop.run_in_executor(None, path_obj.read_bytes)
        file_size = len(file_contents)

        url = f"http://{self.host}:{self.web_port}/update"
        _LOGGER.info(
            "Pushing firmware %s (%d bytes) via HTTP POST to %s",
            path_obj.name,
            file_size,
            url,
        )

        close_session = False
        if session is None:
            session = aiohttp.ClientSession()
            close_session = True

        try:
            form = aiohttp.FormData()
            form.add_field(
                "file",
                file_contents,
                filename=path_obj.name,
                content_type="application/octet-stream",
            )

            if progress_callback:
                progress_callback(10.0)

            async with session.post(
                url,
                data=form,
                timeout=aiohttp.ClientTimeout(total=90.0, connect=10.0),
            ) as response:
                if response.status == 200:
                    if progress_callback:
                        progress_callback(100.0)
                    _LOGGER.info(
                        "HTTP OTA flash succeeded for %s on %s. Board is rebooting.",
                        path_obj.name,
                        self.host,
                    )
                    return True

                body = await response.text()
                raise OpenHVACOTAError(
                    f"HTTP OTA failed on {url} (status {response.status}): {body}"
                )
        except Exception as err:
            if isinstance(err, OpenHVACOTAError):
                raise
            raise OpenHVACOTAError(f"HTTP OTA connection error to {url}: {err}") from err
        finally:
            if close_session:
                await session.close()

    async def _async_connect_with_retry(
        self,
    ) -> tuple[asyncio.StreamReader, asyncio.StreamWriter]:
        """Establish TCP connection to port 3232 with retry and socket options."""
        last_error: Exception | None = None

        for attempt in range(1, MAX_CONNECT_ATTEMPTS + 1):
            try:
                connect_coro = asyncio.open_connection(self.host, self.port)
                reader, writer = await asyncio.wait_for(
                    connect_coro, timeout=CONNECT_TIMEOUT
                )

                # Harden raw TCP socket: disable Nagle's algorithm and enable keepalive
                sock = writer.get_extra_info("socket")
                if sock is not None:
                    try:
                        sock.setsockopt(socket.IPPROTO_TCP, socket.TCP_NODELAY, 1)
                        sock.setsockopt(socket.SOL_SOCKET, socket.SO_KEEPALIVE, 1)
                    except (AttributeError, OSError) as sock_err:
                        _LOGGER.debug("Could not set TCP socket options: %s", sock_err)

                return reader, writer
            except Exception as err:
                last_error = err
                _LOGGER.debug(
                    "OTA connection attempt %d/%d to %s:%d failed: %s",
                    attempt,
                    MAX_CONNECT_ATTEMPTS,
                    self.host,
                    self.port,
                    err,
                )
                if attempt < MAX_CONNECT_ATTEMPTS:
                    await asyncio.sleep(1.0 * attempt)

        raise OpenHVACOTAError(
            f"Failed to connect to OpenHVAC OTA port {self.port} on {self.host} after {MAX_CONNECT_ATTEMPTS} attempts: {last_error}"
        ) from last_error

    async def _handle_auth_challenge(self, challenge_type: int) -> None:
        """Handle device authentication challenge."""
        if not self.password:
            raise OpenHVACOTAError(
                f"Controller requested authentication (0x{challenge_type:02X}) but no OTA password was configured"
            )

        if challenge_type == OTA_RESPONSE_REQUEST_AUTH:
            # MD5 password auth
            pass_md5 = hashlib.md5(self.password.encode("utf-8")).hexdigest()
            self._writer.write(pass_md5.encode("ascii"))
            await self._writer.drain()
        elif challenge_type == OTA_RESPONSE_REQUEST_SHA256_AUTH:
            # SHA256 password auth
            pass_sha = hashlib.sha256(self.password.encode("utf-8")).hexdigest()
            self._writer.write(pass_sha.encode("ascii"))
            await self._writer.drain()

        auth_ack = await self._read_exactly(1, "post-auth acknowledgment", timeout=HANDSHAKE_TIMEOUT)
        if auth_ack[0] != OTA_RESPONSE_AUTH_OK:
            self._check_error_code(auth_ack[0], "password verification")
            raise OpenHVACOTAError(
                f"Password authentication failed: 0x{auth_ack[0]:02X} (expected 0x41)"
            )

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

    async def _read_exactly(
        self, n: int, step_desc: str, timeout: float = CHUNK_TIMEOUT
    ) -> bytes:
        """Read exact byte count with per-step safety timeout."""
        if not self._reader:
            raise OpenHVACOTAError("Reader not initialized")
        try:
            data = await asyncio.wait_for(
                self._reader.readexactly(n), timeout=timeout
            )
            return data
        except asyncio.TimeoutError as err:
            raise OpenHVACOTAError(
                f"Socket timed out after {timeout}s waiting for {step_desc} on {self.host}:{self.port}"
            ) from err
        except asyncio.IncompleteReadError as err:
            raise OpenHVACOTAError(
                f"Connection closed prematurely waiting for {step_desc} on {self.host}"
            ) from err

    async def _async_close_socket(self) -> None:
        """Safely close and wait for socket termination."""
        if self._writer:
            try:
                self._writer.close()
                await self._writer.wait_closed()
            except Exception:
                pass
            finally:
                self._writer = None
                self._reader = None
