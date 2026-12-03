"""The Noise layer shared by encrypted OTA uploads and encrypted diagnostics, without I/O (the callers own the sockets).

`Noise_NNpsk0_25519_ChaChaPoly_SHA256` with the ESPHome API key as the pre-shared key, framed as ESPHome 2026.10.2 does
(`components/esphome/ota/ota_esphome_noise.cpp`). Each protocol brings its own prologue. The handshake comes from
`aioesphomeapi`, which Home Assistant ships for its ESPHome integration; it is imported only when a key is there, so
unkeyed adapters need nothing.

The key itself is never kept here beyond the handshake object, and never part of a message.
"""

from __future__ import annotations

import asyncio
import importlib
from typing import Any, Final

FRAME_INDICATOR: Final = 0x01
FRAME_HEADER_SIZE: Final = 3  # indicator, 16 bit length (big-endian)
HANDSHAKE_OK: Final = 0x00
MAX_PLAINTEXT: Final = 1024  # the board decrypts a frame in a buffer of this size plus the MAC
# Wire contract: exactly this reject reason means the key does not match.
MAC_FAILURE_REASON: Final = "Handshake MAC failure"


class NoiseError(Exception):
    """The encrypted session failed; `wrong_key` says whether the key is the cause, `reason` is the board's reject text."""

    def __init__(self, message: str, *, wrong_key: bool = False, reason: str | None = None) -> None:
        super().__init__(message)
        self.wrong_key = wrong_key
        self.reason = reason


async def async_load_handshake() -> Any:
    """`aioesphomeapi.noise.NoiseHandshake`; the import pulls in the crypto stack, so it runs off the event loop.

    Raises ImportError when this Home Assistant's `aioesphomeapi` does not have it.
    """
    module = await asyncio.get_running_loop().run_in_executor(None, importlib.import_module, "aioesphomeapi.noise")
    return module.NoiseHandshake


def frame(payload: bytes) -> bytes:
    return bytes([FRAME_INDICATOR]) + len(payload).to_bytes(2, "big") + payload


def payload_length(header: bytes) -> int:
    """The payload length a frame header announces."""
    length = int.from_bytes(header[1:FRAME_HEADER_SIZE], "big")
    if header[0] != FRAME_INDICATOR or length == 0:
        raise NoiseError(f"Bad encrypted frame header: {header.hex()}")
    return length


class NoiseChannel:
    """One encrypted session: the two handshake messages, then encrypting and decrypting frames."""

    def __init__(self, handshake_class: Any, psk: str, session_prologue: bytes) -> None:
        try:
            self._handshake = handshake_class(psk, session_prologue)
        except ValueError as err:  # not 32 bytes of base64
            raise NoiseError("The stored encryption key is malformed", wrong_key=True) from err
        self._encrypt: Any = None
        self._decrypt: Any = None

    def hello(self) -> bytes:
        """The first handshake frame."""
        return frame(bytes([HANDSHAKE_OK]) + self._handshake.write_message())

    def finish(self, payload: bytes) -> None:
        """Take the board's handshake answer; afterwards everything is encrypted."""
        if payload[0] != HANDSHAKE_OK:
            reason = payload[1:].decode("utf-8", "replace")
            raise NoiseError(
                f"The board rejected the handshake: {reason}", wrong_key=reason == MAC_FAILURE_REASON, reason=reason
            )
        try:
            self._handshake.read_message(payload[1:])
            self._encrypt, self._decrypt = self._handshake.get_ciphers()
        except Exception as err:  # InvalidTag / ValueError from the crypto stack
            raise NoiseError("The board's handshake answer does not match the key", wrong_key=True) from err

    def seal(self, data: bytes, limit: int = MAX_PLAINTEXT) -> bytes:
        """`data` as frames of at most `limit` plaintext bytes."""
        return b"".join(frame(self._encrypt.encrypt(data[offset : offset + limit])) for offset in range(0, len(data), limit))

    def open(self, ciphertext: bytes) -> bytes:
        try:
            plaintext: bytes = self._decrypt.decrypt(ciphertext)
        except Exception as err:  # InvalidTag: corrupted or tampered
            raise NoiseError("An encrypted frame from the board could not be decrypted") from err
        if not plaintext:
            raise NoiseError("The board sent an empty encrypted frame")
        return plaintext
