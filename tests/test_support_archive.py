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
    out = filter_log_lines(LOG, ("linkerlabs",), ("esphome",), ("lost",))
    assert "Oops" in out and 'File "x.py"' in out and "ValueError: boom" in out and "lost" in out
    assert "unrelated" not in out


def test_a_big_excerpt_keeps_the_newest_lines() -> None:
    text = "\n".join(f"linkerlabs line {i:04d}" for i in range(1000))
    out = filter_log_lines(text, ("linkerlabs",), max_bytes=400)
    assert out.endswith("line 0999") and "line 0000" not in out and len(out.encode()) <= 400


def test_a_missing_log_file_is_none_and_a_big_one_is_read_from_its_end(tmp_path: Path) -> None:
    assert read_log_excerpt(tmp_path / "nope.log", ["9363a8"]) is None
    log = tmp_path / "home-assistant.log"
    log.write_text("\n".join(f"linkerlabs row {i:05d}" for i in range(5000)), encoding="utf-8")
    out = read_log_excerpt(log, ["9363a8"], tail_bytes=2000)
    assert out is not None and out.endswith("row 04999") and "row 00000" not in out


# Taken from a real bundle: the ESPHome loggers write about every device of the house.
HOUSE_LOG = """2026-12-01 15:52:15.665 DEBUG (MainThread) [aioesphomeapi.reconnect_logic] Trying to connect to openhvac-934fc8 @ 192.168.3.151
2026-12-01 15:52:15.719 INFO (MainThread) [aioesphomeapi.reconnect_logic] Successful handshake with openhvac-9363a8 @ 192.168.3.150 in 0.012s
2026-12-01 15:53:11.149 DEBUG (MainThread) [aioesphomeapi.reconnect_logic] Trying to connect to ha-gate-controller @ 192.168.3.77
2026-12-01 15:53:12.000 WARNING (MainThread) [custom_components.linkerlabs.core.node] node trouble
2026-12-01 15:53:13.000 DEBUG (MainThread) [homeassistant.components.esphome.manager] ha-gate-controller: state
"""


def test_esphome_lines_about_other_devices_are_left_out_of_the_excerpt() -> None:
    out = filter_log_lines(HOUSE_LOG, ("linkerlabs",), ("esphome", "aioesphomeapi"), ("9363a8", "192.168.3.150"))
    assert "openhvac-9363a8" in out and "node trouble" in out
    assert "934fc8" not in out and "ha-gate-controller" not in out


MANAGED_LOG = """2026-12-01 16:12:23.000 DEBUG (MainThread) [custom_components.linkerlabs.activity] 88f155934fc8 telemetry slice name=live
2026-12-01 16:12:23.008 DEBUG (MainThread) [custom_components.linkerlabs.activity] 88f1559363a8 telemetry slice name=live
2026-12-01 16:12:23.011 DEBUG (MainThread) [custom_components.linkerlabs.activity] 88f15592c2d4 telemetry slice name=live
2026-12-01 16:12:23.072 DEBUG (MainThread) [custom_components.linkerlabs.core.hub] FleetHub: client #1 subscribed
"""


def test_the_integrations_log_about_the_other_managed_adapters_is_left_out() -> None:
    out = filter_log_lines(
        MANAGED_LOG,
        ("linkerlabs",),
        about=("9363a8", "88f1559363a8"),
        others=("934fc8", "88f155934fc8", "92c2d4", "88f15592c2d4"),
    )
    assert "88f1559363a8" in out and "FleetHub" in out  # this adapter, and lines about nobody in particular
    assert "934fc8" not in out and "92c2d4" not in out
