#!/usr/bin/env python3
"""
Run the real-Home-Assistant tests (tests_ha/) in Docker: Python 3.14 + pytest-homeassistant-custom-component.

The tests in tests/ stub Home Assistant and cannot see an API change; these run against the real thing. Nothing is installed on
this machine except a Docker image. Standard library only.

Usage:
    python scripts/run_ha_tests.py [--rebuild] [pytest arguments...]
"""

from __future__ import annotations

import argparse
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
IMAGE = "linkerlabs-ha-tests"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--rebuild", action="store_true", help="rebuild the image (new pytest-homeassistant-custom-component)")
    args, pytest_args = parser.parse_known_args()

    have = subprocess.run(["docker", "image", "inspect", IMAGE], capture_output=True, check=False).returncode == 0
    if args.rebuild or not have:
        build = ["docker", "build", "-t", IMAGE, "-f", str(REPO / "tests_ha" / "Dockerfile"), str(REPO / "tests_ha")]
        if args.rebuild:
            build.insert(2, "--no-cache")
        if subprocess.run(build, check=False).returncode != 0:
            return 2
    cmd = [
        "docker", "run", "--rm", "-v", f"{REPO}:/repo", "-e", "PYTHONDONTWRITEBYTECODE=1", IMAGE,
        "python", "-m", "pytest", "tests_ha", "-p", "no:cacheprovider", "-q", *(pytest_args or []),
    ]
    return subprocess.run(cmd, check=False).returncode


if __name__ == "__main__":
    sys.exit(main())
