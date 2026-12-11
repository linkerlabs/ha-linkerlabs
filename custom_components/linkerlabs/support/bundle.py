"""Assemble the files of a support bundle from what was gathered, and apply the redaction policy to every one of them.

Pure: no Home Assistant, no I/O. Everything that goes into the zip passes through here, so there is exactly one place to
check that nothing leaves unredacted. The result is `{file name: text or bytes}`, ready for `archive.build_archive`.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime
from typing import Any, Final

from .archive import encode_json
from .capture import CaptureResult
from .redaction import BUNDLE_REDACT_KEYS, IDENTITY_KEYS, Scrubber, redact_data

SCHEMA_VERSION: Final = 1
README_NAME: Final = "README.txt"
MANIFEST_NAME: Final = "manifest.json"


@dataclass(slots=True)
class Gathered:
    """What the Home Assistant side collected for one adapter (before redaction)."""

    data: dict[str, Any] = field(default_factory=dict)  # file stem -> JSON-able part ("node", "telemetry", "activity", ...)
    texts: dict[str, str] = field(default_factory=dict)  # file name -> text ("ha_log.txt")
    names: list[str] = field(default_factory=list)  # to scrub: the adapter's address and Wi-Fi names
    secrets: list[str] = field(default_factory=list)  # to scrub: tokens, passwords
    versions: dict[str, Any] = field(default_factory=dict)  # for the manifest


@dataclass(slots=True)
class BundleInput:
    generated_at: datetime
    requested_s: int
    gathered: Gathered
    slices: dict[str, str]
    capture: CaptureResult
    report: str | None
    client: dict[str, Any] | None
    issue_url: str
    restart: dict[str, Any] | None = None  # {"requested": True, "ok": bool} when the adapter was restarted first


def _part_status(data: Any) -> str:
    if isinstance(data, dict) and set(data) == {"error"}:
        return f"error:{data['error']}"
    return "ok"


def _stream_text(capture: CaptureResult, requested_s: int) -> str:
    window = (
        f"{capture.started_at.isoformat()} .. {capture.ended_at.isoformat() if capture.ended_at else '?'}"
        if capture.started_at
        else "never connected"
    )
    head = [
        "# OpenHVAC diagnostic stream (time of day is UTC, to the millisecond)",
        f"# window: {window}; requested {requested_s} s; {len(capture.lines)} lines, {capture.bytes} bytes",
    ]
    if capture.truncated:
        head.append("# the size cap was reached: later lines were dropped")
    if capture.ended_early:
        head.append(f"# ended early: {capture.ended_early}")
    if capture.error:
        head.append(f"# the diagnostic connection could not be opened: {capture.error}")
    return "\n".join(
        [
            *head,
            f"# --- buffered before the capture ({len(capture.history)} lines) ---",
            *capture.history,
            "# --- capture ---",
            *capture.lines,
        ]
    )


def _restart_line(manifest: dict[str, Any]) -> str:
    restart = manifest.get("restart")
    if not restart:
        return ""
    outcome = "and it came back" if restart.get("ok") else "but it did not come back in time"
    return f"The adapter was restarted before the recording, {outcome}.\n"


def readme_text(manifest: dict[str, Any], issue_url: str) -> str:
    redaction = manifest["redaction"]
    return f"""LinkerLabs OpenHVAC support bundle
===================================

Created {manifest["generated_at"]} by the LinkerLabs Companion integration.
{_restart_line(manifest)}
WHERE TO SEND IT
  Open an issue and drag this .zip into the "Diagnostics file" field:
  {issue_url}

WHAT IS INSIDE
  manifest.json       what was collected, what could not be read, and what was removed
  node.json           the adapter as the panel sees it (state, health, firmware, recipe, setup, failures)
  telemetry.json      everything the adapter reported when this bundle was made
  inventory.json      stored per-adapter data (last boot record, release track)
  activity.json       the integration's short trail for this adapter
  fleet_activity.json the integration's trail for adding adapters
  restarts.json       the adapter's restart history: when, why, and whether Home Assistant asked for it
  entry.json          the integration's configuration for this adapter
  repairs.json        open Repairs issues of this integration for the adapter
  versions.json       Home Assistant, integration, Python and library versions
  diag_stream.log     the adapter's own diagnostic log ({manifest["capture"]["lines"]} lines)
  ha_log.txt          the lines of Home Assistant's log about this integration and ESPHome
  support_report.md   the readable report from the panel (if the panel supplied it)

WHAT WAS REMOVED
  Removed: {", ".join(redaction["removed_keys"])}
  IP addresses, the Wi-Fi network names (also the neighbours' that the adapter scanned), tokens and passwords were replaced
  by placeholders such as <ip-1>; the same value always has the same placeholder, so the logs stay readable.
  Kept on purpose, so the adapter can be identified: {", ".join(redaction["kept_keys"])}.
  Replacements made: {redaction["scrubbed"]}.

Nothing is sent anywhere by creating this file. Look inside before you attach it if you like.
"""


def assemble_parts(inp: BundleInput) -> dict[str, str | bytes]:
    """Every file of the bundle, redacted. `README.txt` and `manifest.json` describe what was done to the rest."""
    scrubber = Scrubber(names=inp.gathered.names, secrets=inp.gathered.secrets)
    parts: dict[str, str | bytes] = {}
    statuses: dict[str, str] = {}

    for stem, data in sorted(inp.gathered.data.items()):
        statuses[f"{stem}.json"] = _part_status(data)
        parts[f"{stem}.json"] = encode_json(scrubber.scrub_data(redact_data(data, BUNDLE_REDACT_KEYS)))

    parts["versions.json"] = encode_json(scrubber.scrub_data(inp.gathered.versions))
    for name, text in sorted(inp.gathered.texts.items()):
        parts[name] = scrubber.scrub(text)
        statuses[name] = "ok" if text else "empty"
    parts["diag_stream.log"] = scrubber.scrub(_stream_text(inp.capture, inp.requested_s))
    if inp.report:
        parts["support_report.md"] = scrubber.scrub(inp.report)

    capture = inp.capture
    manifest: dict[str, Any] = {
        "schema_version": SCHEMA_VERSION,
        "generated_at": inp.generated_at.isoformat(),
        "versions": scrubber.scrub_data(inp.gathered.versions),
        "capture": {
            "requested_s": inp.requested_s,
            "started_at": capture.started_at.isoformat() if capture.started_at else None,
            "ended_at": capture.ended_at.isoformat() if capture.ended_at else None,
            "lines": len(capture.lines),
            "history_lines": len(capture.history),
            "bytes": capture.bytes,
            "truncated": capture.truncated,
            "ended_early": capture.ended_early,
            "error": capture.error,
        },
        "restart": inp.restart,
        "slices": inp.slices,
        "parts": statuses,
        "client": scrubber.scrub_data(inp.client) if inp.client else None,
        "redaction": {
            "policy": "support_bundle",
            "removed_keys": sorted(BUNDLE_REDACT_KEYS),
            "kept_keys": sorted(IDENTITY_KEYS),
            "scrubbed": scrubber.summary(),
        },
    }
    parts[MANIFEST_NAME] = encode_json(manifest)
    parts[README_NAME] = readme_text(manifest, inp.issue_url)
    return parts
