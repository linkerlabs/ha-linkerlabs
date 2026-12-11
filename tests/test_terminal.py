"""Unit tests for OpenHVACTerminalSession and OpenHVACTerminalManager."""

import asyncio
from unittest.mock import MagicMock

import pytest

from custom_components.linkerlabs.net.terminal import (
    OpenHVACTerminalManager,
    OpenHVACTerminalSession,
    classify_diagnostic_line,
)


def test_classify_diagnostic_line():
    """Verify log line level classification."""
    assert classify_diagnostic_line("[RX] 52 01 00 00") == "rx"
    assert classify_diagnostic_line("RX: 52 01") == "rx"
    assert classify_diagnostic_line("RECV packet from indoor unit") == "rx"

    assert classify_diagnostic_line("[TX] fc 42 01 02") == "tx"
    assert classify_diagnostic_line("TX: fc 42") == "tx"
    assert classify_diagnostic_line("SEND command to indoor unit") == "tx"

    assert classify_diagnostic_line("[E] UART parity error") == "error"
    assert classify_diagnostic_line("PANIC: watchdog timeout") == "error"

    assert classify_diagnostic_line("[W] Buffer 80% full") == "warn"
    assert classify_diagnostic_line("Free HEAP: 142000 bytes") == "system"
    assert classify_diagnostic_line("LinkerLabs OpenHVAC Rev 1.0 Boot") == "system"

    assert classify_diagnostic_line("Normal diagnostic telemetry") == "info"


@pytest.mark.asyncio
async def test_terminal_session_mock_server():
    """Test full TCP streaming, receiving lines, sending commands and disconnecting."""
    received_commands = []

    async def handle_client(reader, writer):
        # Send initial banner
        writer.write(b"OpenHVAC Boot Banner\n[RX] 52 01 02 03\n")
        await writer.drain()

        # Read any command from client
        try:
            line = await reader.readline()
            if line:
                received_commands.append(line.decode().strip())
        except Exception:
            pass

        writer.close()
        await writer.wait_closed()

    server = await asyncio.start_server(handle_client, "127.0.0.1", 0)
    port = server.sockets[0].getsockname()[1]

    mock_hass = MagicMock()
    mock_hass.async_create_task = asyncio.create_task

    session = OpenHVACTerminalSession(
        hass=mock_hass,
        entry_id="test_node_1",
        host="127.0.0.1",
        port=port,
    )

    received_lines = []
    session.add_listener(lambda evt: received_lines.append(evt))

    await session.async_connect()
    assert session.is_connected is True

    # Allow read loop to process lines
    await asyncio.sleep(0.05)

    assert len(received_lines) >= 2
    assert any("Boot Banner" in evt.get("line", {}).get("text", "") for evt in received_lines)
    assert any("[RX]" in evt.get("line", {}).get("text", "") for evt in received_lines)

    # Test sending command
    await session.async_send("reboot")
    await asyncio.sleep(0.05)
    assert "reboot" in received_commands

    # Test history snapshot
    history = session.get_history()
    assert len(history) >= 2

    # Disconnect
    await session.async_disconnect()
    assert session.is_connected is False

    server.close()
    await server.wait_closed()


@pytest.mark.asyncio
async def test_terminal_manager_refcounting():
    """Test manager opens on 0->1 subscriber, reuses on 1->2, and closes on 2->0."""
    async def handle_client(reader, writer):
        try:
            while True:
                line = await reader.readline()
                if not line:
                    break
        except Exception:
            pass
        finally:
            writer.close()
            await writer.wait_closed()

    server = await asyncio.start_server(handle_client, "127.0.0.1", 0)
    port = server.sockets[0].getsockname()[1]

    mock_hass = MagicMock()
    mock_hass.async_create_task = asyncio.create_task

    manager = OpenHVACTerminalManager(mock_hass)

    listener_1_events = []
    unsub_1, _ = await manager.async_subscribe(
        entry_id="node_a",
        host="127.0.0.1",
        listener=lambda evt: listener_1_events.append(evt),
        port=port,
    )

    session = manager.get_session("node_a")
    assert session is not None
    assert session.is_connected is True
    assert session.subscriber_count == 1

    # Second subscriber on the same node
    listener_2_events = []
    unsub_2, _ = await manager.async_subscribe(
        entry_id="node_a",
        host="127.0.0.1",
        listener=lambda evt: listener_2_events.append(evt),
        port=port,
    )
    assert session.subscriber_count == 2
    # Still the exact same session object
    assert manager.get_session("node_a") is session

    # Unsubscribe 1
    unsub_1()
    await asyncio.sleep(0.02)
    assert session.subscriber_count == 1
    assert session.is_connected is True

    # Unsubscribe 2 (reaches 0)
    unsub_2()
    await asyncio.sleep(0.02)
    # Session must be terminated and cleaned up from manager
    assert session.is_connected is False
    assert manager.get_session("node_a") is None

    # Teardown all
    await manager.async_teardown_all()

    server.close()
    await server.wait_closed()
