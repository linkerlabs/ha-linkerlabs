"""Packaging of the support bundle and the Home Assistant log excerpt (pure, no Home Assistant)."""

from __future__ import annotations

import io
import json
import zipfile
from pathlib import Path

import pytest

from custom_components.linkerlabs.support.archive import (
    ArchiveError,
    build_archive,
    describe_archive,
    encode_json,
)
from custom_components.linkerlabs.support.halog import filter_log_lines, read_log_excerpt


def _names(archive: bytes) -> list[str]:
    return zipfile.ZipFile(io.BytesIO(archive)).namelist()


def test_the_readme_and_manifest_come_first_the_rest_sorted() -> None:
    archive = build_archive({"z.txt": "z", "manifest.json": "{}", "a/b.json": "{}", "README.txt": "hi"})
    assert _names(archive) == ["README.txt", "manifest.json", "a/b.json", "z.txt"]


def test_text_and_bytes_round_trip_and_the_listing_reports_sizes() -> None:
    archive = build_archive({"a.txt": "héllo", "b.bin": b"\x00\x01"})
    zf = zipfile.ZipFile(io.BytesIO(archive))
    assert zf.read("a.txt").decode("utf-8") == "héllo" and zf.read("b.bin") == b"\x00\x01"
    assert describe_archive(archive) == [{"name": "a.txt", "size": 6}, {"name": "b.bin", "size": 2}]


@pytest.mark.parametrize("name", ["../evil.txt", "/abs.txt", "a/../b.txt", "a\\b.txt", "with space.txt", ""])
def test_an_unsafe_name_is_refused(name: str) -> None:
    with pytest.raises(ArchiveError):
        build_archive({name: "x"})


def test_a_bundle_over_the_limit_is_refused() -> None:
    import os

    with pytest.raises(ArchiveError, match="limit"):
        build_archive({"big.bin": os.urandom(5000)}, max_bytes=1000)


def test_json_is_readable_stable_and_tolerates_unusual_values() -> None:
    from datetime import UTC, datetime

    out = encode_json({"b": 1, "a": datetime(2026, 12, 1, tzinfo=UTC)})
    assert json.loads(out)["a"].startswith("2026-12-01")
    assert out.decode().index('"a"') < out.decode().index('"b"')  # sorted


LOG = """2026-12-01 10:00:00 INFO (MainThread) [homeassistant.core] unrelated
2026-12-01 10:00:01 WARNING (MainThread) [custom_components.linkerlabs.core.node] Oops
Traceback (most recent call last):
  File "x.py", line 1
ValueError: boom
2026-12-01 10:00:02 INFO (MainThread) [homeassistant.core] unrelated again
2026-12-01 10:00:03 ERROR (MainThread) [homeassistant.components.esphome] lost
"""


def test_the_log_excerpt_keeps_matching_lines_with_their_traceback_and_drops_the_rest() -> None:
    out = filter_log_lines(LOG, ("linkerlabs", "esphome"))
    assert "Oops" in out and 'File "x.py"' in out and "ValueError: boom" in out and "lost" in out
    assert "unrelated" not in out


def test_a_big_excerpt_keeps_the_newest_lines() -> None:
    text = "\n".join(f"linkerlabs line {i:04d}" for i in range(1000))
    out = filter_log_lines(text, ("linkerlabs",), max_bytes=400)
    assert out.endswith("line 0999") and "line 0000" not in out and len(out.encode()) <= 400


def test_a_missing_log_file_is_none_and_a_big_one_is_read_from_its_end(tmp_path: Path) -> None:
    assert read_log_excerpt(tmp_path / "nope.log") is None
    log = tmp_path / "home-assistant.log"
    log.write_text("\n".join(f"linkerlabs row {i:05d}" for i in range(5000)), encoding="utf-8")
    out = read_log_excerpt(log, ("linkerlabs",), tail_bytes=2000)
    assert out is not None and out.endswith("row 04999") and "row 00000" not in out
