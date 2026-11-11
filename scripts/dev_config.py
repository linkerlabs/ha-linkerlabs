"""
LinkerLabs OpenHVAC — Developer & Bench Test Configuration.

Centralizes all network addresses, hardware partition boundaries, and remote test rig targets.
Overrides can optionally be placed in scripts/dev_config.local.json.
"""

from __future__ import annotations

import json
from pathlib import Path

CONFIG_DIR = Path(__file__).resolve().parent
REPO_ROOT = CONFIG_DIR.parent
LOCAL_OVERRIDE_FILE = CONFIG_DIR / "dev_config.local.json"

# ==============================================================================
# Remote Ubuntu Test Rig Target Configuration
# ==============================================================================
REMOTE_SSH_SERVER: str = "homeserver@192.168.3.14"
REMOTE_HA_CONFIG_PATH: str = "/home/homeserver/homeassistant/config"
REMOTE_HA_COMPOSE_DIR: str = "/home/homeserver/homeassistant"
REMOTE_HA_COMPOSE_PATH: str = "/home/homeserver/homeassistant/compose.yml"
REMOTE_DOCKER_CONTAINER: str = "homeassistant"
REMOTE_CHOWN_UID_GID: str = "1000:1000"

# ==============================================================================
# Bench Hardware Target (Rev 1.0 ESP32-WROOM-32UE)
# ==============================================================================
BENCH_DEVICE_MAC: str = "a0:a3:b3:97:4b:30"
BENCH_DEVICE_IP: str = "192.168.3.214"
DEFAULT_SERIAL_BAUD: int = 115200

# ==============================================================================
# ESP32 Flash Memory Partition Boundaries (Rev 1.0)
# ==============================================================================
# Mutable runtime Wi-Fi credentials and ESPHome settings
PARTITION_NVS_OFFSET: int = 0x9000
PARTITION_NVS_SIZE: int = 0x4000  # 16 KB

# Dedicated immutable hardware serialization and calibrated ADC reference
# CRITICAL: NEVER ERASE OR OVERWRITE THIS PARTITION
PARTITION_FACTORY_CAL_OFFSET: int = 0xF000
PARTITION_FACTORY_CAL_SIZE: int = 0x1000  # 4 KB

# Application OTA partitions
PARTITION_OTA_0_OFFSET: int = 0x020000
PARTITION_OTA_0_SIZE: int = 0x1E0000  # 1920 KB
PARTITION_OTA_1_OFFSET: int = 0x200000
PARTITION_OTA_1_SIZE: int = 0x1E0000  # 1920 KB

# ==============================================================================
# Protocol Ports
# ==============================================================================
PORT_ESPHOME_NATIVE_API: int = 6053
PORT_ESPHOME_OTA_V2: int = 3232
PORT_MDNS_ZEROCONF: int = 5353
PORT_HA_HTTP: int = 8123

# ==============================================================================
# Local Docker Dev Rig (Windows Workstation)
# ==============================================================================
LOCAL_TEST_CONFIG_PATH: Path = REPO_ROOT.parent / "ha-test-config"
LOCAL_DOCKER_CONTAINER: str = "ha-dev"

# ==============================================================================
# Optional Local Override Loader (dev_config.local.json)
# ==============================================================================
if LOCAL_OVERRIDE_FILE.exists():
    try:
        with open(LOCAL_OVERRIDE_FILE, "r", encoding="utf-8") as _f:
            _overrides = json.load(_f)
        if "REMOTE_SSH_SERVER" in _overrides:
            REMOTE_SSH_SERVER = _overrides["REMOTE_SSH_SERVER"]
        if "REMOTE_HA_CONFIG_PATH" in _overrides:
            REMOTE_HA_CONFIG_PATH = _overrides["REMOTE_HA_CONFIG_PATH"]
        if "BENCH_DEVICE_MAC" in _overrides:
            BENCH_DEVICE_MAC = _overrides["BENCH_DEVICE_MAC"]
        if "BENCH_DEVICE_IP" in _overrides:
            BENCH_DEVICE_IP = _overrides["BENCH_DEVICE_IP"]
    except Exception as _err:
        print(f"[dev_config] Notice: Could not parse {LOCAL_OVERRIDE_FILE.name}: {_err}")
