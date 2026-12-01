# Clean-Slate Testing & Developer Workflow Guide

**Document Version:** 2.0.0  
**Target Repository:** [`linkerlabs/ha-linkerlabs`](https://github.com/LinkerLabs/ha-linkerlabs)  
**Author:** LinkerLabs Engineering  

---

## 1. Overview

During active development of the Home Assistant custom integration, cached entity registries, lingering discovery flows, and stale Wi-Fi NVS configurations can produce false positives (e.g., ghost entities with `_2` suffixes or suppressed discovery prompts).

This guide outlines the protocol to cleanly reset both the **Home Assistant environment** and the **OpenHVAC physical board** without losing factory hardware identity and calibration.

---

## 2. Hardware Reset Protocol (Preserving Factory Calibration)

> [!CAUTION]
> **DO NOT PERFORM A FULL CHIP ERASE (`erase_flash`)**  
> Physical OpenHVAC Rev 1.0 boards store their immutable hardware identity, serial number, and factory ADC voltage divider calibration in the dedicated partition **`factory_cal` at offset `0xf000`** (`yaml/board/partitions.csv`).  
> Running `esptool.py erase_flash` will wipe this partition, requiring the board to be recalibrated on the factory jig!

### Clean Reset: Erase Runtime Wi-Fi NVS Only
To return the OpenHVAC board to the initial out-of-the-box state (broadcasting the **`OpenHVAC <Brand> Setup`** AP) while preserving all factory calibration:

```bash
# Using the automated safety script (auto-detects COM port):
python scripts/reset_device.py

# Or specify a port:
python scripts/reset_device.py --port COM3
```

* **Wiped**: Wi-Fi SSID, Wi-Fi password, runtime states.
* **Preserved**: `factory_cal` (`0xf000`), bootloader, partition table, and compiled firmware.
* **Result**: On reboot, the status LED blinks and the captive portal Wi-Fi network re-appears immediately.

### Soft Reboot for mDNS Re-Announcement (Zero Cable)
If the board is already on Wi-Fi and you just want to trigger fresh mDNS packets:
```bash
python scripts/reset_device.py --reboot-only
```
Or click `button.restart_controller` in Home Assistant, or cycle power.

### Emergency Recovery: If the Board Was Accidentally Full-Erased
If a full chip erase was performed by mistake, restore the board using the firmware toolchain:

```bash
cd D:\SideHustle\Sw\LinkerLabs\OpenHVAC\openhvac-firmware\

# Rebuild the turnkey factory binary (automatically pre-splices factory_cal at 0xf000):
python build.py --brand mitsubishi

# Flash the resulting factory binary at offset 0x0 via USB or jig
```

---

## 3. Remote Server Testing Rig (`homeserver@192.168.3.14`)

The primary test rig runs directly on the local physical network at `192.168.3.14`.

### 3.1 Deploy Integration
```bash
python scripts/deploy.py
```
Syncs code to `/home/homeserver/homeassistant/config/custom_components/openhvac`, restarts container `homeassistant`, and streams live logs.

### 3.2 Reset Remote HA for Fresh Discovery
```bash
python scripts/unpair_ha_device.py --mac "a0:a3:b3:97:4b:30"
```
Stops HA, backs up registries, removes OpenHVAC config entries, and restarts HA so the board is discovered fresh upon boot.

---

## 4. Local Ephemeral Development Environment: Docker Test Rig

For local, isolated testing on Windows:

### 4.1 Launching the Test Container
```powershell
mkdir D:\SideHustle\Sw\LinkerLabs\OpenHVAC\ha-test-config

docker run -d `
  --name ha-dev `
  --restart unless-stopped `
  -p 8123:8123 `
  -v D:\SideHustle\Sw\LinkerLabs\OpenHVAC\ha-test-config:/config `
  -v D:\SideHustle\Sw\LinkerLabs\OpenHVAC\ha-linkerlabs\custom_components\openhvac:/config/custom_components/openhvac `
  ghcr.io/home-assistant/home-assistant:stable
```

### 4.2 Instant Clean-Slate Reset (Takes 3 Seconds)
```bash
python scripts/reset_local_rig.py
```
Wipes `.storage` and restarts `ha-dev` in 3 seconds.
