"""Node Telemetry and Diagnostic Metrics Manager for OpenHVAC."""

from __future__ import annotations

import asyncio
import logging
import random
import time
from collections.abc import Callable
from enum import StrEnum
from typing import TYPE_CHECKING, Any

from homeassistant.core import HomeAssistant

from ..const import (
    CONF_TELEMETRY_MODE,
    DEFAULT_TELEMETRY_MODE,
    PROBE_TIMEOUT_HYDRATION,
    TELEMETRY_FAST_TIMEOUT_SEC,
    TELEMETRY_INTERVAL_FOCUSED_ECO,
    TELEMETRY_INTERVAL_FOCUSED_RESPONSIVE,
    TELEMETRY_INTERVAL_RELAXED_ECO,
    TELEMETRY_INTERVAL_RELAXED_RESPONSIVE,
    TELEMETRY_MODE_ECO,
    TELEMETRY_RPC_TIMEOUT_SEC,
)
from .helpers import clean_mac
from .node_history import PrevSlotStatus
from .node_presence import PresenceSignal
from .node_rpc import NodeRpcCoordinator
from .telemetry_pipeline import (
    STALE_BUILD_KEYS,
    TRIAL_OTA_KEYS,
    TelemetrySubpath,
    is_reboot_detected,
    sanitize_telemetry_payload,
    validate_telemetry_subpath,
)

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)

# The board inspects the other OTA slot about 30 s after Wi-Fi; until then `prev_status` is "pending".
HISTORY_INSPECTION_INTERVAL_SEC = 15.0
HISTORY_INSPECTION_ATTEMPTS = 6
# While the boot baseline (identity) has not been read, the poller asks for it again at most this often.
BASELINE_RETRY_INTERVAL_SEC = 15.0


class TelemetryState(StrEnum):
    """Discrete operational states of adaptive telemetry tracking."""

    OFF = "off"
    ECO = "eco"
    REAL = "real"


class NodeTelemetryManager:
    """Manages ESPHome Native API telemetry RPC, payload unpacking, and metadata persistence."""

    def __init__(
        self,
        hass: HomeAssistant,
        mac: str,
        node: OpenHVACNodeController | None = None,
        on_telemetry_updated: Callable[[dict[str, Any]], None] | None = None,
        on_board_payload: Callable[[dict[str, Any]], None] | None = None,
        presence: Any = None,
    ) -> None:
        """Initialize the telemetry manager."""
        self.hass = hass
        self.mac = mac
        self.node = node
        self.presence = presence or (node.presence if node and hasattr(node, "presence") else None)
        self.on_telemetry_updated = on_telemetry_updated
        self.on_board_payload = on_board_payload

        self._state: TelemetryState = TelemetryState.OFF
        self.advanced_telemetry: dict[str, Any] = {}
        self.last_telemetry_snapshot: dict[str, Any] = {}
        # Live state announced by firmware events (bus link, safe recovery) that the board has not
        # yet repeated in its own telemetry. Kept apart from `advanced_telemetry` so that dict and
        # the persisted snapshot only ever hold what the board reported.
        self.live: dict[str, Any] = {}

        self.rpc = NodeRpcCoordinator(hass=hass, mac=mac, node=node, presence=self.presence)
        self._polling_task: asyncio.Task[None] | None = None
        self._wake_event = asyncio.Event()
        self._history_retry_task: asyncio.Task[None] | None = None
        self._baseline_task: asyncio.Future[dict[str, Any]] | None = None
        # True once the board itself has answered the `static` slice this session. Until then the
        # node's identity (brand, firmware, slot) is unknown, which is not the same as "no brand".
        self.baseline_read = False
        # Setup hydration is the first attempt; the poller retries one interval after it.
        self._baseline_attempt_at = time.monotonic()

    @property
    def _rpc_lock(self) -> asyncio.Lock:
        return self.rpc._rpc_lock

    @property
    def effective(self) -> dict[str, Any]:
        """Board telemetry overlaid with live event state: the view health, sensors and the UI read."""
        return {**self.advanced_telemetry, **self.live}

    def set_live(self, **values: Any) -> None:
        """Record state announced by a firmware event until the board reports it itself."""
        self.live.update(values)

    def reset_bus_link(self) -> None:
        """Forget the bus link verdict (board-reported and event-derived) so a fresh one is required."""
        for key in ("bus_status", "cable_disconnected"):
            self.advanced_telemetry.pop(key, None)
            self.live.pop(key, None)

    def forget_boot_state(self) -> None:
        """A new image is running: drop what only the previous boot could know, and force fresh slices.

        Build identity and the per-boot trial state would otherwise be shown (and acted on) until the
        board's next report, and a stale `running_slot` would keep overriding the slot a lifecycle
        event confirmed. The fresh values arrive with the boot baseline.
        """
        for key in (*STALE_BUILD_KEYS, *TRIAL_OTA_KEYS):
            self.advanced_telemetry.pop(key, None)
            self.live.pop(key, None)
        self.baseline_read = False
        self.rpc.invalidate_slice()

    def hydrate_metadata(self, meta: dict[str, Any]) -> None:
        """Hydrate last known telemetry snapshot from .storage cache."""
        if "last_telemetry" in meta and isinstance(meta["last_telemetry"], dict):
            self.last_telemetry_snapshot = dict(meta["last_telemetry"])
            if not self.advanced_telemetry:
                self.advanced_telemetry = dict(self.last_telemetry_snapshot)

    def handle_telemetry_event(self, data: dict[str, Any]) -> dict[str, Any]:
        """Process incoming telemetry payload and merge into state snapshot."""
        cleaned = sanitize_telemetry_payload(data)
        if not cleaned:
            return self.advanced_telemetry

        # Boot-Session Invalidation Watchdog: Detect MCU reboot via uptime sag or boot counter increment
        is_reboot = is_reboot_detected(
            new_uptime_s=cleaned.get("uptime_s"),
            last_uptime_s=self.advanced_telemetry.get("uptime_s"),
            new_boot_count=cleaned.get("boot_count"),
            last_boot_count=self.advanced_telemetry.get("boot_count"),
        )
        if is_reboot:
            _LOGGER.info(
                "Hardware reboot detected on OpenHVAC device %s. Invalidating static telemetry baseline.",
                self.mac,
            )
            self.forget_boot_state()
            if hasattr(self.hass, "async_create_task"):
                self.hass.async_create_task(self.async_fetch_boot_baseline())

        self.advanced_telemetry.update(cleaned)
        for key in cleaned:
            self.live.pop(key, None)  # the board's own report supersedes the event-derived value
        if self.on_board_payload:
            self.on_board_payload(cleaned)
        self.last_telemetry_snapshot = dict(self.advanced_telemetry)

        if self.presence:
            self.presence.signal(PresenceSignal.HEARTBEAT)
        elif self.node and hasattr(self.node, "presence"):
            self.node.presence.signal(PresenceSignal.HEARTBEAT)

        if self.on_telemetry_updated:
            self.on_telemetry_updated(self.advanced_telemetry)

        return self.advanced_telemetry

    def _resolve_telemetry_service_name(
        self, esphome_services: dict[str, Any] | None = None
    ) -> str | None:
        """Resolve the exact esphome service name for this device delegating to flight coordinator."""
        return self.rpc.resolve_telemetry_service_name(esphome_services)

    async def async_fetch_boot_baseline(
        self, timeout: float = PROBE_TIMEOUT_HYDRATION
    ) -> dict[str, Any]:
        """Fetch what only changes at boot: static identity/build/calibration, trial state, firmware history.

        Several things announce a boot at once (the trial event, `firmware_changed`, the reboot
        detector); they share one fetch instead of each asking the board three times.
        """
        if self._baseline_task is None or self._baseline_task.done():
            task = asyncio.ensure_future(self._fetch_boot_baseline(timeout))
            task.add_done_callback(lambda _: setattr(self, "_baseline_task", None))
            self._baseline_task = task
        return await asyncio.shield(self._baseline_task)

    async def _fetch_boot_baseline(self, timeout: float) -> dict[str, Any]:
        static = await self.async_request_advanced_telemetry(
            subpath=TelemetrySubpath.STATIC,
            timeout=timeout,
            force=True,
        )
        # A cached answer (no service yet, board unreachable) is not the board speaking.
        self.baseline_read = bool(static) and not static.get("_cached")
        if not self.baseline_read:
            self._note_baseline_missing()
        await self.async_fetch_ota(timeout=timeout)
        await self.async_fetch_history(timeout=timeout)
        return static

    def _note_baseline_missing(self) -> None:
        """Say in the activity trail that the identity read came back empty (it is retried by the poller)."""
        self.rpc.note("baseline_missing")

    async def _async_retry_baseline(self) -> None:
        """Poller hook: the identity read failed earlier; ask again, but not on every tick."""
        now = time.monotonic()
        if self.baseline_read or now - self._baseline_attempt_at < BASELINE_RETRY_INTERVAL_SEC:
            return
        self._baseline_attempt_at = now
        await self.async_fetch_boot_baseline()

    async def async_fetch_ota(self, timeout: float = PROBE_TIMEOUT_HYDRATION) -> dict[str, Any]:
        """Fetch the `ota` slice now: running slot, trial state, seal/rollback reason, Wi-Fi gate verdict."""
        return await self.async_request_advanced_telemetry(
            subpath=TelemetrySubpath.OTA,
            timeout=timeout,
            force=True,
        )

    async def async_fetch_history(self, timeout: float = PROBE_TIMEOUT_HYDRATION) -> dict[str, Any]:
        """Fetch the firmware history slice; while the board still reports `pending`, look again later."""
        history = await self.async_request_advanced_telemetry(
            subpath=TelemetrySubpath.HISTORY,
            timeout=timeout,
            force=True,
        )
        if (
            self.advanced_telemetry.get("prev_status") == PrevSlotStatus.PENDING
            and (self._history_retry_task is None or self._history_retry_task.done())
            and hasattr(self.hass, "async_create_task")
        ):
            self._history_retry_task = self.hass.async_create_task(self._async_await_inspection(timeout))
        return history

    async def _async_await_inspection(self, timeout: float) -> None:
        """The board inspects the other slot about 30 s after Wi-Fi: poll until it has a verdict."""
        try:
            for _ in range(HISTORY_INSPECTION_ATTEMPTS):
                await asyncio.sleep(HISTORY_INSPECTION_INTERVAL_SEC)
                await self.async_request_advanced_telemetry(
                    subpath=TelemetrySubpath.HISTORY,
                    timeout=timeout,
                    force=True,
                )
                if self.advanced_telemetry.get("prev_status") != PrevSlotStatus.PENDING:
                    if self.node:
                        self.node.async_notify_listeners()
                    return
        except asyncio.CancelledError:
            raise
        except Exception as err:  # noqa: BLE001 - history is informational
            _LOGGER.debug("History inspection wait ended for %s: %s", self.mac, err)

    async def async_request_advanced_telemetry(
        self,
        subpath: str | TelemetrySubpath = TelemetrySubpath.LIVE,
        timeout: float = TELEMETRY_RPC_TIMEOUT_SEC,
        force: bool = False,
        is_flashing: bool = False,
        is_verdict_query: bool = False,
        caller_is_probe: bool = False,
    ) -> dict[str, Any]:
        """Trigger ESPHome request_telemetry service protected by flight coordinator."""
        validated_subpath = validate_telemetry_subpath(subpath)
        return await self.rpc.async_request_telemetry(
            subpath=validated_subpath,
            timeout=timeout,
            force=force,
            is_flashing=is_flashing,
            is_verdict_query=is_verdict_query,
            caller_is_probe=caller_is_probe,
            get_cached_fn=lambda: dict(self.advanced_telemetry or self.last_telemetry_snapshot),
            on_data_fn=self.handle_telemetry_event,
        )

    @property
    def state(self) -> TelemetryState:
        """Return the current operational telemetry state (off, eco, real)."""
        return self._state

    @property
    def is_focused(self) -> bool:
        """True if this specific node has active UI focus in the hub."""
        node = self.node
        if not node or not node.hub:
            return False
        focused_ids = node.hub.focused_node_ids

        node_keys = (
            getattr(node, "node_id", None),
            getattr(node, "entry_id", None),
            getattr(node, "clean_mac", None),
        )
        return any(k in focused_ids for k in node_keys if k is not None)

    @property
    def effective_interval_s(self) -> float:
        """The single authoritative polling cadence in seconds."""
        if self._state == TelemetryState.OFF:
            return 0.0

        node = self.node
        options = node.entry.options if (node and node.entry and hasattr(node.entry, "options")) else {}
        telemetry_mode = options.get(CONF_TELEMETRY_MODE, DEFAULT_TELEMETRY_MODE)
        is_eco_pref = telemetry_mode == TELEMETRY_MODE_ECO

        if self._state == TelemetryState.REAL or self.is_focused:
            return (
                TELEMETRY_INTERVAL_FOCUSED_ECO if is_eco_pref else TELEMETRY_INTERVAL_FOCUSED_RESPONSIVE
            )
        return (
            TELEMETRY_INTERVAL_RELAXED_ECO if is_eco_pref else TELEMETRY_INTERVAL_RELAXED_RESPONSIVE
        )

    def evaluate_state(self) -> TelemetryState:
        """Evaluate the operational telemetry state based on presence, subscribers, focus, and debug switch."""
        node = self.node
        if not node or not node.is_online:
            return TelemetryState.OFF

        # Routine telemetry is shielded only during active binary streaming (port 3232) and board reboot.
        # Once the board boots into trial probation (VERIFYING_SLOT), routine telemetry is unblocked.
        if node.is_flashing_or_rebooting:
            return TelemetryState.OFF

        has_subscribers = bool(node.hub and getattr(node.hub, "has_active_subscribers", False))
        is_debug = bool(node.is_verbose_debug)

        if not has_subscribers and not is_debug:
            return TelemetryState.OFF

        # REAL state (1.0s) is active when node has UI focus (debug drawer open) OR Verbose Debug switch is ON
        if is_debug or self.is_focused:
            return TelemetryState.REAL

        # Standard viewing mode (card/panel open on dashboard, debug & focus OFF) -> ECO (5.0s)
        return TelemetryState.ECO

    def _transition_to(self, target_state: TelemetryState) -> None:
        """Transition telemetry state and notify if changed."""
        old_state = self._state
        if target_state != old_state:
            self._state = target_state
            _LOGGER.debug(
                "OpenHVAC device %s telemetry state: %s -> %s",
                self.mac,
                old_state.value,
                target_state.value,
            )
            if self.node:
                self.node.async_notify_listeners()
                if self.node.hub:
                    self.node.hub.async_dispatch(
                        "telemetry_state_changed",
                        {
                            "node_id": self.node.node_id,
                            "entry_id": self.node.entry_id,
                            "mac": self.mac,
                            "state": target_state.value,
                        },
                    )

    def trigger_wake(self) -> None:
        """Wake up the poller when presence changes or subscribers connect."""
        self._wake_event.set()

    def async_start_polling(self) -> None:
        """Start adaptive background telemetry poller."""
        if self._polling_task and not self._polling_task.done():
            return
        if hasattr(self.hass, "async_create_background_task"):
            self._polling_task = self.hass.async_create_background_task(
                self._async_polling_loop(),
                name=f"openhvac_telemetry_poll_{clean_mac(self.mac)}",
            )
        elif hasattr(self.hass, "async_create_task"):
            self._polling_task = self.hass.async_create_task(
                self._async_polling_loop(),
            )

    def async_stop_polling(self) -> None:
        """Cancel and clean up the poller task."""
        if self._polling_task and not self._polling_task.done():
            self._polling_task.cancel()
        self._polling_task = None
        if self._history_retry_task and not self._history_retry_task.done():
            self._history_retry_task.cancel()
        self._history_retry_task = None
        self._transition_to(TelemetryState.OFF)

    async def _async_polling_loop(self) -> None:
        """Adaptive loop driven by explicit TelemetryState state machine."""
        _LOGGER.debug("Started adaptive telemetry poller for %s", self.mac)
        first_cycle = True
        while True:
            try:
                node = self.node
                if not node:
                    self._transition_to(TelemetryState.OFF)
                    await asyncio.sleep(2.0)
                    continue

                # 1. Evaluate state transition
                current_state = self.evaluate_state()
                self._transition_to(current_state)

                # 2. Dormancy Gate: In OFF state, suspend polling until wake signal arrives
                if current_state == TelemetryState.OFF:
                    self._wake_event.clear()
                    await self._wake_event.wait()
                    first_cycle = True
                    continue

                # Anti-thundering herd: On initial wake, stagger fleet requests (0.0 to 1.5s based on MAC)
                if first_cycle:
                    first_cycle = False
                    stagger_s = (abs(hash(self.mac)) % 15) * 0.1
                    if stagger_s > 0:
                        await asyncio.sleep(stagger_s)

                # 3. Telemetry RPC execution (ECO or REAL)
                try:
                    await self.async_request_advanced_telemetry(
                        subpath=TelemetrySubpath.LIVE,
                        timeout=TELEMETRY_FAST_TIMEOUT_SEC,
                    )
                except Exception as poll_err:
                    _LOGGER.debug(
                        "Telemetry poll error for %s: %s",
                        self.mac,
                        poll_err,
                    )
                try:
                    await self._async_retry_baseline()
                except Exception as baseline_err:  # noqa: BLE001 - retried on a later tick
                    _LOGGER.debug("Baseline retry failed for %s: %s", self.mac, baseline_err)

                # 4. Adaptive wait driven by single authoritative effective_interval_s with small jitter (±0.25s)
                poll_interval = self.effective_interval_s
                if poll_interval <= 0:
                    poll_interval = 2.0
                jitter = random.uniform(-0.25, 0.25)
                actual_wait = max(0.5, poll_interval + jitter)

                try:
                    await asyncio.wait_for(self._wake_event.wait(), timeout=actual_wait)
                    self._wake_event.clear()
                except TimeoutError:
                    pass

            except asyncio.CancelledError:
                self._transition_to(TelemetryState.OFF)
                break
            except Exception as loop_err:
                _LOGGER.debug("Unexpected error in telemetry loop for %s: %s", self.mac, loop_err)
                await asyncio.sleep(2.0)
