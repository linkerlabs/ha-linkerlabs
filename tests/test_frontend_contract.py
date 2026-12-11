"""The panel's WebSocket calls must match the backend command schemas (static check, no Home Assistant).

Home Assistant rejects a message with a key its schema does not list (`invalid_format ... not a valid
option at 'node_id'`) before the handler ever runs, and TypeScript cannot see the Python schema. So both
sides are read from source: the schemas from the handlers' `@websocket_command({...})` decorators, the
calls from the object literals that carry a `type: "linkerlabs/..."`.
"""

from __future__ import annotations

import ast
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HANDLERS = ROOT / "custom_components" / "linkerlabs" / "websocket" / "handlers"
FRONTEND = ROOT / "frontend" / "src"
DOMAIN = "linkerlabs"

# The panel's dev testbed fakes the backend; it is not a client of the real one.
EXCLUDED_FRONTEND = {"dev.tsx"}


# --------------------------------------------------------------------------- backend schemas


def _command_types() -> dict[str, str]:
    """`WS_TYPE_X = f"{DOMAIN}/fleet/x"` -> {"WS_TYPE_X": "linkerlabs/fleet/x"}."""
    src = (HANDLERS / "common.py").read_text(encoding="utf-8")
    return {
        name: f"{DOMAIN}/{path}"
        for name, path in re.findall(r'^(WS_TYPE_\w+) = f"\{DOMAIN\}/([\w/]+)"', src, re.MULTILINE)
    }


def _key_of(node: ast.expr) -> tuple[str, bool] | None:
    """`vol.Required("x")` -> ("x", True); `vol.Optional/Exclusive("x")` -> ("x", False)."""
    if (
        isinstance(node, ast.Call)
        and isinstance(node.func, ast.Attribute)
        and node.func.attr in {"Required", "Optional", "Exclusive"}
        and node.args
        and isinstance(node.args[0], ast.Constant)
        and isinstance(node.args[0].value, str)
    ):
        return node.args[0].value, node.func.attr == "Required"
    return None


def backend_schemas() -> dict[str, dict[str, bool]]:
    """command type -> {key: required}."""
    types = _command_types()
    schemas: dict[str, dict[str, bool]] = {}
    for path in sorted(HANDLERS.glob("*.py")):
        for fn in ast.walk(ast.parse(path.read_text(encoding="utf-8"))):
            if not isinstance(fn, (ast.AsyncFunctionDef, ast.FunctionDef)):
                continue
            for dec in fn.decorator_list:
                if not (
                    isinstance(dec, ast.Call)
                    and ast.unparse(dec.func) == "websocket_api.websocket_command"
                    and dec.args
                    and isinstance(dec.args[0], ast.Dict)
                ):
                    continue
                keys: dict[str, bool] = {}
                command = None
                for key_node, value in zip(dec.args[0].keys, dec.args[0].values, strict=True):
                    key = _key_of(key_node) if key_node else None
                    if key is None:
                        continue
                    if key[0] == "type":
                        assert isinstance(value, ast.Name) and value.id in types, f"{path.name}:{fn.name}"
                        command = types[value.id]
                    else:
                        keys[key[0]] = key[1]
                assert command, f"{path.name}:{fn.name} has no command type"
                schemas[command] = keys
    return schemas


# --------------------------------------------------------------------------- frontend calls


def _block_end(src: str, start: int) -> int:
    """Index just past the `}` matching the `{` at `start`, skipping strings and nested brackets."""
    depth, i, quote = 0, start, None
    while i < len(src):
        ch = src[i]
        if quote:
            if ch == "\\":
                i += 1
            elif ch == quote:
                quote = None
        elif ch in "\"'`":
            quote = ch
        elif ch in "{([":
            depth += 1
        elif ch in "})]":
            depth -= 1
            if depth == 0:
                return i + 1
        i += 1
    raise AssertionError("unbalanced braces")


def _top_level_keys(block: str) -> tuple[set[str], bool]:
    """Property names at the top level of an object literal, and whether it spreads another object."""
    body = block[1:-1]
    keys: set[str] = set()
    spread = False
    depth, quote, start = 0, None, 0
    parts: list[str] = []
    for i, ch in enumerate(body):
        if quote:
            if ch == quote and body[i - 1] != "\\":
                quote = None
        elif ch in "\"'`":
            quote = ch
        elif ch in "{([":
            depth += 1
        elif ch in "})]":
            depth -= 1
        elif ch == "," and depth == 0:
            parts.append(body[start:i])
            start = i + 1
    parts.append(body[start:])
    for part in parts:
        part = part.strip()
        if part.startswith("..."):
            spread = True
        elif m := re.match(r"(\w+)\s*(?::|$)", part):
            keys.add(m.group(1))
    return keys, spread


def frontend_calls() -> list[tuple[str, str, set[str], bool]]:
    """(file, command type, keys sent, dynamic) for every object literal carrying a linkerlabs command."""
    calls = []
    pattern = re.compile(r'\btype:\s*"(linkerlabs/[\w/]+)"')
    for path in sorted(FRONTEND.rglob("*.ts*")):
        if path.name in EXCLUDED_FRONTEND or "__tests__" in path.parts:
            continue
        src = path.read_text(encoding="utf-8")
        for m in pattern.finditer(src):
            open_at = src.rfind("{", 0, m.start())
            block = src[open_at : _block_end(src, open_at)]
            keys, dynamic = _top_level_keys(block)
            # `const msg = { type }; if (x) msg.entry_id = ...;`: keys assigned right after the literal
            after = src[open_at + len(block) : open_at + len(block) + 400]
            assigned = set(re.findall(r"\bmsg\.(\w+)\s*=", after.split("\n\n")[0]))
            keys |= assigned
            calls.append((path.relative_to(FRONTEND).as_posix(), m.group(1), keys - {"type"}, dynamic or bool(assigned)))
    return calls


# --------------------------------------------------------------------------- the checks


def test_scan_finds_both_sides() -> None:
    assert len(backend_schemas()) >= 25
    assert len(frontend_calls()) >= 20  # guards against the scan silently matching nothing


def test_every_panel_command_exists_on_the_backend() -> None:
    schemas = backend_schemas()
    unknown = [f"{f}: {t}" for f, t, _, _ in frontend_calls() if t not in schemas]
    assert not unknown, f"panel calls commands the backend does not register: {unknown}"


def test_panel_sends_only_keys_the_schema_allows() -> None:
    schemas = backend_schemas()
    wrong = [
        f"{f}: {t} sends {sorted(extra)}"
        for f, t, keys, _ in frontend_calls()
        if t in schemas and (extra := keys - set(schemas[t]))
    ]
    assert not wrong, f"Home Assistant rejects unknown keys (invalid_format): {wrong}"


def test_panel_sends_every_required_key() -> None:
    schemas = backend_schemas()
    missing = [
        f"{f}: {t} lacks {sorted(lacking)}"
        for f, t, keys, dynamic in frontend_calls()
        if t in schemas and not dynamic
        if (lacking := {k for k, required in schemas[t].items() if required} - keys)
    ]
    assert not missing, f"required keys missing from the panel call: {missing}"


# --------------------------------------------------------------------------- enums: Python StrEnum == TypeScript union


def _ts_union(name: str) -> set[str]:
    """Members of `export type Name = "a" | "b";` in the frontend contract types."""
    src = (FRONTEND / "features" / "fleet" / "types.ts").read_text(encoding="utf-8")
    match = re.search(rf"export type {name}\s*=\s*((?:\|?\s*\"[^\"]+\"\s*)+);", src)
    assert match, f"{name} is not declared as a string union in features/fleet/types.ts"
    return set(re.findall(r'"([^"]+)"', match.group(1)))


def _wire_enums() -> dict[str, type]:
    from custom_components.linkerlabs.core.activity import ActivitySource
    from custom_components.linkerlabs.core.adoption import AdoptOutcome
    from custom_components.linkerlabs.core.models import CandidateStage
    from custom_components.linkerlabs.core.node_actions import ActionState
    from custom_components.linkerlabs.core.node_health import (
        HealthReasonCode,
        NodeHealth,
        TrackState,
    )
    from custom_components.linkerlabs.core.node_history import FirmwareChangeKind, PrevSlotStatus
    from custom_components.linkerlabs.core.node_ota import OtaState
    from custom_components.linkerlabs.core.node_recipe import RecipeState
    from custom_components.linkerlabs.core.node_setup import SetupPhase
    from custom_components.linkerlabs.core.node_trial import FlashStatus
    from custom_components.linkerlabs.core.restart_history import RestartCause
    from custom_components.linkerlabs.failures import FailureCode, ProcessKind
    from custom_components.linkerlabs.net.diag_link import DiagErrorCode
    from custom_components.linkerlabs.support.collector import SupportPhase

    return {
        "ActionState": ActionState,
        "ActivitySource": ActivitySource,
        "AdoptOutcome": AdoptOutcome,
        "CandidateStage": CandidateStage,
        "DiagErrorCode": DiagErrorCode,
        "FailureCode": FailureCode,
        "FirmwareChangeKind": FirmwareChangeKind,
        "FlashStatus": FlashStatus,
        "HealthReasonCode": HealthReasonCode,
        "NodeHealth": NodeHealth,
        "RestartCause": RestartCause,
        "OtaState": OtaState,
        "PrevSlotStatus": PrevSlotStatus,
        "ProcessKind": ProcessKind,
        "RecipeState": RecipeState,
        "SetupPhase": SetupPhase,
        "SupportPhase": SupportPhase,
        "TrackState": TrackState,
    }


def test_wire_enums_match_the_typescript_unions() -> None:
    """A state the backend can send must exist in the panel's types, and the other way round (AGENTS.md 2.6)."""
    drift = {
        name: {"backend_only": sorted(py - ts), "frontend_only": sorted(ts - py)}
        for name, enum in _wire_enums().items()
        if (py := {m.value for m in enum}) != (ts := _ts_union(name))
    }
    assert not drift, f"Python enum and TypeScript union differ: {drift}"
