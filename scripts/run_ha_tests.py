#!/usr/bin/env python3
"""
Run the real-Home-Assistant tests (tests_ha/) in Docker: Python 3.14 + pytest-homeassistant (Home Assistant's test package).

The tests in tests/ stub Home Assistant and cannot see an API change; these run against the real thing. Nothing is installed on
this machine except a Docker image. Standard library only.

Usage:
    python scripts/run_ha_tests.py [--ha stable|beta|VERSION] [--rebuild] [pytest arguments...]

`stable` (default) is the newest release on PyPI, `beta` the newest including pre-releases. Each version has its own image,
so a new release is picked up without `--rebuild`.
"""

from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
import urllib.request
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
IMAGE = "linkerlabs-ha-tests"
PYPI_URL = "https://pypi.org/pypi/pytest-homeassistant/json"
RELEASE = re.compile(r"(20\d\d)\.(\d+)\.(\d+)(?:b(\d+))?")


def resolve_version(wanted: str) -> str:
    """Turn `stable` / `beta` into a version number; anything else is taken as one."""
    if wanted not in ("stable", "beta"):
        return wanted
    with urllib.request.urlopen(PYPI_URL, timeout=30) as response:
        releases = json.load(response)["releases"]
    found = []
    for version, files in releases.items():
        match = RELEASE.fullmatch(version)
        if not match or not files or all(f.get("yanked") for f in files):
            continue
        year, month, patch, beta = match.groups()
        if beta is not None and wanted == "stable":
            continue
        # A final release sorts after its betas.
        found.append(((int(year), int(month), int(patch), beta is None, int(beta or 0)), version))
    return max(found)[1]


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--ha", default="stable", help="Home Assistant to test against: stable, beta or a version")
    parser.add_argument("--rebuild", action="store_true", help="rebuild the image without the cache")
    args, pytest_args = parser.parse_known_args()

    try:
        version = resolve_version(args.ha)
    except (OSError, ValueError) as err:
        print(f"Could not read the release list from PyPI ({err}); pass --ha VERSION.", file=sys.stderr)
        return 2
    image = f"{IMAGE}:{version}"
    print(f"Testing against Home Assistant {version}")

    # Always built: unchanged layers come from the cache, and a changed Dockerfile cannot leave a stale image behind.
    build = ["docker", "build", "-q", "-t", image, "--build-arg", f"HA_VERSION={version}", "-f", str(REPO / "tests_ha" / "Dockerfile"), str(REPO / "tests_ha")]
    if args.rebuild:
        build.insert(2, "--no-cache")
    if subprocess.run(build, check=False).returncode != 0:
        return 2
    cmd = [
        "docker", "run", "--rm", "-v", f"{REPO}:/repo", "-e", "PYTHONDONTWRITEBYTECODE=1", image,
        "python", "-m", "pytest", "tests_ha", "-p", "no:cacheprovider", "-p", "no:respx", "-q", *(pytest_args or []),
    ]
    return subprocess.run(cmd, check=False).returncode


if __name__ == "__main__":
    sys.exit(main())
