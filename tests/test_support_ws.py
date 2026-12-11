"""Support bundle WebSocket handlers, the download view and the wiring (fakes: no Home Assistant, no board)."""

from __future__ import annotations

import asyncio
import json
from pathlib import Path
from types import SimpleNamespace
from typing import Any
from unittest.mock import MagicMock, patch

import pytest

from custom_components.linkerlabs.const import DOMAIN, ISSUE_TRACKER_URL
from custom_components.linkerlabs.core.hub import OpenHVACFleetHub
from custom_components.linkerlabs.support import collector as collector_mod
from custom_components.linkerlabs.support.bundle import Gathered
from custom_components.linkerlabs.support.collector import SupportBundleCollector, SupportSources
from custom_components.linkerlabs.websocket.commands import ALL_WS_COMMANDS
from custom_components.linkerlabs.websocket.handlers import support as handlers

COMPONENT = Path(__file__).resolve().parents[1] / "custom_components" / "linkerlabs"


def _stack() -> tuple[Any, SupportBundleCollector, Any, list[Any]]:
    tasks: list[Any] = []
    hass = MagicMock()
    hass.async_create_task = lambda coro, name=None: tasks.append(asyncio.ensure_future(coro)) or tasks[-1]

    async def run_in_executor(func: Any, *args: Any) -> Any:
        return func(*args)

    hass.async_add_executor_job = run_in_executor
    hass.loop = asyncio.get_event_loop()

    async def read_slices(node: Any, on_progress: Any) -> dict[str, str]:
        return {"static": "ok"}

    async def gather(node: Any) -> Gathered:
        return Gathered(data={"node": {"brand": "mitsubishi"}})

    async def subscribe(listener: Any) -> Any:
        return (lambda: None), []

    async def restart(node: Any) -> bool:
        return True

    sources = SupportSources(
        read_slices=read_slices, gather=gather, stream=lambda node: subscribe, restart=restart, issue_url=ISSUE_TRACKER_URL
    )
    collector = SupportBundleCollector(hass, sources)
    node = SimpleNamespace(
        entry_id="e1",
        clean_mac="a0a3b3974b30",
        is_online=True,
        ota_in_progress=False,
        trial_active=False,
        action_in_progress=False,
    )
    hub = OpenHVACFleetHub(hass)
    hub.support = collector
    hub._nodes["e1"] = node
    hass.data = {DOMAIN: hub}
    return hass, collector, node, tasks


def _connection() -> Any:
    connection = MagicMock()
    connection.subscriptions = {}
    return connection


@pytest.fixture(autouse=True)
def _short_windows_and_a_fixed_signature() -> Any:
    with (
        patch.object(collector_mod, "ALLOWED_DURATIONS", (0.02, 10, 30, 60)),
        patch.object(handlers, "sign_download_path", lambda hass, connection, job: f"/signed/{job.token}"),
    ):
        yield


@pytest.mark.asyncio
async def test_collect_starts_the_job_follows_it_and_ends_with_a_signed_download() -> None:
    hass, collector, _, tasks = _stack()
    connection = _connection()
    await handlers.ws_support_collect(hass, connection, {"id": 7, "entry_id": "e1", "duration_s": 0.02, "report": "# r"})
    result = connection.send_result.call_args.args
    assert result[0] == 7 and result[1]["phase"] == "capturing" and "download_url" not in result[1]
    assert 7 in connection.subscriptions  # the dialog can unsubscribe without stopping the job

    await asyncio.gather(*tasks)
    events = [c.args[1] for c in connection.send_event.call_args_list]
    assert events[0]["phase"] == "capturing" and [e["phase"] for e in events][-1] == "ready"  # the first event is the state it joined at
    final = events[-1]
    assert final["download_url"].startswith("/signed/") and final["filename"].endswith(".zip") and final["size_bytes"] > 0
    assert final["issue_url"].endswith("/issues/new?template=bug_report.yml")
    assert "token" not in json.dumps(final).replace(final["download_url"], "")  # the raw token is only in the signed link


@pytest.mark.asyncio
async def test_a_second_collect_while_one_runs_is_rejected_with_a_reason() -> None:
    hass, _, _, tasks = _stack()
    connection = _connection()
    await handlers.ws_support_collect(hass, connection, {"id": 1, "entry_id": "e1", "duration_s": 60})
    second = _connection()
    await handlers.ws_support_collect(hass, second, {"id": 2, "entry_id": "e1", "duration_s": 60})
    assert second.send_error.call_args.args[:2] == (2, "support_rejected")
    assert "already running" in second.send_error.call_args.args[2]
    get_hub = hass.data[DOMAIN]
    get_hub.support.cancel(get_hub.support.job_for("e1").job_id)
    await asyncio.gather(*tasks)


@pytest.mark.asyncio
async def test_watch_picks_the_job_up_again_or_says_there_is_none() -> None:
    hass, collector, node, tasks = _stack()
    none = _connection()
    await handlers.ws_support_watch(hass, none, {"id": 3, "entry_id": "e1"})
    assert none.send_result.call_args.args == (3, None) and 3 in none.subscriptions
    assert none.send_event.call_args.args == (3, None)  # tells a panel that still shows a vanished job

    collector.start(node, duration_s=0.02)
    again = _connection()
    await handlers.ws_support_watch(hass, again, {"id": 4, "entry_id": "e1"})
    assert again.send_result.call_args.args[1]["entry_id"] == "e1" and 4 in again.subscriptions
    assert again.send_event.call_args_list[0].args[1]["entry_id"] == "e1"
    await asyncio.gather(*tasks)
    assert again.send_event.call_args.args[1]["phase"] == "ready"


@pytest.mark.asyncio
async def test_cancel_stops_the_running_job_and_reports_whether_it_did() -> None:
    hass, collector, node, tasks = _stack()
    collector.start(node, duration_s=60)
    connection = _connection()
    await handlers.ws_support_cancel(hass, connection, {"id": 5, "entry_id": "e1"})
    assert connection.send_result.call_args.args == (5, {"cancelled": True})
    await asyncio.gather(*tasks)
    again = _connection()
    await handlers.ws_support_cancel(hass, again, {"id": 6, "entry_id": "e1"})
    assert again.send_result.call_args.args == (6, {"cancelled": False})


def test_the_commands_are_registered() -> None:
    assert {handlers.ws_support_collect, handlers.ws_support_watch, handlers.ws_support_cancel} <= set(ALL_WS_COMMANDS)


def test_the_download_view_checks_admin_before_it_serves_anything() -> None:
    """The view base class is a stub under test, so assert on the source (as for the OTA upload view)."""
    src = (COMPONENT / "http" / "support_download.py").read_text(encoding="utf-8")
    get = src[src.index("async def get") :]
    assert get.index("is_admin") < get.index("by_token") < get.index("return web.Response(")
    assert "no-store" in get and "attachment" in get


def test_the_issue_url_in_the_bundle_is_the_one_in_the_manifest() -> None:
    manifest = json.loads((COMPONENT / "manifest.json").read_text(encoding="utf-8"))
    assert manifest["issue_tracker"] == ISSUE_TRACKER_URL


@pytest.mark.asyncio
async def test_collect_can_ask_for_a_restart_first_and_a_refusal_carries_its_reason() -> None:
    hass, collector, node, tasks = _stack()
    connection = _connection()
    await handlers.ws_support_collect(
        hass, connection, {"id": 9, "entry_id": "e1", "duration_s": 0.02, "restart_first": True}
    )
    assert connection.send_result.call_args.args[1]["restart_first"] is True
    await asyncio.gather(*tasks)

    node.trial_active = True
    refused = _connection()
    await handlers.ws_support_collect(
        hass, refused, {"id": 10, "entry_id": "e1", "duration_s": 0.02, "restart_first": True}
    )
    assert refused.send_error.call_args.args[:2] == (10, "support_rejected")
    assert "still being verified" in refused.send_error.call_args.args[2]
