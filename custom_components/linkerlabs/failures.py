"""Shared failure model for every long-running process (OTA, maintenance actions, recipes).

One vocabulary, one store, one wire shape, so a new process gets proper error handling by
raising a typed error (or passing a `FailureCode`) and nothing else:

* `FailureCode` / `ProcessKind` are the closed vocabularies. They mirror the TypeScript unions in
  `frontend/src/features/fleet/types.ts` 1:1; the wording lives in `features/devices/copy.ts`.
* `ProcessFailureError` is what low-level code (network clients, adapters) raises. It carries the
  code and the stage, so nothing has to parse a message string to find out what went wrong.
* `ProcessFailures` is the per-node store. It keeps the latest failure of each process until the
  next run of that process starts or the user dismisses it, so a reload still shows it.

`ProcessFailure.detail` is the technical text (host, byte offset, exception message). It travels on
the wire for the support report and the logs only: the panel renders wording chosen per `code`,
never `detail`.
"""

from __future__ import annotations

import logging
from collections.abc import Callable
from dataclasses import dataclass, field
from datetime import UTC, datetime
from enum import StrEnum
from typing import Any

from homeassistant.helpers.update_coordinator import UpdateFailed

_LOGGER = logging.getLogger(__name__)


class ProcessKind(StrEnum):
    """The long-running processes whose failures are tracked per node."""

    OTA = "ota"
    ACTION = "action"
    RECIPE = "recipe"
    SETUP = "setup"


class FailureCode(StrEnum):
    """Why a process failed. Closed list: the panel has wording for each."""

    OFFLINE = "offline"  # the adapter was unreachable when the process started
    CONNECT_FAILED = "connect_failed"  # could not open the connection to the adapter
    CONNECTION_LOST = "connection_lost"  # the connection dropped mid-process
    TIMEOUT = "timeout"  # the adapter stopped answering
    BOARD_REJECTED = "board_rejected"  # the adapter refused the request or reported an error
    CHECKSUM_MISMATCH = "checksum_mismatch"  # file integrity check failed
    AUTH_FAILED = "auth_failed"  # the adapter refused an unencrypted upload
    WRONG_KEY = "wrong_key"  # the adapter did not accept the stored encryption key
    ENCRYPTION_NOT_OFFERED = "encryption_not_offered"  # a key is stored but the adapter offers no encryption
    ENCRYPTION_UNSUPPORTED = "encryption_unsupported"  # this Home Assistant cannot send an encrypted upload
    FILE_NOT_FOUND = "file_not_found"  # the firmware file is missing or expired
    DOWNLOAD_FAILED = "download_failed"  # the release could not be fetched
    NO_RELEASE = "no_release"  # nothing is published to install
    NOT_AVAILABLE = "not_available"  # the adapter does not offer what the process needs
    BOARD_UNREACHABLE = "board_unreachable"  # the adapter did not come back after restarting
    VERIFICATION_FAILED = "verification_failed"  # it came back, but the result was not confirmed
    TRIAL_ACTIVE = "trial_active"  # the running firmware is still being verified; try again shortly
    SLOT_NOT_BOOTABLE = "slot_not_bootable"  # the other firmware slot holds nothing that can start
    IMAGE_VERIFY_FAILED = "image_verify_failed"  # the other slot's image failed its full check (damaged)
    IMAGE_REJECTED = "image_rejected"  # the adapter refused the image (not OpenHVAC firmware, or wrong brand)
    BOARD_OTA_ERROR = "board_ota_error"  # the adapter reported its own OTA error (`ota_failed`)
    UNKNOWN = "unknown"


class ProcessFailureError(UpdateFailed):
    """A typed process failure (an `UpdateFailed`, so existing handlers keep catching it)."""

    def __init__(
        self,
        message: str,
        code: FailureCode = FailureCode.UNKNOWN,
        stage: str | None = None,
    ) -> None:
        super().__init__(message)
        self.code = code
        self.stage = stage


@dataclass(frozen=True, slots=True)
class ProcessFailure:
    """One recorded failure of one process on one node."""

    process: ProcessKind
    code: FailureCode
    stage: str | None = None
    progress: float | None = None
    at: str = field(default_factory=lambda: datetime.now(UTC).isoformat())
    # The adapter's own short reason code (`ota_failed.reason`, `ota_rejected.reason`); the panel words it.
    reason: str | None = None
    # Technical text for logs and the support report; never shown as UI wording.
    detail: str = ""

    def as_dict(self) -> dict[str, Any]:
        """Wire shape rendered by the panel."""
        return {
            "process": self.process.value,
            "code": self.code.value,
            "stage": self.stage,
            "progress": self.progress,
            "at": self.at,
            "reason": self.reason,
            "detail": self.detail or None,
        }


def classify(cause: BaseException | FailureCode) -> tuple[FailureCode, str | None]:
    """Map anything that can go wrong in a process to (code, stage)."""
    if isinstance(cause, FailureCode):
        return cause, None
    if isinstance(cause, ProcessFailureError):
        return cause.code, cause.stage
    if isinstance(cause, TimeoutError):
        return FailureCode.TIMEOUT, None
    if isinstance(cause, OSError):  # includes ConnectionError
        return FailureCode.CONNECTION_LOST, None
    return FailureCode.UNKNOWN, None


class ProcessFailures:
    """Latest failure per process for one node; notifies `on_change` when the set changes."""

    def __init__(
        self,
        label: str,
        on_change: Callable[[], None] | None = None,
        on_report: Callable[[ProcessFailure], None] | None = None,
    ) -> None:
        self._label = label
        self._on_change = on_change
        self._on_report = on_report
        self._failures: dict[ProcessKind, ProcessFailure] = {}

    def report(
        self,
        process: ProcessKind,
        cause: BaseException | FailureCode,
        *,
        stage: str | None = None,
        progress: float | None = None,
        detail: str | None = None,
        reason: str | None = None,
    ) -> ProcessFailure:
        """Record a failure and log it once. Expected failures log one line, unknown ones a traceback."""
        code, cause_stage = classify(cause)
        failure = ProcessFailure(
            process=process,
            code=code,
            stage=cause_stage or stage,
            progress=progress,
            reason=reason,
            detail=detail if detail is not None else (str(cause) if isinstance(cause, BaseException) else ""),
        )
        self._failures[process] = failure
        if self._on_report is not None:
            self._on_report(failure)
        _LOGGER.warning(
            "%s failed on %s: %s%s%s",
            process.value,
            self._label,
            code.value,
            f" during {failure.stage}" if failure.stage else "",
            f" ({failure.detail})" if failure.detail else "",
            exc_info=cause if code is FailureCode.UNKNOWN and isinstance(cause, BaseException) else None,
        )
        self._changed()
        return failure

    def clear(self, process: ProcessKind | None = None) -> bool:
        """Forget one process's failure (or all). Returns True if something was removed."""
        if process is None:
            removed = bool(self._failures)
            self._failures.clear()
        else:
            removed = self._failures.pop(process, None) is not None
        if removed:
            self._changed()
        return removed

    def get(self, process: ProcessKind) -> ProcessFailure | None:
        return self._failures.get(process)

    def as_dict(self) -> dict[str, dict[str, Any]]:
        """`{process: failure}` for the serializer (empty when nothing failed)."""
        return {p.value: f.as_dict() for p, f in self._failures.items()}

    def _changed(self) -> None:
        if self._on_change is not None:
            self._on_change()
