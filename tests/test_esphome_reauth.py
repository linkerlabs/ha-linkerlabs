"""ESPHome's pending key prompt as an adapter state (`core/esphome_reauth.py`)."""

from __future__ import annotations

from types import SimpleNamespace
from typing import Any
from unittest.mock import MagicMock

import pytest

from custom_components.linkerlabs.core import esphome_reauth
from custom_components.linkerlabs.core.esphome_reauth import (
    async_watch_esphome_reauth,
    esphome_key_problem,
)
from custom_components.linkerlabs.core.node_health import (
    HealthInputs,
    HealthReasonCode,
    NodeHealth,
    resolve_health,
)

MAC = "aabbccddeeff"


def _hass(flows: list[dict[str, Any]]) -> MagicMock:
    hass = MagicMock()
    hass.config_entries.async_entries.return_value = [SimpleNamespace(unique_id="aa:bb:cc:dd:ee:ff", entry_id="esp", data={})]
    hass.config_entries.flow.async_progress_by_handler.side_effect = lambda *args, **kwargs: list(flows)
    return hass


@pytest.mark.parametrize(
    ("step", "expected"),
    [
        ("reauth_encryption_removed_confirm", HealthReasonCode.KEY_REMOVED),
        ("reauth_confirm", HealthReasonCode.KEY_NEEDED),
        ("authenticate", HealthReasonCode.KEY_PROMPT),
        (None, None),  # still finding out: ESPHome may repair the key by itself
    ],
)
def test_the_pending_step_says_what_happened(step: str | None, expected: HealthReasonCode | None) -> None:
    hass = _hass([{"step_id": step} if step else {}])
    assert esphome_key_problem(hass, MAC) == expected
    hass.config_entries.flow.async_progress_by_handler.assert_called_with(
        "esphome", match_context={"entry_id": "esp", "source": "reauth"}
    )


def test_no_prompt_and_no_esphome_entry() -> None:
    assert esphome_key_problem(_hass([]), MAC) is None
    assert esphome_key_problem(_hass([{"step_id": "reauth_confirm"}]), "112233445566") is None


def test_the_watcher_reports_only_changes(monkeypatch: pytest.MonkeyPatch) -> None:
    ticks: list[Any] = []
    monkeypatch.setattr(esphome_reauth, "async_track_time_interval", lambda hass, action, every: ticks.append(action))
    flows: list[dict[str, Any]] = []
    changes: list[int] = []
    async_watch_esphome_reauth(_hass(flows), MAC, lambda: changes.append(1))

    ticks[0](None)
    assert changes == []
    flows.append({"step_id": "reauth_confirm"})
    ticks[0](None)
    ticks[0](None)
    assert len(changes) == 1
    flows.clear()
    ticks[0](None)
    assert len(changes) == 2


def _inputs(**overrides: Any) -> HealthInputs:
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
    }
    return HealthInputs(**{**base, **overrides})


def test_a_key_prompt_explains_offline_but_does_not_hide_an_install() -> None:
    health, reasons = resolve_health(_inputs(key_problem=HealthReasonCode.KEY_REMOVED))
    assert health is NodeHealth.KEY_PROBLEM and reasons[0].code is HealthReasonCode.KEY_REMOVED
    installing, _ = resolve_health(
        _inputs(key_problem=HealthReasonCode.KEY_NEEDED, is_online=True, ota_in_progress=True, ota_state="flashing")
    )
    assert installing is NodeHealth.UPDATING
    assert resolve_health(_inputs())[0] is NodeHealth.OFFLINE
