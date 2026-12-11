#!/usr/bin/env python3
"""
Check the integration on the real Home Assistant of the test rig, right after a deploy.

The unit tests run on stubbed Home Assistant modules, so they cannot see a change in the real API or registry. This reads what
the rig actually holds (container log since its start, `.storage` registries, the files of the integration) and says PASS / WARN /
FAIL per check. It only reads: nothing on the rig is changed. Standard library only.

Usage:
    python scripts/rig_check.py [--server USER@HOST] [--remote-path PATH] [--json]

Exit code 1 when any check FAILs (WARN does not fail).
"""

from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
import time
from collections import Counter
from dataclasses import dataclass
from pathlib import Path
from typing import Any

SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

from dev_config import (  # noqa: E402
    REMOTE_DOCKER_CONTAINER,
    REMOTE_HA_CONFIG_PATH,
    REMOTE_SSH_SERVER,
    REPO_ROOT,
)

DOMAIN = "linkerlabs"
ESPHOME = "esphome"
ANSI = re.compile(r"\x1b\[[0-9;]*m")
REGISTERED = re.compile(r"FleetHub: registered node (\S+) \((\w+)\)")
LEVELS = re.compile(r"\b(ERROR|WARNING|CRITICAL)\b")

# Runs on the rig (python3 there): collects facts as JSON on stdout. Reads only.
REMOTE_COLLECTOR = r'''
import json, subprocess, sys, os
config, container = sys.argv[1], sys.argv[2]
def run(*cmd):
    return subprocess.run(cmd, capture_output=True, text=True).stdout
status = run("docker", "ps", "--filter", "name=^" + container + "$", "--format", "{{.Status}}").strip()
started = run("docker", "inspect", "-f", "{{.State.StartedAt}}", container).strip()
version = run("docker", "exec", container, "python3", "-c", "import homeassistant.const as c;print(c.__version__)").strip()
# `docker logs --since` returns nothing on the rig, so take the tail and cut it at the last start of Home Assistant.
# stderr merged into stdout, so the lines stay in the order they were written
log = subprocess.run(["docker", "logs", "--tail", "30000", container], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
lines = log.stdout.splitlines()
marks = [i for i, l in enumerate(lines) if "copying legacy longrun home-assistant" in l]
if marks:
    lines = lines[marks[-1]:]
LEVELS = (" ERROR ", " WARNING ", " CRITICAL ")  # plain substrings: no regex escapes to get mangled in this string
registered = [l for l in lines if "FleetHub: registered node" in l]
problems = [l for l in lines if ("linkerlabs" in l.lower() and any(t in l for t in LEVELS)) or "deprecat" in l.lower()][-400:]
keep = registered + [l for l in problems if l not in registered]
storage = os.path.join(config, ".storage")
def load(name):
    with open(os.path.join(storage, name), encoding="utf-8") as f:
        return json.load(f)["data"]
entries = load("core.config_entries")["entries"]
devices = load("core.device_registry")["devices"]
entities = load("core.entity_registry")["entities"]
base = os.path.join(config, "custom_components", "linkerlabs")
files = []
for root, dirs, names in os.walk(base):
    dirs[:] = [d for d in dirs if d != "__pycache__"]
    for n in names:
        if not n.endswith(".pyc"):
            files.append(os.path.relpath(os.path.join(root, n), base).replace(os.sep, "/"))
print(json.dumps({
    "status": status, "started_at": started, "ha_version": version, "log": keep,
    "entries": [{"entry_id": e["entry_id"], "domain": e["domain"], "unique_id": e.get("unique_id"), "source": e.get("source"),
                 "title": e.get("title"), "kind": e["data"].get("entry_kind"), "esphome_entry_id": e["data"].get("esphome_entry_id"),
                 "device_name": e["data"].get("device_name")} for e in entries if e["domain"] in ("linkerlabs", "esphome")],
    "devices": [{"id": d["id"], "name": d.get("name"), "name_by_user": d.get("name_by_user"), "manufacturer": d.get("manufacturer"),
                 "model": d.get("model"), "owner": d.get("config_entry_id") or (d.get("config_entries") or [None])[0]} for d in devices],
    "entities": [{"entity_id": e["entity_id"], "device_id": e.get("device_id"), "config_entry_id": e.get("config_entry_id")}
                 for e in entities if e["platform"] == "linkerlabs"],
    "files": sorted(files),
}))
'''


@dataclass(frozen=True)
class Check:
    name: str
    status: str  # PASS | WARN | FAIL
    detail: str


def _clean(line: str) -> str:
    return ANSI.sub("", line)


def local_files() -> list[str]:
    base = REPO_ROOT / "custom_components" / "linkerlabs"
    return sorted(
        p.relative_to(base).as_posix()
        for p in base.rglob("*")
        if p.is_file() and "__pycache__" not in p.parts and p.suffix != ".pyc"
    )


def evaluate(facts: dict[str, Any], local: list[str]) -> list[Check]:
    """Turn the rig's facts into checks. Pure: tested without the rig."""
    out: list[Check] = []
    entries = facts["entries"]
    node_entries = [e for e in entries if e["domain"] == DOMAIN and e.get("kind") != "hub" and e.get("source") != "ignore"]
    esphome_entries = {e["entry_id"]: e for e in entries if e["domain"] == ESPHOME}
    node_ids = {e["entry_id"] for e in node_entries}

    up = str(facts.get("status", "")).startswith("Up")
    out.append(Check("container", "PASS" if up else "FAIL", f"{facts.get('status') or 'not running'}; HA {facts.get('ha_version') or '?'}"))

    log = [_clean(line) for line in facts.get("log", [])]
    registered = {m.group(2) for line in log if (m := REGISTERED.search(line))}
    missing = node_ids - registered
    out.append(
        Check(
            "nodes loaded",
            "PASS" if node_ids and not missing else ("WARN" if not node_ids else "FAIL"),
            f"{len(registered & node_ids)} of {len(node_ids)} node entries registered since the start"
            + (f"; missing {sorted(missing)}" if missing else ""),
        )
    )

    ours = [line for line in log if "custom_components.linkerlabs" in line or "linkerlabs" in line.lower()]
    bad = [line for line in ours if LEVELS.search(line) and "has not been tested by Home Assistant" not in line]
    deprecated = [line for line in log if "deprecat" in line.lower() and ("linkerlabs" in line.lower() or "config_entries" in line)]
    problems = bad + [line for line in deprecated if line not in bad]
    out.append(
        Check(
            "log clean",
            "FAIL" if problems else "PASS",
            f"{len(problems)} error/warning/deprecation line(s) from LinkerLabs"
            + (": " + problems[0][:160] if problems else ""),
        )
    )

    unpaired = [e["entry_id"] for e in node_entries if not e.get("esphome_entry_id")]
    dangling = [e["entry_id"] for e in node_entries if e.get("esphome_entry_id") and e["esphome_entry_id"] not in esphome_entries]
    out.append(
        Check(
            "esphome pairing",
            "FAIL" if dangling else ("WARN" if unpaired else "PASS"),
            f"{len(node_entries) - len(unpaired) - len(dangling)} paired"
            + (f"; points to a missing ESPHome entry: {dangling}" if dangling else "")
            + (f"; not paired (hand-added host or not yet recorded): {unpaired}" if unpaired else ""),
        )
    )

    devices = {d["id"]: d for d in facts["devices"]}
    on_esphome = on_ours = detached = stale = 0
    for ent in facts["entities"]:
        if ent["config_entry_id"] not in node_ids:
            stale += 1
        elif not ent["device_id"]:
            detached += 1
        else:
            owner = devices.get(ent["device_id"], {}).get("owner")
            if owner in esphome_entries:
                on_esphome += 1
            else:
                on_ours += 1
    out.append(
        Check(
            "entities on the ESPHome device",
            "FAIL" if detached else ("WARN" if on_ours or stale else "PASS"),
            f"{on_esphome} on an ESPHome-owned device"
            + (f"; {on_ours} on a device we own (standalone)" if on_ours else "")
            + (f"; {detached} with no device" if detached else "")
            + (f"; {stale} stale (their entry is gone: delete in Settings > Entities)" if stale else ""),
        )
    )

    boards = [
        d
        for d in devices.values()
        if d["owner"] in esphome_entries and str(d.get("manufacturer") or "").lower() == "linkerlabs"
    ]
    names = Counter((d.get("name_by_user") or d.get("name") or "") for d in boards)
    dupes = {n: c for n, c in names.items() if c > 1}
    out.append(
        Check(
            "device names unique",
            "WARN" if dupes else "PASS",
            f"{len(boards)} board device(s)"
            + (f"; same name on several: {dupes} (the panel adds the MAC tail; the firmware fix is in device_naming_handoff.md)" if dupes else ""),
        )
    )

    remote = set(facts.get("files", []))
    extra, absent = sorted(remote - set(local)), sorted(set(local) - remote)
    out.append(
        Check(
            "deployed files",
            "FAIL" if absent else ("WARN" if extra else "PASS"),
            f"{len(remote & set(local))} match"
            + (f"; missing on the rig: {absent[:5]}" if absent else "")
            + (f"; stale on the rig (deploy with --clean): {extra[:5]}" if extra else ""),
        )
    )
    return out


def collect(server: str, remote_path: str, container: str) -> dict[str, Any]:
    proc = subprocess.run(
        ["ssh", "-o", "BatchMode=yes", "-o", "ConnectTimeout=10", server, "python3", "-", remote_path, container],
        input=REMOTE_COLLECTOR,
        capture_output=True,
        text=True,
        timeout=90,
        check=False,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"ssh failed ({proc.returncode}): {proc.stderr.strip()[:300]}")
    return json.loads(proc.stdout)


def main() -> int:
    parser = argparse.ArgumentParser(description="Check the LinkerLabs integration on the test rig (read only)")
    parser.add_argument("--server", default=REMOTE_SSH_SERVER)
    parser.add_argument("--remote-path", default=REMOTE_HA_CONFIG_PATH)
    parser.add_argument("--container", default=REMOTE_DOCKER_CONTAINER)
    parser.add_argument("--json", action="store_true", help="print the checks as JSON")
    parser.add_argument(
        "--wait", type=int, default=0, metavar="SECONDS", help="right after a restart: retry until nothing FAILs, up to this long"
    )
    args = parser.parse_args()

    deadline = time.monotonic() + args.wait
    while True:
        try:
            facts = collect(args.server, args.remote_path, args.container)
            checks = evaluate(facts, local_files())
            failing = any(c.status == "FAIL" for c in checks)
        except (RuntimeError, subprocess.TimeoutExpired, json.JSONDecodeError, OSError) as err:
            checks, failing = [], True
            error = err
            if time.monotonic() >= deadline:
                print(f"[ERROR] Could not read the rig: {error}", file=sys.stderr)
                return 2
        if not failing or time.monotonic() >= deadline:
            break
        time.sleep(5)
    if args.json:
        print(json.dumps([c.__dict__ for c in checks], indent=2))
    else:
        for c in checks:
            print(f"{c.status:<4}  {c.name:<30} {c.detail}")
    return 1 if any(c.status == "FAIL" for c in checks) else 0


if __name__ == "__main__":
    sys.exit(main())
