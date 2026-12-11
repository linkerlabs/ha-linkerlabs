#!/usr/bin/env python3
"""Turn the CI coverage results into README badges. Standard library only; no third-party badge service.

Reads `coverage-python.json` (`coverage json`) and `frontend/coverage/coverage-summary.json` (Vitest, reporter `json-summary`).
Prints the measured percentages and the two badge lines. With `--write` it rewrites the badge lines of README.md between the
`<!-- coverage:start -->` and `<!-- coverage:end -->` markers, so the badge is a static image of a measured number: commit the
result yourself after a CI run.

Usage:
    python scripts/coverage_badge.py [--python PATH] [--frontend PATH] [--write]
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
START, END = "<!-- coverage:start -->", "<!-- coverage:end -->"


def python_percent(path: Path) -> float | None:
    if not path.is_file():
        return None
    return float(json.loads(path.read_text(encoding="utf-8"))["totals"]["percent_covered"])


def frontend_percent(path: Path) -> float | None:
    if not path.is_file():
        return None
    return float(json.loads(path.read_text(encoding="utf-8"))["total"]["lines"]["pct"])


def colour(pct: float) -> str:
    return "brightgreen" if pct >= 90 else "green" if pct >= 80 else "yellowgreen" if pct >= 70 else "yellow" if pct >= 60 else "orange"


def badge(label: str, pct: float | None) -> str:
    value, col = ("not%20measured", "lightgrey") if pct is None else (f"{pct:.0f}%25", colour(pct))
    return f"![{label} coverage](https://img.shields.io/badge/{label.lower()}%20coverage-{value}-{col})"


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--python", type=Path, default=ROOT / "coverage-python.json")
    ap.add_argument("--frontend", type=Path, default=ROOT / "frontend" / "coverage" / "coverage-summary.json")
    ap.add_argument("--write", action="store_true", help="rewrite the badge lines in README.md")
    args = ap.parse_args()

    py, fe = python_percent(args.python), frontend_percent(args.frontend)
    print(f"Python coverage:   {'not measured' if py is None else f'{py:.1f}%'}")
    print(f"Frontend coverage: {'not measured' if fe is None else f'{fe:.1f}%'}")
    block = f"{badge('Python', py)}\n{badge('Frontend', fe)}"
    print("\n" + block)
    if not args.write:
        return 0
    readme = ROOT / "README.md"
    text = readme.read_text(encoding="utf-8")
    new, n = re.subn(re.escape(START) + r".*?" + re.escape(END), f"{START}\n{block}\n{END}", text, flags=re.S)
    if n != 1:
        print(f"README.md needs exactly one {START} ... {END} block", file=sys.stderr)
        return 1
    readme.write_text(new, encoding="utf-8", newline="\n")
    print("README.md updated")
    return 0


if __name__ == "__main__":
    sys.exit(main())
