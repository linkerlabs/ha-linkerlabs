# Clean-Slate Testing & Developer Workflow Guide

**Document Version:** 2.0.0  
**Target Repository:** [`linkerlabs/ha-linkerlabs`](https://github.com/LinkerLabs/ha-linkerlabs)  
**Author:** LinkerLabs Engineering  

---

## 1. Overview

During active development of the Home Assistant custom integration, cached entity registries, lingering discovery flows, and stale Wi-Fi NVS configurations can produce false positives (e.g., ghost entities with `_2` suffixes or suppressed discovery prompts).

This guide outlines the protocol to cleanly reset both the **Home Assistant environment** and the **OpenHVAC physical board** without losing factory hardware identity and calibration.

---

## 2. Hardware Reset Protocol

> [!CAUTION]
> **DO NOT PERFORM A FULL CHIP ERASE (`erase_flash`)**
> It wipes the read-only `factory_data` partition (`0x3FF000`): the board's identity, serial number and factory calibration, which only the factory jig can restore.

### Back to the Out-of-the-Box State
In the panel, open the adapter's menu: **Factory reset** erases the Wi-Fi credentials, the saved recipe and the setup state, then restarts the board into its setup AP. **Run setup again** keeps the Wi-Fi and only starts the onboarding again. Neither touches the firmware, the identity or the firmware history.

### Soft Reboot for mDNS Re-Announcement (Zero Cable)
Click "Restart adapter" in the panel or `button.restart_controller` in Home Assistant, or cycle power.

### Emergency Recovery
A board that cannot be reached is re-flashed with its factory image by the production tooling (`openhvac-production`) or the jig, never erased.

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
