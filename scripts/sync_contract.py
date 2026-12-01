#!/usr/bin/env python3
"""Bring this repository's copy of the firmware's HA contract up to date and say what changed.

The firmware repository owns `contract/ha_contract.json` (verified there against the firmware code). This repository keeps a copy
as a test fixture (`tests/fixtures/ha_contract.json`) that the tests check the integration against. This script copies the file
and prints a checklist of what changed, so a contract change becomes "implement these lines" instead of a hunt.

Usage:
    python scripts/sync_contract.py [--check] [--firmware-dir PATH]

    --check   change nothing; exit 1 when the copy differs from the firmware's file (what the drift test does)

The firmware checkout is found, in order: --firmware-dir, the OPENHVAC_FIRMWARE_DIR environment variable, the flat sibling
`../openhvac-firmware`. Standard library only.
"""

from __future__ import annotations

import argparse
import json
import os
import sys
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parent.parent
FIXTURE = REPO_ROOT / "tests" / "fixtures" / "ha_contract.json"
CONTRACT_RELATIVE = Path("contract") / "ha_contract.json"


def firmware_contract_path(firmware_dir: str | os.PathLike[str] | None = None) -> Path | None:
    """The firmware's contract file, or None when no firmware checkout can be found."""
    candidates = [
        Path(firmware_dir) if firmware_dir else None,
        Path(os.environ["OPENHVAC_FIRMWARE_DIR"]) if os.environ.get("OPENHVAC_FIRMWARE_DIR") else None,
        REPO_ROOT.parent / "openhvac-firmware",
    ]
    for base in candidates:
        if base is not None and (base / CONTRACT_RELATIVE).is_file():
            return base / CONTRACT_RELATIVE
    return None


def _list_changes(label: str, old: list[Any] | None, new: list[Any] | None) -> list[str]:
    old_set, new_set = set(map(str, old or [])), set(map(str, new or []))
    lines = []
    if added := sorted(new_set - old_set):
        lines.append(f"  + {label}: {', '.join(added)}")
    if removed := sorted(old_set - new_set):
        lines.append(f"  - {label}: {', '.join(removed)}")
    return lines


def _values_changes(old: dict[str, Any], new: dict[str, Any], where: str) -> list[str]:
    lines: list[str] = []
    for key in sorted(set(old) | set(new)):
        if key not in old:
            lines.append(f"  + values {where}.{key}: {', '.join(map(str, new[key]))}")
        elif key not in new:
            lines.append(f"  - values {where}.{key}")
        else:
            lines += _list_changes(f"values {where}.{key}", old[key], new[key])
    return lines


def contract_changes(old: dict[str, Any], new: dict[str, Any]) -> list[str]:
    """Human-readable lines describing how `new` differs from `old` (empty when they are the same)."""
    lines: list[str] = []
    if old.get("contract_version") != new.get("contract_version"):
        lines.append(f"contract_version {old.get('contract_version')} -> {new.get('contract_version')}")

    old_s, new_s = old.get("services", {}), new.get("services", {})
    lines += _list_changes("services", list(old_s), list(new_s))
    for name in sorted(set(old_s) & set(new_s)):
        if old_s[name] != new_s[name]:
            lines.append(f"  ~ service {name}: variables {old_s[name].get('variables')} -> {new_s[name].get('variables')}")

    old_t, new_t = old.get("telemetry", {}), new.get("telemetry", {})
    lines += _list_changes("telemetry slices", list(old_t), list(new_t))
    for name in sorted(set(old_t) & set(new_t)):
        lines += _list_changes(f"slice {name} keys", old_t[name].get("keys"), new_t[name].get("keys"))
        lines += _list_changes(f"slice {name} conditional", old_t[name].get("conditional"), new_t[name].get("conditional"))
        lines += _values_changes(old_t[name].get("values", {}), new_t[name].get("values", {}), f"slice {name}")

    old_e, new_e = old.get("events", {}), new.get("events", {})
    for field in ("ha_event_name", "common_keys"):
        if old_e.get(field) != new_e.get(field):
            lines.append(f"  ~ events.{field}: {old_e.get(field)} -> {new_e.get(field)}")
    old_types, new_types = old_e.get("types", {}), new_e.get("types", {})
    lines += _list_changes("events", list(old_types), list(new_types))
    for name in sorted(set(old_types) & set(new_types)):
        o, n = old_types[name], new_types[name]
        lines += _list_changes(f"event {name} keys", o.get("keys"), n.get("keys"))
        lines += _list_changes(f"event {name} conditional", o.get("conditional"), n.get("conditional"))
        lines += _values_changes(o.get("values", {}), n.get("values", {}), f"event {name}")
    old_w, new_w = old_e.get("wire_types", {}), new_e.get("wire_types", {})
    for name in sorted(set(old_w) | set(new_w)):
        before, after = old_w.get(name, {}), new_w.get(name, {})
        for key in sorted(set(before) | set(after)):
            if before.get(key) != after.get(key):
                lines.append(f"  ~ wire type {name}.{key}: {before.get(key, '(text)')} -> {after.get(key, '(text)')}")
    return lines


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync the firmware's HA contract into the test fixture and list what changed")
    parser.add_argument("--check", action="store_true", help="change nothing; exit 1 when the copy differs")
    parser.add_argument("--firmware-dir", help="the openhvac-firmware checkout (default: OPENHVAC_FIRMWARE_DIR or ../openhvac-firmware)")
    args = parser.parse_args()

    source = firmware_contract_path(args.firmware_dir)
    if source is None:
        print("[ERROR] No firmware checkout found (use --firmware-dir or OPENHVAC_FIRMWARE_DIR).", file=sys.stderr)
        return 2

    new_bytes = source.read_bytes()
    old_bytes = FIXTURE.read_bytes() if FIXTURE.is_file() else b""
    if new_bytes == old_bytes:
        print(f"Already in sync with {source}")
        return 0

    changes = contract_changes(json.loads(old_bytes or b"{}"), json.loads(new_bytes))
    print("The firmware's contract differs from tests/fixtures/ha_contract.json:")
    print("\n".join(changes) if changes else "  (only formatting or ordering)")
    if args.check:
        print("Run: python scripts/sync_contract.py")
        return 1

    FIXTURE.write_bytes(new_bytes)
    print(f"\nCopied {source} -> {FIXTURE.relative_to(REPO_ROOT)}")
    print("Now run the tests: the ones that fail say what the integration still has to implement.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
