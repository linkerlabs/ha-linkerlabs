"""Encrypted OTA uploads against a mock board that speaks Noise as ESPHome 2026.10.2 does (`ota_esphome.cpp`)."""

from __future__ import annotations

import asyncio
import base64
import hashlib
from collections.abc import AsyncIterator
from pathlib import Path
from types import SimpleNamespace
from typing import Any
from unittest.mock import AsyncMock, MagicMock

import pytest
from noise.connection import NoiseConnection

from custom_components.linkerlabs.core.node_ota import NodeOtaManager
from custom_components.linkerlabs.failures import FailureCode
from custom_components.linkerlabs.net import noise_channel
from custom_components.linkerlabs.net.ota_client import OpenHVACOTAClient, OpenHVACOTAError

KEY = base64.b64encode(bytes(range(32))).decode()  # made up
OTHER_KEY = base64.b64encode(bytes(range(1, 33))).decode()
MAGIC = bytes([0x6C, 0x26, 0xF7, 0x5C, 0x45])
MAC_SIZE = 16
MAX_CIPHERTEXT = 1024 + MAC_SIZE  # the board's transfer buffer


class NoiseBoard:
    """The responder side. It is strict where the firmware is: one control field per frame, bounded data frames."""

    def __init__(self) -> None:
        self.key: str | None = KEY  # None: an unkeyed board, which offers no encryption
        self.locked = True  # a keyed OpenHVAC board refuses plain uploads (random password)
        self.drop_after_image = False
        self.client_features: int | None = None
        self.connections = 0
        self.image = bytearray()
        self.md5: str | None = None
        self.ota_type: int | None = None
        self.bytes_after_offer = 0
        self.port = 0
        self._server: asyncio.Server | None = None

    async def start(self) -> None:
        self._server = await asyncio.start_server(self._serve, "127.0.0.1", 0)
        self.port = self._server.sockets[0].getsockname()[1]

    async def stop(self) -> None:
        assert self._server is not None
        self._server.close()
        await self._server.wait_closed()

    async def _serve(self, reader: asyncio.StreamReader, writer: asyncio.StreamWriter) -> None:
        self.connections += 1
        try:
            await self._session(reader, writer)
        except (asyncio.IncompleteReadError, ConnectionError):
            pass
        finally:
            writer.close()

    async def _session(self, reader: asyncio.StreamReader, writer: asyncio.StreamWriter) -> None:
        assert await reader.readexactly(5) == MAGIC
        writer.write(bytes([0x00, 2]))
        features = (await reader.readexactly(1))[0]
        self.client_features = features
        if not features & 0x04:  # a plain client: legacy one-byte answer, then the password path
            writer.write(bytes([0x40]))
            writer.write(bytes([0x82 if self.key and self.locked else 0x41]))
            await writer.drain()
            self.bytes_after_offer = len(await reader.read(4))
            return
        server_features = 0x04 if self.key else 0x00
        writer.write(bytes([0x48, server_features]))
        if not (self.key and features & 0x08):
            writer.write(bytes([0x41]))
            await writer.drain()
            self.bytes_after_offer = len(await reader.read(4))
            return

        proto = NoiseConnection.from_name(b"Noise_NNpsk0_25519_ChaChaPoly_SHA256")
        proto.set_as_responder()
        proto.set_psks(base64.b64decode(self.key))
        proto.set_prologue(b"NoiseOTAInit" + MAGIC + bytes([0x00, 2, features, 0x48, server_features]))
        proto.start_handshake()
        hello = await self._frame(reader)
        assert hello[0] == 0x00
        try:
            proto.read_message(hello[1:])
        except Exception:  # noqa: BLE001 - a MAC failure: the key differs
            writer.write(noise_channel.frame(b"\x01Handshake MAC failure"))
            await writer.drain()
            return
        writer.write(noise_channel.frame(b"\x00" + bytes(proto.write_message())))

        def send(code: int) -> None:
            writer.write(noise_channel.frame(bytes(proto.encrypt(bytes([code])))))

        async def field(length: int) -> bytes:
            ciphertext = await self._frame(reader)
            assert len(ciphertext) == length + MAC_SIZE, "one control field per frame"
            return bytes(proto.decrypt(ciphertext))

        send(0x41)
        self.ota_type = (await field(1))[0]
        size = int.from_bytes(await field(4), "big")
        send(0x42)
        self.md5 = (await field(32)).decode()
        send(0x43)
        acked = 0
        while len(self.image) < size:
            ciphertext = await self._frame(reader)
            assert len(ciphertext) <= MAX_CIPHERTEXT
            self.image += proto.decrypt(ciphertext)
            assert len(self.image) <= size
            while acked + 8192 <= len(self.image) or (len(self.image) == size and acked < size):
                send(0x47)
                acked += 8192
        if self.drop_after_image:
            await writer.drain()
            return
        send(0x44)
        send(0x45)
        await writer.drain()
        assert await field(1) == b"\x00"

    @staticmethod
    async def _frame(reader: asyncio.StreamReader) -> bytes:
        header = await reader.readexactly(3)
        assert header[0] == 0x01
        return await reader.readexactly(int.from_bytes(header[1:], "big"))


@pytest.fixture
async def board() -> AsyncIterator[NoiseBoard]:
    server = NoiseBoard()
    await server.start()
    yield server
    await server.stop()


def _image(tmp_path: Path, size: int = 20_000) -> Path:
    path = tmp_path / "fw.ota.bin"
    path.write_bytes(bytes(i % 251 for i in range(size)))
    return path


async def _fail(board: NoiseBoard, tmp_path: Path, noise_psk: str | None) -> OpenHVACOTAError:
    with pytest.raises(OpenHVACOTAError) as exc:
        await OpenHVACOTAClient("127.0.0.1", board.port).async_flash_binary(_image(tmp_path), noise_psk=noise_psk)
    return exc.value


@pytest.mark.parametrize("size", [1, 1024, 8192, 20_000])
async def test_a_keyed_upload_arrives_whole(board: NoiseBoard, tmp_path: Path, size: int) -> None:
    path = _image(tmp_path, size)
    progress: list[float] = []
    client = OpenHVACOTAClient("127.0.0.1", board.port)

    assert await client.async_flash_binary(path, progress_callback=progress.append, noise_psk=KEY) is True

    assert bytes(board.image) == path.read_bytes()
    assert board.md5 == hashlib.md5(path.read_bytes()).hexdigest()
    assert board.client_features == 0x0C and board.ota_type == 0x00
    assert progress[-1] == 100.0


async def test_the_client_is_clean_again_after_an_encrypted_upload(board: NoiseBoard, tmp_path: Path) -> None:
    """The same long-lived client (one per adapter) sends the next, unkeyed upload plain, and keeps no key."""
    client = OpenHVACOTAClient("127.0.0.1", board.port)
    await client.async_flash_binary(_image(tmp_path), noise_psk=KEY)
    assert KEY not in repr(vars(client))

    board.key = None
    with pytest.raises(OpenHVACOTAError):  # this mock only completes encrypted uploads; the negotiation is what counts
        await client.async_flash_binary(_image(tmp_path))
    assert board.client_features == 0x00


async def test_a_wrong_key_is_its_own_failure_and_nothing_is_sent(board: NoiseBoard, tmp_path: Path) -> None:
    error = await _fail(board, tmp_path, OTHER_KEY)
    assert error.code == FailureCode.WRONG_KEY and error.stage == "handshake"
    assert not board.image and board.connections == 1
    assert OTHER_KEY not in str(error)


@pytest.mark.parametrize("bad", ["", "not-a-key"])
async def test_a_malformed_or_empty_key_never_becomes_a_plain_upload(board: NoiseBoard, tmp_path: Path, bad: str) -> None:
    error = await _fail(board, tmp_path, bad)
    assert error.code == FailureCode.WRONG_KEY
    assert board.client_features == 0x0C and not board.image


async def test_with_a_key_there_is_no_downgrade_when_the_board_offers_no_encryption(
    board: NoiseBoard, tmp_path: Path
) -> None:
    board.key = None
    error = await _fail(board, tmp_path, KEY)
    assert error.code == FailureCode.ENCRYPTION_NOT_OFFERED
    assert board.bytes_after_offer == 0 and board.connections == 1


async def test_a_locked_board_refuses_the_plain_upload(board: NoiseBoard, tmp_path: Path) -> None:
    error = await _fail(board, tmp_path, None)
    assert error.code == FailureCode.AUTH_FAILED
    assert board.bytes_after_offer == 0


async def test_a_connection_lost_after_the_whole_image_is_not_retried(board: NoiseBoard, tmp_path: Path) -> None:
    """The board may already be rebooting into it."""
    board.drop_after_image = True
    error = await _fail(board, tmp_path, KEY)
    assert error.code == FailureCode.CONNECTION_LOST and error.stage == "commit"
    assert board.connections == 1


async def test_a_home_assistant_without_the_handshake_says_so_before_connecting(
    board: NoiseBoard, tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    async def missing() -> Any:
        raise ImportError("No module named 'aioesphomeapi.noise'")

    monkeypatch.setattr(noise_channel, "async_load_handshake", missing)
    error = await _fail(board, tmp_path, KEY)
    assert error.code == FailureCode.ENCRYPTION_UNSUPPORTED
    assert board.connections == 0


@pytest.mark.parametrize("stored", [KEY, None])
async def test_each_install_reads_the_key_from_the_esphome_entry(tmp_path: Path, stored: str | None) -> None:
    esphome = SimpleNamespace(unique_id="a0:a3:b3:97:4b:30", data={"noise_psk": "stale="})
    node = MagicMock()
    node.mac = "a0:a3:b3:97:4b:30"
    node.hass.config_entries.async_entries = lambda domain: [esphome]
    client = MagicMock()
    client.async_flash_binary = AsyncMock()
    manager = NodeOtaManager.__new__(NodeOtaManager)
    manager.node, manager.ota_client = node, client
    manager.dispatch_progress = MagicMock()
    manager.ota_progress_percentage = 0.0

    esphome.data = {"noise_psk": stored or ""}  # changed after the node was made
    await NodeOtaManager._async_push(manager, tmp_path / "fw.bin", "mitsubishi", "0.1.0")

    assert client.async_flash_binary.await_args.kwargs["noise_psk"] == stored
