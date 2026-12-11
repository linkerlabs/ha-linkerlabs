"""The byte stream of the diagnostic port (TCP 8888): plain on an unkeyed adapter, Noise on a keyed one.

Wire format: `docs/diag_encryption_handoff.md` (the firmware's `docs/indepth/diag_encryption_spec.md` defines it). The
decrypted stream is byte for byte the plain one, so callers split lines themselves: frame boundaries mean nothing.

With a key there is never a fallback to plain. No Home Assistant imports; the key is held by the handshake object only
and is never part of an error text.
"""

from __future__ import annotations

import asyncio
import contextlib
import logging
import socket
from enum import StrEnum
from typing import Final

from . import noise_channel

_LOGGER = logging.getLogger(__name__)

PROLOGUE: Final = b"OpenHVACDiag\x00\x01"
MAX_PLAINTEXT_TO_BOARD: Final = 32  # a longer frame makes the board close the connection
MAX_PLAINTEXT_FROM_BOARD: Final = 1024
MAC_SIZE: Final = 16
MAX_REASON_SIZE: Final = 128
HANDSHAKE_TIMEOUT_SEC: Final = 4.0  # the board gives up 2 s after the TCP connect
# An unkeyed board sends its banner at once. A keyed one stays silent and refuses a plain client after 2 s.
FIRST_BYTES_TIMEOUT_SEC: Final = 3.0
QUIT_BYTES: Final = b"qQ\x03\x04"  # a frame (or read) starting with one of these ends the session
REJECT_STATUS: Final = 0x01
ENCRYPTION_REQUIRED_REASON: Final = "Encryption required"


class DiagErrorCode(StrEnum):
    """Why there is no diagnostic session. The values are a wire contract with the panel."""

    UNREACHABLE = "unreachable"  # no TCP connection
    REFUSED = "refused"  # port closed (Safe Recovery)
    CLOSED = "closed"  # the board hung up before the session started
    KEY_REQUIRED = "key_required"  # the board is keyed, we hold no key
    NO_KEY_ON_BOARD = "no_key_on_board"  # we hold a key, the board offers no encryption
    WRONG_KEY = "wrong_key"
    HANDSHAKE_FAILED = "handshake_failed"
    ENCRYPTION_UNSUPPORTED = "encryption_unsupported"  # this Home Assistant has no `NoiseHandshake`


_MESSAGES: Final[dict[DiagErrorCode, str]] = {
    DiagErrorCode.UNREACHABLE: "The adapter did not answer on its diagnostic port",
    DiagErrorCode.REFUSED: "The diagnostic port is closed; it stays off while the adapter is in safe recovery",
    DiagErrorCode.CLOSED: "The adapter closed the diagnostic connection before the session started; it may still be starting",
    DiagErrorCode.KEY_REQUIRED: "The adapter has a security key that Home Assistant does not hold; check its ESPHome entry",
    DiagErrorCode.NO_KEY_ON_BOARD: "Home Assistant holds a key but the adapter has none; check its ESPHome entry",
    DiagErrorCode.WRONG_KEY: "The adapter rejected the security key stored in its ESPHome entry",
    DiagErrorCode.HANDSHAKE_FAILED: "The encrypted diagnostic session could not be set up",
    DiagErrorCode.ENCRYPTION_UNSUPPORTED: "This Home Assistant cannot open an encrypted diagnostic session; update it",
}


class DiagLinkError(ConnectionError):
    """No usable session; `code` says why."""

    def __init__(self, code: DiagErrorCode, detail: str | None = None) -> None:
        super().__init__(f"{_MESSAGES[code]} ({detail})" if detail else _MESSAGES[code])
        self.code = code


async def _read_frame(reader: asyncio.StreamReader, header: bytes, limit: int) -> bytes:
    """The payload of the frame whose first bytes are `header` (1 to 3 of them)."""
    header += await reader.readexactly(noise_channel.FRAME_HEADER_SIZE - len(header))
    length = noise_channel.payload_length(header)
    if length > limit:
        raise noise_channel.NoiseError(f"Oversized frame from the board: {length} bytes")
    return await reader.readexactly(length)


def split_input(data: bytes) -> list[bytes]:
    """`data` in pieces the board accepts; no later piece starts with a byte that would end the session."""
    pieces: list[bytes] = []
    start = 0
    while start < len(data):
        end = min(start + MAX_PLAINTEXT_TO_BOARD, len(data))
        cut = end
        while cut < len(data) and cut > start + 1 and data[cut] in QUIT_BYTES:
            cut -= 1
        if cut < len(data) and data[cut] in QUIT_BYTES:
            cut = end  # nothing but quit bytes: no better place to cut
        pieces.append(data[start:cut])
        start = cut
    return pieces


class DiagLink:
    """One open diagnostic connection. `channel` is the encrypted session, None on an unkeyed board."""

    def __init__(
        self,
        reader: asyncio.StreamReader,
        writer: asyncio.StreamWriter,
        channel: noise_channel.NoiseChannel | None,
        first_bytes: bytes = b"",
    ) -> None:
        self._reader = reader
        self._writer = writer
        self._channel = channel
        self._first_bytes = first_bytes

    @property
    def encrypted(self) -> bool:
        return self._channel is not None

    async def read(self) -> bytes:
        """The next piece of the stream; empty when the board closed the connection."""
        if self._first_bytes:
            data, self._first_bytes = self._first_bytes, b""
            return data
        if self._channel is None:
            return await self._reader.read(4096)
        try:
            ciphertext = await _read_frame(self._reader, b"", MAX_PLAINTEXT_FROM_BOARD + MAC_SIZE)
        except asyncio.IncompleteReadError:
            return b""
        return self._channel.open(ciphertext)

    async def send(self, data: bytes) -> None:
        """Keep-alive or terminal input."""
        if self._channel is None:
            self._writer.write(data)
        else:
            self._writer.write(b"".join(self._channel.seal(piece) for piece in split_input(data)))
        await self._writer.drain()

    async def close(self) -> None:
        self._writer.close()
        try:
            await self._writer.wait_closed()
        except Exception as err:  # noqa: BLE001 - closing an already-broken socket
            _LOGGER.debug("Error while closing the diagnostic socket: %s", err)


async def open_diag_link(
    host: str,
    port: int,
    *,
    noise_psk: str | None,
    connect_timeout: float,
    handshake_timeout: float = HANDSHAKE_TIMEOUT_SEC,
    first_bytes_timeout: float = FIRST_BYTES_TIMEOUT_SEC,
) -> DiagLink:
    """Connect and find out that the session works; raises `DiagLinkError`.

    With a key, the handshake class is imported and the first message built before the socket opens, because the board
    allows only 2 s from the connect.
    """
    channel: noise_channel.NoiseChannel | None = None
    hello = b""
    if noise_psk is not None:
        try:
            handshake_class = await noise_channel.async_load_handshake()
        except (ImportError, AttributeError) as err:
            raise DiagLinkError(DiagErrorCode.ENCRYPTION_UNSUPPORTED) from err
        try:
            channel = noise_channel.NoiseChannel(handshake_class, noise_psk, PROLOGUE)
            hello = channel.hello()
        except noise_channel.NoiseError as err:
            raise DiagLinkError(DiagErrorCode.WRONG_KEY, str(err)) from err

    try:
        reader, writer = await asyncio.wait_for(asyncio.open_connection(host, port), timeout=connect_timeout)
    except ConnectionRefusedError as err:
        raise DiagLinkError(DiagErrorCode.REFUSED) from err
    except (OSError, TimeoutError) as err:
        raise DiagLinkError(DiagErrorCode.UNREACHABLE, type(err).__name__) from err

    sock = writer.get_extra_info("socket")
    if sock is not None:
        with contextlib.suppress(OSError):
            sock.setsockopt(socket.IPPROTO_TCP, socket.TCP_NODELAY, 1)

    opened = False
    try:
        if channel is None:
            link = DiagLink(reader, writer, None, await _check_plain(reader, first_bytes_timeout))
        else:
            await asyncio.wait_for(_handshake(reader, writer, channel, hello), timeout=handshake_timeout)
            link = DiagLink(reader, writer, channel)
        opened = True
        return link
    except DiagLinkError:
        raise
    except asyncio.IncompleteReadError as err:
        raise DiagLinkError(DiagErrorCode.CLOSED) from err
    except TimeoutError as err:
        raise DiagLinkError(DiagErrorCode.HANDSHAKE_FAILED, "no answer in time") from err
    except noise_channel.NoiseError as err:
        code = DiagErrorCode.WRONG_KEY if err.wrong_key else DiagErrorCode.HANDSHAKE_FAILED
        raise DiagLinkError(code, err.reason) from err
    except OSError as err:
        raise DiagLinkError(DiagErrorCode.CLOSED, type(err).__name__) from err
    finally:
        if not opened:
            writer.close()


async def _handshake(
    reader: asyncio.StreamReader, writer: asyncio.StreamWriter, channel: noise_channel.NoiseChannel, hello: bytes
) -> None:
    writer.write(hello)
    await writer.drain()
    first = await reader.readexactly(1)
    if first[0] != noise_channel.FRAME_INDICATOR:  # plain text: nothing of it is shown as a session
        raise DiagLinkError(DiagErrorCode.NO_KEY_ON_BOARD)
    channel.finish(await _read_frame(reader, first, MAX_REASON_SIZE))
    # The board serves nothing, and drops nobody, before one valid encrypted frame.
    writer.write(channel.seal(b"\n"))
    await writer.drain()


async def _check_plain(reader: asyncio.StreamReader, timeout: float) -> bytes:
    """The first bytes of a plain session, after making sure they are not a keyed board's refusal."""
    try:
        first = await asyncio.wait_for(reader.read(4096), timeout=timeout)
    except TimeoutError:
        return b""  # a quiet board that did not refuse us
    if not first:
        raise DiagLinkError(DiagErrorCode.CLOSED)
    if first[0] != noise_channel.FRAME_INDICATOR:
        return first
    buffer = bytearray(first)
    while len(buffer) < noise_channel.FRAME_HEADER_SIZE or len(buffer) < noise_channel.FRAME_HEADER_SIZE + int.from_bytes(
        buffer[1 : noise_channel.FRAME_HEADER_SIZE], "big"
    ):
        more = await asyncio.wait_for(reader.read(MAX_REASON_SIZE), timeout=timeout)
        if not more or len(buffer) > MAX_REASON_SIZE:
            break
        buffer.extend(more)
    payload = bytes(buffer[noise_channel.FRAME_HEADER_SIZE :])
    reason = payload[1:].decode("utf-8", "replace") if payload[:1] == bytes([REJECT_STATUS]) else None
    if reason == ENCRYPTION_REQUIRED_REASON:
        raise DiagLinkError(DiagErrorCode.KEY_REQUIRED)
    raise DiagLinkError(DiagErrorCode.HANDSHAKE_FAILED, reason)
