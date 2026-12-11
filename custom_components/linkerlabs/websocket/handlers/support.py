"""Support bundle WebSocket handlers: collect (start and follow), watch (follow again), cancel.

`collect` and `watch` are subscriptions: the job's state is pushed on every change, so the panel never polls. Closing the
subscription (the dialog, a page reload) does not stop the job; `cancel` does. The download link of a finished job is a
Home Assistant signed path bound to this connection's refresh token and valid as long as the file is kept.
"""

from __future__ import annotations

import logging
from datetime import timedelta
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from ...support.collector import (
    ALLOWED_DURATIONS,
    DEFAULT_DURATION_S,
    JOB_TTL_S,
    MAX_REPORT_CHARS,
    SupportError,
    SupportJob,
    SupportPhase,
)
from .common import (
    WS_TYPE_SUPPORT_CANCEL,
    WS_TYPE_SUPPORT_COLLECT,
    WS_TYPE_SUPPORT_WATCH,
    get_support,
    resolve_target_node,
)

_LOGGER = logging.getLogger(__name__)

DOWNLOAD_PATH = "/api/linkerlabs/support/{token}"


def sign_download_path(hass: HomeAssistant, connection: websocket_api.ActiveConnection, job: SupportJob) -> str:
    """A signed URL for this job's file, usable by this session until the file expires."""
    from homeassistant.components.http.auth import (
        async_sign_path,  # lazy: not importable in unit tests
    )

    return async_sign_path(
        hass,
        DOWNLOAD_PATH.format(token=job.token),
        timedelta(seconds=JOB_TTL_S),
        refresh_token_id=connection.refresh_token_id,
    )


def job_event(hass: HomeAssistant, connection: websocket_api.ActiveConnection, job: SupportJob) -> dict[str, Any]:
    """The job as the panel sees it; a finished one carries its signed download URL."""
    event = job.as_dict()
    if job.phase is SupportPhase.READY and job.archive is not None:
        event["download_url"] = sign_download_path(hass, connection, job)
    return event


def _follow(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg_id: int, job: SupportJob) -> None:
    """Push every change of `job` to this connection until it unsubscribes (the job itself keeps running)."""
    collector = get_support(hass)

    @callback
    def _on_change(changed: SupportJob) -> None:
        connection.send_event(msg_id, job_event(hass, connection, changed))

    connection.subscriptions[msg_id] = collector.subscribe(job.job_id, _on_change)
    state = job_event(hass, connection, job)
    connection.send_result(msg_id, state)
    # A subscriber only hears events, so the state it joins at is sent as the first one too.
    connection.send_event(msg_id, state)


@websocket_api.websocket_command(
    {
        vol.Required("type"): WS_TYPE_SUPPORT_COLLECT,
        vol.Required("entry_id"): str,
        vol.Optional("duration_s", default=DEFAULT_DURATION_S): vol.In(ALLOWED_DURATIONS),
        vol.Optional("report"): vol.All(str, vol.Length(max=MAX_REPORT_CHARS)),
        vol.Optional("client"): dict,
        vol.Optional("restart_first", default=False): bool,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_support_collect(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Start collecting a support bundle for one adapter and follow it."""
    _, node = resolve_target_node(hass, connection, msg)
    if not node:
        return
    try:
        job = get_support(hass).start(
            node,
            duration_s=msg["duration_s"],
            report=msg.get("report"),
            client=msg.get("client"),
            restart_first=bool(msg.get("restart_first")),
        )
    except SupportError as err:
        connection.send_error(msg["id"], "support_rejected", str(err))
        return
    _follow(hass, connection, msg["id"], job)


@websocket_api.websocket_command({vol.Required("type"): WS_TYPE_SUPPORT_WATCH, vol.Required("entry_id"): str})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_support_watch(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Follow the adapter's latest job again (a reopened dialog, a reloaded page). Result `null` when there is none."""
    job = get_support(hass).job_for(msg["entry_id"])
    if job is None:
        connection.subscriptions[msg["id"]] = lambda: None  # a valid (empty) subscription the panel can close
        connection.send_result(msg["id"], None)
        # A panel that showed a job from before a restart hears that there is none (a subscriber only hears events).
        connection.send_event(msg["id"], None)
        return
    _follow(hass, connection, msg["id"], job)


@websocket_api.websocket_command({vol.Required("type"): WS_TYPE_SUPPORT_CANCEL, vol.Required("entry_id"): str})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_support_cancel(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Stop the adapter's running collection (no file is produced)."""
    collector = get_support(hass)
    job = collector.job_for(msg["entry_id"])
    connection.send_result(msg["id"], {"cancelled": bool(job and collector.cancel(job.job_id))})
