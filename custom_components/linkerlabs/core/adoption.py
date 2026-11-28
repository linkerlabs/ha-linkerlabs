"""One-click adoption of a discovered OpenHVAC board from the panel.

A board goes through two Home Assistant config flows, ESPHome's and ours. The panel lists a board at either
stage (`CandidateStage`) and one "Add adapter" press drives whatever is missing, using the same public
`config_entries.flow` calls Home Assistant's own frontend makes:

1. ESPHome flow pending -> confirm it, but only a plain confirmation. A step that asks for anything (an
   encryption key, a password) is never answered here: the result is `NEEDS_INPUT` and the panel sends the
   user to Home Assistant, so no secret ever passes through this integration.
2. Wait for the ESPHome device to appear in the registry (bounded).
3. LinkerLabs flow -> finish the one that already exists (the companion watcher starts it as soon as ESPHome
   is set up), or start one. Starting a second flow for the same board would abort as `already_in_progress`
   and leave the user's card waiting in Settings, which is what a bare "start a flow" adopt used to do.
"""

from __future__ import annotations

import asyncio
from collections.abc import Callable
from enum import StrEnum
from typing import Any

import voluptuous as vol
from homeassistant.config_entries import SOURCE_IGNORE, SOURCE_INTEGRATION_DISCOVERY
from homeassistant.core import HomeAssistant, callback
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.helpers.device_registry import EVENT_DEVICE_REGISTRY_UPDATED

from ..const import CONF_HOST, CONF_MAC, DOMAIN, ESPHOME_DOMAIN
from .activity import ActivityLog, ActivitySource
from .device_registry import ar, async_get_parent_device, dr, has_openhvac_signature
from .discovery_fsm import async_get_unmanaged_openhvac_candidates, get_discovery_fsm
from .mac import clean_mac, format_mac_address, infer_brand_from_text
from .models import CandidateStage, LinkerLabsConfigData, OpenHVACDiscoveryCandidate

# How long to wait for ESPHome to connect to a board it has just set up, before reporting WAITING.
ESPHOME_SETUP_TIMEOUT_S = 30.0


class AdoptOutcome(StrEnum):
    """Result of an adopt request (1:1 with `AdoptOutcome` in the panel)."""

    ADDED = "added"  # LinkerLabs now manages the board
    WAITING = "waiting"  # ESPHome is set up but has not connected yet; the card moves on by itself
    NEEDS_INPUT = "needs_input"  # a flow step wants more than a confirmation; finish it in Home Assistant
    NOT_FOUND = "not_found"
    FAILED = "failed"


# --------------------------------------------------------------------------- listing


def _pending_esphome_candidates(
    hass: HomeAssistant, known_macs: set[str]
) -> list[OpenHVACDiscoveryCandidate]:
    """Boards with an ESPHome flow waiting for the user (announced, but not set up in ESPHome yet)."""
    fsm = get_discovery_fsm(hass)
    managed = {
        clean_mac(entry.data.get(CONF_MAC, ""))
        for entry in hass.config_entries.async_entries(DOMAIN)
        if entry.source != SOURCE_IGNORE
    }
    candidates: list[OpenHVACDiscoveryCandidate] = []
    for flow in hass.config_entries.flow.async_progress_by_handler(ESPHOME_DOMAIN):
        context = flow.get("context", {})
        mac = str(context.get("unique_id") or "")
        cleaned = clean_mac(mac)
        if not cleaned or cleaned in managed or cleaned in known_macs:
            continue
        name = str((context.get("title_placeholders") or {}).get("name") or "")
        announced = fsm.get_pending(mac)  # our `_linkerlabs._tcp` listener heard this board
        if not announced and not has_openhvac_signature(name):
            continue  # some other ESPHome device
        known_macs.add(cleaned)
        candidates.append(
            OpenHVACDiscoveryCandidate(
                entry_id=flow["flow_id"],
                title=name,
                host=announced.host if announced else "",
                mac=format_mac_address(mac),
                brand=infer_brand_from_text(name),
                stage=CandidateStage.ESPHOME_PENDING,
            )
        )
    return candidates


def async_list_candidates(hass: HomeAssistant) -> list[OpenHVACDiscoveryCandidate]:
    """Every discovered board LinkerLabs does not manage yet, ready ones first."""
    ready = async_get_unmanaged_openhvac_candidates(hass)
    known = {clean_mac(c.mac) for c in ready}
    return [*ready, *_pending_esphome_candidates(hass, known)]


def serialize_candidate(candidate: OpenHVACDiscoveryCandidate) -> dict[str, Any]:
    """Wire shape of a candidate (`UnmanagedCandidate` in the panel)."""
    return {
        "entry_id": candidate.entry_id,
        "title": candidate.title,
        "host": candidate.host,
        "mac": candidate.mac,
        "brand": candidate.brand,
        "hw_rev": candidate.hw_rev,
        "stage": candidate.stage.value,
    }


# --------------------------------------------------------------------------- area


class WantedAreas:
    """The area the user picked when adding a board, applied once its device exists.

    Home Assistant's own add-device dialog asks for an area; adding from the panel would otherwise skip it.
    The device is the board's ESPHome device (LinkerLabs entities attach to it), which may not be in the
    registry yet when the user presses the button, so the choice waits here and is applied from the hub's
    registry listener.
    """

    def __init__(self) -> None:
        self._wanted: dict[str, str] = {}

    def want(self, hass: HomeAssistant, mac: str, area_id: str | None) -> bool:
        """Remember an area for a board. False (and nothing remembered) if the area does not exist."""
        if not area_id:
            return False
        if ar.async_get(hass).async_get_area(area_id) is None:
            return False
        self._wanted[clean_mac(mac)] = area_id
        return True

    def forget(self, mac: str) -> None:
        self._wanted.pop(clean_mac(mac), None)

    @callback
    def apply_due(self, hass: HomeAssistant) -> None:
        """Give every board whose device now exists its chosen area."""
        for cleaned, area_id in list(self._wanted.items()):
            if (device := async_get_parent_device(hass, cleaned)) is None:
                continue
            dr.async_get(hass).async_update_device(device.id, area_id=area_id)
            del self._wanted[cleaned]


# --------------------------------------------------------------------------- adoption


def _needs_input(result: Any) -> bool:
    """True when a flow result is anything but a form that can be confirmed without answering a question."""
    if result["type"] != FlowResultType.FORM:
        return True
    schema = result.get("data_schema")
    return schema is not None and any(isinstance(key, vol.Required) for key in schema.schema)


type Note = Callable[..., None]


def _noter(activity: ActivityLog | None) -> Note:
    """`note(event, **fields)` into the fleet's activity trail, or nowhere when there is none."""

    def note(event: str, **fields: Any) -> None:
        if activity is not None:
            activity.record(ActivitySource.ADOPT, event, **fields)

    return note


async def _async_confirm_esphome_flow(hass: HomeAssistant, flow_id: str, note: Note) -> AdoptOutcome | None:
    """Confirm a pending ESPHome flow. None = its entry was created; otherwise why it was not."""
    flows = hass.config_entries.flow
    try:
        step = await flows.async_configure(flow_id)  # no input: shows the current step again
        note("esphome_step", step=str(step.get("step_id") or ""), result=str(step["type"]))
        if _needs_input(step):
            return AdoptOutcome.NEEDS_INPUT
        result = await flows.async_configure(flow_id, {})
    except Exception as err:  # noqa: BLE001 - another integration's flow may raise anything
        note("esphome_failed", error=type(err).__name__)
        return AdoptOutcome.FAILED

    note("esphome_result", step=str(result.get("step_id") or ""), result=str(result["type"]))
    if result["type"] == FlowResultType.CREATE_ENTRY:
        return None
    if result["type"] == FlowResultType.ABORT:
        return None if result.get("reason") == "already_configured" else AdoptOutcome.FAILED
    return AdoptOutcome.NEEDS_INPUT


async def _async_wait_for_parent_device(hass: HomeAssistant, mac: str, timeout: float) -> bool:
    """Wait (bounded) for the ESPHome device of a board to exist in the registry."""
    if async_get_parent_device(hass, mac):
        return True
    appeared = asyncio.Event()

    @callback
    def _on_registry_update(_event: Any) -> None:
        if async_get_parent_device(hass, mac):
            appeared.set()

    unsub = hass.bus.async_listen(EVENT_DEVICE_REGISTRY_UPDATED, _on_registry_update)
    try:
        async with asyncio.timeout(timeout):
            await appeared.wait()
        return True
    except TimeoutError:
        return False
    finally:
        unsub()


def _find_companion_flow(hass: HomeAssistant, mac: str) -> dict[str, Any] | None:
    """The in-progress LinkerLabs flow for this board, if any."""
    cleaned = clean_mac(mac)
    for flow in hass.config_entries.flow.async_progress_by_handler(DOMAIN):
        unique_id = (flow.get("context") or {}).get("unique_id") or ""
        if clean_mac(str(unique_id)) == cleaned:
            return dict(flow)
    return None


def _esphome_host(hass: HomeAssistant, mac: str) -> str:
    """Address of the board according to its (now existing) ESPHome entry."""
    cleaned = clean_mac(mac)
    for entry in hass.config_entries.async_entries(ESPHOME_DOMAIN):
        if clean_mac(entry.unique_id or "") == cleaned:
            return str(entry.data.get(CONF_HOST, ""))
    return ""


async def _async_forget_ignored(hass: HomeAssistant, mac: str) -> None:
    """The user pressed "Add": drop an earlier "Ignore" of this board so its flow can run."""
    cleaned = clean_mac(mac)
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.source == SOURCE_IGNORE and clean_mac(entry.unique_id or "") == cleaned:
            await hass.config_entries.async_remove(entry.entry_id)


async def _async_finish_companion_flow(
    hass: HomeAssistant, candidate: OpenHVACDiscoveryCandidate, note: Note
) -> AdoptOutcome:
    flows = hass.config_entries.flow
    try:
        flow = _find_companion_flow(hass, candidate.mac)
        if flow is None:
            await _async_forget_ignored(hass, candidate.mac)
            data = LinkerLabsConfigData(
                host=candidate.host or _esphome_host(hass, candidate.mac),
                mac=candidate.mac,
                brand=candidate.brand,
            ).to_dict()
            started = await flows.async_init(
                DOMAIN, context={"source": SOURCE_INTEGRATION_DISCOVERY}, data=data
            )
            note("companion_started", result=str(started["type"]))
            flow = _find_companion_flow(hass, candidate.mac)
            if flow is None:
                # Nothing left to confirm: the board is already managed.
                return AdoptOutcome.ADDED if started.get("reason") == "already_configured" else AdoptOutcome.FAILED
        note("companion_confirm", step=str(flow.get("step_id") or ""))
        result = await flows.async_configure(flow["flow_id"], {})
    except Exception as err:  # noqa: BLE001 - report instead of raising into the WebSocket handler
        note("companion_failed", error=type(err).__name__)
        return AdoptOutcome.FAILED
    return AdoptOutcome.ADDED if result["type"] == FlowResultType.CREATE_ENTRY else AdoptOutcome.FAILED


async def async_adopt(
    hass: HomeAssistant,
    candidate_id: str,
    activity: ActivityLog | None = None,
    areas: WantedAreas | None = None,
    area_id: str | None = None,
) -> AdoptOutcome:
    """Bring a discovered board under LinkerLabs, whichever stage it is at; `area_id` is where to put it."""
    note = _noter(activity)
    candidate = next(
        (c for c in async_list_candidates(hass) if candidate_id in (c.entry_id, c.mac)),
        None,
    )
    if candidate is None:
        note("unknown_candidate")
        return AdoptOutcome.NOT_FOUND
    note("start", mac=candidate.mac, stage=candidate.stage.value)

    wants_area = areas is not None and areas.want(hass, candidate.mac, area_id)
    if area_id and not wants_area:
        note("area_ignored")  # unknown area: add the board anyway, never fail on a preference

    outcome = await _async_adopt_candidate(hass, candidate, note)
    note("outcome", mac=candidate.mac, outcome=outcome.value)

    if areas is not None:
        if outcome in (AdoptOutcome.NOT_FOUND, AdoptOutcome.FAILED):
            areas.forget(candidate.mac)  # nothing was added: do not leave a wish behind
        else:
            areas.apply_due(hass)  # WAITING / NEEDS_INPUT keep it until the device appears
    return outcome


async def _async_adopt_candidate(
    hass: HomeAssistant, candidate: OpenHVACDiscoveryCandidate, note: Note
) -> AdoptOutcome:
    if candidate.stage is CandidateStage.ESPHOME_PENDING:
        if (blocked := await _async_confirm_esphome_flow(hass, candidate.entry_id, note)) is not None:
            return blocked
        if not await _async_wait_for_parent_device(hass, candidate.mac, ESPHOME_SETUP_TIMEOUT_S):
            return AdoptOutcome.WAITING

    return await _async_finish_companion_flow(hass, candidate, note)
