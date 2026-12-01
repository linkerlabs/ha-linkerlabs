# Development Pipeline & LAN Testing Guide

**Document Version:** 2.0.0  
**Target Repository:** [`linkerlabs/ha-linkerlabs`](https://github.com/LinkerLabs/ha-linkerlabs)  
**Hardware Platform:** LinkerLabs OpenHVAC Controller Rev 1.0 (ESP32-WROOM-32UE)  
**Primary Test Rig:** Remote Ubuntu Server (`homeserver@192.168.3.14`)  
**Secondary Test Rig:** Local Windows Workstation (Docker / WSL2)  
**Author:** LinkerLabs Systems Integration Lead  

---

## 1. Executive Summary & Networking Architecture

Testing commercial HVAC controller integrations requires validating two asynchronous protocols operating simultaneously across your local area network (LAN):
1. **Zeroconf (mDNS) Multicast Discovery (`224.0.0.251:5353` / `_esphomelib._tcp.local.`)**:
   Used by Home Assistant to automatically detect newly provisioned or rebooted OpenHVAC controllers on the Wi-Fi network without user input.
2. **Direct TCP Socket Push (`Port 3232` ESPHome OTA Protocol v2 & `Port 6053` Native API)**:
   Used for high-speed differential firmware streaming and real-time bidirectional telemetry.

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        LINKERLABS LAN TESTING TOPOLOGY                                 │
└────────────────────────────────────────────────────────────────────────────────────────┘

  Physical LAN / Wi-Fi Subnet (192.168.3.0/24)
  │
  ├── Physical OpenHVAC Bench Board (192.168.3.214)
  │   ├── ESPHome Native API Server (TCP: 6053)
  │   ├── ESPHome OTA v2 Streaming Server (TCP: 3232)
  │   └── Broadcasts mDNS Multicast Announcements (UDP: 224.0.0.251:5353)
  │
  ├── Dedicated Remote Test Rig (Ubuntu Server: 192.168.3.14) ── [PRIMARY GOLD STANDARD]
  │   └── Docker Container: homeassistant (network_mode: host, HA 2026.11.0)
  │       ├── Direct, un-NATed access to 192.168.3.0/24
  │       ├── 100% native mDNS multicast receipt
  │       └── Real hardware validation with 1-click deployment
  │
  └── Windows Development Workstation (192.168.3.x)
      ├── Local VS Code / Git Workspace (`ha-linkerlabs`)
      ├── Automated PowerShell Deploy Tools (`scripts/deploy_to_server.ps1`)
      └── Hardware Serial Flasher / NVS Reset (`scripts/reset_device_nvs.ps1`)
```

---

## 2. Test Environments Overview

| Rig Mode | Environment | Discovery Fidelity | OTA Streaming | Primary Use Case |
| :--- | :--- | :--- | :--- | :--- |
| **Rig 1: Remote Ubuntu Server** | `homeserver@192.168.3.14` | 100% Native mDNS | 100% Native TCP | **Primary Dev & End-to-End Validation** |
| **Rig 2: Local Windows Docker** | Windows 10/11 + WSL2 | Mirrored Mode or Manual IP | Native Outbound TCP | Rapid offline UI scaffolding & isolated debugging |
| **Rig 3: Loopback CI Mock** | `pytest` in Python 3.12+ | Synthetic Socket | Simulated Mock | PR regression tests & protocol wire verification |

---

## 3. Rig 1: Primary Remote Ubuntu Server Workflow

The remote Ubuntu server (`192.168.3.14`) runs Docker with `network_mode: host` and `privileged: true`. It sits directly on the physical LAN, bypassing Windows NAT and Hyper-V virtual switch barriers.

### 3.1 One-Click Automated Deployment
To push code changes from your Windows workstation to the live server and restart Home Assistant:

```bash
python scripts/deploy.py
```

**What this script performs automatically:**
1. Validates local repository state in `custom_components/linkerlabs`.
2. Purges stale local `__pycache__` bytecode.
3. Ensures remote `/config/custom_components` directory permissions.
4. Syncs the files via SCP to `homeserver@192.168.3.14:/home/homeserver/homeassistant/config/custom_components/openhvac`.
5. Cleans remote `__pycache__` so Python compiles cleanly on Linux.
6. Issues `docker restart homeassistant` on the remote server.
7. Immediately tails the Home Assistant container logs (`docker logs -f --tail 40 homeassistant`) with graceful `Ctrl+C` detach.

### 3.2 Server Directory Structure
```
/home/homeserver/homeassistant/
├── compose.yml              # Docker Compose configuration (network_mode: host)
└── config/
    ├── configuration.yaml   # Base Home Assistant configuration
    ├── home-assistant.log   # Active log file
    ├── .storage/            # JSON registries (config_entries, device_registry, entity_registry)
    └── custom_components/
        └── openhvac/        # Live synced integration files
```

---

## 4. Hardware & State Reset Workflows (Easy mDNS Testing)

When developing and verifying auto-discovery, **both** the ESP32 hardware and Home Assistant maintain state:
- The ESP32 caches Wi-Fi credentials in its internal flash NVS partition.
- Home Assistant caches discovered, adopted, or ignored devices in `.storage/core.config_entries`.

To trigger fresh mDNS discovery prompts repeatedly, use the following standardized reset protocols:

### Workflow A: Soft LAN Re-Announcement (Zero Cable, 3 Seconds)
If the board is already on Wi-Fi (`192.168.3.214`) and you want to test how Home Assistant responds when the device reconnects or announces itself:

1. **Trigger Soft Reboot**:
   - In Home Assistant UI: Click entity `button.restart_controller`.
   - Or power-cycle the board momentarily (toggle bench DC power).
   - Or via serial: `python scripts/reset_device.py --reboot-only`
2. **What Happens**:
   - The ESP32 sends an mDNS "goodbye" packet.
   - On boot (~2 seconds), it connects to Wi-Fi and broadcasts fresh mDNS packets:
     `openhvac-mitsubishi._esphomelib._tcp.local. (224.0.0.251:5353)`

---

### Workflow B: Safe Hardware Factory Reset (Wiping Wi-Fi NVS via USB)
To simulate a brand new customer unboxing the controller, you wipe the Wi-Fi credentials so it boots into AP mode (`OpenHVAC <Brand> Setup`).

> [!CAUTION]
> **CRITICAL HARDWARE GUARDRAIL: NEVER RUN `erase_flash`**  
> Physical OpenHVAC Rev 1.0 boards contain factory hardware serialization and ADC voltage calibration stored in the custom partition **`factory_cal` at offset `0xf000`** (`yaml/board/partitions.csv`).  
> Running `esptool.py erase_flash` will wipe this calibration partition!  
> **Always erase strictly the 16 KB default NVS partition at `0x9000`:**

```bash
# Run the automated safe hardware reset tool (auto-detects COM port):
python scripts/reset_device.py
```

* **Offset**: `0x9000`, **Length**: `0x4000` (16 KB).
* **Wiped**: Wi-Fi SSID, Wi-Fi password, runtime states.
* **Preserved**: `factory_cal` (`0xf000`), bootloader (`0x1000`), partition table (`0x8000`), and OTA application firmware (`0x20000`).
* **Next Steps**:
  1. Board reboots and opens fallback Wi-Fi network: **`OpenHVAC Mitsubishi Setup`**.
  2. Connect phone or laptop, enter local Wi-Fi SSID and password.
  3. Board joins LAN, receives IP via DHCP, and broadcasts mDNS into the network.

---

### Workflow C: Remote Home Assistant Rediscovery Reset
If Home Assistant has already adopted or ignored the board, Home Assistant's `zeroconf` integration will silently suppress the discovery banner.

To force Home Assistant to forget the device and show the discovery card fresh:

#### Option 1: UI Unpair (Recommended for quick checks)
1. In Home Assistant (`http://192.168.3.14:8123`), navigate to **Settings** $\rightarrow$ **Devices & Services**.
2. Find the **LinkerLabs OpenHVAC** or **ESPHome** device card.
3. Click the three dots ($\vdots$) $\rightarrow$ **Delete**.
4. Confirm deletion. The next time the device broadcasts mDNS or reboots, the discovery card pops up immediately!

#### Option 2: Automated Server Unpair Script
For a headless, automated reset of the remote server's device registry:

```bash
python scripts/unpair_ha_device.py --mac "a0:a3:b3:97:4b:30"
```

**What this script performs:**
1. Gracefully stops the remote Home Assistant container (`docker stop homeassistant`).
2. Creates timestamped safety backups: `.storage/core.config_entries.bak_<timestamp>`.
3. Purges config entries and device registry entries associated with `openhvac` and MAC `a0:a3:b3:97:4b:30`.
4. Starts the Home Assistant container (`docker start homeassistant`).
5. Home Assistant now treats the board as a brand-new, unseen device!

---

## 5. Rig 2: Secondary Local Windows Dev Rig (Docker / WSL2)

If working away from the lab LAN or performing rapid UI-only layout tweaks:

### 5.1 Port-Mapped Docker Mode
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

### 5.2 Local State Wipe Script
```bash
python scripts/reset_local_rig.py
```
Stops `ha-dev`, wipes `ha-test-config/.storage`, and restarts the container in 3 seconds.

---

## 6. Rig 3: Automated Mock CI Loopback Harness

To run protocol-level regression tests without hardware:

```powershell
pytest -v
```

Tests run against asynchronous loopback TCP servers (`tests/conftest.py`) validating:
- ESPHome OTA Protocol v2 handshake, MD5 negotiation, and binary streaming.
- GitHub Releases client with `ETag` (`If-None-Match`) caching.
- Unique ID silicon-MAC determinism and configuration schemas.

---

## 7. Verification Checklist Before Reporting Work

- [ ] All network operations use `aiohttp` or `asyncio` (zero event loop blocking).
- [ ] `manifest.json` matches Zeroconf instance names with `"openhvac*"`.
- [ ] Generic `esphome` discovery is programmatically suppressed in `config_flow.py`.
- [ ] Every entity unique ID is derived exclusively from the device MAC address.
- [ ] All diagnostic sensors are flagged with `EntityCategory.DIAGNOSTIC`.
- [ ] OTA updates stream over port 3232 without requiring local C++ compilation.
- [ ] All user-facing strings are defined in `strings.json` and `translations/en.json`.
- [ ] **NO autonomous git commits or git pushes performed.**
