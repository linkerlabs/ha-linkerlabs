"""Asynchronous hardened ESPHome OTA Protocol v2 & HTTP client for LinkerLabs OpenHVAC."""

from __future__ import annotations

import asyncio
import hashlib
import logging
import socket
from collections.abc import Callable
from pathlib import Path
from typing import Any

from ..failures import FailureCode, ProcessFailureError
from . import noise_channel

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

# Feature bits for an encrypted upload (no compression: the plain upload offers nothing at all)
CLIENT_FEATURE_EXTENDED_PROTOCOL = 0x04
CLIENT_FEATURE_NOISE = 0x08
SERVER_FEATURE_NOISE = 0x04
OTA_TYPE_APP = 0x00  # sent after the authentication OK when the extended protocol is on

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
WRITE_TIMEOUT = 15.0    # Draining a write into a stalled socket must never hang the flash
MAX_CONNECT_ATTEMPTS = 3


# Stable stage tokens reported with every failure (the panel never shows them verbatim).
STAGE_CONNECT = "connect"
STAGE_HANDSHAKE = "handshake"
STAGE_PREPARE = "prepare"
STAGE_CHECKSUM = "checksum"
STAGE_TRANSFER = "transfer"
STAGE_COMMIT = "commit"

# Board error codes that have a more specific meaning than "the board refused".
_ERROR_CODE_FAILURES: dict[int, FailureCode] = {
    0x82: FailureCode.AUTH_FAILED,
    0x94: FailureCode.AUTH_FAILED,
    0x8B: FailureCode.CHECKSUM_MISMATCH,
}


def _noise_prologue(magic: bytes, version: int, client_features: int, feature_marker: int, server_features: int) -> bytes:
    """Every negotiation byte both sides saw, so tampering with the plaintext preamble breaks the handshake."""
    return b"NoiseOTAInit" + magic + bytes([0x00, version, client_features, feature_marker, server_features])


class OpenHVACOTAError(ProcessFailureError):
    """Typed OTA failure: `code` says why, `stage` says where (see `failures.py`)."""


class OpenHVACOTAClient:
    """Hardened async OTA client supporting ESPHome Protocol v2 (Port 3232) and Web Server HTTP (Port 80)."""

    def __init__(
        self,
        host: str,
        port: int = 3232,
    ) -> None:
        """Initialize the hardened OTA client."""
        self.host = host
        self.port = port
        self._reader: asyncio.StreamReader | None = None
        self._writer: asyncio.StreamWriter | None = None
        self._stage: str = STAGE_CONNECT
        # The encrypted session of the running upload, once its handshake is done
        self._channel: noise_channel.NoiseChannel | None = None
        self._plaintext = bytearray()

    async def async_flash_binary(
        self,
        binary_path: Path | str,
        progress_callback: Callable[[float], None] | None = None,
        *,
        noise_psk: str | None = None,
    ) -> bool:
        """Stream a differential .ota.bin image to the OpenHVAC controller over port 3232.

        With `noise_psk` (the adapter's ESPHome API key, passed per upload and not kept) the whole upload is encrypted,
        and there is no way back to plain: a board that does not offer encryption gets nothing.
        """
        path_obj = Path(binary_path)
        loop = asyncio.get_running_loop()
        if not await loop.run_in_executor(None, path_obj.exists):
            raise OpenHVACOTAError(
                f"Firmware binary not found: {path_obj}", FailureCode.FILE_NOT_FOUND, STAGE_CONNECT
            )

        file_contents = await loop.run_in_executor(None, path_obj.read_bytes)
        file_size = len(file_contents)
        file_md5 = hashlib.md5(file_contents).hexdigest()

        _LOGGER.debug(
            "Pushing %s (%d bytes, MD5: %s) to %s:%d",
            path_obj.name,
            file_size,
            file_md5,
            self.host,
            self.port,
        )

        handshake_class = None
        if noise_psk is not None:
            try:
                handshake_class = await noise_channel.async_load_handshake()
            except (ImportError, AttributeError) as err:
                raise OpenHVACOTAError(
                    f"This Home Assistant cannot send an encrypted upload: {err}",
                    FailureCode.ENCRYPTION_UNSUPPORTED,
                    STAGE_CONNECT,
                ) from err

        # 1. Connect with multi-attempt retry and socket hardening
        self._stage = STAGE_CONNECT
        self._channel = None
        self._plaintext.clear()
        self._reader, self._writer = await self._async_connect_with_retry()

        try:
            # 2. Send Magic Bytes
            self._stage = STAGE_HANDSHAKE
            await self._send(MAGIC_BYTES)

            # 3. Read Protocol Version Response (Expects [OTA_RESPONSE_OK, version])
            resp = await self._read_exactly(2, "magic preamble response", timeout=HANDSHAKE_TIMEOUT)
            if resp[0] != OTA_RESPONSE_OK or resp[1] not in (OTA_VERSION_1_0, OTA_VERSION_2_0):
                self._check_error_code(resp[0], "magic handshake")
                raise self._err(
                    f"Unexpected handshake response: {resp.hex()} (expected OK + OTA v1/v2)"
                )
            version = resp[1]
            _LOGGER.debug("OTA session established; device supports protocol v%d", version)

            # 4. Send Feature Flags (uncompressed; with a key: ask for encryption)
            features = 0x00 if noise_psk is None else CLIENT_FEATURE_NOISE | CLIENT_FEATURE_EXTENDED_PROTOCOL
            await self._send(bytes([features]))

            # 5. Read Feature Acknowledgment
            server_features = 0
            feat_ack = await self._read_exactly(1, "feature acknowledgment", timeout=HANDSHAKE_TIMEOUT)
            if feat_ack[0] == OTA_RESPONSE_FEATURE_FLAGS:
                server_features = (await self._read_exactly(1, "server feature flags", timeout=HANDSHAKE_TIMEOUT))[0]
            elif feat_ack[0] not in (OTA_RESPONSE_HEADER_OK, OTA_RESPONSE_SUPPORTS_COMPRESSION):
                self._check_error_code(feat_ack[0], "feature negotiation")
                raise self._err(
                    f"Controller rejected features: 0x{feat_ack[0]:02X} (expected 0x40 or 0x48)"
                )

            if noise_psk is not None:
                if not server_features & SERVER_FEATURE_NOISE:
                    raise self._err(
                        "A key is stored for this controller but it did not offer encryption; nothing was sent",
                        FailureCode.ENCRYPTION_NOT_OFFERED,
                    )
                session = _noise_prologue(MAGIC_BYTES, version, features, feat_ack[0], server_features)
                await self._async_start_encryption(handshake_class, noise_psk, session)

            # 6. Read Authentication Acknowledgment
            auth_ack = await self._read_exactly(1, "authentication acknowledgment", timeout=HANDSHAKE_TIMEOUT)
            if auth_ack[0] in (OTA_RESPONSE_REQUEST_AUTH, OTA_RESPONSE_REQUEST_SHA256_AUTH):
                # Official firmware has no OTA password a person knows: a board that asks for one only takes encrypted uploads.
                raise self._err(
                    f"Controller refused an unencrypted upload: it asked for a password (0x{auth_ack[0]:02X})",
                    FailureCode.AUTH_FAILED,
                )
            elif auth_ack[0] != OTA_RESPONSE_AUTH_OK:
                self._check_error_code(auth_ack[0], "authentication")
                raise self._err(
                    f"Controller authentication failed: 0x{auth_ack[0]:02X} (expected 0x41)"
                )

            # 7. Send Firmware Image Size (4 bytes MSB first / big-endian), after the OTA type on the extended protocol
            self._stage = STAGE_PREPARE
            if noise_psk is not None:
                await self._send(bytes([OTA_TYPE_APP]))
            await self._send(file_size.to_bytes(4, byteorder="big"))

            # 8. Await Flash Erase / Update Prepare Response (Expects OTA_RESPONSE_UPDATE_PREPARE_OK = 0x42)
            prepare_resp = await self._read_exactly(
                1, "update prepare result (erasing flash)", timeout=PREPARE_TIMEOUT
            )
            if prepare_resp[0] != OTA_RESPONSE_UPDATE_PREPARE_OK:
                self._check_error_code(prepare_resp[0], "flash erase / prepare")
                raise self._err(
                    f"Controller rejected update preparation: 0x{prepare_resp[0]:02X} (expected 0x42)"
                )

            # 9. Send File MD5 Hex Digest (32 bytes ASCII)
            self._stage = STAGE_CHECKSUM
            await self._send(file_md5.encode("ascii"))

            # 10. Await MD5 Checksum Acknowledgment (Expects OTA_RESPONSE_BIN_MD5_OK = 0x43)
            md5_resp = await self._read_exactly(
                1, "MD5 checksum acknowledgment", timeout=HANDSHAKE_TIMEOUT
            )
            if md5_resp[0] != OTA_RESPONSE_BIN_MD5_OK:
                self._check_error_code(md5_resp[0], "MD5 verification")
                raise self._err(
                    f"Controller rejected MD5 checksum: 0x{md5_resp[0]:02X} (expected 0x43)"
                )

            # 11. Stream Binary Chunks with Paced Acknowledgment
            self._stage = STAGE_TRANSFER
            offset = 0
            while offset < file_size:
                chunk = file_contents[offset : offset + CHUNK_SIZE]
                await self._send(chunk)
                offset += len(chunk)

                if version >= OTA_VERSION_2_0:
                    chunk_ack = await self._read_exactly(
                        1, f"chunk ack at {offset}/{file_size}", timeout=CHUNK_TIMEOUT
                    )
                    if chunk_ack[0] != OTA_RESPONSE_CHUNK_OK:
                        self._check_error_code(chunk_ack[0], f"streaming chunk at {offset}")
                        raise self._err(
                            f"Chunk acknowledgment failed at byte offset {offset}: 0x{chunk_ack[0]:02X}"
                        )

                self._report_progress(progress_callback, round((offset / file_size) * 100.0, 1))

            # 12. Finalize Commit & Verification
            self._stage = STAGE_COMMIT
            commit_resp = await self._read_exactly(
                1, "receive result", timeout=COMMIT_TIMEOUT
            )
            if commit_resp[0] != OTA_RESPONSE_RECEIVE_OK:
                self._check_error_code(commit_resp[0], "receive result")
                raise self._err(f"Firmware receive check failed: 0x{commit_resp[0]:02X}")

            end_resp = await self._read_exactly(
                1, "end update result", timeout=COMMIT_TIMEOUT
            )
            if end_resp[0] != OTA_RESPONSE_UPDATE_END_OK:
                self._check_error_code(end_resp[0], "firmware commit / end")
                raise self._err(f"Firmware commit failed: 0x{end_resp[0]:02X}")

            # 13. Send End Acknowledgement (OTA_RESPONSE_OK = 0x00)
            await self._send(bytes([OTA_RESPONSE_OK]))

            self._report_progress(progress_callback, 100.0)

            _LOGGER.debug(
                "OTA transfer of %s complete on %s:%d. Controller rebooting.",
                path_obj.name,
                self.host,
                self.port,
            )
            return True

        finally:
            await self._async_close_socket()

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
            f"Failed to connect to OpenHVAC OTA port {self.port} on {self.host} after {MAX_CONNECT_ATTEMPTS} attempts: {last_error}",
            FailureCode.CONNECT_FAILED,
            STAGE_CONNECT,
        ) from last_error

    async def _async_start_encryption(self, handshake_class: Any, noise_psk: str, session_prologue: bytes) -> None:
        """Run the two-message handshake; from here on `_send` and `_read_exactly` go through the encrypted session."""
        try:
            channel = noise_channel.NoiseChannel(handshake_class, noise_psk, session_prologue)
            await self._send(channel.hello())
            header = await self._read_exactly(
                noise_channel.FRAME_HEADER_SIZE, "encryption handshake", timeout=HANDSHAKE_TIMEOUT
            )
            payload = await self._read_exactly(
                noise_channel.payload_length(header), "encryption handshake", timeout=HANDSHAKE_TIMEOUT
            )
            channel.finish(payload)
        except noise_channel.NoiseError as err:
            code = FailureCode.WRONG_KEY if err.wrong_key else FailureCode.BOARD_REJECTED
            raise self._err(str(err), code) from err
        self._channel = channel
        _LOGGER.debug("Encrypted OTA session established with %s:%d", self.host, self.port)

    def _err(self, message: str, code: FailureCode = FailureCode.BOARD_REJECTED) -> OpenHVACOTAError:
        """Build a typed error for the stage the transfer is in."""
        return OpenHVACOTAError(message, code, self._stage)

    def _check_error_code(self, code: int, context: str) -> None:
        """Raise a typed OpenHVACOTAError if the response code is a board error."""
        if code in ERROR_DESCRIPTIONS:
            raise self._err(
                f"Controller reported error during {context}: {ERROR_DESCRIPTIONS[code]} (0x{code:02X})",
                _ERROR_CODE_FAILURES.get(code, FailureCode.BOARD_REJECTED),
            )
        if code >= 0x80:
            raise self._err(f"Controller reported unknown error during {context}: 0x{code:02X}")

    async def _send(self, data: bytes) -> None:
        """Write and drain with a bound: a stalled or dead socket must fail, never hang."""
        if not self._writer:
            raise self._err("Writer not initialized", FailureCode.CONNECTION_LOST)
        if self._channel is not None:
            data = self._channel.seal(data)
        try:
            self._writer.write(data)
            await asyncio.wait_for(self._writer.drain(), timeout=WRITE_TIMEOUT)
        except TimeoutError as err:
            raise self._err(
                f"Socket write stalled for {WRITE_TIMEOUT}s on {self.host}:{self.port}", FailureCode.TIMEOUT
            ) from err
        except OSError as err:  # reset, broken pipe, aborted...
            raise self._err(
                f"Connection lost while sending to {self.host}:{self.port}: {err}", FailureCode.CONNECTION_LOST
            ) from err

    @staticmethod
    def _report_progress(callback: Callable[[float], None] | None, pct: float) -> None:
        """Progress is cosmetic: a failing listener must never abort a flash mid-stream."""
        if callback is None:
            return
        try:
            callback(pct)
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("OTA progress callback failed: %s", err)

    async def _read_exactly(
        self, n: int, step_desc: str, timeout: float = CHUNK_TIMEOUT
    ) -> bytes:
        """The next `n` bytes of the session: from the socket, or from its decrypted frames once encryption is on."""
        channel = self._channel
        if channel is None:
            return await self._read_socket(n, step_desc, timeout)
        try:
            while len(self._plaintext) < n:
                header = await self._read_socket(noise_channel.FRAME_HEADER_SIZE, step_desc, timeout)
                ciphertext = await self._read_socket(noise_channel.payload_length(header), step_desc, timeout)
                self._plaintext += channel.open(ciphertext)
        except noise_channel.NoiseError as err:
            raise self._err(f"{err} while waiting for {step_desc}", FailureCode.CONNECTION_LOST) from err
        data = bytes(self._plaintext[:n])
        del self._plaintext[:n]
        return data

    async def _read_socket(self, n: int, step_desc: str, timeout: float) -> bytes:
        """Read exact byte count with per-step safety timeout."""
        if not self._reader:
            raise self._err("Reader not initialized", FailureCode.CONNECTION_LOST)
        try:
            data = await asyncio.wait_for(
                self._reader.readexactly(n), timeout=timeout
            )
            return data
        except TimeoutError as err:
            raise self._err(
                f"Socket timed out after {timeout}s waiting for {step_desc} on {self.host}:{self.port}",
                FailureCode.TIMEOUT,
            ) from err
        except (asyncio.IncompleteReadError, OSError) as err:
            raise self._err(
                f"Connection closed prematurely waiting for {step_desc} on {self.host}",
                FailureCode.CONNECTION_LOST,
            ) from err

    async def _async_close_socket(self) -> None:
        """Safely close and wait for socket termination."""
        self._channel = None  # the session and its ciphers end with the connection
        self._plaintext.clear()
        if self._writer:
            try:
                self._writer.close()
                await self._writer.wait_closed()
            except Exception as err:  # noqa: BLE001 - closing an already-broken socket
                _LOGGER.debug("Error while closing OTA socket: %s", err)
            finally:
                self._writer = None
                self._reader = None
