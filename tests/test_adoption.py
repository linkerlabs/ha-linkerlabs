"""One-click adoption of discovered boards (core/adoption.py)."""

from __future__ import annotations

from unittest.mock import AsyncMock, MagicMock

import pytest
import voluptuous as vol
from homeassistant.data_entry_flow import FlowResultType

from custom_components.linkerlabs.const import DOMAIN, ESPHOME_DOMAIN
from custom_components.linkerlabs.core import adoption
from custom_components.linkerlabs.core.adoption import (
    AdoptOutcome,
    async_adopt,
    async_list_candidates,
)
from custom_components.linkerlabs.core.models import CandidateStage, OpenHVACDiscoveryCandidate

MAC = "88:f1:55:92:c2:d4"
FLOW_ID = "01M8H09D4Y2GVWWK2N5A2HKKQ2"


def _result(kind, **extra):
    return {"type": kind, "flow_id": FLOW_ID, **extra}


def _esphome_flow(mac=MAC, name="openhvac-92c2d4"):
    return {
        "flow_id": FLOW_ID,
        "handler": ESPHOME_DOMAIN,
        "context": {"unique_id": mac, "title_placeholders": {"name": name}},
    }


def _companion_flow(mac=MAC):
    return {"flow_id": "LL1", "handler": DOMAIN, "step_id": "zeroconf_confirm", "context": {"unique_id": mac}}


class Rig:
    """A fake Home Assistant with the flow manager the adoption module drives."""

    def __init__(self, monkeypatch):
        self.hass = MagicMock()
        self.hass.data = {}
        self.entries: dict[str, list] = {DOMAIN: [], ESPHOME_DOMAIN: []}
        self.flows: dict[str, list] = {DOMAIN: [], ESPHOME_DOMAIN: []}
        self.ready: list[OpenHVACDiscoveryCandidate] = []
        self.parent = object()  # the ESPHome device exists
        self.announced = None
        self.hass.config_entries.async_entries.side_effect = lambda domain=None: list(self.entries.get(domain, []))
        self.hass.config_entries.flow.async_progress_by_handler.side_effect = lambda h: list(self.flows.get(h, []))
        self.hass.config_entries.flow.async_configure = AsyncMock()
        self.hass.config_entries.flow.async_init = AsyncMock()
        self.hass.config_entries.async_remove = AsyncMock()
        fsm = MagicMock()
        fsm.get_pending.side_effect = lambda _mac: self.announced
        monkeypatch.setattr(adoption, "get_discovery_fsm", lambda _h: fsm)
        monkeypatch.setattr(adoption, "async_get_unmanaged_openhvac_candidates", lambda _h: list(self.ready))
        monkeypatch.setattr(adoption, "async_get_parent_device", lambda _h, _m: self.parent)

    @property
    def configure(self):
        return self.hass.config_entries.flow.async_configure


@pytest.fixture
def rig(monkeypatch):
    return Rig(monkeypatch)


def _ready_candidate():
    return OpenHVACDiscoveryCandidate(entry_id="esp1", title="openhvac-92c2d4", host="192.168.3.128", mac=MAC)


# --------------------------------------------------------------------------- listing


def test_a_pending_esphome_flow_for_an_openhvac_board_is_listed(rig):
    rig.flows[ESPHOME_DOMAIN] = [_esphome_flow()]
    (candidate,) = async_list_candidates(rig.hass)
    assert candidate.stage is CandidateStage.ESPHOME_PENDING
    assert candidate.entry_id == FLOW_ID
    assert candidate.mac == MAC


def test_other_esphome_devices_are_not_listed(rig):
    rig.flows[ESPHOME_DOMAIN] = [_esphome_flow(mac="aa:bb:cc:dd:ee:01", name="smart-plug")]
    assert async_list_candidates(rig.hass) == []


def test_a_board_heard_on_the_network_is_listed_whatever_its_name(rig):
    rig.flows[ESPHOME_DOMAIN] = [_esphome_flow(name="ha-gate-controller")]
    rig.announced = MagicMock(host="192.168.3.128")
    (candidate,) = async_list_candidates(rig.hass)
    assert candidate.host == "192.168.3.128"


def test_a_board_is_listed_once_when_esphome_is_set_up_but_a_flow_lingers(rig):
    rig.ready = [_ready_candidate()]
    rig.flows[ESPHOME_DOMAIN] = [_esphome_flow()]
    (candidate,) = async_list_candidates(rig.hass)
    assert candidate.stage is CandidateStage.READY


def test_a_managed_board_is_not_listed_again(rig):
    rig.flows[ESPHOME_DOMAIN] = [_esphome_flow()]
    rig.entries[DOMAIN] = [MagicMock(source="user", data={"mac": MAC})]
    assert async_list_candidates(rig.hass) == []


# --------------------------------------------------------------------------- adopt


async def test_unknown_candidate(rig):
    assert await async_adopt(rig.hass, "nope") is AdoptOutcome.NOT_FOUND


async def test_ready_board_finishes_the_flow_that_already_exists(rig):
    rig.ready = [_ready_candidate()]
    rig.flows[DOMAIN] = [_companion_flow()]
    rig.configure.return_value = _result(FlowResultType.CREATE_ENTRY)

    assert await async_adopt(rig.hass, "esp1") is AdoptOutcome.ADDED
    rig.hass.config_entries.flow.async_init.assert_not_called()  # a second flow would abort as already_in_progress
    rig.configure.assert_awaited_once_with("LL1", {})


async def test_ready_board_without_a_flow_starts_one_and_confirms_it(rig):
    rig.ready = [_ready_candidate()]

    async def start(*_a, **_kw):
        rig.flows[DOMAIN] = [_companion_flow()]
        return _result(FlowResultType.FORM)

    rig.hass.config_entries.flow.async_init.side_effect = start
    rig.configure.return_value = _result(FlowResultType.CREATE_ENTRY)

    assert await async_adopt(rig.hass, MAC) is AdoptOutcome.ADDED
    data = rig.hass.config_entries.flow.async_init.await_args.kwargs["data"]
    assert data["host"] == "192.168.3.128"
    rig.configure.assert_awaited_once_with("LL1", {})


async def test_an_earlier_ignore_is_dropped_when_the_user_adds_the_board(rig):
    rig.ready = [_ready_candidate()]
    rig.entries[DOMAIN] = [MagicMock(source="ignore", unique_id=MAC, entry_id="ign1", data={})]

    async def start(*_a, **_kw):
        rig.flows[DOMAIN] = [_companion_flow()]
        return _result(FlowResultType.FORM)

    rig.hass.config_entries.flow.async_init.side_effect = start
    rig.configure.return_value = _result(FlowResultType.CREATE_ENTRY)

    assert await async_adopt(rig.hass, "esp1") is AdoptOutcome.ADDED
    rig.hass.config_entries.async_remove.assert_awaited_once_with("ign1")


async def test_a_flow_that_cannot_be_confirmed_is_reported_not_raised(rig):
    rig.ready = [_ready_candidate()]
    rig.flows[DOMAIN] = [_companion_flow()]
    rig.configure.side_effect = RuntimeError("boom")
    assert await async_adopt(rig.hass, "esp1") is AdoptOutcome.FAILED


async def test_pending_board_is_set_up_in_esphome_then_added(rig):
    rig.flows[ESPHOME_DOMAIN] = [_esphome_flow()]
    rig.flows[DOMAIN] = [_companion_flow()]
    rig.configure.side_effect = [
        _result(FlowResultType.FORM, step_id="discovery_confirm", data_schema=None),  # the peek
        _result(FlowResultType.CREATE_ENTRY),  # ESPHome confirmed
        _result(FlowResultType.CREATE_ENTRY),  # LinkerLabs confirmed
    ]

    assert await async_adopt(rig.hass, FLOW_ID) is AdoptOutcome.ADDED
    calls = [c.args for c in rig.configure.await_args_list]
    assert calls == [(FLOW_ID,), (FLOW_ID, {}), ("LL1", {})]


async def test_an_esphome_step_that_asks_a_question_is_never_answered(rig):
    rig.flows[ESPHOME_DOMAIN] = [_esphome_flow()]
    rig.configure.return_value = _result(
        FlowResultType.FORM, step_id="encryption_key", data_schema=vol.Schema({vol.Required("noise_psk"): str})
    )

    assert await async_adopt(rig.hass, FLOW_ID) is AdoptOutcome.NEEDS_INPUT
    rig.configure.assert_awaited_once_with(FLOW_ID)  # only the peek: nothing was submitted


async def test_an_esphome_flow_that_ends_in_another_form_needs_input(rig):
    rig.flows[ESPHOME_DOMAIN] = [_esphome_flow()]
    rig.configure.side_effect = [
        _result(FlowResultType.FORM, data_schema=None),
        _result(FlowResultType.FORM, step_id="authenticate", data_schema=None),
    ]
    assert await async_adopt(rig.hass, FLOW_ID) is AdoptOutcome.NEEDS_INPUT


async def test_esphome_not_connected_in_time_is_waiting(rig, monkeypatch):
    monkeypatch.setattr(adoption, "ESPHOME_SETUP_TIMEOUT_S", 0.01)
    rig.parent = None
    rig.flows[ESPHOME_DOMAIN] = [_esphome_flow()]
    rig.configure.side_effect = [
        _result(FlowResultType.FORM, data_schema=None),
        _result(FlowResultType.CREATE_ENTRY),
    ]
    assert await async_adopt(rig.hass, FLOW_ID) is AdoptOutcome.WAITING
    rig.hass.bus.async_listen.return_value.assert_called_once()  # the registry listener was released


# --------------------------------------------------------------------------- area


@pytest.fixture
def registries(monkeypatch):
    """Area and device registries as the adoption module sees them."""
    areas = MagicMock()
    areas.async_get_area.side_effect = lambda area_id: object() if area_id == "attic" else None
    devices = MagicMock()
    monkeypatch.setattr(adoption, "ar", MagicMock(async_get=lambda _h: areas))
    monkeypatch.setattr(adoption, "dr", MagicMock(async_get=lambda _h: devices))
    return devices


def test_an_unknown_area_is_not_remembered(rig, registries):
    wanted = adoption.WantedAreas()
    assert not wanted.want(rig.hass, MAC, "nowhere")
    assert not wanted.want(rig.hass, MAC, None)
    wanted.apply_due(rig.hass)
    registries.async_update_device.assert_not_called()


def test_the_area_waits_for_the_device_then_applies_once(rig, registries):
    wanted = adoption.WantedAreas()
    assert wanted.want(rig.hass, MAC, "attic")

    rig.parent = None  # ESPHome has not created the device yet
    wanted.apply_due(rig.hass)
    registries.async_update_device.assert_not_called()

    rig.parent = MagicMock(id="dev1")
    wanted.apply_due(rig.hass)
    wanted.apply_due(rig.hass)
    registries.async_update_device.assert_called_once_with("dev1", area_id="attic")


async def test_adding_a_board_puts_it_in_the_chosen_area(rig, registries):
    rig.parent = MagicMock(id="dev1")
    rig.ready = [_ready_candidate()]
    rig.flows[DOMAIN] = [_companion_flow()]
    rig.configure.return_value = _result(FlowResultType.CREATE_ENTRY)

    outcome = await async_adopt(rig.hass, "esp1", None, adoption.WantedAreas(), "attic")

    assert outcome is AdoptOutcome.ADDED
    registries.async_update_device.assert_called_once_with("dev1", area_id="attic")


async def test_a_bad_area_never_stops_the_board_being_added(rig, registries):
    rig.ready = [_ready_candidate()]
    rig.flows[DOMAIN] = [_companion_flow()]
    rig.configure.return_value = _result(FlowResultType.CREATE_ENTRY)

    outcome = await async_adopt(rig.hass, "esp1", None, adoption.WantedAreas(), "nowhere")

    assert outcome is AdoptOutcome.ADDED
    registries.async_update_device.assert_not_called()


async def test_a_failed_add_leaves_no_area_wish_behind(rig, registries):
    rig.ready = [_ready_candidate()]
    rig.flows[DOMAIN] = [_companion_flow()]
    rig.configure.side_effect = RuntimeError("boom")
    wanted = adoption.WantedAreas()

    assert await async_adopt(rig.hass, "esp1", None, wanted, "attic") is AdoptOutcome.FAILED

    rig.parent = MagicMock(id="dev1")  # the device shows up later by other means
    wanted.apply_due(rig.hass)
    registries.async_update_device.assert_not_called()
