#!/usr/bin/env python3
"""
Deploy custom_components/linkerlabs to the remote Ubuntu Home Assistant server.
Includes automated Vite frontend compilation and fast container restart.

Usage:
    python scripts/deploy.py [--server USER@HOST] [--skip-build] [--no-logs] [--test-bypass] [--clean] [--check]

    --clean deletes the integration folder on the server first (after a backup tarball in the server's home), so files
    removed or renamed in the repository do not linger there. Only custom_components/linkerlabs is touched.

    --test-bypass builds AND verifies a bundle with the panel guards off (hardware tests);
    without it the bundle is verified to be the normal one.
"""

from __future__ import annotations

import argparse
import os
from pathlib import Path
import shutil
import subprocess
import sys

# Ensure scripts directory is on sys.path for dev_config import
SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

from dev_config import (
    REMOTE_CHOWN_UID_GID,
    REMOTE_DOCKER_CONTAINER,
    REMOTE_HA_CONFIG_PATH,
    REMOTE_SSH_SERVER,
    REPO_ROOT,
)


def clean_pycache(root_dir: Path) -> None:
    """Recursively remove __pycache__ directories and .pyc files."""
    for pycache in root_dir.rglob("__pycache__"):
        try:
            shutil.rmtree(pycache)
        except OSError:
            pass
    for pyc in root_dir.rglob("*.pyc"):
        try:
            pyc.unlink()
        except OSError:
            pass


def run_ssh(
    server: str,
    command: str,
    check: bool = True,
    timeout: float | None = 30.0,
) -> subprocess.CompletedProcess[str]:
    """Execute a command on the remote server via SSH non-interactively."""
    cmd = [
        "ssh",
        "-n",  # Prevent reading from stdin on Windows to avoid hanging
        "-o",
        "BatchMode=yes",
        "-o",
        "ConnectTimeout=10",
        server,
        command,
    ]
    return subprocess.run(
        cmd,
        text=True,
        check=check,
        stdin=subprocess.DEVNULL,
        timeout=timeout,
    )


BUNDLE = REPO_ROOT / "custom_components" / "linkerlabs" / "dist" / "openhvac-panel.js"
# Keep in sync with frontend/src/features/devices/testBypass.ts (TEST_BYPASS_MARKER).
BYPASS_MARKER = "OPENHVAC_TEST_BYPASS_ACTIVE"


def check_bundle_mode(test_bypass: bool) -> bool:
    """The bundle that is about to be shipped must match the requested mode, never a leftover from another build."""
    if not BUNDLE.is_file():
        print(f"[ERROR] Bundle not found: {BUNDLE}", file=sys.stderr)
        return False
    has_bypass = BYPASS_MARKER in BUNDLE.read_text(encoding="utf-8", errors="ignore")
    if test_bypass and not has_bypass:
        print("[ERROR] --test-bypass given but the bundle has no bypass (stale build?). Aborting.", file=sys.stderr)
        return False
    if not test_bypass and has_bypass:
        print("[ERROR] The bundle contains the TEST BYPASS but --test-bypass was not given. Rebuild without --skip-build.", file=sys.stderr)
        return False
    mode = "TEST BYPASS (panel guards OFF)" if test_bypass else "normal (guards on)"
    print(f"[Build] Bundle verified: {mode}")
    return True


def build_frontend(test_bypass: bool = False) -> bool:
    """Compile the Preact frontend card bundle using Vite."""
    frontend_dir = REPO_ROOT / "frontend"
    if not frontend_dir.exists():
        print("[WARN] frontend/ directory not found, skipping frontend build.")
        return True

    print(f"\n[Build] Compiling Preact frontend card bundle with Vite{' (TEST BYPASS)' if test_bypass else ''}...")
    npm_cmd = "npm.cmd" if sys.platform == "win32" else "npm"
    env = dict(os.environ)
    # Always explicit: a stray OPENHVAC_TEST_BYPASS in the shell must not leak into a normal deploy.
    env["OPENHVAC_TEST_BYPASS"] = "1" if test_bypass else "0"
    try:
        res = subprocess.run([npm_cmd, "run", "build"], cwd=frontend_dir, env=env, check=False)
        if res.returncode != 0:
            print("[ERROR] Frontend build failed!", file=sys.stderr)
            return False
        print("[Build] Frontend successfully built to custom_components/linkerlabs/dist/")
        return True
    except FileNotFoundError:
        print(f"[WARN] {npm_cmd} not found on PATH. Skipping build.", file=sys.stderr)
        return True


def run_tests(scenario_only: bool = True) -> bool:
    """Run pytest suite locally to prevent deploying broken code to the test rig."""
    test_scope = "fast scenario tests" if scenario_only else "full test suite"
    print(f"\n[Tests] Running pre-flight {test_scope}...")

    clean_env = {k: v for k, v in os.environ.items() if not k.startswith("PYTHON")}
    
    # Resolve the python executable with pytest installed
    py_cmd = sys.executable
    for candidate in [Path("C:/Python313/python.exe"), Path("C:/Python312/python.exe")]:
        if candidate.exists():
            py_cmd = str(candidate)
            break

    test_args = [py_cmd, "-m", "pytest", "-q"]
    if scenario_only:
        test_args.extend(["tests/test_scenario_presence.py", "tests/test_scenario_ota.py"])

    try:
        res = subprocess.run(test_args, cwd=REPO_ROOT, env=clean_env, check=False)
        if res.returncode != 0:
            print("\n[ERROR] Pre-flight tests failed! Aborting deployment to protect test rig.", file=sys.stderr)
            return False
        print("[Tests] All pre-flight tests passed successfully.")
        return True
    except FileNotFoundError:
        print("[WARN] Python/pytest runner not found. Skipping tests.", file=sys.stderr)
        return True


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Deploy LinkerLabs integration to remote Home Assistant"
    )
    parser.add_argument(
        "--server",
        default=REMOTE_SSH_SERVER,
        help=f"Target SSH host (default: {REMOTE_SSH_SERVER})",
    )
    parser.add_argument(
        "--remote-path",
        default=REMOTE_HA_CONFIG_PATH,
        help=f"Base Home Assistant configuration directory on remote server (default: {REMOTE_HA_CONFIG_PATH})",
    )
    parser.add_argument(
        "--skip-build",
        action="store_true",
        help="Skip compiling the Preact frontend card before deploying",
    )
    parser.add_argument(
        "--test-bypass",
        action="store_true",
        help="Hardware test build: the panel's own guards on install-from-file and revert are OFF "
        "(the board still refuses on its own). Never use for a release.",
    )
    parser.add_argument(
        "--clean",
        action="store_true",
        help="Delete the integration folder on the server before copying (a backup tarball is kept in its home), "
        "so stale files from older layouts are gone",
    )
    parser.add_argument(
        "--check",
        action="store_true",
        help="After the restart, run scripts/rig_check.py (waits up to 150 s for Home Assistant) and fail on a FAIL",
    )
    parser.add_argument(
        "--skip-tests",
        action="store_true",
        help="Skip running pre-flight tests before deploying",
    )
    parser.add_argument(
        "--full-tests",
        action="store_true",
        help="Run the entire test suite before deploying (default: fast scenario tests)",
    )
    parser.add_argument(
        "--no-logs",
        action="store_true",
        help="Skip log streaming after restarting Home Assistant",
    )
    args = parser.parse_args()

    local_source = REPO_ROOT / "custom_components" / "linkerlabs"

    if not local_source.exists():
        print(f"[ERROR] Source path does not exist: {local_source}", file=sys.stderr)
        return 1

    print("==========================================================")
    print(" LinkerLabs — Remote Deploy to Ubuntu Test Rig           ")
    print(f" Source: {local_source}")
    print(f" Target: {args.server}:{args.remote_path}/custom_components/linkerlabs")
    print("==========================================================")

    # 1. Compile frontend card
    if not args.skip_build:
        if not build_frontend(test_bypass=args.test_bypass):
            return 1
    if not check_bundle_mode(args.test_bypass):
        return 1

    # 2. Run pre-flight scenario tests
    if not args.skip_tests:
        if not run_tests(scenario_only=not args.full_tests):
            return 1

    # 2. Clean local bytecode
    print("\n[1/4] Cleaning local Python cache files...")
    clean_pycache(local_source)

    # 3. Ensure remote permissions & target directory exist
    print("[2/4] Ensuring remote directory permissions...")
    target_dir = f"{args.remote_path}/custom_components/linkerlabs"
    clean_cmd = ""
    if args.clean:
        # Back up first; `&&` so a failed backup stops the delete. The folder is recreated by the copy below.
        clean_cmd = (
            f"if [ -d {target_dir} ]; then "
            f"tar czf ~/linkerlabs_preclean_$(date +%Y%m%d_%H%M%S).tgz -C {args.remote_path}/custom_components linkerlabs "
            f"&& rm -rf {target_dir}; fi; "
        )
        print("[clean] Backing up and deleting the remote integration folder first")
    setup_cmd = (
        clean_cmd
        + f"docker exec {REMOTE_DOCKER_CONTAINER} chown -R {REMOTE_CHOWN_UID_GID} /config/custom_components 2>/dev/null || true; "
        f"rm -rf {args.remote_path}/custom_components/openhvac 2>/dev/null || true; "
        f"mkdir -p {args.remote_path}/custom_components/linkerlabs"
    )
    try:
        run_ssh(args.server, setup_cmd)
    except subprocess.CalledProcessError as e:
        print(f"[ERROR] Failed to prepare remote directory: {e}", file=sys.stderr)
        return 1

    # 4. SCP copy files to server
    print("[3/4] Transferring integration files via SCP...")
    scp_cmd = [
        "scp",
        "-o",
        "BatchMode=yes",
        "-o",
        "ConnectTimeout=10",
        "-r",
        str(local_source),
        f"{args.server}:{args.remote_path}/custom_components/",
    ]
    try:
        res = subprocess.run(
            scp_cmd,
            check=False,
            stdin=subprocess.DEVNULL,
            timeout=120.0,
        )
    except subprocess.TimeoutExpired:
        print("[ERROR] SCP transfer timed out after 120s!", file=sys.stderr)
        return 1

    if res.returncode != 0:
        print("[ERROR] SCP transfer failed!", file=sys.stderr)
        return 1

    # Clean any remote pycache safely (-prune avoids descending into deleted trees, timeout prevents hanging)
    run_ssh(
        args.server,
        f"find {args.remote_path}/custom_components/linkerlabs -type d -name '__pycache__' -prune -exec rm -rf {{}} + 2>/dev/null || true",
        check=False,
        timeout=10.0,
    )
    print("Files successfully transferred to server.")

    # 5. Restart Home Assistant (Fast stop with 2s timeout)
    print(f"\n[4/4] Fast-restarting Home Assistant container ({REMOTE_DOCKER_CONTAINER})...")
    try:
        run_ssh(
            args.server,
            f"docker stop -t 2 {REMOTE_DOCKER_CONTAINER} && docker start {REMOTE_DOCKER_CONTAINER}",
        )
    except subprocess.CalledProcessError as e:
        print(f"[ERROR] Failed to restart container: {e}", file=sys.stderr)
        return 1
    print("Home Assistant container restarted successfully.")

    # 5b. Look at the real Home Assistant (read only): loaded, no warnings, pairing, entities, files
    if args.check:
        print("\n[check] Waiting for Home Assistant, then running scripts/rig_check.py ...")
        res = subprocess.run(
            [sys.executable, str(SCRIPT_DIR / "rig_check.py"), "--server", args.server, "--remote-path", args.remote_path, "--wait", "150"],
            check=False,
        )
        if res.returncode != 0:
            print("[ERROR] The rig check failed (see above).", file=sys.stderr)
            return res.returncode

    # 6. Tail logs
    if not args.no_logs:
        print("\nStreaming live Home Assistant logs (Press Ctrl+C to exit)...")
        print("----------------------------------------------------------")
        try:
            subprocess.run(["ssh", "-t", args.server, f"docker logs -f --tail 40 {REMOTE_DOCKER_CONTAINER}"])
        except KeyboardInterrupt:
            print("\nLog streaming detached.")

    return 0


if __name__ == "__main__":
    sys.exit(main())
