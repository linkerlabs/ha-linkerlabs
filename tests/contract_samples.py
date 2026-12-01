"""Sample payloads of the OpenHVAC event contract v3 (`tests/fixtures/ha_contract.json` is the firmware's copy)."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

MAC = "A0:A3:B3:97:4B:30"
CONTRACT_PATH = Path(__file__).parent / "fixtures" / "ha_contract.json"


def load_contract() -> dict[str, Any]:
    """The firmware's `contract/ha_contract.json` (synced by hand; the firmware repo is the source of truth)."""
    return json.loads(CONTRACT_PATH.read_text(encoding="utf-8"))


def boot(**overrides: Any) -> dict[str, Any]:
    """A complete, idle `device_boot` (no change, sealed image); keys passed as `None` are removed."""
    data: dict[str, Any] = {
        "boot_id": "a1b2c3d4e5f60718",
        "contract_version": 3,
        "setup_state": "configured",
        "recipe_caps": 3,
        "brand": "mitsubishi",
        "firmware_version": "v1.1.0",
        "commit": "bbb2222",
        "slot": "ota_1",
        "official_build": True,
        "build_time": "Nov 29 2026 10:00:00",
        "kind": "none",
        "recipe": "",
        "recipe_src": "compiled",
        "recipe_ovr": 0,
        "uart_cfg": 0,
        "baud": 2400,
        "reset_reason": "Software Reboot",
        "boot_count": 7,
        "verbose_debug": False,
        "bus_status": "synced",
        "hvac_online": True,
        "prev_slot": "ota_0",
        "prev_status": "bootable",
        "prev_brand": "mitsubishi",
        "prev_version": "v1.0.0",
        "prev_commit": "aaa1111",
        "prev_sha": "0123456789abcdef",
        "prev_built": 1_790_000_000,
        "prev_official": True,
        "flash_status": "verified",
        "trial_active": False,
        "seal_reason": "probation_passed",
    }
    data.update(overrides)
    return {k: v for k, v in data.items() if v is not None}
