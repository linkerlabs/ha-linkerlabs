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
    DEFAULT_OTA_PORT,
    POST_RECONNECT_TELEMETRY_DELAY_SEC,
    PROBE_TIMEOUT_EXTENDED,
    REBOOT_INITIAL_SETTLE_SEC,
    REBOOT_MAX_TIMEOUT_SEC,
    REBOOT_POLL_INTERVAL_SEC,
    TELEMETRY_RPC_TIMEOUT_SEC,
)
from ..net.github_client import GitHubReleaseManager, normalize_brand, normalize_version
from ..net.ota_client import OpenHVACOTAClient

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

    @property
    def state(self) -> OtaState:
        """Return the discrete OTA state."""
        return self._state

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
            self.node.hub.async_dispatch(
                "ota_progress",
                {
                    "node_id": self.node.node_id,
                    "entry_id": self.node.entry_id,
                    "in_progress": self.ota_in_progress,
                    "state": self._state.value,
                    "progress": progress,
                    "status": status,
                },
            )

    _dispatch_progress = dispatch_progress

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
            if not self.node.evaluate_is_online():
                raise UpdateFailed(
                    f"Device at {self.node.host} is offline / unreachable. Please check power and Wi-Fi."
                )

            brand_to_flash = normalize_brand(brand or self.node.target_brand or self.node.brand)
            raw_version = version or self.node.target_firmware_version
            if not raw_version:
                if self.node.available_releases:
                    raw_version = self.node.available_releases[0]
                else:
                    raise UpdateFailed(
                        f"No firmware releases published on Git for brand '{brand_to_flash}' on {self.node.host}"
                    )
            version_to_flash = normalize_version(raw_version)

            self._active_flash_task = asyncio.current_task()
            self._dispatch_progress(OtaState.DOWNLOADING, 0.0, f"Downloading {brand_to_flash} {version_to_flash}...")

            def _on_progress(pct: float) -> None:
                self._dispatch_progress(OtaState.FLASHING, pct, f"Writing partition ({int(pct)}%)...")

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

                self._dispatch_progress(
                    OtaState.VERIFYING,
                    self.ota_progress_percentage,
                    "Connecting to ESPHome OTA socket (port 3232)...",
                )

                # 2. Stream binary using ESPHome native OTA Protocol v2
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

                self._dispatch_progress(OtaState.REBOOTING, 100.0, "Binary streamed. Board rebooting...")

                _LOGGER.info(
                    "OTA binary streamed for %s (%s). Entering post-OTA verification loop...",
                    brand_to_flash,
                    version_to_flash,
                )

                # 3. Await reboot & reconnection
                await asyncio.sleep(REBOOT_INITIAL_SETTLE_SEC)
                reconnected = False
                reboot_start = time.monotonic()
                while time.monotonic() - reboot_start < REBOOT_MAX_TIMEOUT_SEC:
                    elapsed = int(time.monotonic() - reboot_start)
                    self._dispatch_progress(
                        OtaState.REBOOTING, 100.0, f"Awaiting board reboot ({elapsed}s)..."
                    )

                    if self.node.is_online or await self.node.async_check_reachability(timeout=PROBE_TIMEOUT_EXTENDED):
                        reconnected = True
                        break
                    await asyncio.sleep(REBOOT_POLL_INTERVAL_SEC)

                if reconnected:
                    self._dispatch_progress(
                        OtaState.VERIFYING_SLOT, 100.0, "Reconnected! Querying edge bootloader verdict..."
                    )

                    # Settle window for daemon and mDNS
                    await asyncio.sleep(POST_RECONNECT_TELEMETRY_DELAY_SEC)

                    # 1. Direct subpath query (< 10 ms roundtrip over LAN socket)
                    # is_verdict_query=True bypasses the flash shield completely
                    verdict = await self.node.async_request_advanced_telemetry(
                        subpath="flash", timeout=TELEMETRY_RPC_TIMEOUT_SEC, force=True, is_verdict_query=True
                    )
                    flash_status = verdict.get("flash_status")
                    fail_reason = verdict.get("fail_reason", "none")
                    running_slot = verdict.get("running_slot") or verdict.get("active_slot")
                    running_ver = verdict.get("firmware_version")

                    # 2. Strict Edge Verdict Evaluation
                    # If the board booted into target_slot, it is either "verifying" (30s trial) or "verified"
                    if not verdict or not running_slot or not flash_status:
                        final_status = "Post-OTA verification failed: No flash verdict received from board"
                        is_success = False
                        _LOGGER.warning("OTA post-flight verdict missing from %s (verdict=%s)", self.node.mac, verdict)
                    elif running_slot == target_slot and flash_status in ("verified", "verifying"):
                        self.node.async_persist_firmware_state(
                            firmware_version=running_ver or version_to_flash,
                            active_slot=running_slot,
                            brand=brand_to_flash,
                        )
                        # Clear any previous rollback alert on this node since a new flash succeeded
                        await self.node.async_clear_rollback_alert()
                        final_status = f"Updated successfully to {brand_to_flash} {version_to_flash} ({running_slot})"
                        is_success = True
                        _LOGGER.info(
                            "OTA update confirmed successful on %s: running %s on %s (flash_status=%s)",
                            self.node.mac,
                            running_ver or version_to_flash,
                            running_slot,
                            flash_status,
                        )
                        # Launch non-blocking background trial watcher if currently qualifying in trial mode
                        if flash_status == "verifying" and hasattr(self.hass, "async_create_task"):
                            self.hass.async_create_task(
                                self.async_watch_trial_qualification(
                                    target_slot=target_slot,
                                    expected_version=version_to_flash,
                                    brand=brand_to_flash,
                                ),
                                name=f"openhvac_trial_watch_{self.node.clean_mac}",
                            )
                    elif flash_status == "rolled_back" or fail_reason == "ota_rollback_triggered":
                        final_status = f"Update failed: Board rolled back to safe partition {running_slot} ({fail_reason})"
                        is_success = False
                        await self.node.async_set_rollback_alert(
                            reverted_slot=running_slot,
                            attempted_version=version_to_flash,
                            reason=fail_reason,
                        )
                        _LOGGER.error(
                            "OTA rollback confirmed by ESP-IDF on %s: board reverted to %s on %s (%s)",
                            self.node.mac,
                            running_ver,
                            running_slot,
                            fail_reason,
                        )
                    else:
                        final_status = f"Boot degraded on {running_slot}: {fail_reason}"
                        is_success = False
                else:
                    final_status = "Firmware written, but board did not reconnect within 45s"
                    is_success = False
                    _LOGGER.warning("OTA post-flight reachability timeout for %s", self.node.mac)

                final_state = OtaState.COMPLETED if is_success else OtaState.FAILED
                self._dispatch_progress(final_state, 100.0, final_status)
                if self.node.hub:
                    active_node = self.node.hub.get_node(self.node.clean_mac) or self.node
                    self.node.hub.async_dispatch("node_updated", {"node": active_node.to_dict()})
                return is_success

            except Exception as err:
                _LOGGER.error("OTA update failed for %s: %s", self.node.host, err, exc_info=True)
                self._dispatch_progress(OtaState.FAILED, self.ota_progress_percentage, f"Error: {err}")
                raise UpdateFailed(f"OTA update failed: {err}") from err

            finally:
                self._active_flash_task = None
                if self._state not in (OtaState.COMPLETED, OtaState.FAILED):
                    self._state = OtaState.IDLE
                self.node.async_notify_listeners()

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
        self, target_slot: str, expected_version: str, brand: str
    ) -> None:
        """Non-blocking background observer that watches the 30s ESP-IDF qualification window."""
        _LOGGER.info(
            "Starting non-blocking OTA trial qualification watcher for %s on %s (target: %s %s)",
            self.node.mac,
            target_slot,
            brand,
            expected_version,
        )
        watch_start = time.monotonic()
        # Watch up to 45 seconds (30s trial + 15s grace margin)
        while time.monotonic() - watch_start < 45.0:
            await asyncio.sleep(5.0)
            try:
                verdict = await self.node.async_request_advanced_telemetry(
                    subpath="flash", timeout=TELEMETRY_RPC_TIMEOUT_SEC, force=True, is_verdict_query=True
                )
                flash_status = verdict.get("flash_status")
                fail_reason = verdict.get("fail_reason", "none")
                running_slot = verdict.get("running_slot")

                if flash_status == "verified" and running_slot == target_slot:
                    _LOGGER.info(
                        "OTA trial qualification confirmed VALID by ESP-IDF on %s: %s committed to otadata",
                        self.node.mac,
                        running_slot,
                    )
                    await self.node.async_clear_rollback_alert()
                    if self.node.hub:
                        self.node.hub.async_dispatch("node_updated", {"node": self.node.to_dict()})
                    return

                if flash_status == "rolled_back" or (running_slot and running_slot != target_slot):
                    _LOGGER.error(
                        "OTA trial qualification FAILED on %s: board rolled back from %s to %s (reason: %s)",
                        self.node.mac,
                        target_slot,
                        running_slot,
                        fail_reason,
                    )
                    self.node.async_persist_firmware_state(
                        active_slot=running_slot,
                    )
                    await self.node.async_set_rollback_alert(
                        reverted_slot=running_slot or "ota_0",
                        attempted_version=expected_version,
                        reason=fail_reason if fail_reason != "none" else "ota_rollback_triggered",
                    )
                    if self.node.hub:
                        self.node.hub.async_dispatch("node_updated", {"node": self.node.to_dict()})
                    return

            except Exception as err:
                _LOGGER.debug(
                    "Telemetry query during trial watch for %s transient error: %s",
                    self.node.mac,
                    err,
                )

        _LOGGER.warning(
            "Trial qualification watch for %s reached deadline without explicit rollback or verification",
            self.node.mac,
        )
