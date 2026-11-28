"""Keeps the board's `ota` slice fresh while the running image is on probation.

The slice (`trial_active`, `trial_remaining_s`, `seal_reason`, `wifi_gate`, ...) is the board's own
word on the trial, and the panel gates controls on it. Nothing else asks for it often enough: the
live poller reads another slice. So while a trial runs this reads `ota` every couple of seconds and
stops by itself once the board says the trial is over (sealed or rolled back), the node goes offline,
or the cap is reached.
"""

from __future__ import annotations

import asyncio
import logging
from typing import TYPE_CHECKING, Any

from ..const import TRIAL_POLL_INTERVAL_SEC, TRIAL_POLL_MAX_SEC

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)


class TrialPoller:
    """Polls the `ota` slice for as long as `node.trial_active`."""

    def __init__(
        self,
        node: OpenHVACNodeController,
        interval_s: float = TRIAL_POLL_INTERVAL_SEC,
        max_duration_s: float = TRIAL_POLL_MAX_SEC,
    ) -> None:
        self.node = node
        self.interval_s = interval_s
        self.max_duration_s = max_duration_s
        self._task: asyncio.Task[None] | None = None

    @property
    def running(self) -> bool:
        return self._task is not None and not self._task.done()

    def on_board_payload(self, payload: dict[str, Any]) -> None:
        """Called with every fresh board payload: a trial seen in progress (e.g. after a HA restart) is followed."""
        if "flash_status" in payload:
            self.ensure_running()

    def ensure_running(self) -> None:
        """Start following the trial if one is active and nobody is following it yet."""
        if self.running or not self.node.trial_active:
            return
        hass = self.node.hass
        if hasattr(hass, "async_create_background_task"):
            self._task = hass.async_create_background_task(
                self._run(), name=f"openhvac_trial_{self.node.clean_mac}"
            )
        else:
            self._task = hass.async_create_task(self._run())

    def stop(self) -> None:
        if self._task and not self._task.done():
            self._task.cancel()
        self._task = None

    async def _run(self) -> None:
        loop = asyncio.get_running_loop()
        deadline = loop.time() + self.max_duration_s
        try:
            while self.node.trial_active and self.node.is_online and loop.time() < deadline:
                await self.node.telemetry.async_fetch_ota()
                await asyncio.sleep(self.interval_s)
        except asyncio.CancelledError:
            raise
        except Exception as err:  # noqa: BLE001 - the trial is also reported by events; polling is a refresh
            _LOGGER.debug("Trial poll ended for %s: %s", self.node.mac, err)
