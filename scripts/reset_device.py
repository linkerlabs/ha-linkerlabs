#!/usr/bin/env python3
"""
Safely resets OpenHVAC board Wi-Fi state (NVS 0x9000) or reboots for mDNS re-announcement.
HARDWARE SAFETY GUARANTEE: Never runs erase_flash, preserving factory_cal at 0xf000.

Usage:
    python scripts/reset_device.py [--port COM3] [--reboot-only]
"""

from __future__ import annotations

import argparse
from pathlib import Path
import shutil
import subprocess
import sys
import time

# Ensure scripts directory is on sys.path for dev_config import
SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

from dev_config import (
    DEFAULT_SERIAL_BAUD,
    PARTITION_FACTORY_CAL_OFFSET,
    PARTITION_FACTORY_CAL_SIZE,
    PARTITION_NVS_OFFSET,
    PARTITION_NVS_SIZE,
)


def find_esptool() -> list[str]:
    """Find esptool executable or python module command."""
    if shutil.which("esptool.exe"):
        return ["esptool.exe"]
    if shutil.which("esptool"):
        return ["esptool"]
    return [sys.executable, "-m", "esptool"]


def auto_detect_com_port() -> str | None:
    """Scan connected serial ports for ESP32 / USB-UART bridges."""
    try:
        import serial.tools.list_ports
        ports = list(serial.tools.list_ports.comports())
        if not ports:
            return None
        # Prefer known bridge chips (CP210x, CH340, FTDI, USB Serial)
        for p in ports:
            desc = (p.description or "").lower()
            if any(k in desc for k in ["cp210", "ch340", "ftdi", "usb", "esp32", "uart"]):
                return p.device
        return ports[0].device
    except Exception:
        return None


def main() -> int:
    parser = argparse.ArgumentParser(description="Safely reset OpenHVAC Wi-Fi NVS or trigger reboot")
    parser.add_argument("--port", help="Serial COM port (e.g. COM3 or /dev/ttyUSB0)")
    parser.add_argument(
        "--reboot-only",
        action="store_true",
        help="Reboot the ESP32 via serial DTR/RTS lines without wiping Wi-Fi credentials",
    )
    args = parser.parse_args()

    nvs_offset_hex = f"0x{PARTITION_NVS_OFFSET:04x}"
    nvs_size_hex = f"0x{PARTITION_NVS_SIZE:04x}"
    cal_offset_hex = f"0x{PARTITION_FACTORY_CAL_OFFSET:04x}"

    print("==========================================================")
    print(" LinkerLabs OpenHVAC — Hardware Safe Reset Tool           ")
    print(f" Safety: Erases NVS only ({nvs_offset_hex}). factory_cal ({cal_offset_hex}) SAFE")
    print("==========================================================")

    port = args.port
    if not port:
        print("\nScanning for connected USB-UART devices...")
        port = auto_detect_com_port()
        if port:
            print(f"Auto-detected port: {port}")
        else:
            print("[ERROR] No COM port auto-detected. Please pass --port COMx", file=sys.stderr)
            return 1

    if args.reboot_only:
        print(f"\nRebooting OpenHVAC board on {port} at {DEFAULT_SERIAL_BAUD} baud via RTS/DTR toggle...")
        try:
            import serial
            with serial.Serial(port, DEFAULT_SERIAL_BAUD) as s:
                s.dtr = False
                s.rts = True
                time.sleep(0.1)
                s.rts = False
            print("[SUCCESS] Reboot triggered! The board will reconnect to Wi-Fi and broadcast fresh mDNS in ~3 seconds.")
            return 0
        except Exception as e:
            print(f"[ERROR] Failed to toggle serial control lines: {e}", file=sys.stderr)
            return 1

    esptool_cmd = find_esptool()
    print(f"\n[SAFETY CHECK] Erasing strictly default NVS (offset: {nvs_offset_hex}, size: {nvs_size_hex})...")
    print(f"factory_cal partition at {cal_offset_hex} will REMAIN COMPLETELY UNTOUCHED.")

    cmd = esptool_cmd + ["--port", port, "erase_region", nvs_offset_hex, nvs_size_hex]
    res = subprocess.run(cmd)
    if res.returncode != 0:
        print("[ERROR] esptool erase_region failed!", file=sys.stderr)
        return 1

    print("\n[SUCCESS] NVS Wi-Fi credentials wiped successfully!")
    print("1. Power-cycle or press RESET on the board.")
    print("2. The board will broadcast setup Wi-Fi AP: 'OpenHVAC <Brand> Setup'")
    print("3. Join the setup AP on your phone/laptop and enter your Wi-Fi credentials.")
    print("4. Upon connecting to LAN, the board will broadcast fresh Zeroconf mDNS.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
