"""The securing phase after ESPHome stores a new key (`core/key_securing.py`)."""

from __future__ import annotations

from typing import Any
from unittest.mock import MagicMock

import pytest

from custom_components.linkerlabs.core import key_securing
from custom_components.linkerlabs.core.key_securing import SETTLE_SEC, TIMEOUT_SEC, KeySecuring
from custom_components.linkerlabs.core.node_health import (
    HealthInputs,
    HealthReasonCode,
    NodeHealth,
    resolve_health,
)


class Rig:
    def __init__(self, monkeypatch: pytest.MonkeyPatch, online: bool = True) -> None:
        self.online = online
        self.now = 100.0
        self.published: list[bool] = []
        self.timers = 0
        monkeypatch.setattr(key_securing, "async_track_time_interval", self._track)
        self.phase = KeySecuring(
            MagicMock(), lambda: self.online, lambda: self.published.append(self.phase.active), lambda: self.now
        )

    def _track(self, hass: Any, action: Any, every: Any) -> Any:
        self.timers += 1

        def unsubscribe() -> None:
            self.timers -= 1

        return unsubscribe

    def after(self, seconds: float, online: bool) -> bool:
        self.now += seconds
        self.online = online
        self.phase.look()
        return self.phase.active


def test_ends_when_the_adapter_comes_back(monkeypatch: pytest.MonkeyPatch) -> None:
    rig = Rig(monkeypatch)
    rig.phase.key_changed(True)
    assert rig.after(1, online=True), "still the old connection"
    assert rig.after(1, online=False)
    assert not rig.after(2, online=True)
    assert rig.published == [True, False] and rig.timers == 0


def test_ends_after_settling_when_the_reconnect_was_never_seen(monkeypatch: pytest.MonkeyPatch) -> None:
    rig = Rig(monkeypatch)
    rig.phase.key_changed(True)
    assert rig.after(SETTLE_SEC - 1, online=True)
    assert not rig.after(1, online=True)


def test_never_hangs_on_an_adapter_that_stays_away(monkeypatch: pytest.MonkeyPatch) -> None:
    rig = Rig(monkeypatch, online=False)
    rig.phase.key_changed(True)
    assert rig.after(TIMEOUT_SEC - 1, online=False)
    assert not rig.after(1, online=False)


def test_a_second_key_starts_over_and_a_removed_key_ends_it(monkeypatch: pytest.MonkeyPatch) -> None:
    rig = Rig(monkeypatch, online=False)
    rig.phase.key_changed(True)
    rig.after(TIMEOUT_SEC - 1, online=False)
    rig.phase.key_changed(True)
    assert rig.after(TIMEOUT_SEC - 1, online=False) and rig.timers == 1
    rig.phase.key_changed(False)
    assert not rig.phase.active and rig.timers == 0


def test_health_prefers_a_pending_prompt_and_a_running_install() -> None:
    base: dict[str, Any] = {
        "is_online": False,
        "ota_in_progress": False,
        "ota_state": "idle",
        "action_in_progress": False,
        "brand": "hisense",
        "has_rollback_alert": False,
        "rollback_alert": {},
        "telemetry": {},
        "update_available": False,
        "securing": True,
    }
    assert resolve_health(HealthInputs(**base))[0] is NodeHealth.SECURING
    prompt = HealthInputs(**base, key_problem=HealthReasonCode.KEY_NEEDED)
    assert resolve_health(prompt)[0] is NodeHealth.KEY_PROBLEM
    installing = HealthInputs(**{**base, "is_online": True, "ota_in_progress": True, "ota_state": "flashing"})
    assert resolve_health(installing)[0] is NodeHealth.UPDATING
