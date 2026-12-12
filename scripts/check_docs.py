#!/usr/bin/env python3
"""Check that the documentation still matches the repository. Standard library only.

    python scripts/check_docs.py          # exit 1 when something is wrong

Checks, over every tracked Markdown file:
  1. Every relative link points at a file that exists and a `#heading` link at a heading that exists.
  2. Every repository path named in `backticks` exists (custom_components/, frontend/, scripts/, tests/, docs/ ...).
  3. No name the project has left behind (`STALE_NAMES`).
  4. Every file under docs/ can be reached from docs/README.md by following links (nothing is orphaned).
"""

from __future__ import annotations

import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCS_MAP = ROOT / "docs" / "README.md"

# Top-level folders whose paths in backticks are checked. Anything else in backticks is code, a command or a placeholder.
PATH_ROOTS = ("custom_components/", "frontend/", "scripts/", "tests/", "tests_ha/", "docs/", ".github/")

STALE_NAMES = {
    "ha-openhvac": "the repository is ha-linkerlabs",
    "RP2040_HVAC_Jig": "the jig repository is openhvac-factory-jig",
    "custom_components/openhvac": "the integration is custom_components/linkerlabs",
}

LINK = re.compile(r"\]\(([^)\s#]*)(?:#([^)\s]*))?\)")
HEADING = re.compile(r"^#{1,6} (.+?)\s*$", re.M)
TICKS = re.compile(r"`([^`\n]+)`")
# A path in backticks: stops at a space, a colon (file:line) or a parenthesis; `*` and `<...>` mean "a family of files".
PATH = re.compile(r"^([A-Za-z0-9_.\-/]+/[A-Za-z0-9_.\-/]*)$")


def read(path: Path) -> str:
    data = path.read_bytes()
    for enc in ("utf-8-sig", "utf-16"):
        try:
            return data.decode(enc)
        except UnicodeError:
            continue
    return data.decode("utf-8", "replace")


def tracked_markdown() -> list[Path]:
    # Tracked files plus new ones not yet added (so the check also works before a commit).
    out = subprocess.run(
        ["git", "ls-files", "--cached", "--others", "--exclude-standard", "*.md"],
        cwd=ROOT, capture_output=True, text=True, check=True,
    ).stdout
    skip = ("node_modules/", ".build/")
    return [ROOT / p for p in out.split() if not any(s in p for s in skip)]


def anchors(md: Path) -> set[str]:
    """The `#anchor` GitHub makes for each heading."""
    titles = (re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", h) for h in HEADING.findall(read(md)))
    return {re.sub(r"[^\w\- ]", "", t.lower()).replace(" ", "-") for t in titles}


def check_links(md: Path, text: str, problems: list[str]) -> set[Path]:
    reached: set[Path] = set()
    for target, anchor in LINK.findall(text):
        if re.match(r"(https?:|mailto:|data:|file:)", target):
            continue
        dest = (md.parent / target).resolve() if target else md.resolve()
        if not dest.exists():
            problems.append(f"{md.relative_to(ROOT)}: broken link -> {target}")
            continue
        reached.add(dest)
        if anchor and dest.suffix == ".md" and anchor not in anchors(dest):
            problems.append(f"{md.relative_to(ROOT)}: no such heading -> {target}#{anchor}")
    return reached


def check_paths(md: Path, text: str, problems: list[str]) -> None:
    for raw in TICKS.findall(text):
        token = raw.strip().split(" ")[0].split(":")[0].rstrip(".,;")
        if token.endswith("dev_config.local.json"):  # optional, git-ignored override
            continue
        if not token.startswith(PATH_ROOTS) or any(ch in token for ch in "*<>{}$"):
            continue
        if not PATH.match(token):
            continue
        if not (ROOT / token).exists():
            problems.append(f"{md.relative_to(ROOT)}: path does not exist -> {token}")


def check_stale(md: Path, text: str, problems: list[str]) -> None:
    if md.name == "check_docs.py":
        return
    for name, why in STALE_NAMES.items():
        if name in text:
            problems.append(f"{md.relative_to(ROOT)}: stale name '{name}' ({why})")


def check_reachable(graph: dict[Path, set[Path]], problems: list[str]) -> None:
    if not DOCS_MAP.exists():
        problems.append("docs/README.md (the map) does not exist")
        return
    seen: set[Path] = set()
    todo = [DOCS_MAP.resolve()]
    while todo:
        cur = todo.pop()
        if cur in seen:
            continue
        seen.add(cur)
        todo.extend(graph.get(cur, ()))
    for md in graph:
        rel = md.relative_to(ROOT).as_posix()
        if rel.startswith("docs/") and md not in seen:
            problems.append(f"{rel}: not reachable from docs/README.md")


def main() -> int:
    problems: list[str] = []
    graph: dict[Path, set[Path]] = {}
    for md in tracked_markdown():
        text = read(md)
        graph[md.resolve()] = check_links(md, text, problems)
        check_paths(md, text, problems)
        check_stale(md, text, problems)
    check_reachable({k: v for k, v in graph.items()}, problems)
    for line in problems:
        print(line)
    print(f"\n{len(graph)} Markdown files checked, {len(problems)} problem(s)")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
