#!/usr/bin/env python3
"""
Wipe local Docker test rig state and restart container.
Usage:
    python scripts/reset_local_rig.py
"""

from __future__ import annotations

from pathlib import Path
import shutil
import subprocess
import sys

# Ensure scripts directory is on sys.path for dev_config import
SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

from dev_config import LOCAL_DOCKER_CONTAINER, LOCAL_TEST_CONFIG_PATH


def main() -> int:
    print(f"Stopping local Home Assistant dev container ({LOCAL_DOCKER_CONTAINER})...")
    subprocess.run(["docker", "stop", LOCAL_DOCKER_CONTAINER], check=False)

    storage = LOCAL_TEST_CONFIG_PATH / ".storage"
    if storage.exists():
        print(f"Purging {storage}...")
        shutil.rmtree(storage, ignore_errors=True)

    print(f"Restarting local Home Assistant dev container ({LOCAL_DOCKER_CONTAINER})...")
    subprocess.run(["docker", "start", LOCAL_DOCKER_CONTAINER], check=False)
    print("Clean-slate test rig ready at http://localhost:8123")
    return 0


if __name__ == "__main__":
    sys.exit(main())
