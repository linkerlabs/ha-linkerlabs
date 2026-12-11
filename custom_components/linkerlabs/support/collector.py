"""The support bundle job: one run per adapter, in phases, cancellable, with the finished zip held for a short while.

The collector only orchestrates. Everything that touches Home Assistant or the board is injected as `SupportSources`
(see `sources.py`), everything that decides what goes into the file is `bundle.py`; so this module is testable with fakes.

Phases (`SupportPhase`, 1:1 with the panel): reading the adapter's slices -> capturing its diagnostic stream for the chosen
window -> packaging -> ready (or failed / cancelled). Progress reaches listeners as the job's `as_dict()` on every change.
"""

from __future__ import annotations

import asyncio
import logging
import secrets
from collections.abc import Awaitable, Callable
from dataclasses import dataclass, field
from datetime import UTC, datetime, timedelta
from enum import StrEnum
from typing import TYPE_CHECKING, Any, Final

from ..failures import FailureCode
from .archive import ArchiveError, build_archive, describe_archive
from .bundle import BundleInput, Gathered, assemble_parts
from .capture import CaptureResult, Subscribe, capture_diag_stream

if TYPE_CHECKING:
    from homeassistant.core import HomeAssistant

_LOGGER = logging.getLogger(__name__)

ALLOWED_DURATIONS: Final = (10, 30, 60)
DEFAULT_DURATION_S: Final = 30
JOB_TTL_S: Final = 600  # a finished bundle is kept this long for the download
SLICE_TIMEOUT_S: Final = 4.0
MAX_REPORT_CHARS: Final = 512 * 1024


class SupportPhase(StrEnum):
    """What the job is doing (1:1 with `SupportPhase` in the panel)."""

    RESTARTING = "restarting"  # only when the owner asked for a restart first
    CAPTURING = "capturing"
    READING = "reading"
    PACKAGING = "packaging"
    READY = "ready"
    FAILED = "failed"
    CANCELLED = "cancelled"
    EXPIRED = "expired"  # the finished file was kept for JOB_TTL_S and is gone


ACTIVE_PHASES: Final = frozenset(
    {SupportPhase.RESTARTING, SupportPhase.CAPTURING, SupportPhase.READING, SupportPhase.PACKAGING}
)
RESTART_CONNECT_ATTEMPTS: Final = 4  # the diagnostic server comes up a little after the API


class SupportError(Exception):
    """User-facing reason a bundle cannot be started."""


@dataclass(frozen=True, slots=True)
class SupportSources:
    """Everything the job needs from outside, so the job itself stays free of Home Assistant."""

    read_slices: Callable[[Any, Callable[[int, int], None]], Awaitable[dict[str, str]]]
    gather: Callable[[Any], Awaitable[Gathered]]
    stream: Callable[[Any], Subscribe]
    restart: Callable[[Any], Awaitable[bool]]
    issue_url: str


@dataclass(slots=True)
class SupportJob:
    job_id: str
    entry_id: str
    duration_s: int
    created_at: datetime
    phase: SupportPhase = SupportPhase.CAPTURING
    restart_first: bool = False
    restart_ok: bool | None = None
    slices_done: int = 0
    slices_total: int = 0
    capture_started_at: datetime | None = None
    capture_ends_at: datetime | None = None
    files: list[dict[str, Any]] = field(default_factory=list)
    size_bytes: int = 0
    filename: str | None = None
    expires_at: datetime | None = None
    error: str | None = None  # a `FailureCode` value
    issue_url: str = ""  # the issue form that takes the zip
    # Server side only (never in `as_dict`):
    token: str = field(default_factory=lambda: secrets.token_urlsafe(24))
    archive: bytes | None = None
    cancel: asyncio.Event = field(default_factory=asyncio.Event)

    @property
    def active(self) -> bool:
        return self.phase in ACTIVE_PHASES

    def as_dict(self) -> dict[str, Any]:
        def iso(value: datetime | None) -> str | None:
            return value.isoformat() if value else None

        return {
            "job_id": self.job_id,
            "entry_id": self.entry_id,
            "phase": self.phase.value,
            "restart_first": self.restart_first,
            "duration_s": self.duration_s,
            "slices_done": self.slices_done,
            "slices_total": self.slices_total,
            "capture_started_at": iso(self.capture_started_at),
            "capture_ends_at": iso(self.capture_ends_at),
            "files": self.files,
            "size_bytes": self.size_bytes,
            "filename": self.filename,
            "expires_at": iso(self.expires_at),
            "error": self.error,
            "issue_url": self.issue_url,
        }


Listener = Callable[[SupportJob], None]


class SupportBundleCollector:
    """Starts, tracks, cancels and serves support bundle jobs (one active job per adapter)."""

    def __init__(self, hass: HomeAssistant, sources: SupportSources) -> None:
        self.hass = hass
        self._sources = sources
        self._jobs: dict[str, SupportJob] = {}
        self._by_entry: dict[str, str] = {}
        self._listeners: dict[str, set[Listener]] = {}
        self._expiry: dict[str, asyncio.TimerHandle] = {}

    # ------------------------------------------------------------------ queries

    def job_for(self, entry_id: str) -> SupportJob | None:
        """The latest job of an adapter (so a reopened dialog or a reloaded page can pick it up again)."""
        return self._jobs.get(self._by_entry.get(entry_id, ""))

    def get(self, job_id: str) -> SupportJob | None:
        return self._jobs.get(job_id)

    def by_token(self, token: str) -> SupportJob | None:
        return next((j for j in self._jobs.values() if j.token == token and j.archive is not None), None)

    # ------------------------------------------------------------------ requests

    def start(
        self,
        node: Any,
        *,
        duration_s: int = DEFAULT_DURATION_S,
        report: str | None = None,
        client: dict[str, Any] | None = None,
        restart_first: bool = False,
    ) -> SupportJob:
        """Validate now and run in the background; progress arrives through the listeners."""
        if duration_s not in ALLOWED_DURATIONS:
            raise SupportError(f"The capture window must be one of {', '.join(map(str, ALLOWED_DURATIONS))} seconds")
        entry_id = node.entry_id
        current = self.job_for(entry_id)
        if current is not None and current.active:
            raise SupportError("A diagnostics collection is already running for this adapter")
        if node.ota_in_progress:
            raise SupportError("An update is running; collect diagnostics when it has finished")
        if restart_first:
            if not node.is_online:
                raise SupportError("The adapter is offline, so it cannot be restarted first")
            if node.trial_active:
                raise SupportError("The new firmware is still being verified; restarting now could undo the update")
            if node.action_in_progress:
                raise SupportError("The adapter is busy")
        self._discard(entry_id)

        job = SupportJob(
            job_id=secrets.token_hex(8),
            entry_id=entry_id,
            duration_s=duration_s,
            created_at=datetime.now(UTC),
            restart_first=restart_first,
            phase=SupportPhase.RESTARTING if restart_first else SupportPhase.CAPTURING,
            issue_url=f"{self._sources.issue_url}/new?template=bug_report.yml",
        )
        self._jobs[job.job_id] = job
        self._by_entry[entry_id] = job.job_id
        self.hass.async_create_task(self._async_run(job, node, (report or "")[:MAX_REPORT_CHARS] or None, client))
        return job

    def cancel(self, job_id: str) -> bool:
        job = self._jobs.get(job_id)
        if job is None or not job.active:
            return False
        job.cancel.set()
        return True

    def subscribe(self, job_id: str, listener: Listener) -> Callable[[], None]:
        self._listeners.setdefault(job_id, set()).add(listener)

        def unsubscribe() -> None:
            self._listeners.get(job_id, set()).discard(listener)

        return unsubscribe

    def async_teardown(self) -> None:
        for job in self._jobs.values():
            job.cancel.set()
        for handle in self._expiry.values():
            handle.cancel()
        self._expiry.clear()
        self._jobs.clear()
        self._by_entry.clear()
        self._listeners.clear()

    # ------------------------------------------------------------------ the run

    def _notify(self, job: SupportJob) -> None:
        for listener in list(self._listeners.get(job.job_id, ())):
            try:
                listener(job)
            except Exception:  # noqa: BLE001 - one broken subscriber must not stop the job
                _LOGGER.debug("Support bundle listener failed", exc_info=True)

    def _set_phase(self, job: SupportJob, phase: SupportPhase) -> None:
        job.phase = phase
        self._notify(job)

    def _finish_cancelled(self, job: SupportJob) -> None:
        self._set_phase(job, SupportPhase.CANCELLED)
        self._schedule_expiry(job)

    async def _async_run(self, job: SupportJob, node: Any, report: str | None, client: dict[str, Any] | None) -> None:
        sources = self._sources
        try:
            self._notify(job)

            if job.restart_first:
                # `async_restart` presses the board's own restart button and waits until it is reachable again. A restart
                # that fails is a finding (recorded in the manifest), not a reason to give up the rest.
                job.restart_ok = await sources.restart(node)
                if job.cancel.is_set():
                    return self._finish_cancelled(job)

            self._set_phase(job, SupportPhase.CAPTURING)

            def on_started() -> None:
                now = datetime.now(UTC)
                job.capture_started_at, job.capture_ends_at = now, now + timedelta(seconds=job.duration_s)
                self._notify(job)

            capture = await capture_diag_stream(
                sources.stream(node),
                duration_s=job.duration_s,
                cancel=job.cancel,
                on_started=on_started,
                connect_attempts=RESTART_CONNECT_ATTEMPTS if job.restart_first else 1,
            )
            if job.cancel.is_set():
                return self._finish_cancelled(job)

            # The slices are read after the recording, so the log shows the adapter undisturbed by our own reads.
            self._set_phase(job, SupportPhase.READING)

            def on_slice(done: int, total: int) -> None:
                job.slices_done, job.slices_total = done, total
                self._notify(job)

            slices = await sources.read_slices(node, on_slice) if node.is_online else {"all": "skipped:offline"}
            if job.cancel.is_set():
                return self._finish_cancelled(job)

            self._set_phase(job, SupportPhase.PACKAGING)
            gathered = await sources.gather(node)
            now = datetime.now(UTC)
            job.filename = f"linkerlabs-diagnostics-{str(node.clean_mac)[-6:]}-{now:%Y%m%d-%H%M%S}.zip"
            archive = await self.hass.async_add_executor_job(
                self._package, job, now, gathered, slices, capture, report, client, sources.issue_url
            )
            job.archive = archive
            job.size_bytes = len(archive)
            job.files = describe_archive(archive)
            job.expires_at = datetime.now(UTC) + timedelta(seconds=JOB_TTL_S)
            self._schedule_expiry(job)
            self._set_phase(job, SupportPhase.READY)
        except ArchiveError:
            self._fail(job, FailureCode.NOT_AVAILABLE)
        except Exception:  # noqa: BLE001 - surfaced as a typed code, never raised into Home Assistant
            _LOGGER.warning("Support bundle failed for %s", job.entry_id, exc_info=True)
            self._fail(job, FailureCode.UNKNOWN)

    def _package(
        self,
        job: SupportJob,
        now: datetime,
        gathered: Gathered,
        slices: dict[str, str],
        capture: CaptureResult,
        report: str | None,
        client: dict[str, Any] | None,
        issue_url: str,
    ) -> bytes:
        """Blocking (zip compression): runs in an executor."""
        parts = assemble_parts(
            BundleInput(
                generated_at=now,
                requested_s=job.duration_s,
                gathered=gathered,
                slices=slices,
                capture=capture,
                report=report,
                client=client,
                issue_url=issue_url,
                restart={"requested": True, "ok": job.restart_ok} if job.restart_first else None,
            )
        )
        return build_archive(parts)

    def _fail(self, job: SupportJob, code: FailureCode) -> None:
        job.error = code.value
        self._set_phase(job, SupportPhase.FAILED)
        self._schedule_expiry(job)

    # ------------------------------------------------------------------ keeping and expiring

    def _schedule_expiry(self, job: SupportJob) -> None:
        handle = self._expiry.pop(job.job_id, None)
        if handle:
            handle.cancel()
        self._expiry[job.job_id] = self.hass.loop.call_later(JOB_TTL_S, self._expire, job.job_id)

    def _expire(self, job_id: str) -> None:
        self._expiry.pop(job_id, None)
        job = self._jobs.get(job_id)
        if job is None or job.active:
            return
        job.archive = None  # the bytes go first; the record stays until the next run replaces it
        if job.phase is SupportPhase.READY:
            self._set_phase(job, SupportPhase.EXPIRED)

    def _discard(self, entry_id: str) -> None:
        old_id = self._by_entry.pop(entry_id, None)
        if old_id:
            self._jobs.pop(old_id, None)
            self._listeners.pop(old_id, None)
            handle = self._expiry.pop(old_id, None)
            if handle:
                handle.cancel()
