"""The assembled support bundle: one place where nothing may leave unredacted."""

from __future__ import annotations

import io
import json
import zipfile
from datetime import UTC, datetime
from typing import Any

from custom_components.linkerlabs.support.archive import build_archive
from custom_components.linkerlabs.support.bundle import BundleInput, Gathered, assemble_parts
from custom_components.linkerlabs.support.capture import CaptureResult

NOISE_PSK = "q83vEjRWeJCrze8SNFZ4kKvN7xI0VniQq83vEjRWeJA="  # made up
SECRETS = ["ghp_SECRETTOKEN", "ota-password-1", NOISE_PSK, "HomeNet-5G", "Neighbour-WiFi", "192.168.3.150", "192.168.3.14"]


def _input(**over: Any) -> BundleInput:
    gathered = Gathered(
        data={
            "node": {"brand": "mitsubishi", "mac": "A0:A3:B3:97:4B:30", "serial_number": "SN-0042", "host": "192.168.3.150"},
            "telemetry": {"wifi_own_ssid": "HomeNet-5G", "wifi_aps": ["Neighbour-WiFi"], "status": "joined HomeNet-5G"},
            "entry": {"data": {"password": "ota-password-1", "noise_psk": NOISE_PSK}, "options": {"github_token": "ghp_SECRETTOKEN"}},
            "activity": {"error": "KeyError"},
        },
        texts={"ha_log.txt": "WARNING linkerlabs lost 192.168.3.150 on HomeNet-5G, hub 192.168.3.14 token ghp_SECRETTOKEN" f" key {NOISE_PSK}"},
        names=["192.168.3.150", "HomeNet-5G", "Neighbour-WiFi"],
        secrets=["ghp_SECRETTOKEN", "ota-password-1", NOISE_PSK],
        versions={"home_assistant": "2026.12.0", "integration": "1.0.0"},
    )
    capture = CaptureResult(
        lines=["12:00:00.001 [W] wifi: joined HomeNet-5G at 192.168.3.150", f"12:00:00.002 rx ok, api key {NOISE_PSK}"],
        history=[f"11:59:59.000 boot key={NOISE_PSK}"],
        started_at=datetime(2026, 12, 1, 12, 0, tzinfo=UTC),
        ended_at=datetime(2026, 12, 1, 12, 0, 30, tzinfo=UTC),
        bytes=90,
    )
    base = {
        "generated_at": datetime(2026, 12, 1, 12, 1, tzinfo=UTC),
        "requested_s": 30,
        "gathered": gathered,
        "slices": {"static": "ok", "ota": "error:TimeoutError"},
        "capture": capture,
        "report": f"# report\nthe board at 192.168.3.150 key {NOISE_PSK}",
        "client": {"user_agent": "Brave"},
        "issue_url": "https://github.com/linkerlabs/ha-linkerlabs/issues",
    }
    base.update(over)
    return BundleInput(**base)


def test_nothing_secret_or_network_is_left_in_any_file() -> None:
    parts = assemble_parts(_input())
    for name, content in parts.items():
        text = content.decode() if isinstance(content, bytes) else content
        for secret in SECRETS:
            assert secret not in text, f"{secret!r} leaked into {name}"


def test_the_adapter_identity_is_kept_so_support_can_find_the_board() -> None:
    parts = assemble_parts(_input())
    node = json.loads(parts["node.json"])
    assert node["mac"] == "A0:A3:B3:97:4B:30" and node["serial_number"] == "SN-0042" and node["brand"] == "mitsubishi"
    assert node["host"] == "**REDACTED**"


def test_pseudonyms_are_consistent_across_files_so_the_logs_stay_readable() -> None:
    parts = assemble_parts(_input())
    stream = parts["diag_stream.log"]
    assert "joined <name-" in stream and "at <ip-1>" in stream
    assert "<ip-1>" in parts["ha_log.txt"] and "<ip-1>" in parts["support_report.md"]


def test_the_stream_file_says_what_the_window_was() -> None:
    stream = assemble_parts(_input())["diag_stream.log"]
    assert "requested 30 s; 2 lines" in stream
    assert "# --- buffered before the capture (1 lines) ---" in stream and "11:59:59.000 boot" in stream
    truncated = assemble_parts(_input(capture=CaptureResult(truncated=True, ended_early="connection_lost", error="TimeoutError")))
    text = truncated["diag_stream.log"]
    assert "size cap" in text and "ended early: connection_lost" in text and "could not be opened: TimeoutError" in text


def test_the_manifest_records_what_was_read_what_failed_and_what_was_removed() -> None:
    manifest = json.loads(assemble_parts(_input())["manifest.json"])
    assert manifest["schema_version"] == 1 and manifest["slices"]["ota"] == "error:TimeoutError"
    assert manifest["parts"]["activity.json"] == "error:KeyError" and manifest["parts"]["node.json"] == "ok"
    assert manifest["capture"]["lines"] == 2 and manifest["capture"]["requested_s"] == 30
    redaction = manifest["redaction"]
    assert "github_token" in redaction["removed_keys"] and "mac" in redaction["kept_keys"]
    assert redaction["scrubbed"]["ip"] >= 1 and redaction["scrubbed"]["secret"] >= 1


def test_the_readme_says_where_to_send_it_and_lists_the_files() -> None:
    readme = assemble_parts(_input())["README.txt"]
    assert "https://github.com/linkerlabs/ha-linkerlabs/issues" in readme
    assert "diag_stream.log" in readme and "Removed:" in readme and "Kept on purpose" in readme


def test_without_a_panel_report_there_is_no_report_file_and_it_zips() -> None:
    parts = assemble_parts(_input(report=None, client=None))
    assert "support_report.md" not in parts
    names = zipfile.ZipFile(io.BytesIO(build_archive(parts))).namelist()
    assert names[:2] == ["README.txt", "manifest.json"] and "diag_stream.log" in names
