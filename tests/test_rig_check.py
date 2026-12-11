"""scripts/rig_check.py: what the rig's facts say (the pure part; nothing here touches a rig)."""

from __future__ import annotations

import copy
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))

import rig_check  # noqa: E402

GOOD = {
    "status": "Up 3 minutes",
    "ha_version": "2026.11.0",
    "log": [
        "\x1b[32m2026-12-11 13:37:09 INFO (MainThread) [custom_components.linkerlabs.core.hub] FleetHub: registered node 88:f1:55:93:4f:c8 (LL1)\x1b[0m",
        "2026-12-11 13:37:10 INFO (MainThread) [custom_components.linkerlabs.core.hub] FleetHub: registered node 88:f1:55:92:c2:d4 (LL2)",
        "2026-12-11 13:37:06 WARNING (SyncWorker_0) [homeassistant.loader] We found a custom integration linkerlabs which has not been tested by Home Assistant.",
    ],
    "entries": [
        {"entry_id": "hub", "domain": "linkerlabs", "kind": "hub", "source": "user"},
        {"entry_id": "LL1", "domain": "linkerlabs", "source": "user", "esphome_entry_id": "E1"},
        {"entry_id": "LL2", "domain": "linkerlabs", "source": "user", "esphome_entry_id": "E2"},
        {"entry_id": "E1", "domain": "esphome", "source": "zeroconf"},
        {"entry_id": "E2", "domain": "esphome", "source": "zeroconf"},
    ],
    "devices": [
        {"id": "d1", "name": "OpenHVAC 4FC8", "name_by_user": None, "manufacturer": "linkerlabs", "owner": "E1"},
        {"id": "d2", "name": "OpenHVAC C2D4", "name_by_user": "Attic", "manufacturer": "linkerlabs", "owner": "E2"},
    ],
    "entities": [
        {"entity_id": "button.a", "device_id": "d1", "config_entry_id": "LL1"},
        {"entity_id": "sensor.b", "device_id": "d2", "config_entry_id": "LL2"},
    ],
    "files": ["__init__.py", "core/hub.py"],
}
LOCAL = ["__init__.py", "core/hub.py"]


def by_name(checks):
    return {c.name: c for c in checks}


def test_a_healthy_rig_passes_everything():
    checks = rig_check.evaluate(GOOD, LOCAL)
    assert {c.status for c in checks} == {"PASS"}


def test_a_stopped_container_fails():
    facts = {**GOOD, "status": ""}
    assert by_name(rig_check.evaluate(facts, LOCAL))["container"].status == "FAIL"


def test_a_node_entry_that_never_registered_fails():
    facts = copy.deepcopy(GOOD)
    facts["log"] = facts["log"][:1]  # LL2 never registered
    check = by_name(rig_check.evaluate(facts, LOCAL))["nodes loaded"]
    assert check.status == "FAIL" and "LL2" in check.detail


def test_any_linkerlabs_warning_or_deprecation_in_the_log_fails_but_the_loader_notice_does_not():
    facts = copy.deepcopy(GOOD)
    assert by_name(rig_check.evaluate(facts, LOCAL))["log clean"].status == "PASS"
    facts["log"].append("2026-12-11 13:40 WARNING (MainThread) [custom_components.linkerlabs.core.x] DeviceEntry.config_entries is deprecated")
    assert by_name(rig_check.evaluate(facts, LOCAL))["log clean"].status == "FAIL"
    facts["log"] = GOOD["log"] + ["2026-12-11 13:40 WARNING (MainThread) [homeassistant.helpers.frame] Detected code that uses deprecated primary_config_entry; linkerlabs"]
    assert by_name(rig_check.evaluate(facts, LOCAL))["log clean"].status == "FAIL"


def test_pairing_points_at_a_missing_esphome_entry_fails_and_an_unpaired_host_warns():
    facts = copy.deepcopy(GOOD)
    facts["entries"][1]["esphome_entry_id"] = "gone"
    assert by_name(rig_check.evaluate(facts, LOCAL))["esphome pairing"].status == "FAIL"
    facts = copy.deepcopy(GOOD)
    facts["entries"][1]["esphome_entry_id"] = None
    assert by_name(rig_check.evaluate(facts, LOCAL))["esphome pairing"].status == "WARN"


def test_entities_with_no_device_fail_and_stale_ones_warn():
    facts = copy.deepcopy(GOOD)
    facts["entities"].append({"entity_id": "button.old", "device_id": None, "config_entry_id": "OLD"})
    check = by_name(rig_check.evaluate(facts, LOCAL))["entities on the ESPHome device"]
    assert check.status == "WARN" and "1 stale" in check.detail
    facts["entities"].append({"entity_id": "button.lost", "device_id": None, "config_entry_id": "LL1"})
    assert by_name(rig_check.evaluate(facts, LOCAL))["entities on the ESPHome device"].status == "FAIL"


def test_two_boards_with_one_name_warn_and_the_users_name_counts():
    facts = copy.deepcopy(GOOD)
    facts["devices"][0]["name"] = "Hisense - OpenHVAC"
    facts["devices"][1].update(name="Hisense - OpenHVAC", name_by_user=None)
    assert by_name(rig_check.evaluate(facts, LOCAL))["device names unique"].status == "WARN"
    facts["devices"][1]["name_by_user"] = "Attic"
    assert by_name(rig_check.evaluate(facts, LOCAL))["device names unique"].status == "PASS"


def test_a_missing_file_fails_and_a_stale_file_warns():
    facts = copy.deepcopy(GOOD)
    facts["files"] = ["__init__.py", "core/hub.py", "hub.py"]
    check = by_name(rig_check.evaluate(facts, LOCAL))["deployed files"]
    assert check.status == "WARN" and "hub.py" in check.detail
    facts["files"] = ["__init__.py"]
    assert by_name(rig_check.evaluate(facts, LOCAL))["deployed files"].status == "FAIL"


def test_the_remote_collector_catches_an_error_line_from_us():
    """The collector runs on the rig as plain text: run its filter here on a real log line (it once matched nothing)."""
    source = rig_check.REMOTE_COLLECTOR
    start = source.index("LEVELS = ")
    end = source.index("keep = ")
    namespace: dict = {
        "lines": [
            "\x1b[31m2026-12-11 14:37:46.699+02:00 ERROR (MainThread) [homeassistant.setup] Error during setup of component linkerlabs: x",
            "\x1b[31m2026-12-11 14:37:44.978+02:00 ERROR (MainThread) [habluetooth.manager] not ours",
            "2026-12-11 14:37:45 INFO (MainThread) [custom_components.linkerlabs.core.hub] FleetHub: registered node a (b)",
        ]
    }
    exec(source[start:end], namespace)  # noqa: S102 - our own constant
    assert [line for line in namespace["problems"] if "linkerlabs" in line.lower()] == [namespace["lines"][0]]
    assert len(namespace["registered"]) == 1
