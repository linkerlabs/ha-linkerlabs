"""Setup state and onboarding of one node (SetupPhase FSM; contract v3, firmware WP-SETUP-1).

The board keeps one durable, advisory bit (`virgin` / `configured`). This engine is the only place that changes it:

* **Onboarding** is raised whenever the board states `virgin` (never decided from brand, recipe or bus verdict).
  The setup is completed from what the board states, nothing is remembered here: `virgin`, the running image came from
  a brand switch (`last_change`) and it is committed (no trial). `evaluate` runs on every `device_boot` and on the
  seal, so an HA restart during the trial changes nothing. A rolled-back image reports another change kind and never
  completes. When the brand stays, the wizard calls `start_complete` itself.
* **Resets** (`factory_reset`): `setup` keeps Wi-Fi and the unit stays online, `full` also erases Wi-Fi and restarts.

Push-first like the recipe engine: the board answers with `setup_state_changed` (an acknowledgement; a refused request
sends nothing, so HA times out). `device_boot.setup_state` stays the source of truth. Isolated from OTA and actions.
"""

from __future__ import annotations

import asyncio
import logging
from enum import StrEnum
from typing import TYPE_CHECKING, Any

from homeassistant.core import HomeAssistant

from ..const import (
    ESPHOME_DOMAIN,
    FACTORY_RESET_CONFIRM,
    SERVICE_SUFFIX_COMPLETE_SETUP,
    SERVICE_SUFFIX_FACTORY_RESET,
    SETUP_CONFIRM_TIMEOUT_SEC,
)
from ..failures import FailureCode, ProcessKind
from .activity import ActivitySource
from .restart_history import RestartCause
from .setup_state import SetupSource, SetupState, SetupStateChange, setup_due, setup_state_of

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)


class SetupPhase(StrEnum):
    """What the setup engine is doing (1:1 with `SetupPhase` in the panel)."""

    IDLE = "idle"
    COMPLETING = "completing"
    RESETTING = "resetting"
    FAILED = "failed"


class ResetScope(StrEnum):
    """`factory_reset.scope`."""

    SETUP = "setup"
    FULL = "full"


_RESET_SOURCE = {ResetScope.SETUP: SetupSource.RESET_SETUP, ResetScope.FULL: SetupSource.RESET_FULL}

BUSY_PHASES = frozenset({SetupPhase.COMPLETING, SetupPhase.RESETTING})


class SetupError(Exception):
    """User-facing reason a setup request was rejected."""


class NodeSetupEngine:
    """Owns SetupPhase for one node."""

    def __init__(self, hass: HomeAssistant, node: OpenHVACNodeController) -> None:
        self.hass = hass
        self.node = node
        self._phase = SetupPhase.IDLE
        self._expected: SetupSource | None = None
        self._answered = asyncio.Event()
        self._answer: SetupStateChange | None = None

    # ------------------------------------------------------------------ state

    @property
    def phase(self) -> SetupPhase:
        return self._phase

    @property
    def state(self) -> SetupState | None:
        return setup_state_of(self.node.advanced_telemetry)

    @property
    def needs_onboarding(self) -> bool:
        """The board says it was never onboarded (or was sent back)."""
        return self.state is SetupState.VIRGIN

    @property
    def busy(self) -> bool:
        return self._phase in BUSY_PHASES

    @property
    def can_reset_full(self) -> bool:
        """The board refuses (silently) a full reset while the new image is still on probation."""
        return self.state is not None and not self.busy and not self.node.trial_active

    def as_dict(self) -> dict[str, Any]:
        state = self.state
        return {
            "supported": state is not None,
            "state": state.value if state else None,
            "needs_onboarding": self.needs_onboarding,
            "phase": self._phase.value,
            "can_reset_full": self.can_reset_full,
        }

    def _set_phase(self, phase: SetupPhase) -> None:
        self._phase = phase
        self.node.publish_state()

    # ------------------------------------------------------------------ requests (validate now, run in the background)

    def _guard(self) -> None:
        node = self.node
        if self.state is None:
            raise SetupError("This adapter does not report a setup state")
        if not node.evaluate_is_online():
            raise SetupError("The adapter is offline")
        if self.busy or node.ota_in_progress or node.action_in_progress or node.recipe.in_progress:
            raise SetupError("The adapter is busy")

    def start_complete(self) -> None:
        """Tell the board setup is done (the brand stays, or the wizard already has its committed image)."""
        self._guard()
        if self.node.trial_active:
            raise SetupError("Wait until the new firmware is confirmed")
        self._begin(SetupPhase.COMPLETING)
        self.hass.async_create_task(self._async_complete())

    def start_reset(self, scope: ResetScope) -> None:
        self._guard()
        if scope is ResetScope.FULL and self.node.trial_active:
            raise SetupError("Wait until the new firmware is confirmed")
        self._begin(SetupPhase.RESETTING)
        self.hass.async_create_task(self._async_reset(scope))

    def _begin(self, phase: SetupPhase) -> None:
        """Enter the phase synchronously so a second request is rejected at once."""
        self.node.failures.clear(ProcessKind.SETUP)
        self.node.boot.mark_setup_handled(self.node.advanced_telemetry.get("boot_id"))
        self._answer = None
        self._answered.clear()
        self._set_phase(phase)

    # ------------------------------------------------------------------ board input

    def evaluate(self) -> None:
        """The board's own state says the setup is due (see the module doc): tell it `complete_setup`, once."""
        if self._phase in BUSY_PHASES or self._phase is SetupPhase.FAILED:
            return  # a failed attempt is retried by the user, not on every reconnect
        node = self.node
        if node.boot.setup_handled_boot == node.advanced_telemetry.get("boot_id"):
            return  # this boot's setup was done (or reset): its brand switch is history, not a reason to complete again
        if not setup_due(self.state, node.advanced_telemetry.get("last_change"), bool(node.trial_active)):
            return
        node.activity.record(ActivitySource.FIRMWARE, "setup_complete_after_commit")
        self._begin(SetupPhase.COMPLETING)
        self.hass.async_create_task(self._async_complete())

    def on_change(self, change: SetupStateChange) -> None:
        """`setup_state_changed` (already applied to the telemetry state)."""
        if change.source is self._expected:
            self._answer = change
            self._answered.set()

    # ------------------------------------------------------------------ internals

    async def _async_call(self, suffix: str, data: dict[str, Any] | None = None) -> None:
        rpc = getattr(getattr(self.node, "telemetry", None), "rpc", None)
        service = rpc.resolve_esphome_service_name(suffix) if rpc else None
        if not service:
            raise SetupError("The adapter does not expose the setup service")
        await self.hass.services.async_call(ESPHOME_DOMAIN, service, data or {}, blocking=True)

    async def _async_request(self, suffix: str, data: dict[str, Any], source: SetupSource) -> SetupStateChange | None:
        """Call the board service and wait for its acknowledgement (None: the board sent none)."""
        self._expected = source
        try:
            await self._async_call(suffix, data)
            try:
                await asyncio.wait_for(self._answered.wait(), timeout=SETUP_CONFIRM_TIMEOUT_SEC)
            except TimeoutError:
                return None
            return self._answer
        finally:
            self._expected = None

    async def _async_complete(self) -> None:
        try:
            answer = await self._async_request(SERVICE_SUFFIX_COMPLETE_SETUP, {}, SetupSource.COMPLETE)
        except SetupError as err:
            self._fail(FailureCode.NOT_AVAILABLE, str(err))
            return
        except Exception as err:  # noqa: BLE001 - surfaced to the user, never raised into HA
            self._fail(FailureCode.BOARD_REJECTED, str(err))
            return
        if answer is None:
            self._fail(FailureCode.TIMEOUT)
        elif answer.state is not SetupState.CONFIGURED or not answer.persisted:
            self._fail(FailureCode.BOARD_REJECTED, "not persisted")  # the board stays virgin: the user may retry
        else:
            self._set_phase(SetupPhase.IDLE)

    async def _async_reset(self, scope: ResetScope) -> None:
        data = {"confirm": FACTORY_RESET_CONFIRM, "scope": scope.value}
        if scope is ResetScope.FULL:
            self.node.restarts.expect(RestartCause.FACTORY_RESET)
        try:
            answer = await self._async_request(SERVICE_SUFFIX_FACTORY_RESET, data, _RESET_SOURCE[scope])
        except SetupError as err:
            self._fail(FailureCode.NOT_AVAILABLE, str(err))
            return
        except Exception as err:  # noqa: BLE001
            self.node.restarts.forget()
            self._fail(FailureCode.BOARD_REJECTED, str(err))
            return
        if answer is None:
            # A full reset restarts the board about a second later and may drop its event: going offline is the answer.
            if scope is ResetScope.FULL and not self.node.is_online:
                self._set_phase(SetupPhase.IDLE)
            else:
                self._fail(FailureCode.TIMEOUT)
        elif not answer.persisted:
            self._fail(FailureCode.BOARD_REJECTED, "not persisted")
        else:
            self._set_phase(SetupPhase.IDLE)

    def _fail(self, code: FailureCode, detail: str | None = None) -> None:
        self.node.failures.report(ProcessKind.SETUP, code, stage=self._phase.value, detail=detail)
        self._set_phase(SetupPhase.FAILED)
