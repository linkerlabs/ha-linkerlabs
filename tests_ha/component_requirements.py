"""Print what the installed Home Assistant needs for the components our tests load (runs while the image is built)."""

from __future__ import annotations

import json
from pathlib import Path

import homeassistant

# Our manifest's `dependencies` and `after_dependencies`, plus the discovery components its `zeroconf` and `dhcp` keys use. `hassio` is nobody's dependency,
# but `esphome` imports it while an entry is being removed.
ROOTS = ("esphome", "lovelace", "frontend", "http", "panel_custom", "websocket_api", "zeroconf", "dhcp", "hassio")

components = Path(homeassistant.__file__).parent / "components"
todo, seen, requirements = list(ROOTS), set(), set()
while todo:
    name = todo.pop()
    if name in seen:
        continue
    seen.add(name)
    manifest = json.loads((components / name / "manifest.json").read_text(encoding="utf-8"))
    requirements.update(manifest.get("requirements", []))
    todo.extend(manifest.get("dependencies", []))

print("\n".join(sorted(requirements)))
