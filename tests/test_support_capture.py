"""The diagnostic-stream capture of the support bundle, against a fake stream (no board, no Home Assistant)."""

from __future__ import annotations

import asyncio
from typing import Any

import pytest

from custom_components.linkerlabs.support.capture import capture_diag_stream


class FakeStream:
    """What `OpenHVACTerminalManager.async_subscribe` gives: a listener registry plus a history."""

    def __init__(self, history: list[dict[str, str]] | None = None, fail: Exception | None = None) -> None:
        self.history = history or []
        self.fail = fail
        self.listener: Any = None
        self.unsubscribed = 0

    async def subscribe(self, listener: Any) -> tuple[Any, list[dict[str, str]]]:
        if self.fail:
            raise self.fail
        self.listener = listener

        def unsubscribe() -> None:
            self.unsubscribed += 1

        return unsubscribe, self.history

    def line(self, text: str, ts: str = "12:00:00.000") -> None:
        self.listener({"type": "line", "line": {"timestamp": ts, "text": text, "level": "info"}})


async def _run_with(stream: FakeStream, feed: Any, **kw: Any) -> Any:
    task = asyncio.ensure_future(capture_diag_stream(stream.subscribe, **kw))
    await asyncio.sleep(0)  # let it subscribe
    await asyncio.sleep(0)
    await feed()
    return await task


@pytest.mark.asyncio
async def test_lines_arrive_in_order_for_the_window_and_the_session_is_released() -> None:
    stream = FakeStream(history=[{"timestamp": "11:59:58.000", "text": "earlier"}])

    async def feed() -> None:
        stream.line("one", "12:00:00.001")
        stream.line("two", "12:00:00.002")

    result = await _run_with(stream, feed, duration_s=0.05)
    assert result.lines == ["12:00:00.001 one", "12:00:00.002 two"]
    assert result.history == ["11:59:58.000 earlier"]
    assert result.ended_early is None and result.error is None and not result.truncated
    assert result.started_at and result.ended_at and result.ended_at >= result.started_at
    assert stream.unsubscribed == 1


@pytest.mark.asyncio
async def test_the_byte_cap_stops_the_capture_and_says_so() -> None:
    stream = FakeStream()

    async def feed() -> None:
        for i in range(100):
            stream.line(f"line-{i:03d} " + "x" * 40)

    result = await _run_with(stream, feed, duration_s=5, max_bytes=500)
    assert result.truncated and result.bytes <= 500 and 0 < len(result.lines) < 100
    assert stream.unsubscribed == 1


@pytest.mark.asyncio
async def test_a_cancel_ends_it_at_once_and_keeps_what_was_seen() -> None:
    stream = FakeStream()
    cancel = asyncio.Event()

    async def feed() -> None:
        stream.line("seen")
        cancel.set()

    result = await _run_with(stream, feed, duration_s=30, cancel=cancel)
    assert result.ended_early == "cancelled" and result.lines == ["12:00:00.000 seen"]
    assert stream.unsubscribed == 1


@pytest.mark.asyncio
async def test_a_lost_connection_ends_it_early_with_what_arrived() -> None:
    stream = FakeStream()

    async def feed() -> None:
        stream.line("before")
        stream.listener({"type": "state", "state": "disconnected"})

    result = await _run_with(stream, feed, duration_s=30)
    assert result.ended_early == "connection_lost" and len(result.lines) == 1


@pytest.mark.asyncio
async def test_a_board_that_does_not_answer_is_a_result_not_an_exception() -> None:
    stream = FakeStream(fail=TimeoutError())

    async def feed() -> None:
        return None

    result = await _run_with(stream, feed, duration_s=5)
    assert result.error == "TimeoutError" and result.lines == [] and result.started_at is None
    assert stream.unsubscribed == 0  # nothing was subscribed


@pytest.mark.asyncio
async def test_on_started_fires_once_connected() -> None:
    stream = FakeStream()
    started: list[int] = []

    async def feed() -> None:
        assert started == [1]

    await _run_with(stream, feed, duration_s=0.01, on_started=lambda: started.append(1))


@pytest.mark.asyncio
async def test_terminal_colour_codes_are_stripped_from_the_saved_log() -> None:
    stream = FakeStream()

    async def feed() -> None:
        stream.line("\x1b[0;32m[I][openhvac.diag_server:105]: client connected\x1b[0m")

    result = await _run_with(stream, feed, duration_s=0.05)
    assert result.lines == ["12:00:00.000 [I][openhvac.diag_server:105]: client connected"]


class _LateStream(FakeStream):
    """The diagnostic server of a board that has just restarted: refuses the first connections."""

    def __init__(self, refusals: int) -> None:
        super().__init__()
        self.refusals = refusals
        self.attempts = 0

    async def subscribe(self, listener: Any) -> tuple[Any, list[dict[str, str]]]:
        self.attempts += 1
        if self.attempts <= self.refusals:
            raise ConnectionRefusedError
        return await super().subscribe(listener)


@pytest.mark.asyncio
async def test_a_connection_that_is_late_after_a_restart_is_retried() -> None:
    stream = _LateStream(refusals=2)

    async def feed() -> None:
        pass

    task = asyncio.ensure_future(
        capture_diag_stream(stream.subscribe, duration_s=0.02, connect_attempts=4, retry_delay_s=0.01)
    )
    result = await task
    assert stream.attempts == 3 and result.error is None and result.started_at is not None
    await feed()


@pytest.mark.asyncio
async def test_the_retries_end_with_the_last_error_when_the_board_never_answers() -> None:
    stream = _LateStream(refusals=99)
    result = await capture_diag_stream(stream.subscribe, duration_s=0.02, connect_attempts=3, retry_delay_s=0.01)
    assert stream.attempts == 3 and result.error == "ConnectionRefusedError" and result.started_at is None
