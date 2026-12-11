"""Node OTA Firmware Flashing and Verification Manager for OpenHVAC.

A flash is a fixed sequence of phases, each its own method, driven by `_async_stream_and_verify`:

    push image (port 3232) -> await reboot -> settle (sealed / rolled back / trial) -> confirm AC -> finish

Entry points (`async_flash_target_firmware`, `async_flash_manual_binary`, `async_flash_binary_image`)
only differ in how they obtain the image; they all run through `_run_flash`, which owns the lock-held
bookkeeping (active task, FAILED state on error, reset on exit).
"""

from __future__ import annotations

import asyncio
import logging
import time
from collections.abc import Awaitable, Callable
from enum import StrEnum
from pathlib import Path
from typing import TYPE_CHECKING, Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.update_coordinator import UpdateFailed

from ..const import (
    REBOOT_MAX_TIMEOUT_SEC,
)
from ..failures import FailureCode, ProcessFailureError, ProcessKind
from ..net.github_client import GitHubReleaseManager, normalize_brand, normalize_version
from ..net.ota_client import OpenHVACOTAClient
from .activity import ActivitySource
from .esphome_bridge import esphome_noise_psk
from .firmware_reasons import rollback_reason_text
from .node_trial import FlashStatus, TrialObservation, TrialStatus
from .restart_history import RestartCause
from .wire import as_int

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)

# Passive trial watchdog: the 30 s ESP-IDF probation window plus a 15 s dead-man buffer.
TRIAL_WATCH_TIMEOUT_SEC = 45.0
TRIAL_PROBATION_SEC = 30.0
# After `trial_extended` the board waits for Wi-Fi up to `ceiling_s` (300 s); the watch outlives that by this much.
TRIAL_EXTENDED_MARGIN_SEC = 30.0
TRIAL_EXTENDED_DEFAULT_CEILING_SEC = 300


class OtaState(StrEnum):
    """Discrete operational states of the firmware OTA lifecycle."""

    IDLE = "idle"
    PREFLIGHT = "preflight"
    DOWNLOADING = "downloading"
    VERIFYING = "verifying"
    FLASHING = "flashing"
    REBOOTING = "rebooting"
    VERIFYING_SLOT = "verifying_slot"
    AWAITING_AC = "awaiting_ac"
    COMPLETED = "completed"
    FAILED = "failed"


class NodeOtaManager:
    """Manages firmware downloading, SHA-256 pre-flight gate, chunk streaming (port 3232), and post-OTA verification."""

    def __init__(
        self,
        hass: HomeAssistant,
        node: OpenHVACNodeController,
        github_manager: GitHubReleaseManager,
        ota_client: OpenHVACOTAClient,
    ) -> None:
        """Initialize the OTA manager."""
        self.hass = hass
        self.node = node
        self.github_manager = github_manager
        self.ota_client = ota_client

        self._state: OtaState = OtaState.IDLE
        self.ota_progress_percentage: float = 0.0
        self.status_message: str = "Idle"

        self.trial = TrialStatus()
        self._observed = TrialObservation()
        self._flash_lock = asyncio.Lock()
        self._active_flash_task: asyncio.Task[Any] | None = None
        # The passive watcher for a trial this manager did not start itself (Web UI / CLI update, HA restart).
        self._watch_task: asyncio.Task[Any] | None = None
        # The board's own error for the install in progress (`ota_failed` / `ota_rejected`), if it sent one.
        self._board_error: dict[str, Any] | None = None

    # ------------------------------------------------------------------ state

    @property
    def state(self) -> OtaState:
        """Return the discrete OTA state."""
        return self._state

    @property
    def is_flashing_or_rebooting(self) -> bool:
        """Return True if actively downloading, streaming chunks over port 3232, or awaiting reboot."""
        return self._state in (
            OtaState.PREFLIGHT,
            OtaState.DOWNLOADING,
            OtaState.VERIFYING,
            OtaState.FLASHING,
            OtaState.REBOOTING,
        )

    @property
    def restart_expected(self) -> bool:
        """The image is written and the board is restarting into it: losing it now is part of the update."""
        return self._state == OtaState.REBOOTING

    @property
    def ota_in_progress(self) -> bool:
        """Return True if an OTA firmware update is actively running."""
        return self._state not in (OtaState.IDLE, OtaState.COMPLETED, OtaState.FAILED)

    def dispatch_progress(self, state: OtaState, progress: float, status: str) -> None:
        """Broadcast live OTA operation progress through the node and hub."""
        if state == OtaState.REBOOTING and self._state != OtaState.REBOOTING:
            self.node.restarts.expect(RestartCause.UPDATE)
        self._state = state
        self.ota_progress_percentage = progress
        self.status_message = status
        self.node.activity.record(ActivitySource.OTA, "state", state=state.value)
        self.node.async_notify_listeners()
        if self.node.hub:
            payload = {
                "node_id": self.node.node_id,
                "entry_id": self.node.entry_id,
                "in_progress": self.ota_in_progress,
                "state": self._state.value,
                "progress": progress,
                "status": status,
                "ac_response": self.node.ac_response,
            }
            if self.trial.flash_status:
                payload["flash_status"] = self.trial.flash_status.value
            self.node.hub.async_dispatch("ota_progress", payload)

    # ------------------------------------------------------------------ lifecycle events

    def handle_lifecycle_event(self, event_type: str, data: dict[str, Any]) -> None:
        """Fast-track handle firmware lifecycle events emitted from the board."""
        obs = self._observed
        if event_type == "flash_stability_sealed":
            obs.sealed = True
            slot = data.get("slot")
            if slot:
                obs.slot = slot
                self.node.active_slot = slot
                self.node.async_persist_firmware_state(active_slot=slot)
            self.trial.verified(data.get("reason"))
            obs.event.set()
        elif event_type == "ota_rollback":
            obs.rollback_reason = data.get("reason") or data.get("fail_reason") or "ota_rollback_triggered"
            reverted_slot = data.get("reverted_slot") or data.get("running_slot")
            if reverted_slot:
                obs.slot = reverted_slot
                self.node.active_slot = reverted_slot
                self.node.async_persist_firmware_state(active_slot=reverted_slot)
            self.trial.rolled_back(obs.rollback_reason)
            obs.event.set()
        elif event_type == "ota_trial_started":
            obs.started = True
            slot = data.get("slot") or "ota_1"
            version = data.get("version") or "unknown"
            obs.slot = slot
            obs.version = version
            self.node.active_slot = slot
            if version != "unknown":
                self.node.installed_version = normalize_version(version)
                self.node.async_persist_firmware_state(
                    active_slot=slot, firmware_version=self.node.installed_version
                )
            self.trial.verifying(as_int(data.get("probation_s")) or int(TRIAL_PROBATION_SEC))
            obs.event.set()
            self.node.telemetry.trigger_wake()
            if self.ota_in_progress:
                self.dispatch_progress(
                    OtaState.VERIFYING_SLOT,
                    100.0,
                    f"Probation: Qualifying stability on {slot} ({version})...",
                )

        elif event_type == "trial_extended":
            obs.extended = True
            obs.ceiling_s = as_int(data.get("ceiling_s")) or TRIAL_EXTENDED_DEFAULT_CEILING_SEC
            self.trial.extend(str(data["wifi_gate"]) if data.get("wifi_gate") else None)
            obs.event.set()

    def adopt_trial(
        self, *, active: bool, extended: bool, slot: str | None, version: str | None, brand: str | None
    ) -> None:
        """The board states a trial (a `device_boot`, `ota_trial_started` or `trial_extended`): follow it to its verdict.

        An install this manager drives is already waiting for the verdict. Any other trial (an update made in
        the Web UI or CLI, or one running while HA restarted) gets the passive watcher. Nothing is polled: the
        countdown is local and the verdict is the `flash_stability_sealed` / `ota_rollback` event.
        """
        obs = self._observed
        if not active:
            # The board says the trial is over: let a waiting watcher conclude with the matching verdict.
            if self._watching and self.trial.flash_status is FlashStatus.VERIFIED:
                obs.sealed = True
                obs.event.set()
            return
        if extended:
            obs.extended = True
            obs.ceiling_s = obs.ceiling_s or TRIAL_EXTENDED_DEFAULT_CEILING_SEC
        if self.ota_in_progress or self._watching:
            return
        obs.reset()
        obs.started = True
        obs.slot, obs.version = slot, version
        obs.extended = extended
        obs.ceiling_s = TRIAL_EXTENDED_DEFAULT_CEILING_SEC if extended else None
        shown = version if version and version != "unknown" else "new firmware"
        self.dispatch_progress(
            OtaState.VERIFYING_SLOT, 100.0, f"Probation: Qualifying stability on {slot} ({shown})..."
        )
        self._watch_task = self.hass.async_create_task(
            self.async_watch_trial_qualification(
                target_slot=slot or "", expected_version=version or "", brand=brand or "openhvac"
            )
        )

    @property
    def _watching(self) -> bool:
        return self._watch_task is not None and not self._watch_task.done()

    def cancel_watch(self) -> None:
        """Stop the passive trial watcher (the node is being unloaded)."""
        if self._watching and self._watch_task is not None:
            self._watch_task.cancel()
        self._watch_task = None

    def report_board_refusal(
        self,
        code: FailureCode,
        *,
        reason: Any = None,
        stage: Any = None,
        progress_pct: int | None = None,
        after_reboot: bool | None = None,
    ) -> None:
        """The board ended an install attempt itself (`ota_failed`, `ota_rejected`): record why, from any client.

        While HA's own install is running the board's word wins over the generic error HA's socket raises
        (see `_run_flash`); otherwise (CLI / Web UI upload) it is the failure shown.
        """
        reason_text = str(reason).strip() if reason else None
        stage_text = str(stage).strip() if stage else None
        self._board_error = {
            "code": code,
            "reason": reason_text,
            "stage": stage_text,
            "progress": float(progress_pct) if progress_pct is not None else None,
        }
        self.node.failures.report(
            ProcessKind.OTA,
            code,
            stage=stage_text or (OtaState.REBOOTING.value if after_reboot else None),
            progress=self._board_error["progress"],
            reason=reason_text,
        )
        if self.ota_in_progress:
            self.dispatch_progress(OtaState.FAILED, self.ota_progress_percentage, "Update failed")

    # ------------------------------------------------------------------ entry points

    async def async_flash_target_firmware(
        self, brand: str | None = None, version: str | None = None
    ) -> bool:
        """Download the target release from GitHub and stream it over LAN port 3232."""
        if self._busy():
            return False

        async with self._flash_lock:

            async def work() -> bool:
                self._require_reachable()
                brand_to_flash, version_to_flash = self._resolve_target(brand, version)
                return await self._async_download_and_flash(brand_to_flash, version_to_flash)

            return await self._run_flash("OTA update", work)

    async def async_flash_manual_binary(self, staging_id: str) -> bool:
        """Stream a staged manual OTA binary image over port 3232, monitor reboot, and verify edge slot."""
        if self._busy():
            return False

        hub = self.node.hub
        manual_ota = getattr(hub, "manual_ota", None)

        async def work() -> bool:
            self._require_reachable()
            if manual_ota is None:
                raise ProcessFailureError("Manual OTA manager not available on fleet hub", FailureCode.NOT_AVAILABLE)
            staged_info = manual_ota.get_staged_binary(staging_id)
            if not staged_info or not staged_info.file_path.is_file():
                raise ProcessFailureError(
                    f"Staged firmware binary '{staging_id}' has expired or was not found on disk",
                    FailureCode.FILE_NOT_FOUND,
                )
            _LOGGER.debug(
                "Initiating manual OTA flash for %s with staged image %s (brand=%s, ver=%s)",
                self.node.mac,
                staging_id,
                staged_info.brand,
                staged_info.version,
            )
            return await self._async_stream_and_verify(
                staged_info.file_path, brand=staged_info.brand, version=staged_info.version
            )

        async with self._flash_lock:
            try:
                return await self._run_flash("Manual OTA update", work)
            finally:
                if manual_ota is not None:
                    await manual_ota.async_remove_staged(staging_id)

    async def async_flash_binary_image(
        self,
        binary_path: Path | str,
        brand: str = "custom",
        version: str = "custom",
    ) -> bool:
        """Public entry point to flash any arbitrary validated binary image directly."""
        if self._busy():
            return False

        async with self._flash_lock:

            async def work() -> bool:
                self._require_reachable()
                return await self._async_stream_and_verify(binary_path, brand=brand, version=version)

            return await self._run_flash("OTA flash", work)

    async def async_cancel_flash(self) -> bool:
        """Cancel an in-flight OTA streaming operation if running."""
        if not self.ota_in_progress:
            return False

        _LOGGER.info("Cancelling OTA update in progress for node %s", self.node.node_id)
        if self._active_flash_task and not self._active_flash_task.done():
            self._active_flash_task.cancel()

        self.dispatch_progress(OtaState.FAILED, self.ota_progress_percentage, "Flashing cancelled by user")
        return True

    # ------------------------------------------------------------------ shared flash plumbing

    def _busy(self) -> bool:
        """True (and logged) if a flash is already running; duplicate triggers are ignored."""
        if self._flash_lock.locked() or self.ota_in_progress:
            _LOGGER.warning(
                "OTA update is already running on %s; ignoring duplicate trigger",
                self.node.host,
            )
            return True
        return False

    def _require_reachable(self) -> None:
        """Refuse to start unless the board (or its ESPHome parent) is reachable."""
        presence = self.node.presence
        parent_connected = (
            presence.is_parent_available() is True
            if presence and hasattr(presence, "is_parent_available")
            else False
        )
        if not self.node.evaluate_is_online() and not parent_connected:
            raise ProcessFailureError(
                f"Device at {self.node.host} is offline / unreachable. Please check power and Wi-Fi.",
                FailureCode.OFFLINE,
            )

    async def _run_flash(self, label: str, work: Callable[[], Awaitable[bool]]) -> bool:
        """Run `work` as the active flash task (caller holds the lock).

        A new run forgets the previous failure. On any error the FSM goes to FAILED, the failure is
        recorded on the node (typed, see `failures.py`) and `UpdateFailed` is raised; on exit the
        manager is returned to IDLE unless it already reached a terminal state.
        """
        self._active_flash_task = asyncio.current_task()
        self._board_error = None
        self.node.failures.clear(ProcessKind.OTA)
        try:
            return await work()
        except Exception as err:
            stage = self._state.value
            progress = self.ota_progress_percentage
            self.dispatch_progress(OtaState.FAILED, progress, "Update failed")
            board = self._board_error
            if board is not None:  # the board said why (its own OTA error): that beats the socket's generic error
                self.node.failures.report(
                    ProcessKind.OTA,
                    board["code"],
                    stage=board["stage"] or stage,
                    progress=board["progress"] if board["progress"] is not None else progress,
                    detail=str(err),
                    reason=board["reason"],
                )
            else:
                self.node.failures.report(ProcessKind.OTA, err, stage=stage, progress=progress)
            raise UpdateFailed(f"{label} failed: {err}") from err
        finally:
            self._active_flash_task = None
            if self._state not in (OtaState.COMPLETED, OtaState.FAILED):
                self._state = OtaState.IDLE
            self.node.async_notify_listeners()

    # ------------------------------------------------------------------ target firmware (GitHub)

    def _resolve_target(self, brand: str | None, version: str | None) -> tuple[str, str]:
        """Pick the brand and version to flash: explicit, else the target on this device's track."""
        node = self.node
        brand_to_flash = normalize_brand(brand or node.target_brand or node.brand)
        raw_version = version
        if not raw_version and hasattr(node, "resolve_brand_target"):
            # Brand-aware, track-strict default: the target brand's release on this device's track.
            target_rel = node.resolve_brand_target(brand_to_flash)
            if target_rel is not None:
                raw_version = target_rel.version
        if not raw_version and brand_to_flash == normalize_brand(node.brand):
            raw_version = node.target_firmware_version
        if not raw_version:
            same_brand = brand_to_flash == normalize_brand(node.brand)
            if same_brand and node.available_releases:
                raw_version = node.available_releases[0]
            else:
                raise ProcessFailureError(
                    f"No firmware releases published on Git for brand '{brand_to_flash}' on {node.host}",
                    FailureCode.NO_RELEASE,
                )
        return brand_to_flash, normalize_version(raw_version)

    async def _async_download_and_flash(self, brand: str, version: str) -> bool:
        """Download (SHA-256 gated), then flash."""
        self.dispatch_progress(OtaState.DOWNLOADING, 0.0, f"Downloading {brand} {version}...")

        binary_path, _ = await self.github_manager.async_download_binary(version, brand, self.node.board_rev)
        if not binary_path:
            token = self.github_manager._resolve_token()
            token_hint = (
                ""
                if token
                else " (Repository may be private; please configure a GitHub Token in LinkerLabs options)"
            )
            raise ProcessFailureError(
                f"Failed to resolve and download firmware for brand '{brand}' from release '{version}'{token_hint}",
                FailureCode.DOWNLOAD_FAILED,
            )

        # A brand switch needs no recipe handling here: once the new image has passed its probation the
        # firmware erases a recipe saved for another brand itself (`recipe_changed source=brand_switch`).
        return await self._async_stream_and_verify(binary_path, brand=brand, version=version)

    # ------------------------------------------------------------------ the flash sequence

    async def _async_stream_and_verify(
        self,
        binary_path: Path | str,
        brand: str,
        version: str,
    ) -> bool:
        """Push the image, await the reboot, settle the trial, confirm the AC, and finish."""
        brand_to_flash = normalize_brand(brand)
        version_to_flash = normalize_version(version)

        await self._async_push(binary_path, brand_to_flash, version_to_flash)

        old_slot = self.node.active_slot
        target_slot = "ota_1" if old_slot == "ota_0" else "ota_0"
        self._begin_trial_observation()

        _LOGGER.info(
            "%s: %s %s sent, waiting for the adapter to restart", self.node.mac, brand_to_flash, version_to_flash
        )
        rebooted = await self._async_await_reboot()
        if rebooted:
            is_success, final_status = await self._async_settle(target_slot, brand_to_flash, version_to_flash)
        else:
            is_success = False
            final_status = f"Firmware written, but board did not reconnect within {REBOOT_MAX_TIMEOUT_SEC}s"
            _LOGGER.warning("%s did not come back after the restart for the update", self.node.mac)

        if is_success:
            final_status = await self._async_confirm_ac(final_status)
        else:
            self._report_unsealed(rebooted)

        self._finish(is_success, final_status)
        return is_success

    def _report_unsealed(self, rebooted: bool) -> None:
        """Record why the image did not end up sealed. A rollback is owned by the rollback alert."""
        if self._observed.rollback_reason is not None:
            return
        self.node.failures.report(
            ProcessKind.OTA,
            FailureCode.VERIFICATION_FAILED if rebooted else FailureCode.BOARD_UNREACHABLE,
            stage=OtaState.REBOOTING.value if not rebooted else OtaState.VERIFYING_SLOT.value,
            progress=100.0,
            detail=self.status_message,
        )

    async def _async_push(self, binary_path: Path | str, brand: str | None, version: str | None) -> None:
        """Phase 1: stream the binary over the ESPHome native OTA protocol v2 (port 3232)."""
        self.dispatch_progress(
            OtaState.VERIFYING,
            self.ota_progress_percentage,
            "Connecting to ESPHome OTA socket (port 3232)...",
        )

        def _on_progress(pct: float) -> None:
            self.dispatch_progress(OtaState.FLASHING, pct, f"Writing partition ({int(pct)}%)...")

        self.ota_client.host = self.node.host
        self.ota_client.port = self.node.ota_port
        # Read now, not at node creation: the key appears, disappears and changes while Home Assistant runs.
        noise_psk = esphome_noise_psk(self.node.hass, self.node.mac)
        _LOGGER.info(
            "Installing %s %s on %s (%s): sending the file %s",
            brand,
            version,
            self.node.mac,
            self.node.host,
            "encrypted" if noise_psk else "unencrypted",
        )
        await self.ota_client.async_flash_binary(binary_path, progress_callback=_on_progress, noise_psk=noise_psk)

    def _begin_trial_observation(self) -> None:
        """Forget the previous trial and the pre-flash bus verdict so neither can satisfy this flash."""
        self._observed.reset()
        self.node.ac_verdict.reset()
        self.dispatch_progress(OtaState.REBOOTING, 100.0, "Binary written to flash. Awaiting board reboot...")

    async def _async_await_reboot(self) -> bool:
        """Phase 2: wait for the new image to announce itself (event stream), or the node to come back."""
        obs = self._observed
        reboot_start = time.monotonic()
        while time.monotonic() - reboot_start < REBOOT_MAX_TIMEOUT_SEC:
            if obs.decided:
                return True
            try:
                await asyncio.wait_for(obs.event.wait(), timeout=1.0)
                if obs.decided:
                    return True
            except TimeoutError:
                pass

            elapsed = int(time.monotonic() - reboot_start)
            # Only consider node.is_online after a minimum grace window (>= 5s) to allow socket drop
            if elapsed >= 5 and self.node.is_online:
                return True

            if not obs.started:
                self.dispatch_progress(OtaState.REBOOTING, 100.0, f"Awaiting board reboot ({elapsed}s)...")
        return False

    async def _async_settle(self, target_slot: str, brand: str, version: str) -> tuple[bool, str]:
        """Phase 3: the board is back; work out whether the new image sealed, rolled back, or is on trial."""
        obs = self._observed
        node = self.node
        effective_target = obs.slot or target_slot
        running_ver = obs.version or version

        if obs.rollback_reason is not None:
            fail_reason = obs.rollback_reason
            await node.async_set_rollback_alert(
                reverted_slot=node.active_slot or "ota_0",
                attempted_version=version,
                reason=fail_reason,
            )
            _LOGGER.error("OTA rollback confirmed via event on %s (%s)", node.mac, fail_reason)
            return False, f"Update failed: Board rolled back ({rollback_reason_text(fail_reason)})"

        sealed_status = f"Updated successfully to {brand} {running_ver} ({effective_target}) [Sealed]"
        if obs.sealed:
            self._log_kept(brand, running_ver, effective_target)
            node.active_slot = effective_target
            node.installed_version = running_ver
            node.async_persist_firmware_state(
                firmware_version=running_ver,
                active_slot=effective_target,
                brand=brand,
            )
            return True, sealed_status

        # Booting in trial mode: persist, refresh the static baseline, and watch the probation window.
        node.async_persist_firmware_state(
            firmware_version=running_ver,
            active_slot=effective_target,
            brand=brand,
        )
        await node.async_clear_rollback_alert()
        node.telemetry.trigger_wake()  # `device_boot` already carried the new image's state
        _LOGGER.info(
            "%s restarted on %s %s (%s), checking that it is stable before keeping it",
            node.mac,
            brand,
            running_ver,
            effective_target,
        )
        sealed = await self.async_watch_trial_qualification(
            target_slot=effective_target,
            expected_version=running_ver,
            brand=brand,
        )
        return sealed, (sealed_status if sealed else self.status_message)

    async def _async_confirm_ac(self, final_status: str) -> str:
        """Phase 4: the image is installed and sealed; confirm the AC actually answers.

        A silent bus does not fail the update (the image is good); it surfaces as
        `NodeHealth.NO_AC_RESPONSE` so the user can check the cable or pick another brand.
        """
        ac_ok = await self.node.ac_verdict.async_confirm(
            on_wait=lambda left, total: self.dispatch_progress(
                OtaState.AWAITING_AC, 100.0, f"Waiting for the AC to respond ({left}s)..."
            )
        )
        return final_status if ac_ok else f"{final_status} - AC not responding"

    def _finish(self, is_success: bool, final_status: str) -> None:
        """Phase 5: publish the terminal state, and settle a success back to idle after 5 s."""
        self.dispatch_progress(OtaState.COMPLETED if is_success else OtaState.FAILED, 100.0, final_status)
        self._publish_node()
        if is_success:
            self.hass.async_create_task(self._async_settle_to_idle())

    async def _async_settle_to_idle(self) -> None:
        await asyncio.sleep(5.0)
        if self._state == OtaState.COMPLETED:
            self._state = OtaState.IDLE
            self.status_message = "Idle"
            self._observed.started = False
            self._observed.sealed = False
            self.dispatch_progress(OtaState.IDLE, 0.0, "Idle")
            self._publish_node()

    def _publish_node(self) -> None:
        """Push the node's current state to fleet subscribers."""
        if self.node.hub:
            active = self.node.hub.get_node(self.node.clean_mac) or self.node
            self.node.hub.async_dispatch("node_updated", {"node": active.to_dict()})

    # ------------------------------------------------------------------ trial qualification

    async def async_watch_trial_qualification(
        self,
        target_slot: str,
        expected_version: str,
        brand: str,
    ) -> bool:
        """Observe the 30s ESP-IDF qualification window via pure events with live countdown ticks."""
        _LOGGER.debug(
            "Watching the trial for %s on %s (target: %s %s)",
            self.node.mac,
            target_slot,
            brand,
            expected_version,
        )

        watch_start = time.monotonic()
        self.dispatch_progress(OtaState.VERIFYING_SLOT, 100.0, self._probation_status())

        while time.monotonic() - watch_start < self._watch_limit_s():
            verdict = await self._async_trial_verdict()
            if verdict is not None:
                if verdict:
                    self._log_kept(brand, expected_version, target_slot)
                return verdict

            # Pure event wait without any network polling RPC
            try:
                await asyncio.wait_for(self._observed.event.wait(), timeout=1.0)
                self._observed.event.clear()
            except TimeoutError:
                pass

            verdict = await self._async_trial_verdict()
            if verdict is not None:
                if verdict:
                    self._log_kept(brand, expected_version, target_slot)
                return verdict

            self.dispatch_progress(OtaState.VERIFYING_SLOT, 100.0, self._probation_status())

        _LOGGER.warning(
            "%s did not report in time whether it kept the new firmware or rolled back", self.node.mac
        )
        return False

    def _log_kept(self, brand: str, version: str, slot: str) -> None:
        """The one line that says an update ended well, and on what."""
        _LOGGER.info(
            "%s kept %s %s on %s: the update is done",
            self.node.mac,
            brand,
            version or "(new firmware)",
            slot or "its new slot",
        )

    def _watch_limit_s(self) -> float:
        """How long the passive watch lasts: the usual window, or the extended probation plus a margin."""
        obs = self._observed
        if obs.extended:
            return (obs.ceiling_s or TRIAL_EXTENDED_DEFAULT_CEILING_SEC) + TRIAL_EXTENDED_MARGIN_SEC
        return TRIAL_WATCH_TIMEOUT_SEC

    def _probation_status(self) -> str:
        """Status line of the probation, from the locally counted trial (never from a poll)."""
        if self.trial.extended:
            return "Probation extended: waiting for Wi-Fi to confirm stability..."
        remaining = self.trial.trial_remaining_s
        if remaining is None:
            return "Probation: Qualifying stability..."
        return f"Probation: Qualifying stability ({remaining}s remaining)..."

    async def _async_trial_verdict(self) -> bool | None:
        """True if the trial sealed, False if it rolled back, None while undecided."""
        obs = self._observed
        if obs.sealed:
            self.trial.verified()
            await self.node.async_clear_rollback_alert()
            if self.node.hub:
                self.node.hub.async_dispatch("node_updated", {"node": self.node.to_dict()})
            return True

        if obs.rollback_reason is not None:
            self.trial.rolled_back(obs.rollback_reason)
            self.dispatch_progress(
                OtaState.FAILED,
                100.0,
                f"Update rolled back: {rollback_reason_text(obs.rollback_reason)}. Reverted to safe partition",
            )
            return False

        return None
