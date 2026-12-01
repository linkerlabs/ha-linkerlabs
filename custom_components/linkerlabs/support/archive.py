"""The support bundle as a zip: pure packaging, stdlib only.

`build_archive` takes the finished parts (name -> text or bytes) and returns the zip. It knows nothing about where the
parts came from. Names are validated (a bundle must never write outside its own folder when unpacked) and the total size
is capped so the file stays well below GitHub's 25 MB attachment limit.
"""

from __future__ import annotations

import io
import json
import re
import zipfile
from collections.abc import Mapping
from typing import Any, Final

MAX_ARCHIVE_BYTES: Final = 8 * 1024 * 1024
_NAME = re.compile(r"^[A-Za-z0-9._-]+(/[A-Za-z0-9._-]+)*$")


class ArchiveError(Exception):
    """The parts cannot be packaged (an unsafe name, or too large)."""


def encode_json(data: Any) -> bytes:
    """Readable, stable JSON: indented, keys sorted, anything unusual (datetime, enum) as text."""
    return (json.dumps(data, indent=2, sort_keys=True, default=str, ensure_ascii=False) + "\n").encode("utf-8")


def _validate(name: str) -> None:
    if not _NAME.fullmatch(name) or ".." in name.split("/"):
        raise ArchiveError(f"unsafe file name: {name!r}")


def build_archive(
    parts: Mapping[str, str | bytes],
    *,
    first: tuple[str, ...] = ("README.txt", "manifest.json"),
    max_bytes: int = MAX_ARCHIVE_BYTES,
) -> bytes:
    """The zip of `parts`: the `first` names at the top, the rest sorted; deflated; capped at `max_bytes`."""
    for name in parts:
        _validate(name)
    ordered = [n for n in first if n in parts] + sorted(n for n in parts if n not in first)
    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as archive:
        for name in ordered:
            data = parts[name]
            archive.writestr(name, data.encode("utf-8") if isinstance(data, str) else data)
    result = buffer.getvalue()
    if len(result) > max_bytes:
        raise ArchiveError(f"the bundle is {len(result):,} bytes, over the {max_bytes:,} byte limit")
    return result


def describe_archive(archive: bytes) -> list[dict[str, Any]]:
    """`[{name, size}]` of what is inside (uncompressed sizes), for the panel to list before the download."""
    with zipfile.ZipFile(io.BytesIO(archive)) as zf:
        return [{"name": i.filename, "size": i.file_size} for i in zf.infolist()]
