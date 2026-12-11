"""The parts of the support bundle (what is read, what is left out, what must be hidden)."""

from __future__ import annotations

from types import SimpleNamespace
from typing import Any

import pytest

from custom_components.linkerlabs.support.snapshot import (
    SLICE_ORDER,
    async_read_slices,
    inventory_part,
    node_part,
    safe_part,
    sensitive_values,
)


def _node(**over: Any) -> Any:
    node = SimpleNamespace(
        host="192.168.3.150",
        effective_telemetry={"wifi_own_ssid": "HomeNet", "wifi_aps": ["Neighbour", "HomeNet"], "brand": "mitsubishi"},
        last_telemetry_snapshot={},
        inventory=SimpleNamespace(
            to_dict=lambda: {"custom_notes": "private", "location_tag": "attic", "boot": {"boot_id": "b"}, "indoor_model": "X"}
        ),
        to_dict=lambda: {
            "name": "Living Room",
            "area": "Secret",
            "custom_notes": "private",
            "location_tag": "attic",
            "advanced_telemetry": {"big": 1},
            "brand": "mitsubishi",
            "setup": {"state": "virgin"},
        },
    )
    for key, value in over.items():
        setattr(node, key, value)
    return node


def test_the_node_part_leaves_out_the_owners_names_notes_and_the_telemetry_copy() -> None:
    assert node_part(_node()) == {"brand": "mitsubishi", "setup": {"state": "virgin"}}


def test_entity_ids_carry_room_names_so_only_what_each_entity_says_is_kept() -> None:
    node = _node(
        to_dict=lambda: {
            "brand": "mitsubishi",
            "diagnostics": {
                "button.kitchen_openhvac_restart_controller": {
                    "entity_id": "button.kitchen_openhvac_restart_controller",
                    "name": "Restart Controller",
                    "state": "unknown",
                    "domain": "button",
                }
            },
        }
    )
    assert node_part(node)["diagnostics"] == [{"state": "unknown", "domain": "button", "label": "Restart Controller"}]
    assert "kitchen" not in str(node_part(node))


def test_the_inventory_part_leaves_out_notes_and_location_but_keeps_the_rest() -> None:
    assert inventory_part(_node()) == {"boot": {"boot_id": "b"}, "indoor_model": "X"}


def test_a_failing_part_becomes_an_error_marker_not_an_exception() -> None:
    def boom() -> Any:
        raise KeyError("x")

    assert safe_part(boom) == {"error": "KeyError"}
    assert safe_part(lambda: {"ok": 1}) == {"ok": 1}


def test_the_scrubber_inputs_are_the_address_the_wifi_names_and_the_tokens() -> None:
    entry = SimpleNamespace(
        data={"password": "ota-pass", "host": "192.168.3.150"}, options={"github_token": "ghp_x", "release_channel": "stable"}
    )
    names, secrets = sensitive_values(_node(), entry, noise_psk=None)
    assert set(names) == {"192.168.3.150", "HomeNet", "Neighbour"}
    assert set(secrets) == {"ota-pass", "ghp_x"}


def test_the_identity_signature_is_hidden_wherever_it_is_printed() -> None:
    node = _node(effective_telemetry={"auth_sig": "d081a665d4ca968f", "id_block": "4856" * 8})
    _, secrets = sensitive_values(node, SimpleNamespace(data={}, options={}), noise_psk=None)
    assert "d081a665d4ca968f" in secrets and "4856" * 8 in secrets


class _Board:
    def __init__(self, replies: dict[str, Any]) -> None:
        self.replies = replies
        self.asked: list[str] = []

    async def async_request_advanced_telemetry(self, *, subpath: Any, timeout: float, force: bool) -> Any:
        assert force is True and timeout == 3
        self.asked.append(subpath.value)
        reply = self.replies.get(subpath.value, {"k": 1})
        if isinstance(reply, Exception):
            raise reply
        return reply


@pytest.mark.asyncio
async def test_every_slice_is_read_fresh_in_order_and_each_outcome_is_recorded() -> None:
    board = _Board({"ota": TimeoutError(), "power": {"_cached": True}, "bus": {}})
    progress: list[tuple[int, int]] = []
    outcome = await async_read_slices(board, timeout=3, on_progress=lambda i, n: progress.append((i, n)))  # type: ignore[arg-type]
    assert board.asked == [s.value for s in SLICE_ORDER]
    assert outcome["static"] == "ok" and outcome["ota"] == "error:TimeoutError"
    assert outcome["power"] == "empty" and outcome["bus"] == "empty"
    assert progress[0] == (1, len(SLICE_ORDER)) and progress[-1] == (len(SLICE_ORDER), len(SLICE_ORDER))


def test_the_entity_ids_of_the_device_are_scrubbed_names_because_they_carry_room_names() -> None:
    node = _node(
        to_dict=lambda: {
            "diagnostics": {"a": {"entity_id": "button.kitchen_openhvac_9363a8_restart_controller"}, "b": {"name": "x"}}
        }
    )
    names, _ = sensitive_values(node, SimpleNamespace(data={}, options={}), noise_psk=None)
    assert "button.kitchen_openhvac_9363a8_restart_controller" in names


def test_the_esphome_key_is_a_secret_although_our_entry_does_not_hold_it() -> None:
    _, secrets = sensitive_values(_node(), SimpleNamespace(data={}, options={}), noise_psk="a-made-up-key=")
    assert "a-made-up-key=" in secrets
