#!/usr/bin/env python3
"""
Safely unpairs OpenHVAC device from remote Home Assistant to test fresh Zeroconf discovery.
Usage:
    python scripts/unpair_ha_device.py [--server USER@HOST] [--mac a0:a3:b3:97:4b:30]
"""

from __future__ import annotations

import argparse
from pathlib import Path
import subprocess
import sys

# Ensure scripts directory is on sys.path for dev_config import
SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

from dev_config import (
    BENCH_DEVICE_MAC,
    REMOTE_CHOWN_UID_GID,
    REMOTE_DOCKER_CONTAINER,
    REMOTE_HA_CONFIG_PATH,
    REMOTE_SSH_SERVER,
)

REMOTE_PURGE_SCRIPT = """
import json
import sys
import shutil
import datetime
from pathlib import Path

config_path = Path(sys.argv[1])
mac_target = sys.argv[2].lower().strip()
clean_mac = mac_target.replace(":", "").replace("-", "")

storage_dir = config_path / ".storage"
if not storage_dir.exists():
    print(f"Error: .storage not found at {storage_dir}")
    sys.exit(1)

timestamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")

# 1. Process core.config_entries
cfg_file = storage_dir / "core.config_entries"
if cfg_file.exists():
    shutil.copy2(cfg_file, storage_dir / f"core.config_entries.bak_{timestamp}")
    with open(cfg_file, "r", encoding="utf-8") as f:
        data = json.load(f)
    
    entries = data.get("data", {}).get("entries", [])
    new_entries = []
    removed_entries = []
    for entry in entries:
        domain = entry.get("domain", "")
        uid = str(entry.get("unique_id", "")).lower()
        title = str(entry.get("title", "")).lower()
        data_host = str(entry.get("data", {}).get("device_name", "")).lower()
        
        is_match = False
        if domain in ("openhvac", "linkerlabs"):
            is_match = True
        elif mac_target in uid or clean_mac in uid:
            is_match = True
        elif "openhvac" in title or "openhvac" in data_host:
            is_match = True
            
        if is_match:
            eid = entry.get("entry_id")
            etitle = entry.get("title")
            removed_entries.append(f"{domain} (id: {eid}, title: {etitle})")
        else:
            new_entries.append(entry)
            
    data["data"]["entries"] = new_entries
    with open(cfg_file, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)
        
    print(f"Removed {len(removed_entries)} matching config entries:")
    for r in removed_entries:
        print(f"  - {r}")

# 2. Process core.device_registry
dev_file = storage_dir / "core.device_registry"
if dev_file.exists():
    shutil.copy2(dev_file, storage_dir / f"core.device_registry.bak_{timestamp}")
    with open(dev_file, "r", encoding="utf-8") as f:
        dev_data = json.load(f)
    devices = dev_data.get("data", {}).get("devices", [])
    new_devices = []
    removed_devices = []
    for dev in devices:
        conns = str(dev.get("connections", [])).lower()
        name = str(dev.get("name", "")).lower()
        is_match = (mac_target in conns) or (clean_mac in conns) or ("openhvac" in name)
        if is_match:
            dname = dev.get("name")
            did = dev.get("id")
            removed_devices.append(f"Device: {dname} (id: {did})")
        else:
            new_devices.append(dev)
    dev_data["data"]["devices"] = new_devices
    with open(dev_file, "w", encoding="utf-8") as f:
        json.dump(dev_data, f, indent=2)
    print(f"Removed {len(removed_devices)} matching devices from device registry:")
    for r in removed_devices:
        print(f"  - {r}")

print(f"\\nRegistry purged. Backups saved with suffix .bak_{timestamp}")
"""


def main() -> int:
    parser = argparse.ArgumentParser(description="Unpair OpenHVAC device from remote Home Assistant")
    parser.add_argument(
        "--server",
        default=REMOTE_SSH_SERVER,
        help=f"Target SSH host (default: {REMOTE_SSH_SERVER})",
    )
    parser.add_argument(
        "--remote-path",
        default=REMOTE_HA_CONFIG_PATH,
        help=f"Home Assistant config path (default: {REMOTE_HA_CONFIG_PATH})",
    )
    parser.add_argument(
        "--mac",
        default=BENCH_DEVICE_MAC,
        help=f"Target device MAC address (default: {BENCH_DEVICE_MAC})",
    )
    args = parser.parse_args()

    print("==========================================================")
    print(" LinkerLabs OpenHVAC — Remote HA Device Unpair Tool       ")
    print(f" Target Server: {args.server}")
    print(f" Target MAC:    {args.mac}")
    print("==========================================================")

    # 1. Fix permissions so homeserver user can modify storage
    print("\n[1/4] Ensuring write permissions on .storage directory...")
    subprocess.run(
        [
            "ssh",
            args.server,
            f"docker exec {REMOTE_DOCKER_CONTAINER} chown -R {REMOTE_CHOWN_UID_GID} /config/.storage 2>/dev/null || true",
        ],
        check=False,
    )

    # 2. Stop container (Fast 2s timeout)
    print(f"[2/4] Stopping Home Assistant container ({REMOTE_DOCKER_CONTAINER})...")
    res = subprocess.run(["ssh", args.server, f"docker stop -t 2 {REMOTE_DOCKER_CONTAINER}"], check=False)
    if res.returncode != 0:
        print("[ERROR] Failed to stop container", file=sys.stderr)
        return 1

    # 3. Execute purge script on server via STDIN (avoids all shell quoting issues)
    print("[3/4] Purging OpenHVAC entries from registry...")
    cmd = [
        "ssh",
        args.server,
        "python3",
        "-",
        args.remote_path,
        args.mac,
    ]
    res = subprocess.run(cmd, input=REMOTE_PURGE_SCRIPT, text=True)
    if res.returncode != 0:
        print("[ERROR] Failed to purge entries", file=sys.stderr)
        # Attempt to restart container anyway
        subprocess.run(["ssh", args.server, f"docker start {REMOTE_DOCKER_CONTAINER}"], check=False)
        return 1

    # 4. Start container
    print(f"\n[4/4] Starting Home Assistant container ({REMOTE_DOCKER_CONTAINER})...")
    subprocess.run(["ssh", args.server, f"docker start {REMOTE_DOCKER_CONTAINER}"], check=True)

    print("\n[SUCCESS] Home Assistant restarted with a clean slate for OpenHVAC.")
    print("When the board powers on or broadcasts mDNS, the discovery prompt will appear!")
    return 0


if __name__ == "__main__":
    sys.exit(main())
