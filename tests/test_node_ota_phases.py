"""NodeOtaManager seams: shared flash plumbing, target resolution, trial observation."""

from __future__ import annotations

import asyncio
from unittest.mock import MagicMock, patch

import pytest
from homeassistant.helpers.update_coordinator import UpdateFailed

from custom_components.linkerlabs.core.node import OpenHVACNodeController
from custom_components.linkerlabs.core.node_ota import OtaState
from custom_components.linkerlabs.core.node_trial import TrialObservation


@pytest.fixture
def node() -> OpenHVACNodeController:
    entry = MagicMock()
    entry.data = {"mac": "a0:a3:b3:97:4b:30", "host": "127.0.0.1", "brand": "mitsubishi"}
    entry.options = {}
    entry.entry_id = "e1"
    with patch.object(OpenHVACNodeController, "async_setup_state_tracking"):
        return OpenHVACNodeController(MagicMock(), entry)


def test_trial_observation_decides_on_any_board_word_and_resets() -> None:
    obs = TrialObservation()
    assert obs.decided is False
    obs.started = True
    assert obs.decided is True
    obs.reset()
    assert obs.decided is False
    obs.rollback_reason = "bootloop_detected"
    assert obs.decided is True
    obs.event.set()
    obs.reset()
    assert obs.event.is_set() is False and obs.rollback_reason is None


async def test_run_flash_failure_goes_to_failed_with_the_entry_point_label(node: OpenHVACNodeController) -> None:
    ota = node.ota

    async def boom() -> bool:
        raise ConnectionError("socket closed")

    with pytest.raises(UpdateFailed, match="Manual OTA update failed: socket closed"):
        await ota._run_flash("Manual OTA update", boom)

    assert ota.state == OtaState.FAILED
    assert ota.ota_in_progress is False
    assert ota._active_flash_task is None


async def test_run_flash_success_that_never_reached_a_terminal_state_returns_to_idle(
    node: OpenHVACNodeController,
) -> None:
    ota = node.ota

    async def work() -> bool:
        ota.dispatch_progress(OtaState.FLASHING, 50.0, "half way")
        return True

    assert await ota._run_flash("OTA flash", work) is True
    assert ota.state == OtaState.IDLE


async def test_duplicate_trigger_is_ignored_while_the_lock_is_held(node: OpenHVACNodeController) -> None:
    ota = node.ota
    async with ota._flash_lock:
        assert ota._busy() is True
        assert await ota.async_flash_target_firmware() is False
    assert ota._busy() is False


def test_target_resolution_prefers_explicit_then_node_defaults(node: OpenHVACNodeController) -> None:
    ota = node.ota
    assert ota._resolve_target("daikin", "1.2.0") == ("daikin", "v1.2.0")

    node.target_firmware_version = "1.5.0"
    node.resolve_brand_target = lambda brand: None  # no release published on the device's track
    assert ota._resolve_target(None, None) == ("mitsubishi", "v1.5.0")


def test_target_resolution_fails_clearly_when_nothing_is_published(node: OpenHVACNodeController) -> None:
    node.target_firmware_version = None
    node.resolve_brand_target = lambda brand: None
    node._releases.available_releases = []
    with pytest.raises(UpdateFailed, match="No firmware releases published"):
        node.ota._resolve_target("daikin", None)


async def test_trial_verdict_is_shared_by_sealed_and_rolled_back(node: OpenHVACNodeController) -> None:
    ota = node.ota
    assert await ota._async_trial_verdict() is None

    ota._observed.rollback_reason = "bootloop_detected"
    assert await ota._async_trial_verdict() is False
    assert ota.state == OtaState.FAILED
    assert ota.trial.flash_status is not None and ota.trial.flash_status.value == "rolled_back"

    ota._observed.reset()
    ota._observed.sealed = True
    assert await ota._async_trial_verdict() is True
    assert ota.trial.flash_status.value == "verified"
