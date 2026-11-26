"""Node OTA Firmware Flashing and Verification Manager for OpenHVAC."""

from __future__ import annotations

import asyncio
from collections.abc import Awaitable, Callable
from enum import StrEnum
import logging
import time
from typing import TYPE_CHECKING, Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.update_coordinator import UpdateFailed

from ..const import (
    AC_RESPONSE_TIMEOUT_SEC,
    DEFAULT_OTA_PORT,
    REBOOT_INITIAL_SETTLE_SEC,
    REBOOT_MAX_TIMEOUT_SEC,
    SILICON_CRASH_REASONS,
    format_rollback_reason,
)
from ..net.github_client import GitHubReleaseManager, normalize_brand, normalize_version
from ..net.ota_client import OpenHVACOTAClient
from .node_health import BusLink, resolve_bus_link

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)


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

        self._flash_lock = asyncio.Lock()
        self._active_flash_task: asyncio.Task[Any] | None = None
        self._trial_event = asyncio.Event()
        self._trial_started: bool = False
        self._trial_sealed: bool = False
        self._trial_rollback_reason: str | None = None
        self._trial_slot: str | None = None
        self._trial_version: str | None = None
        # Post-OTA AC handshake verdict of the last successful flash: "ok" | "none" | None.
        self.ac_response: str | None = None

    def handle_lifecycle_event(self, event_type: str, data: dict[str, Any]) -> None:
        """Fast-track handle firmware lifecycle events emitted from the board."""
        if event_type == "flash_stability_sealed":
            self._trial_sealed = True
            slot = data.get("slot")
            if slot:
                self._trial_slot = slot
                self.node.active_slot = slot
                self.node.async_persist_firmware_state(active_slot=slot)
            if self.node._telemetry.advanced_telemetry is None:
                self.node._telemetry.advanced_telemetry = {}
            self.node._telemetry.advanced_telemetry["flash_status"] = "verified"
            self.node._telemetry.advanced_telemetry["trial_remaining_s"] = 0
            self._trial_event.set()
        elif event_type == "ota_rollback":
            self._trial_rollback_reason = (
                data.get("reason") or data.get("fail_reason") or "ota_rollback_triggered"
            )
            reverted_slot = data.get("reverted_slot") or data.get("running_slot")
            if reverted_slot:
                self._trial_slot = reverted_slot
                self.node.active_slot = reverted_slot
                self.node.async_persist_firmware_state(active_slot=reverted_slot)
            if self.node._telemetry.advanced_telemetry is None:
                self.node._telemetry.advanced_telemetry = {}
            self.node._telemetry.advanced_telemetry["flash_status"] = "rolled_back"
            self.node._telemetry.advanced_telemetry["trial_remaining_s"] = 0
            self._trial_event.set()
        elif event_type == "ota_trial_started":
            self._trial_started = True
            slot = data.get("slot") or "ota_1"
            version = data.get("version") or "unknown"
            self._trial_slot = slot
            self._trial_version = version
            self.node.active_slot = slot
            if version != "unknown":
                self.node.installed_version = normalize_version(version)
                self.node.async_persist_firmware_state(
                    active_slot=slot, firmware_version=self.node.installed_version
                )
            if self.node._telemetry.advanced_telemetry is None:
                self.node._telemetry.advanced_telemetry = {}
            self.node._telemetry.advanced_telemetry["flash_status"] = "verifying"
            self.node._telemetry.advanced_telemetry["trial_remaining_s"] = int(data.get("probation_s", 30))
            self._trial_event.set()
            if hasattr(self.node, "_telemetry") and self.node._telemetry:
                self.node._telemetry.trigger_wake()
            if self.ota_in_progress:
                self.dispatch_progress(
                    OtaState.VERIFYING_SLOT,
                    100.0,
                    f"Probation: Qualifying stability on {slot} ({version})...",
                )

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

    @ota_in_progress.setter
    def ota_in_progress(self, val: bool) -> None:
        """Legacy setter for backward compatibility."""
        if not val and self._state not in (OtaState.IDLE, OtaState.COMPLETED, OtaState.FAILED):
            self._state = OtaState.IDLE
        elif val and self._state == OtaState.IDLE:
            self._state = OtaState.FLASHING

    def dispatch_progress(self, state: OtaState | bool, progress: float, status: str) -> None:
        """Broadcast live OTA operation progress through the node and hub."""
        if isinstance(state, bool):
            if state:
                lower = status.lower()
                if "download" in lower:
                    new_state = OtaState.DOWNLOADING
                elif "sha" in lower or "verif" in lower and progress < 100:
                    new_state = OtaState.VERIFYING
                elif "reboot" in lower:
                    new_state = OtaState.REBOOTING
                elif "slot" in lower or "partition" in lower:
                    new_state = OtaState.VERIFYING_SLOT
                else:
                    new_state = OtaState.FLASHING
            else:
                lower = status.lower()
                if "error" in lower or "failed" in lower:
                    new_state = OtaState.FAILED
                elif progress >= 100.0 or "updated" in lower or "success" in lower:
                    new_state = OtaState.COMPLETED
                else:
                    new_state = OtaState.IDLE
        else:
            new_state = state

        self._state = new_state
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
            flash_status = getattr(self.node, "flash_status", None)
            if isinstance(flash_status, str):
                payload["flash_status"] = flash_status
            self.node.hub.async_dispatch("ota_progress", payload)

    def _dispatch_progress(self, state: OtaState | bool, progress: float, status: str) -> None:
        """Internal dispatch delegate ensuring instance method resolution."""
        self.dispatch_progress(state, progress, status)

    async def async_flash_target_firmware(
        self, brand: str | None = None, version: str | None = None
    ) -> bool:
        """Download binary from GitHub and stream chunks directly over LAN port 3232."""
        if self._flash_lock.locked() or self.ota_in_progress:
            _LOGGER.warning(
                "OTA update is already running on %s; ignoring duplicate trigger",
                self.node.host,
            )
            return False

        async with self._flash_lock:
            parent_connected = (
                self.node.presence.is_parent_available() is True
                if self.node.presence and hasattr(self.node.presence, "is_parent_available")
                else False
            )
            if not self.node.evaluate_is_online() and not parent_connected:
                raise UpdateFailed(
                    f"Device at {self.node.host} is offline / unreachable. Please check power and Wi-Fi."
                )

            brand_to_flash = normalize_brand(brand or self.node.target_brand or self.node.brand)
            raw_version = version
            if not raw_version and hasattr(self.node, "resolve_brand_target"):
                # Brand-aware, track-strict default: the target brand's release on this device's track.
                target_rel = self.node.resolve_brand_target(brand_to_flash)
                if target_rel is not None:
                    raw_version = target_rel.version
            if not raw_version and brand_to_flash == normalize_brand(self.node.brand):
                raw_version = self.node.target_firmware_version
            if not raw_version:
                same_brand = brand_to_flash == normalize_brand(self.node.brand)
                if same_brand and self.node.available_releases:
                    raw_version = self.node.available_releases[0]
                else:
                    raise UpdateFailed(
                        f"No firmware releases published on Git for brand '{brand_to_flash}' on {self.node.host}"
                    )
            version_to_flash = normalize_version(raw_version)

            self._active_flash_task = asyncio.current_task()
            self._dispatch_progress(OtaState.DOWNLOADING, 0.0, f"Downloading {brand_to_flash} {version_to_flash}...")

            try:
                # 1. Download & verify SHA-256 against release manifest
                binary_path, _ = await self.github_manager.async_download_binary(
                    version_to_flash, brand_to_flash, self.node.board_rev
                )
                if not binary_path:
                    token = self.github_manager._resolve_token()
                    token_hint = (
                        ""
                        if token
                        else " (Repository may be private; please configure a GitHub Token in LinkerLabs options)"
                    )
                    raise UpdateFailed(
                        f"Failed to resolve and download firmware for brand '{brand_to_flash}' from release '{version_to_flash}'{token_hint}"
                    )

                # 2. Brand switch: the HVAC recipe in NVS belongs to the old brand's UART
                #    (baud/parity/inversion) and survives OTA. Wipe it so the new firmware boots
                #    on its own compiled UART profile. Best effort: older builds lack the service.
                recipe_cleared = False
                if brand_to_flash != normalize_brand(self.node.brand or ""):
                    recipe_cleared = await self._async_clear_recipe_for_brand_switch()

                try:
                    return await self._async_stream_and_verify(
                        binary_path, brand=brand_to_flash, version=version_to_flash
                    )
                except Exception:
                    if recipe_cleared and self._state not in (
                        OtaState.REBOOTING,
                        OtaState.VERIFYING_SLOT,
                        OtaState.AWAITING_AC,
                    ):
                        # The reset applied firmware defaults (9600 8N1) live on the old image.
                        # Reboot so the old firmware comes back on its compiled UART profile.
                        # Background task: the restart FSM waits for reconnect; don't hold the OTA lock.
                        if hasattr(self.hass, "async_create_task"):
                            self.hass.async_create_task(self._async_restart_after_aborted_switch())
                    raise
            except Exception as err:
                _LOGGER.error("OTA update failed for %s: %s", self.node.host, err, exc_info=True)
                self._dispatch_progress(OtaState.FAILED, self.ota_progress_percentage, f"Error: {err}")
                raise UpdateFailed(f"OTA update failed: {err}") from err
            finally:
                self._active_flash_task = None
                if self._state not in (OtaState.COMPLETED, OtaState.FAILED):
                    self._state = OtaState.IDLE
                self.node.async_notify_listeners()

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

    async def async_flash_manual_binary(self, staging_id: str) -> bool:
        """Stream a staged manual OTA binary image over port 3232, monitor reboot, and verify edge slot."""
        if self._flash_lock.locked() or self.ota_in_progress:
            _LOGGER.warning(
                "OTA update is already running on %s; ignoring duplicate trigger",
                self.node.host,
            )
            return False

        if not self.node.hub or not hasattr(self.node.hub, "manual_ota"):
            raise UpdateFailed("Manual OTA manager not available on fleet hub")

        staged_info = self.node.hub.manual_ota.get_staged_binary(staging_id)
        if not staged_info or not staged_info.file_path.is_file():
            raise UpdateFailed(f"Staged firmware binary '{staging_id}' has expired or was not found on disk")

        _LOGGER.info(
            "Initiating manual OTA flash for %s with staged image %s (brand=%s, ver=%s)",
            self.node.mac,
            staging_id,
            staged_info.brand,
            staged_info.version,
        )

        async with self._flash_lock:
            parent_connected = (
                self.node.presence.is_parent_available() is True
                if self.node.presence and hasattr(self.node.presence, "is_parent_available")
                else False
            )
            if not self.node.evaluate_is_online() and not parent_connected:
                raise UpdateFailed(
                    f"Device at {self.node.host} is offline / unreachable. Please check power and Wi-Fi."
                )

            self._active_flash_task = asyncio.current_task()
            try:
                return await self._async_stream_and_verify(
                    staged_info.file_path,
                    brand=staged_info.brand,
                    version=staged_info.version,
                )
            except Exception as err:
                _LOGGER.error("Manual OTA update failed for %s: %s", self.node.host, err, exc_info=True)
                self._dispatch_progress(OtaState.FAILED, self.ota_progress_percentage, f"Error: {err}")
                raise UpdateFailed(f"Manual OTA update failed: {err}") from err
            finally:
                self._active_flash_task = None
                if self._state not in (OtaState.COMPLETED, OtaState.FAILED):
                    self._state = OtaState.IDLE
                self.node.async_notify_listeners()
                await self.node.hub.manual_ota.async_remove_staged(staging_id)

    async def async_flash_binary_image(
        self,
        binary_path: Path | str,
        brand: str = "custom",
        version: str = "custom",
    ) -> bool:
        """Public entry point to flash any arbitrary validated binary image directly."""
        if self._flash_lock.locked() or self.ota_in_progress:
            _LOGGER.warning(
                "OTA update is already running on %s; ignoring duplicate trigger",
                self.node.host,
            )
            return False

        async with self._flash_lock:
            parent_connected = (
                self.node.presence.is_parent_available() is True
                if self.node.presence and hasattr(self.node.presence, "is_parent_available")
                else False
            )
            if not self.node.evaluate_is_online() and not parent_connected:
                raise UpdateFailed(
                    f"Device at {self.node.host} is offline / unreachable. Please check power and Wi-Fi."
                )

            self._active_flash_task = asyncio.current_task()
            try:
                return await self._async_stream_and_verify(binary_path, brand=brand, version=version)
            except Exception as err:
                _LOGGER.error("Binary flash failed for %s: %s", self.node.host, err, exc_info=True)
                self._dispatch_progress(OtaState.FAILED, self.ota_progress_percentage, f"Error: {err}")
                raise UpdateFailed(f"OTA flash failed: {err}") from err
            finally:
                self._active_flash_task = None
                if self._state not in (OtaState.COMPLETED, OtaState.FAILED):
                    self._state = OtaState.IDLE
                self.node.async_notify_listeners()

    async def _async_stream_and_verify(
        self,
        binary_path: Path | str,
        brand: str,
        version: str,
    ) -> bool:
        """Internal worker executing TCP port 3232 push, reboot polling, and edge qualification."""
        brand_to_flash = normalize_brand(brand)
        version_to_flash = normalize_version(version)

        self._dispatch_progress(
            OtaState.VERIFYING,
            self.ota_progress_percentage,
            "Connecting to ESPHome OTA socket (port 3232)...",
        )

        def _on_progress(pct: float) -> None:
            self._dispatch_progress(OtaState.FLASHING, pct, f"Writing partition ({int(pct)}%)...")

        # Stream binary using ESPHome native OTA Protocol v2
        self.ota_client.host = self.node.host
        self.ota_client.port = self.node.ota_port
        self.ota_client.password = self.node.password
        session = async_get_clientsession(self.hass)
        await self.ota_client.async_flash_binary_resilient(
            binary_path, session=session, progress_callback=_on_progress
        )

        old_slot = self.node.active_slot
        target_slot = "ota_1" if old_slot == "ota_0" else "ota_0"
        old_version = self.node.installed_version

        self._trial_event.clear()
        self._trial_started = False
        self._trial_sealed = False
        self._trial_rollback_reason = None
        self._trial_slot = None
        self._trial_version = None
        self.ac_response = None
        self._reset_bus_link()

        self._dispatch_progress(OtaState.REBOOTING, 100.0, "Binary written to flash. Awaiting board reboot...")

        _LOGGER.info(
            "OTA binary streamed for %s (%s). Awaiting event-driven maiden reboot...",
            brand_to_flash,
            version_to_flash,
        )

        # 3. Await reboot & reconnection via Event Stream (Zero Polling)
        reconnected = False
        reboot_start = time.monotonic()
        while time.monotonic() - reboot_start < REBOOT_MAX_TIMEOUT_SEC:
            if self._trial_started or self._trial_sealed or self._trial_rollback_reason:
                reconnected = True
                break
            try:
                await asyncio.wait_for(self._trial_event.wait(), timeout=1.0)
                if self._trial_started or self._trial_sealed or self._trial_rollback_reason:
                    reconnected = True
                    break
            except asyncio.TimeoutError:
                pass

            elapsed = int(time.monotonic() - reboot_start)
            # Only consider node.is_online after a minimum grace window (>= 5s) to allow socket drop
            if elapsed >= 5 and self.node.is_online:
                reconnected = True
                break

            if not self._trial_started:
                self._dispatch_progress(
                    OtaState.REBOOTING, 100.0, f"Awaiting board reboot ({elapsed}s)..."
                )

        if reconnected:
            effective_target = self._trial_slot or target_slot
            running_ver = self._trial_version or version_to_flash

            if self._trial_rollback_reason is not None:
                fail_reason = self._trial_rollback_reason
                formatted_reason = format_rollback_reason(fail_reason)
                final_status = f"Update failed: Board rolled back ({formatted_reason})"
                is_success = False
                await self.node.async_set_rollback_alert(
                    reverted_slot=self.node.active_slot or "ota_0",
                    attempted_version=version_to_flash,
                    reason=fail_reason,
                )
                _LOGGER.error(
                    "OTA rollback confirmed via event on %s (%s)",
                    self.node.mac,
                    fail_reason,
                )
            elif self._trial_sealed:
                effective_target = self._trial_slot or target_slot
                self.node.active_slot = effective_target
                self.node.installed_version = running_ver
                self.node.async_persist_firmware_state(
                    firmware_version=running_ver,
                    active_slot=effective_target,
                    brand=brand_to_flash,
                )
                final_status = f"Updated successfully to {brand_to_flash} {running_ver} ({effective_target}) [Sealed]"
                is_success = True
            else:
                self.node.async_persist_firmware_state(
                    firmware_version=running_ver,
                    active_slot=effective_target,
                    brand=brand_to_flash,
                )
                await self.node.async_clear_rollback_alert()
                if hasattr(self.node, "_telemetry") and self.node._telemetry:
                    self.node._telemetry.rpc.invalidate_slice()
                    self.node._telemetry.trigger_wake()
                    if hasattr(self.hass, "async_create_task"):
                        self.hass.async_create_task(self.node._telemetry.async_fetch_static_baseline())
                _LOGGER.info(
                    "OTA update confirmed booting on %s in trial mode (%s on %s). Entering probation qualification...",
                    self.node.mac,
                    running_ver,
                    effective_target,
                )
                is_success = await self.async_watch_trial_qualification(
                    target_slot=effective_target,
                    expected_version=running_ver,
                    brand=brand_to_flash,
                )
                if is_success:
                    final_status = f"Updated successfully to {brand_to_flash} {running_ver} ({effective_target}) [Sealed]"
                else:
                    final_status = self.status_message
        else:
            final_status = f"Firmware written, but board did not reconnect within {REBOOT_MAX_TIMEOUT_SEC}s"
            is_success = False
            _LOGGER.warning("OTA post-flight reachability timeout for %s", self.node.mac)

        if is_success:
            # The firmware is installed and sealed; now confirm the AC actually answers.
            # A silent bus does not fail the update (the image is good) — it surfaces as
            # NodeHealth.NO_AC_RESPONSE so the user can check the cable or pick another brand.
            ac_ok = await self._async_await_ac_response()
            self.ac_response = "ok" if ac_ok else "none"
            if not ac_ok:
                final_status = f"{final_status} - AC not responding"

        final_state = OtaState.COMPLETED if is_success else OtaState.FAILED
        self._dispatch_progress(final_state, 100.0, final_status)
        if self.node.hub:
            active_node = self.node.hub.get_node(self.node.clean_mac) or self.node
            self.node.hub.async_dispatch("node_updated", {"node": active_node.to_dict()})

        if is_success:
            async def _async_reset_ota_idle() -> None:
                await asyncio.sleep(5.0)
                if self._state == OtaState.COMPLETED:
                    self._state = OtaState.IDLE
                    self.status_message = "Idle"
                    self._trial_started = False
                    self._trial_sealed = False
                    self._dispatch_progress(OtaState.IDLE, 0.0, "Idle")
                    if self.node.hub:
                        active = self.node.hub.get_node(self.node.clean_mac) or self.node
                        self.node.hub.async_dispatch("node_updated", {"node": active.to_dict()})

            if hasattr(self.hass, "async_create_task"):
                self.hass.async_create_task(_async_reset_ota_idle())

        return is_success

    def _reset_bus_link(self) -> None:
        """Drop the pre-flash bus verdict so the post-flash AC check can't pass on stale data."""
        telemetry = getattr(self.node, "_telemetry", None)
        if telemetry is None:
            return
        if telemetry.advanced_telemetry:
            telemetry.advanced_telemetry.pop("bus_status", None)
            telemetry.advanced_telemetry.pop("cable_disconnected", None)
        if hasattr(telemetry, "cable_disconnected"):
            telemetry.cable_disconnected = False

    async def _async_await_ac_response(self) -> bool:
        """Wait for the freshly flashed protocol engine to report a working HVAC bus."""
        total = int(AC_RESPONSE_TIMEOUT_SEC)
        telemetry = getattr(self.node, "_telemetry", None)
        if telemetry is not None and hasattr(telemetry, "trigger_wake"):
            telemetry.trigger_wake()
        for elapsed in range(total):
            link = resolve_bus_link(self.node.advanced_telemetry)
            if link == BusLink.OK:
                return True
            if link == BusLink.SILENT and elapsed >= 10:
                # Firmware has positively reported a dead bus for a while; stop waiting.
                return False
            self._dispatch_progress(
                OtaState.AWAITING_AC,
                100.0,
                f"Waiting for the AC to respond ({total - elapsed}s)...",
            )
            await asyncio.sleep(1.0)
        return resolve_bus_link(self.node.advanced_telemetry) == BusLink.OK

    async def async_cancel_flash(self) -> bool:
        """Cancel an in-flight OTA streaming operation if running."""
        if not self.ota_in_progress:
            return False

        _LOGGER.info("Cancelling OTA update in progress for node %s", self.node.node_id)
        if self._active_flash_task and not self._active_flash_task.done():
            self._active_flash_task.cancel()

        self._dispatch_progress(OtaState.FAILED, self.ota_progress_percentage, "Flashing cancelled by user")
        return True

    async def async_watch_trial_qualification(
        self,
        target_slot: str,
        expected_version: str,
        brand: str,
        initial_verdict: dict[str, Any] | None = None,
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
        self._dispatch_progress(
            OtaState.VERIFYING_SLOT,
            100.0,
            "Probation: Qualifying stability (30s remaining)...",
        )

        # Passive watchdog up to 45 seconds (30s probation window + 15s dead-man buffer)
        while time.monotonic() - watch_start < 45.0:
            if self._trial_sealed:
                _LOGGER.info("Trial stability sealed via authoritative event for %s", self.node.mac)
                if self.node._telemetry.advanced_telemetry is None:
                    self.node._telemetry.advanced_telemetry = {}
                self.node._telemetry.advanced_telemetry["flash_status"] = "verified"
                self.node._telemetry.advanced_telemetry["trial_remaining_s"] = 0
                await self.node.async_clear_rollback_alert()
                if self.node.hub:
                    self.node.hub.async_dispatch("node_updated", {"node": self.node.to_dict()})
                return True

            if self._trial_rollback_reason is not None:
                fail_reason = self._trial_rollback_reason
                formatted_reason = format_rollback_reason(fail_reason)
                if self.node._telemetry.advanced_telemetry is None:
                    self.node._telemetry.advanced_telemetry = {}
                self.node._telemetry.advanced_telemetry["flash_status"] = "rolled_back"
                self.node._telemetry.advanced_telemetry["fail_reason"] = fail_reason
                self.node._telemetry.advanced_telemetry["trial_remaining_s"] = 0
                self._dispatch_progress(
                    OtaState.FAILED,
                    100.0,
                    f"Update rolled back: {formatted_reason}. Reverted to safe partition",
                )
                return False

            # Pure event wait without any network polling RPC
            try:
                await asyncio.wait_for(self._trial_event.wait(), timeout=1.0)
                self._trial_event.clear()
            except asyncio.TimeoutError:
                pass

            if self._trial_sealed:
                if self.node._telemetry.advanced_telemetry is None:
                    self.node._telemetry.advanced_telemetry = {}
                self.node._telemetry.advanced_telemetry["flash_status"] = "verified"
                self.node._telemetry.advanced_telemetry["trial_remaining_s"] = 0
                await self.node.async_clear_rollback_alert()
                if self.node.hub:
                    self.node.hub.async_dispatch("node_updated", {"node": self.node.to_dict()})
                return True

            if self._trial_rollback_reason is not None:
                fail_reason = self._trial_rollback_reason
                formatted_reason = format_rollback_reason(fail_reason)
                if self.node._telemetry.advanced_telemetry is None:
                    self.node._telemetry.advanced_telemetry = {}
                self.node._telemetry.advanced_telemetry["flash_status"] = "rolled_back"
                self.node._telemetry.advanced_telemetry["fail_reason"] = fail_reason
                self.node._telemetry.advanced_telemetry["trial_remaining_s"] = 0
                self._dispatch_progress(
                    OtaState.FAILED,
                    100.0,
                    f"Update rolled back: {formatted_reason}. Reverted to safe partition",
                )
                return False

            elapsed_watch = time.monotonic() - watch_start
            rem = int(max(0, 30.0 - elapsed_watch))
            msg = f"Probation: Qualifying stability ({rem}s remaining)..."
            self._dispatch_progress(OtaState.VERIFYING_SLOT, 100.0, msg)

        _LOGGER.warning(
            "Trial qualification watch for %s reached dead-man deadline without explicit sealed or rollback event",
            self.node.mac,
        )
        return False
