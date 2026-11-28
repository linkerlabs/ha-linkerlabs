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
    AC_RESPONSE_TIMEOUT_SEC,
    REBOOT_MAX_TIMEOUT_SEC,
    format_rollback_reason,
)
from ..failures import FailureCode, ProcessFailureError, ProcessKind
from ..net.github_client import GitHubReleaseManager, normalize_brand, normalize_version
from ..net.ota_client import OpenHVACOTAClient
from .node_health import BusLink, resolve_bus_link
from .node_trial import TrialObservation, TrialStatus

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)

# Passive trial watchdog: the 30 s ESP-IDF probation window plus a 15 s dead-man buffer.
TRIAL_WATCH_TIMEOUT_SEC = 45.0
TRIAL_PROBATION_SEC = 30.0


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
        # Post-OTA AC handshake verdict of the last successful flash: "ok" | "none" | None.
        self.ac_response: str | None = None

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
    def ota_in_progress(self) -> bool:
        """Return True if an OTA firmware update is actively running."""
        return self._state not in (OtaState.IDLE, OtaState.COMPLETED, OtaState.FAILED)

    def dispatch_progress(self, state: OtaState, progress: float, status: str) -> None:
        """Broadcast live OTA operation progress through the node and hub."""
        self._state = state
        self.ota_progress_percentage = progress
        self.status_message = status
        self.node.async_notify_listeners()
        if self.node.hub:
            payload = {
                "node_id": self.node.node_id,
                "entry_id": self.node.entry_id,
                "in_progress": self.ota_in_progress,
                "state": self._state.value,
                "progress": progress,
                "status": status,
                "ac_response": self.ac_response,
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
            self.trial.verified()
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
            self.trial.verifying(int(data.get("probation_s", 30)))
            obs.event.set()
            self.node.telemetry.trigger_wake()
            if self.ota_in_progress:
                self.dispatch_progress(
                    OtaState.VERIFYING_SLOT,
                    100.0,
                    f"Probation: Qualifying stability on {slot} ({version})...",
                )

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
            _LOGGER.info(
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
        self.node.failures.clear(ProcessKind.OTA)
        try:
            return await work()
        except Exception as err:
            stage = self._state.value
            progress = self.ota_progress_percentage
            self.dispatch_progress(OtaState.FAILED, progress, "Update failed")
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
        """Download (SHA-256 gated), clear the old brand's recipe if switching, then flash."""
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

        # Brand switch: the HVAC recipe in NVS belongs to the old brand's UART (baud/parity/inversion)
        # and survives OTA. Wipe it so the new firmware boots on its own compiled UART profile.
        recipe_cleared = False
        if brand != normalize_brand(self.node.brand or ""):
            recipe_cleared = await self._async_clear_recipe_for_brand_switch()

        try:
            return await self._async_stream_and_verify(binary_path, brand=brand, version=version)
        except Exception:
            if recipe_cleared and self._state not in (
                OtaState.REBOOTING,
                OtaState.VERIFYING_SLOT,
                OtaState.AWAITING_AC,
            ):
                # The reset applied firmware defaults (9600 8N1) live on the old image. Reboot so the
                # old firmware comes back on its compiled UART profile. Background task: the restart
                # FSM waits for reconnect; don't hold the OTA lock.
                self.hass.async_create_task(self._async_restart_after_aborted_switch())
            raise

    async def _async_clear_recipe_for_brand_switch(self) -> bool:
        """Erase the stored HVAC recipe before installing another brand's firmware."""
        reset = getattr(self.node, "async_reset_hvac_config", None)
        if reset is None:
            return False
        try:
            cleared = bool(await reset())
        except Exception as err:  # noqa: BLE001 - never block the update on this
            _LOGGER.warning("Could not clear HVAC recipe on %s before brand switch: %s", self.node.host, err)
            return False
        if cleared:
            _LOGGER.info("Cleared HVAC recipe on %s before brand switch", self.node.host)
        return cleared

    async def _async_restart_after_aborted_switch(self) -> None:
        """Best-effort reboot after a brand switch failed before the board rebooted."""
        restart = getattr(self.node, "async_restart", None)
        if restart is None:
            return
        try:
            await restart()
        except Exception as err:  # noqa: BLE001
            _LOGGER.warning("Could not restart %s after aborted brand switch: %s", self.node.host, err)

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

        await self._async_push(binary_path)

        old_slot = self.node.active_slot
        target_slot = "ota_1" if old_slot == "ota_0" else "ota_0"
        self._begin_trial_observation()

        _LOGGER.info(
            "OTA binary streamed for %s (%s). Awaiting event-driven maiden reboot...",
            brand_to_flash,
            version_to_flash,
        )
        rebooted = await self._async_await_reboot()
        if rebooted:
            is_success, final_status = await self._async_settle(target_slot, brand_to_flash, version_to_flash)
        else:
            is_success = False
            final_status = f"Firmware written, but board did not reconnect within {REBOOT_MAX_TIMEOUT_SEC}s"
            _LOGGER.warning("OTA post-flight reachability timeout for %s", self.node.mac)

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

    async def _async_push(self, binary_path: Path | str) -> None:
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
        self.ota_client.password = self.node.password
        await self.ota_client.async_flash_binary(binary_path, progress_callback=_on_progress)

    def _begin_trial_observation(self) -> None:
        """Forget the previous trial and the pre-flash bus verdict so neither can satisfy this flash."""
        self._observed.reset()
        self.ac_response = None
        self.node.telemetry.reset_bus_link()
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
            return False, f"Update failed: Board rolled back ({format_rollback_reason(fail_reason)})"

        sealed_status = f"Updated successfully to {brand} {running_ver} ({effective_target}) [Sealed]"
        if obs.sealed:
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
        node.telemetry.rpc.invalidate_slice()
        node.telemetry.trigger_wake()
        self.hass.async_create_task(node.telemetry.async_fetch_static_baseline())
        _LOGGER.info(
            "OTA update confirmed booting on %s in trial mode (%s on %s). Entering probation qualification...",
            node.mac,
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
        ac_ok = await self._async_await_ac_response()
        self.ac_response = "ok" if ac_ok else "none"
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

    async def _async_await_ac_response(self) -> bool:
        """Wait for the freshly flashed protocol engine to report a working HVAC bus."""
        total = int(AC_RESPONSE_TIMEOUT_SEC)
        self.node.telemetry.trigger_wake()
        for elapsed in range(total):
            link = resolve_bus_link(self.node.effective_telemetry)
            if link == BusLink.OK:
                return True
            if link == BusLink.SILENT and elapsed >= 10:
                # Firmware has positively reported a dead bus for a while; stop waiting.
                return False
            self.dispatch_progress(
                OtaState.AWAITING_AC,
                100.0,
                f"Waiting for the AC to respond ({total - elapsed}s)...",
            )
            await asyncio.sleep(1.0)
        return resolve_bus_link(self.node.effective_telemetry) == BusLink.OK

    # ------------------------------------------------------------------ trial qualification

    async def async_watch_trial_qualification(
        self,
        target_slot: str,
        expected_version: str,
        brand: str,
    ) -> bool:
        """Observe the 30s ESP-IDF qualification window via pure events with live countdown ticks."""
        _LOGGER.info(
            "Starting pure event-driven OTA trial qualification watcher for %s on %s (target: %s %s)",
            self.node.mac,
            target_slot,
            brand,
            expected_version,
        )

        watch_start = time.monotonic()
        self.dispatch_progress(
            OtaState.VERIFYING_SLOT,
            100.0,
            "Probation: Qualifying stability (30s remaining)...",
        )

        while time.monotonic() - watch_start < TRIAL_WATCH_TIMEOUT_SEC:
            verdict = await self._async_trial_verdict()
            if verdict is not None:
                return verdict

            # Pure event wait without any network polling RPC
            try:
                await asyncio.wait_for(self._observed.event.wait(), timeout=1.0)
                self._observed.event.clear()
            except TimeoutError:
                pass

            verdict = await self._async_trial_verdict()
            if verdict is not None:
                return verdict

            remaining = int(max(0, TRIAL_PROBATION_SEC - (time.monotonic() - watch_start)))
            self.dispatch_progress(
                OtaState.VERIFYING_SLOT,
                100.0,
                f"Probation: Qualifying stability ({remaining}s remaining)...",
            )

        _LOGGER.warning(
            "Trial qualification watch for %s reached dead-man deadline without explicit sealed or rollback event",
            self.node.mac,
        )
        return False

    async def _async_trial_verdict(self) -> bool | None:
        """True if the trial sealed, False if it rolled back, None while undecided."""
        obs = self._observed
        if obs.sealed:
            _LOGGER.info("Trial stability sealed via authoritative event for %s", self.node.mac)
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
                f"Update rolled back: {format_rollback_reason(obs.rollback_reason)}. Reverted to safe partition",
            )
            return False

        return None
