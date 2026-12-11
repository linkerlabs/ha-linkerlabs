"""Reads the board's `ota` slice every 5 s, but ONLY while the trial is extended.

Push-first: a normal trial is counted down locally from `probation_s` / `trial_remaining_s` and ends with
`flash_stability_sealed` or `ota_rollback`, so nothing asks the board. The one exception is `trial_extended`:
the 30 s probation passed without a commit and the board waits for Wi-Fi (up to 300 s). The verdict event can
be lost with the connection in that state, so the slice is read until the trial is no longer extended, the node
goes offline, or the cap is reached.
"""

from __future__ import annotations

import asyncio
import logging
from typing import TYPE_CHECKING

from ..const import TRIAL_POLL_INTERVAL_SEC, TRIAL_POLL_MAX_SEC

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)


class TrialPoller:
    """Polls the `ota` slice for as long as the node's trial is extended."""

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

    @property
    def _extended(self) -> bool:
        trial = self.node.ota.trial
        return trial.trial_active and trial.extended

    def ensure_running(self) -> None:
        """Start polling if the trial is extended and nobody is polling yet (never for a normal trial)."""
        if self.running or not self._extended:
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
            while self._extended and self.node.is_online and loop.time() < deadline:
                await self.node.telemetry.async_fetch_ota()
                await asyncio.sleep(self.interval_s)
        except asyncio.CancelledError:
            raise
        except Exception as err:  # noqa: BLE001 - the verdict is also pushed as an event; polling is a refresh
            _LOGGER.debug("Extended-trial poll ended for %s: %s", self.node.mac, err)
