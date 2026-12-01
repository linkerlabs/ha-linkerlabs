"""The part of Home Assistant's own log that concerns this integration, for the support bundle.

Pure filtering plus one blocking reader (call it in an executor). The log file may not exist at all (a container that logs to
stdout only): that is reported, never an error.
"""

from __future__ import annotations

import re
from collections.abc import Iterable
from pathlib import Path
from typing import Final

DEFAULT_TAIL_BYTES: Final = 4 * 1024 * 1024  # only the end of a big log is read
DEFAULT_MAX_EXCERPT_BYTES: Final = 1024 * 1024

# Loggers and words that belong to this integration and the ESPHome device it manages.
DEFAULT_NEEDLES: Final[tuple[str, ...]] = ("linkerlabs", "esphome", "aioesphomeapi")

# A new log record starts with a timestamp; anything else (a traceback, a wrapped message) belongs to the record before it.
_RECORD_START: Final = re.compile(r"^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}")


def filter_log_lines(text: str, needles: Iterable[str], max_bytes: int = DEFAULT_MAX_EXCERPT_BYTES) -> str:
    """The lines containing any needle (case-insensitive), plus the continuation lines (a traceback) of a matching record.

    Keeps the NEWEST lines when the result would exceed `max_bytes`.
    """
    wanted = tuple(n.lower() for n in needles)
    kept: list[str] = []
    continuing = False
    for line in text.splitlines():
        if any(n in line.lower() for n in wanted):
            kept.append(line)
            continuing = True
        elif continuing and not _RECORD_START.match(line):
            kept.append(line)
        else:
            continuing = False
    out = "\n".join(kept)
    if len(out.encode("utf-8", errors="replace")) <= max_bytes:
        return out
    tail = out.encode("utf-8", errors="replace")[-max_bytes:].decode("utf-8", errors="ignore")
    return tail[tail.find("\n") + 1 :] if "\n" in tail else tail


def read_log_excerpt(path: Path, needles: Iterable[str] = DEFAULT_NEEDLES, tail_bytes: int = DEFAULT_TAIL_BYTES) -> str | None:
    """Excerpt of the end of the log file at `path`; None when there is no readable file. Blocking: run it in an executor."""
    try:
        size = path.stat().st_size
        with path.open("rb") as handle:
            handle.seek(max(0, size - tail_bytes))
            raw = handle.read()
    except OSError:
        return None
    text = raw.decode("utf-8", errors="replace")
    if size > tail_bytes and "\n" in text:
        text = text[text.index("\n") + 1 :]  # the first line is cut in the middle
    return filter_log_lines(text, needles)
