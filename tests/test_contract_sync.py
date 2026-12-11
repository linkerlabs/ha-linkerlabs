"""The firmware's HA contract and this integration: nothing drifts silently.

* the copy in `tests/fixtures/` equals the firmware's file (when the firmware checkout is next to this repository);
* every typed key of every event is accounted for (parsed, or carried as text on purpose);
* what the contract offers and the integration deliberately does not use is written down, so absence is a decision.

When one of these fails after a firmware change: run `python scripts/sync_contract.py`, read what it lists, implement it.
"""

from __future__ import annotations

import importlib.util
import json
import sys
from pathlib import Path
from typing import Any

import pytest

from custom_components.linkerlabs import const
from custom_components.linkerlabs.core import node_boot
from custom_components.linkerlabs.core.telemetry_pipeline import VALID_TELEMETRY_SUBPATHS
from tests.contract_samples import load_contract

_SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "sync_contract.py"
_spec = importlib.util.spec_from_file_location("sync_contract", _SCRIPT)
assert _spec and _spec.loader
sync_contract = importlib.util.module_from_spec(_spec)
sys.modules["sync_contract"] = sync_contract
_spec.loader.exec_module(sync_contract)

# What the contract offers and the integration does not use (yet), on purpose.
UNUSED_SERVICES = {
    # Asks the board to send `device_boot` again. The integration gets it on every connect and falls back to reading the slices.
    "resend_device_boot",
}
UNUSED_SLICES = {
    # The identity block and its signature. `device_boot` already carries identity, and the authenticity check is not built (Phase D).
    "identity",
}

# Typed keys of events other than `device_boot` (whose tables are compared exactly below):
# PARSED = the integration turns the wire text into a number or a boolean; TEXT = it only shows or stores the text.
PARSED = {
    "ota_trial_started": {"probation_s"},
    "ota_rejected": {"after_reboot"},
    "ota_failed": {"progress_pct"},
    "bus_status_changed": {"hvac_online", "latency_ms"},
    "recipe_changed": {"recipe_ovr", "uart_cfg", "baud", "persisted"},
    "verbose_debug_changed": {"enabled"},
    # Safe Recovery with the HVAC library off: the air conditioner is not controlled (Repairs error, health fault)
    "safe_recovery_entered": {"hvac_disabled"},
    "setup_state_changed": {"changed", "persisted"},
    "trial_extended": {"ceiling_s"},
}
TEXT = {
    "ota_rollback": {"rollback_count"},
    "flash_stability_sealed": {"uptime_s"},
    "ota_trial_started": {"boot_count"},
    "safe_recovery_entered": {"unstable_boots", "bus_suppressed"},
    "safe_recovery_cleared": {"uptime_s"},
    "power_fault_triggered": {"dip_mv", "supply_mv"},
    "power_fault_cleared": {"dip_mv", "supply_mv"},
}


def _typed(event: str) -> dict[str, str]:
    return load_contract()["events"]["wire_types"].get(event, {})


# --------------------------------------------------------------------------- the copy equals the firmware's file


def test_the_contract_copy_equals_the_firmware_file_when_the_firmware_is_next_to_us() -> None:
    source = sync_contract.firmware_contract_path()
    if source is None:
        pytest.skip("no firmware checkout next to this repository")
    if source.read_bytes() != sync_contract.FIXTURE.read_bytes():
        changes = sync_contract.contract_changes(load_contract(), json.loads(source.read_bytes()))
        pytest.fail("tests/fixtures/ha_contract.json is stale; run `python scripts/sync_contract.py`:\n" + "\n".join(changes))


# --------------------------------------------------------------------------- typed keys


def test_device_boot_coercion_tables_are_exactly_the_contracts_wire_types() -> None:
    wire = _typed("device_boot")
    assert {k for k, t in wire.items() if t == "int"} == set(node_boot._INTS)
    assert {k for k, t in wire.items() if t == "bool"} == set(node_boot._BOOLS)


def test_recipe_changed_numbers_use_the_same_conversion_as_device_boot() -> None:
    ints = {k for k, t in _typed("recipe_changed").items() if t == "int"}
    assert ints <= set(node_boot._INTS)


def test_every_typed_key_of_every_other_event_is_accounted_for() -> None:
    for event, wire in load_contract()["events"]["wire_types"].items():
        if event == "device_boot":
            continue
        known = PARSED.get(event, set()) | TEXT.get(event, set())
        assert set(wire) == known, (
            f"{event}: the contract types {sorted(set(wire) - known)} that the integration does not account for "
            f"(add them to PARSED or TEXT in tests/test_contract_sync.py after handling them)"
            if set(wire) - known
            else f"{event}: the ledger lists {sorted(known - set(wire))} that the contract no longer types"
        )


# --------------------------------------------------------------------------- what is offered and what we use


def test_every_contract_service_is_used_or_knowingly_unused() -> None:
    used = {v for k, v in vars(const).items() if k.startswith("SERVICE_SUFFIX_")}
    services = set(load_contract()["services"])
    assert services - used == UNUSED_SERVICES, f"services neither used nor listed as unused: {services - used - UNUSED_SERVICES}"
    assert used <= services


def test_every_contract_slice_is_known_or_knowingly_unused() -> None:
    slices = set(load_contract()["telemetry"])
    assert slices - set(VALID_TELEMETRY_SUBPATHS) == UNUSED_SLICES
    assert set(VALID_TELEMETRY_SUBPATHS) <= slices


# --------------------------------------------------------------------------- the script's summary


def _contract(**over: Any) -> dict[str, Any]:
    base: dict[str, Any] = {
        "contract_version": 3,
        "services": {"ping": {"variables": {}}},
        "telemetry": {"live": {"keys": ["a"], "conditional": [], "values": {}}},
        "events": {
            "ha_event_name": "esphome.x",
            "common_keys": ["mac", "event"],
            "wire_types": {"boot": {"n": "int"}},
            "types": {"boot": {"keys": ["n"], "conditional": [], "values": {"kind": ["a"]}}},
        },
    }
    base.update(over)
    return base


def test_the_summary_is_empty_for_the_same_contract() -> None:
    assert sync_contract.contract_changes(_contract(), _contract()) == []


def test_the_summary_lists_what_a_firmware_change_asks_us_to_do() -> None:
    new = _contract(contract_version=4)
    new["services"]["pong"] = {"variables": {"x": "string"}}
    new["telemetry"]["live"]["keys"].append("b")
    new["events"]["types"]["boot"]["keys"].append("m")
    new["events"]["types"]["boot"]["values"]["kind"].append("b")
    new["events"]["types"]["fresh"] = {"keys": [], "conditional": [], "values": {}}
    new["events"]["wire_types"]["boot"]["m"] = "bool"
    text = "\n".join(sync_contract.contract_changes(_contract(), new))
    for expected in (
        "contract_version 3 -> 4",
        "+ services: pong",
        "+ slice live keys: b",
        "+ event boot keys: m",
        "+ values event boot.kind: b",
        "+ events: fresh",
        "~ wire type boot.m: (text) -> bool",
    ):
        assert expected in text, expected
