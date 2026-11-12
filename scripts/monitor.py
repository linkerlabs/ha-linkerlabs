#!/usr/bin/env python3
"""
LinkerLabs OpenHVAC — Remote Home Assistant Live Log & Diagnostics Monitor.

Streams filtered or full real-time logs from the remote Home Assistant Docker container
directly to your terminal with automatic ANSI coloring for OpenHVAC and ESPHome.

Usage:
    python scripts/monitor.py
    python scripts/monitor.py --all            # Show all logs (no OpenHVAC/ESPHome filter)
    python scripts/monitor.py --tail 100       # Start with 100 lines history
    python scripts/monitor.py --grep "error"   # Custom grep filter (case-insensitive)
    python scripts/monitor.py --server homeserver@192.168.3.14
"""

from __future__ import annotations

import argparse
import os
from pathlib import Path
import subprocess
import sys

# Ensure scripts directory is on sys.path for dev_config import
SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

from dev_config import REMOTE_DOCKER_CONTAINER, REMOTE_SSH_SERVER

# ANSI Color codes for terminal highlighting
RESET = "\033[0m"
BOLD = "\033[1m"
RED = "\033[91m"
GREEN = "\033[92m"
YELLOW = "\033[93m"
BLUE = "\033[94m"
MAGENTA = "\033[95m"
CYAN = "\033[96m"
GRAY = "\033[90m"

# Default keywords to capture in OpenHVAC/ESPHome mode
FILTER_KEYWORDS = [
    "linkerlabs",
    "openhvac",
    "aioesphomeapi",
    "esphome",
    "config_entries",
    "device_registry",
]


def highlight_line(line: str) -> str:
    """Apply terminal color formatting based on log level and keywords."""
    lower = line.lower()
    
    # Highlight OpenHVAC domain tags
    if "linkerlabs" in lower or "openhvac" in lower:
        line = line.replace("linkerlabs", f"{BOLD}{CYAN}linkerlabs{RESET}")
        line = line.replace("openhvac", f"{BOLD}{CYAN}openhvac{RESET}")

    if "aioesphomeapi" in lower or "esphome" in lower:
        line = line.replace("aioesphomeapi", f"{MAGENTA}aioesphomeapi{RESET}")
        line = line.replace("esphome", f"{MAGENTA}esphome{RESET}")

    # Color log levels
    if "error" in lower or "critical" in lower or "traceback" in lower:
        return f"{RED}{line}{RESET}"
    if "warning" in lower:
        return f"{YELLOW}{line}{RESET}"
    if "debug" in lower:
        return f"{GRAY}{line}{RESET}"
    if "info" in lower:
        return f"{GREEN}{line}{RESET}"
    
    return line


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Stream live logs from Home Assistant on remote server"
    )
    parser.add_argument(
        "--server",
        default=REMOTE_SSH_SERVER,
        help=f"Target SSH user@host (default: {REMOTE_SSH_SERVER})",
    )
    parser.add_argument(
        "--container",
        default=REMOTE_DOCKER_CONTAINER,
        help=f"Docker container name (default: {REMOTE_DOCKER_CONTAINER})",
    )
    parser.add_argument(
        "--tail",
        type=int,
        default=50,
        help="Initial lines of log history to show (default: 50)",
    )
    parser.add_argument(
        "--all",
        action="store_true",
        help="Stream full Home Assistant logs without filtering for OpenHVAC/ESPHome",
    )
    parser.add_argument(
        "--grep",
        type=str,
        default=None,
        help="Filter lines matching a specific keyword (case-insensitive)",
    )

    args = parser.parse_args()

    # Enable ANSI escape sequences on Windows if needed
    if os.name == "nt":
        os.system("")

    print(f"{BOLD}{CYAN}======================================================{RESET}")
    print(f"{BOLD} LinkerLabs OpenHVAC Live Log Monitor{RESET}")
    print(f" Target Server    : {args.server}")
    print(f" Docker Container : {args.container}")
    print(f" Initial Tail     : {args.tail} lines")
    if args.grep:
        print(f" Filter Mode      : Custom grep ({args.grep})")
    elif args.all:
        print(f" Filter Mode      : All logs (unfiltered)")
    else:
        print(f" Filter Mode      : OpenHVAC & ESPHome debug streams")
    print(f"{BOLD}{CYAN}======================================================{RESET}")
    print(f"{GRAY}Press Ctrl+C to detach at any time.{RESET}\n")

    # Build the remote docker command
    remote_cmd = f"docker logs -f --tail {args.tail} {args.container}"

    ssh_cmd = ["ssh", "-o", "StrictHostKeyChecking=no", args.server, remote_cmd]

    try:
        proc = subprocess.Popen(
            ssh_cmd,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            text=True,
            encoding="utf-8",
            errors="replace",
            bufsize=1,
        )

        keywords = [k.lower() for k in FILTER_KEYWORDS]
        custom_grep = args.grep.lower() if args.grep else None

        while True:
            line = proc.stdout.readline()
            if not line and proc.poll() is not None:
                break
            if not line:
                continue

            stripped = line.rstrip()
            lower = stripped.lower()

            if args.all:
                print(highlight_line(stripped))
            elif custom_grep:
                if custom_grep in lower or "traceback" in lower:
                    print(highlight_line(stripped))
            else:
                # Default filter: OpenHVAC / ESPHome / Device Registry or traceback
                if any(k in lower for k in keywords) or "traceback" in lower or "error" in lower:
                    print(highlight_line(stripped))

    except KeyboardInterrupt:
        print(f"\n{BOLD}{YELLOW}Detached from live monitor.{RESET}")
        return 0
    except Exception as e:
        print(f"\n{RED}[ERROR] Failed to run monitor: {e}{RESET}", file=sys.stderr)
        return 1

    return proc.returncode if proc.returncode is not None else 0


if __name__ == "__main__":
    sys.exit(main())
