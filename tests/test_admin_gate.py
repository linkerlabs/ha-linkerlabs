"""Every WebSocket command and HTTP view that can change a node must be admin-only.

The panel is registered `require_admin=True`, but that only hides the sidebar entry: any
authenticated user can still call the WebSocket API, so each command must enforce it itself.
"""

from __future__ import annotations

import ast
from pathlib import Path

HANDLERS = Path(__file__).resolve().parents[1] / "custom_components" / "linkerlabs" / "websocket" / "handlers"


def _decorator_names(fn: ast.AsyncFunctionDef | ast.FunctionDef) -> list[str]:
    names = []
    for d in fn.decorator_list:
        target = d.func if isinstance(d, ast.Call) else d
        names.append(ast.unparse(target))
    return names


def test_every_websocket_command_requires_admin() -> None:
    checked = 0
    for path in sorted(HANDLERS.glob("*.py")):
        tree = ast.parse(path.read_text(encoding="utf-8"))
        for node in ast.walk(tree):
            if isinstance(node, (ast.AsyncFunctionDef, ast.FunctionDef)):
                names = _decorator_names(node)
                if "websocket_api.websocket_command" in names:
                    checked += 1
                    assert "websocket_api.require_admin" in names, f"{path.name}:{node.name} is not admin-only"
    assert checked >= 20  # guards against the scan silently matching nothing


def test_ota_upload_view_checks_admin_before_reading_the_body() -> None:
    """The view base class is a stub under test, so assert on the source: the admin check comes
    first in `post`, before any of the request body is read."""
    src = (HANDLERS.parents[1] / "http" / "ota_upload.py").read_text(encoding="utf-8")
    post = src[src.index("async def post") :]
    assert "is_admin" in post
    assert post.index("is_admin") < post.index("request.multipart") < post.index("async_stage_binary")
