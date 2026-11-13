"""Node OTA Firmware Flashing and Verification Manager for OpenHVAC."""

from __future__ import annotations

import asyncio
from collections.abc import Awaitable, Callable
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

        self.ota_in_progress: bool = False
        self.ota_progress_percentage: float = 0.0
        self.status_message: str = "Idle"

        self._flash_lock = asyncio.Lock()
        self._active_flash_task: asyncio.Task[Any] | None = None

    def dispatch_progress(self, in_progress: bool, progress: float, status: str) -> None:
        """Broadcast live OTA or partition operation progress through the node and hub."""
        self.ota_in_progress = in_progress
        self.ota_progress_percentage = progress
        self.status_message = status
        self.node.async_notify_listeners()
        if self.node.hub:
            self.node.hub.async_dispatch(
                "ota_progress",
                {
                    "node_id": self.node.node_id,
                    "entry_id": self.node.entry_id,
                    "in_progress": in_progress,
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
            version_to_flash = normalize_version(
                version
                or self.node.target_firmware_version
                or (
                    self.node.available_releases[0]
                    if self.node.available_releases
                    else self.node.installed_version
                )
            )

            self._active_flash_task = asyncio.current_task()
            self._dispatch_progress(True, 0.0, f"Downloading {brand_to_flash} {version_to_flash}...")

            def _on_progress(pct: float) -> None:
                self._dispatch_progress(True, pct, f"Writing partition ({int(pct)}%)...")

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
                    True,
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

                self._dispatch_progress(True, 100.0, "Binary streamed. Board rebooting...")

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
                        True, 100.0, f"Awaiting board reboot ({elapsed}s)..."
                    )

                    if await self.node.async_check_reachability(timeout=PROBE_TIMEOUT_EXTENDED):
                        reconnected = True
                        break
                    await asyncio.sleep(REBOOT_POLL_INTERVAL_SEC)

                if reconnected:
                    self._dispatch_progress(
                        True, 100.0, "Reconnected! Verifying active partition & firmware version..."
                    )

                    # Settle window for daemon and mDNS
                    await asyncio.sleep(POST_RECONNECT_TELEMETRY_DELAY_SEC)

                    telemetry = await self.node.async_request_advanced_telemetry(timeout=TELEMETRY_RPC_TIMEOUT_SEC)
                    running_slot = telemetry.get("active_slot") or self.node.active_slot
                    running_ver = telemetry.get("firmware_version") or self.node.installed_version

                    if running_slot == target_slot or running_ver == version_to_flash:
                        self.node.active_slot = running_slot
                        self.node.installed_version = running_ver
                        self.node.brand = brand_to_flash
                        final_status = f"Updated successfully to {brand_to_flash} {version_to_flash} ({running_slot})"
                        _LOGGER.info(
                            "OTA update confirmed successful on %s: running %s on %s",
                            self.node.mac,
                            running_ver,
                            running_slot,
                        )
                    elif running_slot == old_slot and running_ver == old_version:
                        final_status = f"Update failed: Board rolled back to safe partition {old_slot} ({old_version})"
                        _LOGGER.error(
                            "OTA rollback detected on %s: board reverted to %s on %s",
                            self.node.mac,
                            running_ver,
                            running_slot,
                        )
                    else:
                        self.node.active_slot = target_slot
                        self.node.installed_version = version_to_flash
                        self.node.brand = brand_to_flash
                        final_status = f"Updated to {brand_to_flash} {version_to_flash}"
                else:
                    final_status = "Firmware written, but board did not reconnect within 45s"
                    _LOGGER.warning("OTA post-flight reachability timeout for %s", self.node.mac)

                self._dispatch_progress(False, 100.0, final_status)
                if self.node.hub:
                    self.node.hub.async_dispatch("node_updated", {"node": self.node.to_dict()})
                return True

            except Exception as err:
                _LOGGER.error("OTA update failed for %s: %s", self.node.host, err, exc_info=True)
                self._dispatch_progress(False, self.ota_progress_percentage, f"Error: {err}")
                raise UpdateFailed(f"OTA update failed: {err}") from err

            finally:
                self._active_flash_task = None
                self.ota_in_progress = False
                self.node.async_notify_listeners()

    async def async_cancel_flash(self) -> bool:
        """Cancel an in-flight OTA streaming operation if running."""
        if not self.ota_in_progress:
            return False

        _LOGGER.info("Cancelling OTA update in progress for node %s", self.node.node_id)
        if self._active_flash_task and not self._active_flash_task.done():
            self._active_flash_task.cancel()

        self._dispatch_progress(False, self.ota_progress_percentage, "Flashing cancelled by user")
        return True
