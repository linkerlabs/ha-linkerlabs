"""Setup engine (SetupPhase FSM): arm / complete / reset, confirmed by the board's `setup_state_changed`."""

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


def _make(state: str | None = "virgin") -> tuple[NodeSetupEngine, Any, Any, list[Any]]:
    tasks: list[Any] = []
    hass = MagicMock()
    hass.async_create_task = lambda coro, name=None: tasks.append(asyncio.ensure_future(coro)) or tasks[-1]
    telemetry: dict[str, Any] = {"setup_state": state} if state else {}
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
        telemetry=SimpleNamespace(rpc=SimpleNamespace(resolve_esphome_service_name=lambda s: f"openhvac_{s}")),
    )
    node.evaluate_is_online = lambda: node.is_online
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


@pytest.mark.asyncio
async def test_an_armed_wizard_completes_only_when_the_new_image_is_sealed() -> None:
    engine, hass, node, tasks = _make("virgin")
    hass.services.async_call = _board_answers(engine, node)
    engine.arm()
    assert engine.phase is SetupPhase.AWAITING_COMMIT
    await asyncio.sleep(0)
    hass.services.async_call.assert_not_awaited()  # not before the seal
    engine.on_committed()
    await _settle(tasks)
    hass.services.async_call.assert_awaited_once()
    assert engine.phase is SetupPhase.IDLE and engine.state is SetupState.CONFIGURED


@pytest.mark.asyncio
async def test_a_rollback_disarms_so_a_board_on_the_old_brand_is_never_configured() -> None:
    engine, hass, node, tasks = _make("virgin")
    hass.services.async_call = _board_answers(engine, node)
    engine.arm()
    engine.on_rolled_back()
    assert engine.phase is SetupPhase.IDLE
    engine.on_committed()  # a later seal of something else does nothing
    assert not tasks and engine.needs_onboarding is True


def test_a_seal_without_the_wizard_does_nothing() -> None:
    engine, _, _, tasks = _make("virgin")
    engine.on_committed()
    assert not tasks and engine.phase is SetupPhase.IDLE


def test_requests_are_rejected_while_busy_offline_on_probation_or_when_already_done() -> None:
    engine, _, node, _ = _make("virgin")
    node.trial_active = True
    with pytest.raises(SetupError, match="confirmed"):
        engine.start_complete()
    node.trial_active = False
    node.is_online = False
    with pytest.raises(SetupError, match="offline"):
        engine.arm()
    node.is_online = True
    node.ota_in_progress = True
    with pytest.raises(SetupError, match="busy"):
        engine.arm()
    node.ota_in_progress = False
    with pytest.raises(SetupError, match="does not report"):
        _make(None)[0].arm()
    with pytest.raises(SetupError, match="already done"):
        _make("configured")[0].arm()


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
