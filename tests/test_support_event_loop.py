"""The support bundle never blocks Home Assistant's event loop (AGENTS.md 2.1).

A real HA run logged "Detected blocking call to read_text/open/listdir inside the event loop" for the versions part
(manifest file, `platform.platform()`, installed-package metadata). Anything that does file or process I/O must run through
`hass.async_add_executor_job`; here the executor is a fake that says whether a function is running inside it.
"""

from __future__ import annotations

from pathlib import Path
from types import SimpleNamespace
from typing import Any
from unittest.mock import MagicMock

import pytest

from custom_components.linkerlabs.support import sources as sources_mod


class _Loop:
    """Records what runs in the executor and whether blocking helpers ran inside or outside of it."""

    def __init__(self) -> None:
        self.in_executor = False
        self.ran_in_executor: list[str] = []
        self.blocking_calls_outside: list[str] = []

    async def run(self, func: Any, *args: Any) -> Any:
        self.in_executor = True
        try:
            self.ran_in_executor.append(getattr(func, "__name__", repr(func)))
            return func(*args)
        finally:
            self.in_executor = False

    def guard(self, name: str, result: Any) -> Any:
        def call(*_a: Any, **_k: Any) -> Any:
            if not self.in_executor:
                self.blocking_calls_outside.append(name)
            return result

        return call


@pytest.mark.asyncio
async def test_the_blocking_parts_of_the_bundle_run_in_the_executor(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    loop = _Loop()
    hass = MagicMock()
    hass.async_add_executor_job = loop.run
    hass.config.path = lambda name: str(tmp_path / name)

    node = SimpleNamespace(
        entry=SimpleNamespace(entry_id="e1", version=1, domain="linkerlabs", data={}, options={}),
        entry_id="e1",
        clean_mac="a0a3b3974b30",
        mac="a0:a3:b3:97:4b:30",
        host="192.168.3.150",
        effective_telemetry={},
        last_telemetry_snapshot={},
        inventory=SimpleNamespace(to_dict=lambda: {}),
        failures=SimpleNamespace(as_dict=lambda: {}),
        activity=SimpleNamespace(entries=lambda: []),
        to_dict=lambda: {},
    )
    hub = SimpleNamespace(nodes={"e1": node}, activity=SimpleNamespace(entries=lambda: []))

    # The three things the real log complained about, as well as the log file itself.
    monkeypatch.setattr(sources_mod, "versions_part", loop.guard("versions_part", {"integration": "1.0.0"}))
    monkeypatch.setattr(sources_mod, "read_log_excerpt", loop.guard("read_log_excerpt", "log"))

    gathered = await sources_mod.build_sources(hass, hub).gather(node)

    assert loop.blocking_calls_outside == []
    assert "read_versions" in loop.ran_in_executor and len(loop.ran_in_executor) == 2  # the versions and the log file
    assert gathered.versions == {"integration": "1.0.0"} and gathered.texts["ha_log.txt"] == "log"


@pytest.mark.asyncio
async def test_the_bundle_sources_hide_the_key_of_the_adapters_esphome_entry(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    loop = _Loop()
    hass = MagicMock()
    hass.async_add_executor_job = loop.run
    hass.config.path = lambda name: str(tmp_path / name)
    esphome = SimpleNamespace(unique_id="A0:A3:B3:97:4B:30", data={"noise_psk": "a-made-up-key="})
    hass.config_entries.async_entries = lambda domain: [esphome]
    node = SimpleNamespace(
        entry=SimpleNamespace(data={}, options={}), clean_mac="a0a3b3974b30", mac="a0:a3:b3:97:4b:30", host="192.168.3.150",
        effective_telemetry={}, last_telemetry_snapshot={}, to_dict=lambda: {}
    )
    monkeypatch.setattr(sources_mod, "versions_part", lambda *_: {})
    monkeypatch.setattr(sources_mod, "read_log_excerpt", lambda *_: "log")

    gathered = await sources_mod.build_sources(hass, SimpleNamespace(nodes={})).gather(node)

    assert "a-made-up-key=" in gathered.secrets
