"""`scripts/push_ota.py`: where the key comes from (the jig bench runs this script)."""

from __future__ import annotations

import importlib.util
from pathlib import Path
from typing import Any

import pytest

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "push_ota.py"


@pytest.fixture
def push_ota(monkeypatch: pytest.MonkeyPatch) -> Any:
    spec = importlib.util.spec_from_file_location("push_ota_under_test", SCRIPT)
    assert spec and spec.loader
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    monkeypatch.delenv(module.DEFAULT_KEY_ENV, raising=False)
    return module


def _run(push_ota: Any, monkeypatch: pytest.MonkeyPatch, tmp_path: Path, *extra: str) -> tuple[int, list[str | None]]:
    image = tmp_path / "fw.ota.bin"
    image.write_bytes(b"x")
    pushed: list[str | None] = []

    async def fake_push(host: str, path: Path, port: int, noise_psk: str | None) -> int:
        pushed.append(noise_psk)
        return 0

    monkeypatch.setattr(push_ota, "_push", fake_push)
    monkeypatch.setattr("sys.argv", ["push_ota.py", "192.0.2.1", str(image), *extra])
    return push_ota.main(), pushed


def test_without_a_key_the_push_is_plain(push_ota: Any, monkeypatch: pytest.MonkeyPatch, tmp_path: Path) -> None:
    assert _run(push_ota, monkeypatch, tmp_path) == (0, [None])


def test_the_key_comes_from_the_default_or_the_named_variable(
    push_ota: Any, monkeypatch: pytest.MonkeyPatch, tmp_path: Path
) -> None:
    monkeypatch.setenv(push_ota.DEFAULT_KEY_ENV, "default=")
    monkeypatch.setenv("OTHER_KEY", "other=")
    assert _run(push_ota, monkeypatch, tmp_path) == (0, ["default="])
    assert _run(push_ota, monkeypatch, tmp_path, "--key-env", "OTHER_KEY") == (0, ["other="])
    assert _run(push_ota, monkeypatch, tmp_path, "--plain") == (0, [None])


@pytest.mark.parametrize("value", [None, ""])
def test_a_named_variable_without_a_key_fails_with_exit_1_and_pushes_nothing(
    push_ota: Any, monkeypatch: pytest.MonkeyPatch, tmp_path: Path, capsys: pytest.CaptureFixture[str], value: str | None
) -> None:
    monkeypatch.delenv("OTHER_KEY", raising=False)
    if value is not None:
        monkeypatch.setenv("OTHER_KEY", value)
    assert _run(push_ota, monkeypatch, tmp_path, "--key-env", "OTHER_KEY") == (1, [])
    assert capsys.readouterr().err.startswith("FAILED: ")
