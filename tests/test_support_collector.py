"""The support bundle job: phases, cancel, one-at-a-time, expiry, and the finished zip (fakes, no Home Assistant, no board)."""

from __future__ import annotations

import asyncio
import io
import json
import zipfile
from types import SimpleNamespace
from typing import Any
from unittest.mock import patch

import pytest

from custom_components.linkerlabs.support import collector as collector_mod
from custom_components.linkerlabs.support.bundle import Gathered
from custom_components.linkerlabs.support.collector import (
    SupportBundleCollector,
    SupportError,
    SupportPhase,
    SupportSources,
)


@pytest.fixture(autouse=True)
def _short_windows() -> Any:
    """A real window of 10 s would make every test wait; the validation list is the only thing that forbids 0.02."""
    with patch.object(collector_mod, "ALLOWED_DURATIONS", (0.02, 10, 30, 60)):
        yield


class FakeStream:
    def __init__(self, lines: list[str] | None = None, fail: bool = False) -> None:
        self.lines = lines or ["line one", "line two"]
        self.fail = fail

    def __call__(self, node: Any) -> Any:
        async def subscribe(listener: Any) -> Any:
            if self.fail:
                raise TimeoutError
            for text in self.lines:
                listener({"type": "line", "line": {"timestamp": "12:00:00.000", "text": text, "level": "info"}})
            return (lambda: None), []

        return subscribe


def _node(**over: Any) -> Any:
    node = SimpleNamespace(
        entry_id="e1",
        clean_mac="a0a3b3974b30",
        is_online=True,
        ota_in_progress=False,
        trial_active=False,
        action_in_progress=False,
    )
    for key, value in over.items():
        setattr(node, key, value)
    return node


def _make(
    stream: FakeStream | None = None, slices: dict[str, str] | None = None, restart_ok: bool = True
) -> tuple[SupportBundleCollector, list[Any], Any]:
    tasks: list[Any] = []
    restarts: list[str] = []
    hass = SimpleNamespace()
    hass.async_create_task = lambda coro, name=None: tasks.append(asyncio.ensure_future(coro)) or tasks[-1]

    async def run_in_executor(func: Any, *args: Any) -> Any:
        return func(*args)

    hass.async_add_executor_job = run_in_executor
    hass.loop = asyncio.get_event_loop()

    async def restart(node: Any) -> bool:
        restarts.append(node.entry_id)
        return restart_ok

    async def read_slices(node: Any, on_progress: Any) -> dict[str, str]:
        on_progress(1, 2)
        on_progress(2, 2)
        return slices or {"static": "ok"}

    async def gather(node: Any) -> Gathered:
        return Gathered(data={"node": {"brand": "mitsubishi"}}, versions={"integration": "1.0.0"})

    sources = SupportSources(
        read_slices=read_slices,
        gather=gather,
        stream=stream or FakeStream(),
        restart=restart,
        issue_url="https://example.invalid/issues",
    )
    hass.restarts = restarts
    return SupportBundleCollector(hass, sources), tasks, hass


def _phases(collector: SupportBundleCollector, job_id: str) -> list[str]:
    seen: list[str] = []
    collector.subscribe(job_id, lambda j: seen.append(j.phase.value) if not seen or seen[-1] != j.phase.value else None)
    return seen


@pytest.mark.asyncio
async def test_a_run_goes_through_the_phases_and_ends_with_a_downloadable_zip() -> None:
    collector, tasks, _ = _make()
    job = collector.start(_node(), duration_s=0.02, report="# report")
    seen = _phases(collector, job.job_id)
    await asyncio.gather(*tasks)
    assert seen == ["capturing", "reading", "packaging", "ready"]  # the log is recorded before the adapter is read
    assert job.phase is SupportPhase.READY and job.archive and job.size_bytes == len(job.archive)
    assert job.filename and job.filename.startswith("linkerlabs-diagnostics-974b30-") and job.filename.endswith(".zip")
    names = zipfile.ZipFile(io.BytesIO(job.archive)).namelist()
    assert names[:2] == ["README.txt", "manifest.json"]
    assert {"node.json", "diag_stream.log", "support_report.md", "versions.json"} <= set(names)
    assert [f["name"] for f in job.files] == names
    assert job.expires_at is not None and "token" not in job.as_dict() and "archive" not in job.as_dict()
    assert collector.by_token(job.token) is job


@pytest.mark.asyncio
async def test_the_capture_window_is_exposed_so_the_panel_can_count_down() -> None:
    collector, tasks, _ = _make()
    job = collector.start(_node(), duration_s=0.02)
    with patch.object(collector_mod, "capture_diag_stream") as capture:
        async def fake_capture(subscribe: Any, *, duration_s: float, cancel: Any, on_started: Any, **_: Any) -> Any:
            on_started()
            assert job.capture_ends_at is not None and abs((job.capture_ends_at - job.capture_started_at).total_seconds() - 0.02) < 1e-6
            from custom_components.linkerlabs.support.capture import CaptureResult

            return CaptureResult()

        capture.side_effect = fake_capture
        await asyncio.gather(*tasks)
    assert job.phase is SupportPhase.READY


@pytest.mark.asyncio
async def test_a_board_that_does_not_answer_still_gives_a_bundle_that_says_so() -> None:
    collector, tasks, _ = _make(stream=FakeStream(fail=True))
    job = collector.start(_node(), duration_s=0.02)
    await asyncio.gather(*tasks)
    assert job.phase is SupportPhase.READY
    log = zipfile.ZipFile(io.BytesIO(job.archive or b"")).read("diag_stream.log").decode()
    assert "could not be opened: TimeoutError" in log


@pytest.mark.asyncio
async def test_an_offline_adapter_skips_the_slices_but_still_produces_a_bundle() -> None:
    collector, tasks, _ = _make()
    job = collector.start(_node(is_online=False), duration_s=0.02)
    await asyncio.gather(*tasks)
    assert job.phase is SupportPhase.READY
    manifest = zipfile.ZipFile(io.BytesIO(job.archive or b"")).read("manifest.json").decode()
    assert "skipped:offline" in manifest


@pytest.mark.asyncio
async def test_cancel_ends_the_job_without_a_file() -> None:
    collector, tasks, _ = _make()
    job = collector.start(_node(), duration_s=60)
    assert collector.cancel(job.job_id) is True
    await asyncio.gather(*tasks)
    assert job.phase is SupportPhase.CANCELLED and job.archive is None
    assert collector.cancel(job.job_id) is False  # nothing active any more


@pytest.mark.asyncio
async def test_only_one_job_runs_per_adapter_and_a_finished_one_is_replaced() -> None:
    collector, tasks, _ = _make()
    first = collector.start(_node(), duration_s=0.02)
    with pytest.raises(SupportError, match="already running"):
        collector.start(_node(), duration_s=0.02)
    await asyncio.gather(*tasks)
    second = collector.start(_node(), duration_s=0.02)
    assert second.job_id != first.job_id and collector.job_for("e1") is second and collector.get(first.job_id) is None
    await asyncio.gather(*tasks)


@pytest.mark.asyncio
async def test_a_bad_window_or_a_running_update_is_refused_before_anything_starts() -> None:
    collector, tasks, _ = _make()
    with pytest.raises(SupportError, match="seconds"):
        collector.start(_node(), duration_s=45)
    with pytest.raises(SupportError, match="update is running"):
        collector.start(_node(ota_in_progress=True), duration_s=30)
    assert not tasks


@pytest.mark.asyncio
async def test_an_unexpected_error_is_a_typed_failure_not_an_exception() -> None:
    collector, tasks, _ = _make()

    async def boom(node: Any) -> Gathered:
        raise RuntimeError("secret detail")

    collector._sources = SupportSources(  # noqa: SLF001
        read_slices=collector._sources.read_slices,  # noqa: SLF001
        gather=boom,
        stream=FakeStream(),
        restart=collector._sources.restart,  # noqa: SLF001
        issue_url="x",
    )
    job = collector.start(_node(), duration_s=0.02)
    await asyncio.gather(*tasks)
    assert job.phase is SupportPhase.FAILED and job.error == "unknown" and "secret detail" not in str(job.as_dict())


@pytest.mark.asyncio
async def test_the_file_expires_and_the_bytes_are_dropped() -> None:
    collector, tasks, _ = _make()
    job = collector.start(_node(), duration_s=0.02)
    await asyncio.gather(*tasks)
    assert job.archive
    collector._expire(job.job_id)  # noqa: SLF001
    assert job.phase is SupportPhase.EXPIRED and job.archive is None and collector.by_token(job.token) is None


@pytest.mark.asyncio
async def test_teardown_cancels_and_forgets_everything() -> None:
    collector, tasks, _ = _make()
    job = collector.start(_node(), duration_s=60)
    collector.async_teardown()
    assert job.cancel.is_set() and collector.job_for("e1") is None
    await asyncio.gather(*tasks)


@pytest.mark.asyncio
async def test_restarting_first_records_the_startup_and_says_so_in_the_manifest() -> None:
    collector, tasks, hass = _make()
    job = collector.start(_node(), duration_s=0.02, restart_first=True)
    assert job.phase is SupportPhase.RESTARTING and job.restart_first and job.as_dict()["restart_first"] is True
    seen = _phases(collector, job.job_id)
    with patch.object(collector_mod, "capture_diag_stream", wraps=collector_mod.capture_diag_stream) as capture:
        await asyncio.gather(*tasks)
    assert hass.restarts == ["e1"]
    assert seen[-4:] == ["capturing", "reading", "packaging", "ready"]
    assert capture.call_args.kwargs["connect_attempts"] == collector_mod.RESTART_CONNECT_ATTEMPTS  # the diag server is late
    manifest = json.loads(zipfile.ZipFile(io.BytesIO(job.archive or b"")).read("manifest.json"))
    assert manifest["restart"] == {"requested": True, "ok": True}
    assert "restarted before the recording, and it came back" in zipfile.ZipFile(io.BytesIO(job.archive or b"")).read("README.txt").decode()


@pytest.mark.asyncio
async def test_a_restart_that_fails_is_a_finding_not_the_end_of_the_bundle() -> None:
    collector, tasks, _ = _make(restart_ok=False)
    job = collector.start(_node(), duration_s=0.02, restart_first=True)
    await asyncio.gather(*tasks)
    assert job.phase is SupportPhase.READY and job.restart_ok is False
    archive = zipfile.ZipFile(io.BytesIO(job.archive or b""))
    assert json.loads(archive.read("manifest.json"))["restart"] == {"requested": True, "ok": False}
    assert "did not come back in time" in archive.read("README.txt").decode()


@pytest.mark.asyncio
async def test_without_the_option_nothing_is_restarted_and_the_manifest_says_none() -> None:
    collector, tasks, hass = _make()
    job = collector.start(_node(), duration_s=0.02)
    await asyncio.gather(*tasks)
    assert hass.restarts == [] and job.restart_ok is None and job.as_dict()["restart_first"] is False
    assert json.loads(zipfile.ZipFile(io.BytesIO(job.archive or b"")).read("manifest.json"))["restart"] is None


@pytest.mark.asyncio
async def test_a_restart_is_refused_when_offline_on_probation_or_busy() -> None:
    collector, tasks, _ = _make()
    with pytest.raises(SupportError, match="offline"):
        collector.start(_node(is_online=False), duration_s=0.02, restart_first=True)
    with pytest.raises(SupportError, match="still being verified"):
        collector.start(_node(trial_active=True), duration_s=0.02, restart_first=True)
    with pytest.raises(SupportError, match="busy"):
        collector.start(_node(action_in_progress=True), duration_s=0.02, restart_first=True)
    assert not tasks
    # Without the restart the same adapters are fine (an offline one still gives the Home Assistant side).
    collector.start(_node(trial_active=True), duration_s=0.02)
    await asyncio.gather(*tasks)


@pytest.mark.asyncio
async def test_a_cancel_during_the_restart_ends_the_job_after_it_without_recording() -> None:
    collector, tasks, hass = _make()
    job = collector.start(_node(), duration_s=60, restart_first=True)
    collector.cancel(job.job_id)
    await asyncio.gather(*tasks)
    assert job.phase is SupportPhase.CANCELLED and job.archive is None and job.capture_started_at is None
