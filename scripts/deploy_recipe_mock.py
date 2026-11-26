#!/usr/bin/env python3
"""
Deploy / remove the DEV-ONLY HVAC recipe simulation on the remote Home Assistant test rig.

The integration activates `custom_components/linkerlabs/recipe_mock.py` only when
`<config>/linkerlabs_recipe_mock.json` exists. This script places or deletes that file
and restarts the container. Nothing is ever sent to the adapters while simulated.

Usage:
    python scripts/deploy_recipe_mock.py deploy  [--file PATH] [--no-restart] [--logs]
    python scripts/deploy_recipe_mock.py remove  [--no-restart] [--logs]
    python scripts/deploy_recipe_mock.py status
Common options: [--server USER@HOST] [--remote-path /path/to/ha/config]
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path
import re
import subprocess
import sys
from typing import Any

SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

from deploy import run_ssh  # noqa: E402  (same SSH conventions as deploy.py)
from dev_config import (  # noqa: E402
    REMOTE_CHOWN_UID_GID,
    REMOTE_DOCKER_CONTAINER,
    REMOTE_HA_CONFIG_PATH,
    REMOTE_SSH_SERVER,
    REPO_ROOT,
)

MOCK_FILE = "linkerlabs_recipe_mock.json"
DEFAULT_SOURCE = REPO_ROOT / "docs" / "examples" / MOCK_FILE
LOG_MARKER = "HVAC recipe SIMULATION active"

# Mirrors net/github/models.py + recipe_mock.py (HA re-validates and logs anything skipped).
VALID_BAUDS = {1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200}
UART_KEYS = {"baud", "parity", "stop_bits", "inv_rx", "inv_tx"}
ID_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._+-]{0,18}$")


def _check_uart(where: str, uart: Any, complete: bool) -> list[str]:
    errors: list[str] = []
    if not isinstance(uart, dict):
        return [f"{where}: 'uart' must be an object"]
    unknown = set(uart) - UART_KEYS - ({"baud_rate"} if complete else set())
    if unknown:
        errors.append(f"{where}: unknown uart keys {sorted(unknown)}")
    if not complete and not uart:
        errors.append(f"{where}: uart must override at least one field")
    baud = uart.get("baud", uart.get("baud_rate"))
    if baud is not None and baud not in VALID_BAUDS:
        errors.append(f"{where}: baud {baud} not in {sorted(VALID_BAUDS)}")
    if uart.get("parity") not in (None, "none", "even", "odd"):
        errors.append(f"{where}: parity must be none|even|odd")
    if uart.get("stop_bits") not in (None, 1, 2):
        errors.append(f"{where}: stop_bits must be 1 or 2")
    for flag in ("inv_rx", "inv_tx"):
        if flag in uart and not isinstance(uart[flag], bool):
            errors.append(f"{where}: {flag} must be true/false")
    if complete and (baud is None or uart.get("parity") is None or uart.get("stop_bits") is None):
        errors.append(f"{where}: brand uart needs baud, parity and stop_bits")
    return errors


def validate_mock(data: Any) -> tuple[list[str], dict[str, int]]:
    """Return (errors, recipe count per brand)."""
    if not isinstance(data, dict):
        return ["root must be a JSON object"], {}
    errors: list[str] = []
    if data.get("ac_response", "ok") not in ("ok", "none", "real"):
        errors.append("ac_response must be ok|none|real")
    if not isinstance(data.get("caps", 1), int):
        errors.append("caps must be an integer (1 or 3)")
    counts: dict[str, int] = {}
    for brand, body in (data.get("brands") or {}).items():
        if not isinstance(body, dict):
            errors.append(f"{brand}: must be an object")
            continue
        if "uart" in body:
            errors.extend(_check_uart(f"{brand}", body["uart"], complete=True))
        seen: set[str] = set()
        for i, recipe in enumerate(body.get("recipes") or []):
            where = f"{brand}.recipes[{i}]"
            rid = str(recipe.get("id", "")) if isinstance(recipe, dict) else ""
            if not ID_RE.match(rid):
                errors.append(f"{where}: id '{rid}' must be 1-19 chars [A-Za-z0-9._+-]")
            elif rid in seen:
                errors.append(f"{where}: duplicate id '{rid}'")
            seen.add(rid)
            if isinstance(recipe, dict):
                errors.extend(_check_uart(where, recipe.get("uart"), complete=False))
                if recipe.get("mock_ac_response") not in (None, "ok", "none", "real"):
                    errors.append(f"{where}: mock_ac_response must be ok|none|real")
        counts[brand] = len(body.get("recipes") or [])
    if not counts:
        errors.append("no brands defined")
    return errors, counts


def restart(server: str) -> bool:
    print(f"\n[Restart] Fast-restarting Home Assistant container ({REMOTE_DOCKER_CONTAINER})...")
    try:
        run_ssh(server, f"docker stop -t 2 {REMOTE_DOCKER_CONTAINER} && docker start {REMOTE_DOCKER_CONTAINER}")
    except subprocess.CalledProcessError as err:
        print(f"[ERROR] Failed to restart container: {err}", file=sys.stderr)
        return False
    print("Home Assistant container restarted.")
    return True


def stream_logs(server: str) -> None:
    print("\nStreaming Home Assistant logs filtered for the recipe mock (Ctrl+C to exit)...")
    try:
        subprocess.run(
            ["ssh", "-t", server, f"docker logs -f --tail 200 {REMOTE_DOCKER_CONTAINER} 2>&1 | grep -i 'recipe'"]
        )
    except KeyboardInterrupt:
        print("\nLog streaming detached.")


def cmd_deploy(args: argparse.Namespace) -> int:
    source = Path(args.file).resolve()
    if not source.exists():
        print(f"[ERROR] Mock file not found: {source}", file=sys.stderr)
        return 1
    try:
        data = json.loads(source.read_text(encoding="utf-8"))
    except json.JSONDecodeError as err:
        print(f"[ERROR] {source.name} is not valid JSON: {err}", file=sys.stderr)
        return 1
    errors, counts = validate_mock(data)
    if errors:
        print("[ERROR] Mock file is invalid:", file=sys.stderr)
        for e in errors:
            print(f"  - {e}", file=sys.stderr)
        return 1
    summary = ", ".join(f"{b}: {n} recipe(s)" for b, n in counts.items())
    print(f"[Check] {source.name} OK — caps={data.get('caps', 1)}, ac_response={data.get('ac_response', 'ok')}; {summary}")

    remote = f"{args.remote_path}/{MOCK_FILE}"
    print(f"[Copy] {source} -> {args.server}:{remote}")
    res = subprocess.run(
        ["scp", "-o", "BatchMode=yes", "-o", "ConnectTimeout=10", str(source), f"{args.server}:{remote}"],
        check=False,
        stdin=subprocess.DEVNULL,
        timeout=60.0,
    )
    if res.returncode != 0:
        print("[ERROR] SCP transfer failed!", file=sys.stderr)
        return 1
    run_ssh(
        args.server,
        f"docker exec {REMOTE_DOCKER_CONTAINER} chown {REMOTE_CHOWN_UID_GID} /config/{MOCK_FILE} 2>/dev/null || true",
        check=False,
    )
    print("Mock file deployed. The simulation turns on when Home Assistant restarts.")

    if args.no_restart:
        return 0
    if not restart(args.server):
        return 1
    if args.logs:
        stream_logs(args.server)
    else:
        print(f"Look for the 'OpenHVAC: recipe simulation active' notification, or run: {Path(__file__).name} status")
    return 0


def cmd_remove(args: argparse.Namespace) -> int:
    remote = f"{args.remote_path}/{MOCK_FILE}"
    check = run_ssh(args.server, f"test -f {remote}", check=False)
    if check.returncode != 0:
        print(f"[Remove] No mock file at {args.server}:{remote}; nothing to do.")
        return 0
    try:
        run_ssh(args.server, f"rm -f {remote} || docker exec {REMOTE_DOCKER_CONTAINER} rm -f /config/{MOCK_FILE}")
    except subprocess.CalledProcessError as err:
        print(f"[ERROR] Could not delete {remote}: {err}", file=sys.stderr)
        return 1
    print(f"[Remove] Deleted {remote}. The simulation turns off when Home Assistant restarts.")
    if args.no_restart:
        return 0
    if not restart(args.server):
        return 1
    if args.logs:
        stream_logs(args.server)
    return 0


def _ssh_output(server: str, command: str) -> str:
    """Run a remote command and return its stdout ('' on failure)."""
    res = subprocess.run(
        ["ssh", "-n", "-o", "BatchMode=yes", "-o", "ConnectTimeout=10", server, command],
        text=True,
        capture_output=True,
        stdin=subprocess.DEVNULL,
        timeout=30.0,
        check=False,
    )
    return res.stdout.strip() if res.returncode == 0 else ""


def cmd_status(args: argparse.Namespace) -> int:
    remote = f"{args.remote_path}/{MOCK_FILE}"
    present = _ssh_output(args.server, f"test -f {remote} && echo yes") == "yes"
    print(f"Mock file on server : {'present' if present else 'absent'} ({remote})")
    # When HA last started, did it log the simulation as active?
    started = _ssh_output(args.server, f"docker inspect -f '{{{{.State.StartedAt}}}}' {REMOTE_DOCKER_CONTAINER}")
    hits = _ssh_output(
        args.server,
        f"docker logs --since '{started or '24h'}' {REMOTE_DOCKER_CONTAINER} 2>&1 | grep -c '{LOG_MARKER}'",
    )
    active = hits.isdigit() and int(hits) > 0
    print(f"Simulation active   : {'yes' if active else 'no'} (since container start {started or 'unknown'})")
    if present != active:
        print("Note: file and running state differ; restart Home Assistant to apply.")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Deploy/remove the DEV-ONLY HVAC recipe simulation file")
    parser.add_argument("--server", default=REMOTE_SSH_SERVER, help=f"SSH target (default: {REMOTE_SSH_SERVER})")
    parser.add_argument(
        "--remote-path",
        default=REMOTE_HA_CONFIG_PATH,
        help=f"HA config dir on the server (default: {REMOTE_HA_CONFIG_PATH})",
    )
    sub = parser.add_subparsers(dest="command", required=True)

    p_deploy = sub.add_parser("deploy", help="Validate, upload and enable the mock")
    p_deploy.add_argument("--file", default=str(DEFAULT_SOURCE), help=f"Mock JSON (default: {DEFAULT_SOURCE})")
    p_deploy.add_argument("--no-restart", action="store_true", help="Upload only; don't restart HA")
    p_deploy.add_argument("--logs", action="store_true", help="Stream recipe-related HA logs after restart")
    p_deploy.set_defaults(func=cmd_deploy)

    p_remove = sub.add_parser("remove", help="Delete the mock and disable the simulation")
    p_remove.add_argument("--no-restart", action="store_true", help="Delete only; don't restart HA")
    p_remove.add_argument("--logs", action="store_true", help="Stream recipe-related HA logs after restart")
    p_remove.set_defaults(func=cmd_remove)

    p_status = sub.add_parser("status", help="Show whether the mock is deployed and active")
    p_status.set_defaults(func=cmd_status)

    args = parser.parse_args()
    return args.func(args)


if __name__ == "__main__":
    sys.exit(main())
