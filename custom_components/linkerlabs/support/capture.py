"""Capture a window of the board's diagnostic stream (DiagStream, TCP) for the support bundle.

The capture is one more *subscriber* of the shared terminal session (`net/terminal.py`): it never opens a second
connection, so it cannot fight a terminal tab that is already open, and the session's own reference counting closes the
socket (and turns verbose debug off again) when the last subscriber leaves. The terminal manager is injected as a
`subscribe` callable, which keeps this module free of Home Assistant and testable with a fake stream.
"""

from __future__ import annotations

import asyncio
import re
from collections.abc import Awaitable, Callable
from dataclasses import dataclass, field
from datetime import UTC, datetime
from typing import Any, Final

# What the terminal session's `async_subscribe` is: (listener) -> awaitable of (unsubscribe, history lines).
Listener = Callable[[dict[str, Any]], None]
Subscribe = Callable[[Listener], Awaitable[tuple[Callable[[], None], list[dict[str, str]]]]]

_ANSI: Final = re.compile(r"\x1b\[[0-9;]*[A-Za-z]")  # the board colours its log for a terminal
DEFAULT_MAX_BYTES: Final = 2 * 1024 * 1024  # the whole bundle must stay far below GitHub's 25 MB attachment limit
_STOP_STATES: Final = frozenset({"error", "disconnected"})


@dataclass(slots=True)
class CaptureResult:
    """What a capture saw. `lines` are `"<time> <text>"`; `history` is what the session had buffered before it began."""

    lines: list[str] = field(default_factory=list)
    history: list[str] = field(default_factory=list)
    started_at: datetime | None = None
    ended_at: datetime | None = None
    truncated: bool = False  # the byte cap was reached: later lines were dropped
    ended_early: str | None = None  # "cancelled" | "connection_lost" | None (the window ran to its end)
    error: str | None = None  # the connection could not be opened
    bytes: int = 0


def format_line(line: dict[str, str]) -> str:
    """`"<time> <text>"`; the session stamps UTC time of day to the millisecond."""
    return f"{line.get('timestamp', '')} {_ANSI.sub('', line.get('text', ''))}".strip()


async def capture_diag_stream(
    subscribe: Subscribe,
    *,
    duration_s: float,
    max_bytes: int = DEFAULT_MAX_BYTES,
    cancel: asyncio.Event | None = None,
    on_started: Callable[[], None] | None = None,
    connect_attempts: int = 1,
    retry_delay_s: float = 1.5,
) -> CaptureResult:
    """Listen for `duration_s` seconds (or until `cancel`, a lost connection or the byte cap) and return what arrived.

    Never raises for a board that does not answer: that is `CaptureResult.error`, so the rest of the bundle is still built.
    """
    result = CaptureResult()
    stop = asyncio.Event()

    def on_event(event: dict[str, Any]) -> None:
        kind = event.get("type")
        if kind == "line":
            if result.truncated:
                return
            text = format_line(event.get("line") or {})
            size = len(text.encode("utf-8", errors="replace")) + 1
            if result.bytes + size > max_bytes:
                result.truncated = True
                stop.set()
                return
            result.lines.append(text)
            result.bytes += size
        elif kind == "state" and event.get("state") in _STOP_STATES:
            result.ended_early = result.ended_early or "connection_lost"
            stop.set()

    # A board that has just restarted answers on its API a moment before its diagnostic server is up: try again a few times.
    for attempt in range(1, max(1, connect_attempts) + 1):
        try:
            unsubscribe, history = await subscribe(on_event)
            result.error = None
            break
        except Exception as err:  # noqa: BLE001 - the board not answering must not fail the whole bundle
            # A diagnostic session says why with a code (`net/diag_link.py`); anything else is named by its class.
            result.error = str(getattr(err, "code", None) or type(err).__name__)
            if attempt >= connect_attempts or (cancel is not None and cancel.is_set()):
                return result
            await asyncio.sleep(retry_delay_s)

    result.history = [format_line(h) for h in history]
    result.started_at = datetime.now(UTC)
    if on_started is not None:
        on_started()

    waiters = [asyncio.ensure_future(stop.wait())]
    if cancel is not None:
        waiters.append(asyncio.ensure_future(cancel.wait()))
    try:
        await asyncio.wait(waiters, timeout=duration_s, return_when=asyncio.FIRST_COMPLETED)
    finally:
        for waiter in waiters:
            waiter.cancel()
        unsubscribe()
        result.ended_at = datetime.now(UTC)
    if cancel is not None and cancel.is_set():
        result.ended_early = "cancelled"
    return result
