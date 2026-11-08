# Clean-Slate Testing & Developer Workflow Guide

**Document Version:** 1.0.0  
**Target Repository:** [`linkerlabs/ha-openhvac`](https://github.com/LinkerLabs/ha-openhvac)  
**Author:** LinkerLabs Engineering  

---

## 1. Overview

During active development of the Home Assistant custom integration, cached entity registries, lingering discovery flows, and stale Wi-Fi NVS configurations can produce false positives (e.g., ghost entities with `_2` suffixes or conflicting discovery prompts).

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
# Erase strictly the 16 KB default NVS partition (offset 0x9000, size 0x4000)
python -m esptool --port COM3 erase_region 0x9000 0x4000
```

* **Wiped**: Wi-Fi SSID, Wi-Fi password, runtime states.
* **Preserved**: `factory_cal` (`0xf000`), bootloader, partition table, and compiled firmware.
* **Result**: On reboot, the status LED blinks and the captive portal Wi-Fi network re-appears immediately.

### Emergency Recovery: If the Board Was Accidentally Full-Erased
If a full chip erase was performed by mistake, restore the board using the firmware toolchain:

```bash
cd D:\SideHustle\Sw\LinkerLabs\OpenHVAC\openhvac-firmware\

# Rebuild the turnkey factory binary (automatically pre-splices factory_cal at 0xf000):
python build.py --brand mitsubishi

# Flash the resulting factory binary at offset 0x0 via USB or jig
```

---

## 3. Home Assistant Reset Protocol (Clearing Ghost Devices & Caches)

### Step 1: Remove Integration Entry via UI
1. In Home Assistant, navigate to **Settings** $\rightarrow$ **Devices & Services**.
2. Find the **LinkerLabs OpenHVAC** integration card (or any old ESPHome entry).
3. Click the three dots ($\vdots$) $\rightarrow$ **Delete**.

### Step 2: Purge Orphaned Entities
1. Go to **Settings** $\rightarrow$ **Devices & Services** $\rightarrow$ **Entities**.
2. Click the filter icon and select **Restored** and **Unavailable**.
3. Select any residual entities matching `openhvac_*` or `climate.openhvac_*` and click **Delete Selected**.
4. Check **Settings** $\rightarrow$ **Devices & Services** $\rightarrow$ **Devices**. If an empty OpenHVAC device remains, select it and click **Delete**.

---

## 4. Ephemeral Development Environment: Docker Test Rig

To test discovery, config flows, and entity provisioning without polluting a primary smart home system, use a local, isolated Docker container:

### 4.1 Launching the Test Container
Run Home Assistant with host networking (required for Zeroconf mDNS discovery) and mount the integration directly:

```powershell
# Create an isolated temporary config directory
mkdir D:\SideHustle\Sw\LinkerLabs\OpenHVAC\ha-test-config

# Start clean Home Assistant container
docker run -d `
  --name ha-dev `
  --restart unless-stopped `
  --network host `
  -v D:\SideHustle\Sw\LinkerLabs\OpenHVAC\ha-test-config:/config `
  -v D:\SideHustle\Sw\LinkerLabs\OpenHVAC\ha-openhvac\custom_components\openhvac:/config/custom_components/openhvac `
  ghcr.io/home-assistant/home-assistant:stable
```

### 4.2 Instant Clean-Slate Reset (Takes 3 Seconds)
To wipe all state and test the initial out-of-the-box discovery flow again from scratch:

```powershell
docker stop ha-dev
Remove-Item -Recurse -Force D:\SideHustle\Sw\LinkerLabs\OpenHVAC\ha-test-config\.storage
docker start ha-dev
```

This clears all device registries, entity history, and ignored discovery flows, providing a completely pristine test environment for every run.
