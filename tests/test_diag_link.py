"""Encrypted diagnostics against a mock board that speaks the firmware's 8888 protocol (`docs/diag_encryption_handoff.md`)."""

from __future__ import annotations

import asyncio
import base64
from collections.abc import AsyncIterator, Callable
from typing import Any
from unittest.mock import MagicMock

import pytest
from noise.connection import NoiseConnection

from custom_components.linkerlabs.net import noise_channel, terminal
from custom_components.linkerlabs.net.diag_link import (
    DiagErrorCode,
    DiagLinkError,
    open_diag_link,
    split_input,
)
from custom_components.linkerlabs.net.terminal import OpenHVACTerminalManager, TerminalState
from custom_components.linkerlabs.support.capture import capture_diag_stream

KEY = base64.b64encode(bytes(range(32))).decode()  # made up
OTHER_KEY = base64.b64encode(bytes(range(1, 33))).decode()
MAC = "aabbccddeeff"


def _reject(reason: str) -> bytes:
    return noise_channel.frame(b"\x01" + reason.encode())


class DiagBoard:
    """The board's side of port 8888, strict where the firmware is."""

    def __init__(self) -> None:
        self.key: str | None = KEY  # None: an unkeyed board, which streams plain text
        # What the board sends once a session is open, as the pieces (frames) it chooses
        self.pieces: list[bytes] = [b"OpenHVAC Boot Banner\r\n[RX] 52 ", b"01 02\r\nsecond line\r\nthird", b" line\r\n"]
        self.inputs: list[bytes] = []  # plaintext of every client frame after the confirming one
        self.confirm: bytes | None = None
        self.connections = 0
        self.closed = 0
        self.close_at_once = False
        self.port = 0
        self._server: asyncio.Server | None = None
        self._writers: set[asyncio.StreamWriter] = set()

    async def start(self) -> None:
        self._server = await asyncio.start_server(self._serve, "127.0.0.1", 0)
        self.port = self._server.sockets[0].getsockname()[1]

    async def stop(self) -> None:
        assert self._server is not None
        self.drop_all()
        self._server.close()
        await self._server.wait_closed()

    def drop_all(self) -> None:
        for writer in list(self._writers):
            writer.close()

    async def _serve(self, reader: asyncio.StreamReader, writer: asyncio.StreamWriter) -> None:
        self.connections += 1
        self._writers.add(writer)
        try:
            if not self.close_at_once:
                await (self._plain(reader, writer) if self.key is None else self._keyed(reader, writer))
        except (asyncio.IncompleteReadError, ConnectionError):
            pass
        finally:
            self.closed += 1
            self._writers.discard(writer)
            writer.close()

    async def _plain(self, reader: asyncio.StreamReader, writer: asyncio.StreamWriter) -> None:
        for piece in self.pieces:
            writer.write(piece)
        await writer.drain()
        while data := await reader.read(31):
            self.inputs.append(data)

    async def _keyed(self, reader: asyncio.StreamReader, writer: asyncio.StreamWriter) -> None:
        try:
            first = await asyncio.wait_for(reader.read(1), timeout=0.2)  # 2 s on the real board
        except TimeoutError:
            first = b""
        if first != b"\x01":
            writer.write(_reject("Encryption required"))
            await writer.drain()
            return
        proto = NoiseConnection.from_name(b"Noise_NNpsk0_25519_ChaChaPoly_SHA256")
        proto.set_as_responder()
        proto.set_psks(base64.b64decode(self.key or ""))
        proto.set_prologue(b"OpenHVACDiag\x00\x01")
        proto.start_handshake()
        header = first + await reader.readexactly(2)
        hello = await reader.readexactly(int.from_bytes(header[1:], "big"))
        assert hello[0] == 0x00
        try:
            proto.read_message(hello[1:])
        except Exception:  # noqa: BLE001 - a MAC failure: the key differs
            writer.write(_reject("Handshake MAC failure"))
            await writer.drain()
            return
        writer.write(noise_channel.frame(b"\x00" + bytes(proto.write_message())))

        async def client_frame() -> bytes:
            head = await reader.readexactly(3)
            length = int.from_bytes(head[1:], "big")
            assert head[0] == 0x01 and 17 <= length <= 32 + 16, "the board closes on a longer frame"
            return bytes(proto.decrypt(await reader.readexactly(length)))

        self.confirm = await client_frame()
        for piece in self.pieces:
            writer.write(noise_channel.frame(bytes(proto.encrypt(piece))))
        await writer.drain()
        while True:
            self.inputs.append(await client_frame())


@pytest.fixture
async def board() -> AsyncIterator[DiagBoard]:
    instance = DiagBoard()
    await instance.start()
    yield instance
    await instance.stop()


class Keys:
    """Stands in for the ESPHome entry."""

    def __init__(self) -> None:
        self.value: str | None = KEY


@pytest.fixture
def keys(monkeypatch: pytest.MonkeyPatch) -> Keys:
    holder = Keys()
    monkeypatch.setattr(terminal, "esphome_noise_psk", lambda hass, mac: holder.value)
    monkeypatch.setattr(terminal, "async_get_parent_device", lambda hass, mac: None)
    monkeypatch.setattr(terminal, "RECONNECT_DELAYS_SEC", (0.01, 0.05))
    return holder


@pytest.fixture
async def manager() -> AsyncIterator[OpenHVACTerminalManager]:
    hass = MagicMock()
    hass.async_create_task = asyncio.create_task
    hass.data = {}
    instance = OpenHVACTerminalManager(hass)
    yield instance
    await instance.async_teardown_all()


async def _until(condition: Callable[[], bool]) -> None:
    async with asyncio.timeout(3):
        while not condition():  # noqa: ASYNC110 - polling a condition of the code under test
            await asyncio.sleep(0.005)


async def _subscribe(manager: OpenHVACTerminalManager, board: DiagBoard, events: list[dict[str, Any]]) -> Any:
    unsubscribe, _history = await manager.async_subscribe(
        entry_id="node", host="127.0.0.1", port=board.port, mac=MAC, listener=events.append
    )
    return unsubscribe


def _texts(events: list[dict[str, Any]]) -> list[str]:
    return [e["line"]["text"] for e in events if e["type"] == "line"]


def _states(events: list[dict[str, Any]]) -> list[str]:
    return [e["state"] for e in events if e["type"] == "state"]


EXPECTED_LINES = ["OpenHVAC Boot Banner", "[RX] 52 01 02", "second line", "third line"]


@pytest.mark.asyncio
async def test_keyed_session_joins_frames_and_splits_lines(
    board: DiagBoard, keys: Keys, manager: OpenHVACTerminalManager
) -> None:
    events: list[dict[str, Any]] = []
    await _subscribe(manager, board, events)
    await _until(lambda: len(_texts(events)) == 4)
    assert _texts(events) == EXPECTED_LINES
    assert board.confirm == b"\n"
    assert _states(events) == ["connecting", "connected"]


@pytest.mark.asyncio
async def test_long_input_is_split_and_no_later_frame_can_quit(
    board: DiagBoard, keys: Keys, manager: OpenHVACTerminalManager
) -> None:
    events: list[dict[str, Any]] = []
    await _subscribe(manager, board, events)
    command = "x" * 32 + "q" + "y" * 40
    await manager.async_send("node", command)
    await _until(lambda: sum(map(len, board.inputs)) == len(command) + 1)
    assert b"".join(board.inputs) == command.encode() + b"\n"
    assert all(len(piece) <= 32 and piece[:1] != b"q" for piece in board.inputs)


def test_split_input_of_only_quit_bytes_still_splits() -> None:
    assert [len(p) for p in split_input(b"q" * 70)] == [32, 32, 6]
    assert split_input(b"") == []


@pytest.mark.asyncio
async def test_unkeyed_board_without_a_key_stays_plain(board: DiagBoard, keys: Keys, manager: OpenHVACTerminalManager) -> None:
    board.key = keys.value = None
    events: list[dict[str, Any]] = []
    await _subscribe(manager, board, events)
    await _until(lambda: len(_texts(events)) == 4)
    assert _texts(events) == EXPECTED_LINES
    await manager.async_send("node", "hello")
    await _until(lambda: board.inputs == [b"hello\n"])


@pytest.mark.parametrize(
    ("board_key", "our_key", "code"),
    [
        (KEY, OTHER_KEY, DiagErrorCode.WRONG_KEY),
        (None, KEY, DiagErrorCode.NO_KEY_ON_BOARD),
        (KEY, None, DiagErrorCode.KEY_REQUIRED),
        (KEY, "not a key", DiagErrorCode.WRONG_KEY),
    ],
)
@pytest.mark.asyncio
async def test_refusals_say_why_and_leave_nothing_behind(
    board: DiagBoard,
    keys: Keys,
    manager: OpenHVACTerminalManager,
    board_key: str | None,
    our_key: str | None,
    code: DiagErrorCode,
    caplog: pytest.LogCaptureFixture,
) -> None:
    board.key, keys.value = board_key, our_key
    events: list[dict[str, Any]] = []
    caplog.set_level("DEBUG")
    with pytest.raises(DiagLinkError) as raised:
        await _subscribe(manager, board, events)
    assert raised.value.code is code
    assert manager.get_session("node") is None
    assert _texts(events) == [], "nothing received is shown as a session"
    # The error is the last word: no "disconnected" overwrites it
    assert events[-1]["state"] == "error" and events[-1]["code"] == code.value
    exposed = f"{raised.value} {events} {caplog.text}"
    assert not any(k and k in exposed for k in (KEY, OTHER_KEY, our_key))


@pytest.mark.asyncio
async def test_closed_and_refused_ports(board: DiagBoard, keys: Keys) -> None:
    board.close_at_once = True
    for psk in (KEY, None):
        with pytest.raises(DiagLinkError) as raised:
            await open_diag_link("127.0.0.1", board.port, noise_psk=psk, connect_timeout=2)
        assert raised.value.code is DiagErrorCode.CLOSED
    server = await asyncio.start_server(lambda r, w: None, "127.0.0.1", 0)
    port = server.sockets[0].getsockname()[1]
    server.close()
    await server.wait_closed()
    with pytest.raises(DiagLinkError) as raised:
        await open_diag_link("127.0.0.1", port, noise_psk=None, connect_timeout=5)
    assert raised.value.code in (DiagErrorCode.REFUSED, DiagErrorCode.UNREACHABLE)


@pytest.mark.asyncio
async def test_home_assistant_without_the_handshake(board: DiagBoard, monkeypatch: pytest.MonkeyPatch) -> None:
    async def missing() -> Any:
        raise ImportError("no aioesphomeapi.noise")

    monkeypatch.setattr(noise_channel, "async_load_handshake", missing)
    with pytest.raises(DiagLinkError) as raised:
        await open_diag_link("127.0.0.1", board.port, noise_psk=KEY, connect_timeout=2)
    assert raised.value.code is DiagErrorCode.ENCRYPTION_UNSUPPORTED
    assert board.connections == 0


@pytest.mark.parametrize("board_drops_first", [True, False])
@pytest.mark.asyncio
async def test_key_change_reopens_with_the_new_key(
    board: DiagBoard, keys: Keys, manager: OpenHVACTerminalManager, board_drops_first: bool
) -> None:
    board.key = keys.value = None
    events: list[dict[str, Any]] = []
    await _subscribe(manager, board, events)
    session = manager.get_session("node")
    assert session is not None

    board.key = KEY  # Home Assistant provisions the board, which drops the plain session
    if board_drops_first:
        board.drop_all()
        await _until(lambda: session.state is TerminalState.DISCONNECTED)
    keys.value = KEY
    manager.async_key_changed("AA:BB:CC:DD:EE:FF")

    await _until(lambda: board.confirm == b"\n" and session.is_connected)
    assert "reconnecting" in _states(events)
    assert board.connections == 2


@pytest.mark.asyncio
async def test_a_dropped_session_is_not_reopened_without_a_key_change(
    board: DiagBoard, keys: Keys, manager: OpenHVACTerminalManager
) -> None:
    events: list[dict[str, Any]] = []
    await _subscribe(manager, board, events)
    manager.async_key_changed(MAC)  # same key, session running: nothing to do
    await asyncio.sleep(0.05)
    assert board.connections == 1
    board.drop_all()  # another client took the port over
    await _until(lambda: events[-1].get("state") == "disconnected")
    await asyncio.sleep(0.1)
    assert board.connections == 1


@pytest.mark.asyncio
async def test_leaving_stops_a_pending_reconnect(board: DiagBoard, keys: Keys, manager: OpenHVACTerminalManager) -> None:
    events: list[dict[str, Any]] = []
    unsubscribe = await _subscribe(manager, board, events)
    keys.value = OTHER_KEY
    manager.async_key_changed(MAC)
    unsubscribe()
    await _until(lambda: manager.get_session("node") is None)
    count = board.connections
    await asyncio.sleep(0.15)
    assert board.connections == count


@pytest.mark.asyncio
async def test_support_capture_records_the_stream_or_the_reason(
    board: DiagBoard, keys: Keys, manager: OpenHVACTerminalManager
) -> None:
    async def subscribe(listener: Any) -> Any:
        return await manager.async_subscribe(entry_id="node", host="127.0.0.1", port=board.port, mac=MAC, listener=listener)

    result = await capture_diag_stream(subscribe, duration_s=0.2)
    assert result.error is None
    assert any("Boot Banner" in line for line in result.lines + result.history)

    await asyncio.sleep(0.05)
    keys.value = OTHER_KEY
    result = await capture_diag_stream(subscribe, duration_s=0.2)
    assert result.error == "wrong_key"
    assert result.lines == []
