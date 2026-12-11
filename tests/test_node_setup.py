"""Setup engine (SetupPhase FSM): complete (by request or from the board's state) / reset, confirmed by the board's `setup_state_changed`."""

from __future__ import annotations

import asyncio
from types import SimpleNamespace
from typing import Any
from unittest.mock import AsyncMock, MagicMock, patch

import pytest

from custom_components.linkerlabs.core import node_setup as node_setup_mod
from custom_components.linkerlabs.core.activity import ActivityLog
from custom_components.linkerlabs.core.node_setup import (
    NodeSetupEngine,
    ResetScope,
    SetupError,
    SetupPhase,
)
from custom_components.linkerlabs.core.setup_state import SetupSource, SetupState, SetupStateChange
from custom_components.linkerlabs.failures import FailureCode, ProcessFailures, ProcessKind


def _make(state: str | None = "virgin", **boot_state: Any) -> tuple[NodeSetupEngine, Any, Any, list[Any]]:
    tasks: list[Any] = []
    hass = MagicMock()
    hass.async_create_task = lambda coro, name=None: tasks.append(asyncio.ensure_future(coro)) or tasks[-1]
    telemetry: dict[str, Any] = {"setup_state": state, "boot_id": "b1", **boot_state} if state else {}
    handled: list[str] = []
    node = SimpleNamespace(
        advanced_telemetry=telemetry,
        trial_active=False,
        ota_in_progress=False,
        action_in_progress=False,
        recipe=SimpleNamespace(in_progress=False),
        failures=ProcessFailures("test"),
        activity=ActivityLog("test"),
        is_online=True,
        publish_state=lambda: None,
        restarts=SimpleNamespace(expect=lambda cause: None, forget=lambda: None, start=lambda state: None),
        boot=SimpleNamespace(
            setup_handled_boot=None,
            mark_setup_handled=lambda boot_id: handled.append(boot_id),
        ),
        telemetry=SimpleNamespace(rpc=SimpleNamespace(resolve_esphome_service_name=lambda s: f"openhvac_{s}")),
    )
    node.evaluate_is_online = lambda: node.is_online
    node.handled = handled
    return NodeSetupEngine(hass, node), hass, node, tasks


def _board_answers(engine: NodeSetupEngine, node: Any, **answer: Any) -> AsyncMock:
    """The board acknowledges the service call with `setup_state_changed` (as the event handler would apply it)."""
    change = SetupStateChange(
        **{"state": SetupState.CONFIGURED, "source": SetupSource.COMPLETE, "changed": True, "persisted": True, **answer}
    )

    async def _call(*_a: Any, **_k: Any) -> None:
        node.advanced_telemetry["setup_state"] = change.state.value
        engine.on_change(change)

    return AsyncMock(side_effect=_call)


async def _settle(tasks: list[Any]) -> None:
    await asyncio.gather(*tasks)


def test_onboarding_follows_the_boards_bit_only() -> None:
    assert _make("virgin")[0].needs_onboarding is True
    assert _make("configured")[0].needs_onboarding is False
    unknown = _make(None)[0]
    assert unknown.needs_onboarding is False and unknown.as_dict()["supported"] is False


@pytest.mark.asyncio
async def test_complete_calls_the_service_and_ends_idle_when_the_board_confirms() -> None:
    engine, hass, node, tasks = _make("virgin")
    hass.services.async_call = _board_answers(engine, node)
    engine.start_complete()
    assert engine.phase is SetupPhase.COMPLETING and engine.busy
    await _settle(tasks)
    assert hass.services.async_call.await_args.args == ("esphome", "openhvac_complete_setup", {})
    assert engine.phase is SetupPhase.IDLE and engine.needs_onboarding is False


@pytest.mark.asyncio
async def test_a_failed_write_leaves_the_board_virgin_and_offers_a_retry() -> None:
    engine, hass, node, tasks = _make("virgin")
    hass.services.async_call = _board_answers(engine, node, state=SetupState.VIRGIN, changed=False, persisted=False)
    engine.start_complete()
    await _settle(tasks)
    assert engine.phase is SetupPhase.FAILED and engine.needs_onboarding is True
    assert node.failures.get(ProcessKind.SETUP).code is FailureCode.BOARD_REJECTED
    engine.start_complete()  # the retry is accepted
    assert engine.phase is SetupPhase.COMPLETING
    await _settle(tasks)


@pytest.mark.asyncio
async def test_a_refused_request_sends_nothing_and_times_out() -> None:
    engine, hass, node, tasks = _make("virgin")
    hass.services.async_call = AsyncMock()
    with patch.object(node_setup_mod, "SETUP_CONFIRM_TIMEOUT_SEC", 0.01):
        engine.start_complete()
        await _settle(tasks)
    assert engine.phase is SetupPhase.FAILED
    assert node.failures.get(ProcessKind.SETUP).code is FailureCode.TIMEOUT


def _due(**over: Any) -> dict[str, Any]:
    return {"last_change": "brand_switch", **over}


@pytest.mark.asyncio
async def test_a_virgin_board_on_a_committed_brand_switch_is_completed_from_its_own_state() -> None:
    engine, hass, node, tasks = _make("virgin", **_due())
    hass.services.async_call = _board_answers(engine, node)
    engine.evaluate()
    assert engine.phase is SetupPhase.COMPLETING and node.handled == ["b1"]
    await _settle(tasks)
    hass.services.async_call.assert_awaited_once()
    assert engine.phase is SetupPhase.IDLE and engine.state is SetupState.CONFIGURED


@pytest.mark.asyncio
async def test_nothing_is_completed_on_probation_after_a_rollback_or_without_a_brand_switch() -> None:
    for state, over, trial in (
        ("virgin", _due(), True),  # the new image is still on probation
        ("virgin", _due(last_change="rollback"), False),  # the new image did not commit
        ("virgin", _due(last_change="none"), False),  # no brand switch: the wizard finishes it
        ("configured", _due(), False),  # already done
        (None, {}, False),  # the board has not stated a setup state
    ):
        engine, hass, node, tasks = _make(state, **over)
        node.trial_active = trial
        hass.services.async_call = AsyncMock()
        engine.evaluate()
        assert not tasks and engine.phase is SetupPhase.IDLE, (state, over, trial)


@pytest.mark.asyncio
async def test_a_boot_that_was_handled_is_not_completed_again_after_a_reset_or_a_restart() -> None:
    engine, hass, node, tasks = _make("virgin", **_due())
    node.boot.setup_handled_boot = "b1"  # persisted: a reset on this boot, or HA restarted after the completion
    engine.evaluate()
    assert not tasks and engine.phase is SetupPhase.IDLE
    node.advanced_telemetry["boot_id"] = "b2"  # a later boot with its own brand switch is evaluated again
    hass.services.async_call = _board_answers(engine, node)
    engine.evaluate()
    await _settle(tasks)
    assert engine.phase is SetupPhase.IDLE and node.handled == ["b2"]


@pytest.mark.asyncio
async def test_a_failed_automatic_attempt_is_not_repeated_on_every_reconnect() -> None:
    engine, hass, node, tasks = _make("virgin", **_due())
    hass.services.async_call = AsyncMock()
    with patch.object(node_setup_mod, "SETUP_CONFIRM_TIMEOUT_SEC", 0.01):
        engine.evaluate()
        await _settle(tasks)
    assert engine.phase is SetupPhase.FAILED
    engine.evaluate()
    assert len(tasks) == 1  # the user retries, HA does not


def test_a_seal_or_boot_without_anything_due_does_nothing() -> None:
    engine, _, _, tasks = _make("virgin")
    engine.evaluate()
    assert not tasks and engine.phase is SetupPhase.IDLE


def test_requests_are_rejected_while_busy_offline_on_probation_or_without_a_setup_state() -> None:
    engine, _, node, _ = _make("virgin")
    node.trial_active = True
    with pytest.raises(SetupError, match="confirmed"):
        engine.start_complete()
    node.trial_active = False
    node.is_online = False
    with pytest.raises(SetupError, match="offline"):
        engine.start_reset(ResetScope.SETUP)
    node.is_online = True
    node.ota_in_progress = True
    with pytest.raises(SetupError, match="busy"):
        engine.start_reset(ResetScope.SETUP)
    node.ota_in_progress = False
    with pytest.raises(SetupError, match="does not report"):
        _make(None)[0].start_complete()


@pytest.mark.asyncio
async def test_a_second_request_is_rejected_at_once() -> None:
    engine, hass, node, tasks = _make("virgin")
    hass.services.async_call = _board_answers(engine, node)
    engine.start_complete()
    with pytest.raises(SetupError, match="busy"):
        engine.start_complete()
    await _settle(tasks)


@pytest.mark.asyncio
async def test_setup_reset_sends_the_confirm_guard_and_waits_for_reset_setup() -> None:
    engine, hass, node, tasks = _make("configured")
    hass.services.async_call = _board_answers(engine, node, state=SetupState.VIRGIN, source=SetupSource.RESET_SETUP)
    engine.start_reset(ResetScope.SETUP)
    await _settle(tasks)
    assert hass.services.async_call.await_args.args == (
        "esphome",
        "openhvac_factory_reset",
        {"confirm": "FACTORY_RESET", "scope": "setup"},
    )
    assert engine.phase is SetupPhase.IDLE and engine.needs_onboarding is True


@pytest.mark.asyncio
async def test_an_event_of_another_source_is_not_the_answer() -> None:
    engine, hass, node, tasks = _make("configured")
    hass.services.async_call = _board_answers(engine, node, state=SetupState.VIRGIN, source=SetupSource.COMPLETE)
    with patch.object(node_setup_mod, "SETUP_CONFIRM_TIMEOUT_SEC", 0.01):
        engine.start_reset(ResetScope.SETUP)
        await _settle(tasks)
    assert engine.phase is SetupPhase.FAILED


@pytest.mark.asyncio
async def test_a_full_reset_is_answered_by_the_board_going_offline_when_its_event_is_dropped() -> None:
    engine, hass, node, tasks = _make("configured")

    async def _restarts(*_a: Any, **_k: Any) -> None:
        node.is_online = False

    hass.services.async_call = AsyncMock(side_effect=_restarts)
    with patch.object(node_setup_mod, "SETUP_CONFIRM_TIMEOUT_SEC", 0.01):
        engine.start_reset(ResetScope.FULL)
        await _settle(tasks)
    assert engine.phase is SetupPhase.IDLE
    assert hass.services.async_call.await_args.args[2] == {"confirm": "FACTORY_RESET", "scope": "full"}


@pytest.mark.asyncio
async def test_a_full_reset_is_refused_during_the_trial_but_a_setup_reset_is_allowed() -> None:
    engine, hass, node, tasks = _make("configured")
    node.trial_active = True
    assert engine.as_dict()["can_reset_full"] is False
    with pytest.raises(SetupError, match="confirmed"):
        engine.start_reset(ResetScope.FULL)
    hass.services.async_call = _board_answers(engine, node, state=SetupState.VIRGIN, source=SetupSource.RESET_SETUP)
    engine.start_reset(ResetScope.SETUP)  # allowed
    assert engine.phase is SetupPhase.RESETTING
    await _settle(tasks)


@pytest.mark.asyncio
async def test_a_missing_board_service_is_reported_not_raised() -> None:
    engine, _, node, tasks = _make("virgin")
    node.telemetry = SimpleNamespace(rpc=SimpleNamespace(resolve_esphome_service_name=lambda s: None))
    engine.start_complete()
    await _settle(tasks)
    assert engine.phase is SetupPhase.FAILED
    assert node.failures.get(ProcessKind.SETUP).code is FailureCode.NOT_AVAILABLE
