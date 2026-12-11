#!/usr/bin/env python3
"""
Deploy GitHub Personal Access Token to Remote Home Assistant Docker Compose.
Extracts token automatically from local Git Credential Manager or environment,
verifies access to LinkerLabs/openhvac-firmware, updates compose.yml, and re-provisions.

Usage:
    python scripts/deploy_token.py [--token GITHUB_TOKEN] [--verify-only] [--no-restart]
"""

from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import urllib.error
import urllib.request

# Ensure scripts directory is on sys.path for dev_config import
SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

from dev_config import (
    REMOTE_DOCKER_CONTAINER,
    REMOTE_HA_COMPOSE_DIR,
    REMOTE_HA_COMPOSE_PATH,
    REMOTE_SSH_SERVER,
)

FIRMWARE_REPO = "LinkerLabs/openhvac-firmware"


def mask_token(token: str) -> str:
    """Mask token showing only prefix and length for safe logging."""
    if len(token) <= 8:
        return "***"
    return f"{token[:8]}...{token[-4:]}"


def resolve_local_token(manual_token: str | None = None) -> str | None:
    """Resolve GitHub token from manual argument, environment, or Git Credential Manager."""
    if manual_token and manual_token.strip():
        return manual_token.strip()

    # 1. Environment variables
    for env_var in ("OPENHVAC_GITHUB_TOKEN", "GITHUB_TOKEN", "GH_TOKEN"):
        val = os.environ.get(env_var)
        if val and val.strip():
            print(f"[Token] Resolved token from environment variable ${env_var}")
            return val.strip()

    # 2. Local Git Credential Manager (GCM)
    try:
        proc = subprocess.Popen(
            ["git", "credential", "fill"],
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
        )
        stdout, _ = proc.communicate("protocol=https\nhost=github.com\n\n", timeout=5)
        for line in stdout.splitlines():
            if line.startswith("password="):
                token = line.split("=", 1)[1].strip()
                if token:
                    print("[Token] Successfully extracted token from local Git Credential Manager")
                    return token
    except Exception as err:
        print(f"[WARN] Could not query Git Credential Manager: {err}", file=sys.stderr)

    return None


def verify_github_token(token: str) -> bool:
    """Verify that the token can authenticate and access the private firmware repository."""
    url = f"https://api.github.com/repos/{FIRMWARE_REPO}"
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "HomeAssistant-LinkerLabs-OpenHVAC",
            "Authorization": f"Bearer {token}",
            "Accept": "application/vnd.github.v3+json",
        },
    )

    print(f"\n[Verify] Checking access to private repository '{FIRMWARE_REPO}'...")
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            data = json.loads(resp.read().decode())
            repo_name = data.get("full_name")
            private = data.get("private", False)
            rate_limit_remaining = resp.headers.get("x-ratelimit-remaining", "N/A")
            print(f"[Verify] Access confirmed: {repo_name} (private={private})")
            print(f"[Verify] GitHub API rate limit remaining: {rate_limit_remaining}")
            return True
    except urllib.error.HTTPError as err:
        if err.code == 404:
            print(
                f"[ERROR] Token does not have read permissions for '{FIRMWARE_REPO}' (received HTTP 404).",
                file=sys.stderr,
            )
        elif err.code == 401:
            print("[ERROR] Token is invalid or expired (received HTTP 401 Unauthorized).", file=sys.stderr)
        else:
            print(f"[ERROR] GitHub API error: {err}", file=sys.stderr)
        return False
    except Exception as err:
        print(f"[ERROR] Failed to reach GitHub API: {err}", file=sys.stderr)
        return False


def run_ssh(server: str, command: str, check: bool = True) -> subprocess.CompletedProcess[str]:
    """Execute a command on the remote server via SSH."""
    cmd = ["ssh", server, command]
    return subprocess.run(cmd, text=True, capture_output=True, check=check)


def update_remote_compose(server: str, compose_path: str, token: str) -> bool:
    """Read remote compose.yml, update/insert OPENHVAC_GITHUB_TOKEN, and write back."""
    print(f"\n[Deploy] Fetching current remote compose file ({compose_path})...")
    res = run_ssh(server, f"cat {compose_path}")
    if res.returncode != 0:
        print(f"[ERROR] Failed to read {compose_path}: {res.stderr}", file=sys.stderr)
        return False

    content = res.stdout

    # Pattern 1: OPENHVAC_GITHUB_TOKEN already exists in environment list
    if re.search(r"-\s*OPENHVAC_GITHUB_TOKEN=.*", content):
        new_content = re.sub(
            r"-\s*OPENHVAC_GITHUB_TOKEN=.*",
            f"- OPENHVAC_GITHUB_TOKEN={token}",
            content,
        )
    # Pattern 2: environment block exists, append to it
    elif re.search(r"environment:\s*\n", content):
        new_content = re.sub(
            r"(environment:\s*\n)",
            f"\\1      - OPENHVAC_GITHUB_TOKEN={token}\n",
            content,
            count=1,
        )
    # Pattern 3: No environment block, insert under homeassistant container definition
    elif "container_name: homeassistant" in content or "homeassistant:" in content:
        anchor = "container_name: homeassistant" if "container_name: homeassistant" in content else "homeassistant:"
        new_content = content.replace(
            anchor,
            f"{anchor}\n    environment:\n      - OPENHVAC_GITHUB_TOKEN={token}",
            1,
        )
    else:
        print("[ERROR] Could not find homeassistant service block in compose.yml", file=sys.stderr)
        return False

    print(f"[Deploy] Writing updated compose.yml with {mask_token(token)}...")
    write_cmd = ["ssh", server, f"cat > {compose_path}"]
    write_proc = subprocess.Popen(write_cmd, stdin=subprocess.PIPE, text=True)
    write_proc.communicate(new_content)
    if write_proc.returncode != 0:
        print("[ERROR] Failed to write updated compose.yml to remote host", file=sys.stderr)
        return False

    print("[Deploy] Remote compose.yml updated successfully.")
    return True


def restart_container_with_compose(server: str, compose_dir: str, container_name: str) -> bool:
    """Run docker compose up -d to recreate container with new environment variables."""
    print(f"\n[Compose] Recreating container via 'docker compose up -d' in {compose_dir}...")
    up_cmd = f"cd {compose_dir} && docker compose up -d"
    res = run_ssh(server, up_cmd)
    if res.returncode != 0:
        print(f"[ERROR] Failed to execute docker compose up: {res.stderr}", file=sys.stderr)
        return False

    print(res.stdout.strip())

    # Verify environment variable inside container
    print(f"[Verify] Verifying OPENHVAC_GITHUB_TOKEN inside container '{container_name}'...")
    check_cmd = f"docker exec {container_name} printenv | grep OPENHVAC_GITHUB_TOKEN || true"
    check_res = run_ssh(server, check_cmd)
    if "OPENHVAC_GITHUB_TOKEN" in check_res.stdout:
        print("[Verify] Container environment variable verified active!")
        return True
    else:
        print("[WARN] Variable not found in container environment. Please check docker logs.", file=sys.stderr)
        return False


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Deploy GitHub token to remote Home Assistant compose.yml"
    )
    parser.add_argument(
        "--token",
        help="GitHub Personal Access Token (defaults to auto-detecting from GCM or env)",
    )
    parser.add_argument(
        "--server",
        default=REMOTE_SSH_SERVER,
        help=f"Target SSH host (default: {REMOTE_SSH_SERVER})",
    )
    parser.add_argument(
        "--compose-path",
        default=REMOTE_HA_COMPOSE_PATH,
        help=f"Path to compose.yml on target host (default: {REMOTE_HA_COMPOSE_PATH})",
    )
    parser.add_argument(
        "--compose-dir",
        default=REMOTE_HA_COMPOSE_DIR,
        help=f"Directory containing compose.yml on target host (default: {REMOTE_HA_COMPOSE_DIR})",
    )
    parser.add_argument(
        "--verify-only",
        action="store_true",
        help="Verify token against GitHub API without deploying to server",
    )
    parser.add_argument(
        "--no-restart",
        action="store_true",
        help="Update compose.yml without running 'docker compose up -d'",
    )
    args = parser.parse_args()

    print("==========================================================")
    print(" LinkerLabs — GitHub Token Deployment & Verification     ")
    print(f" Target: {args.server}:{args.compose_path}")
    print("==========================================================")

    token = resolve_local_token(args.token)
    if not token:
        print(
            "\n[ERROR] No GitHub token could be found.\n"
            "Please provide one via:\n"
            "  1. --token ghp_...\n"
            "  2. set OPENHVAC_GITHUB_TOKEN=ghp_...\n"
            "  3. Configure GitHub in Git Credential Manager",
            file=sys.stderr,
        )
        return 1

    print(f"[Token] Active token: {mask_token(token)}")

    if not verify_github_token(token):
        return 1

    if args.verify_only:
        print("\n[OK] Token verified successfully. Exiting (--verify-only specified).")
        return 0

    if not update_remote_compose(args.server, args.compose_path, token):
        return 1

    if not args.no_restart:
        if not restart_container_with_compose(args.server, args.compose_dir, REMOTE_DOCKER_CONTAINER):
            return 1

    print("\n==========================================================")
    print(" [SUCCESS] GitHub Token successfully deployed and active!")
    print("==========================================================")
    return 0


if __name__ == "__main__":
    sys.exit(main())
