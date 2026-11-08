# OpenHVAC Home Assistant Integration Architecture

**Document Version:** 1.0.0  
**Target Component:** `custom_components/openhvac/`  
**Target Repository:** [`linkerlabs/ha-openhvac`](https://github.com/LinkerLabs/ha-openhvac)  
**Firmware Counterpart:** [`linkerlabs/openhvac-firmware`](https://github.com/LinkerLabs/openhvac-firmware)  
**Hardware Revision:** OpenHVAC Rev 1.0 (ESP32-WROOM-32UE)  
**Author:** LinkerLabs Engineering  

---

## 1. Executive Summary & Market Mission

**OpenHVAC** turns commercial mini-split air conditioners and heat pumps into first-class, fully local climate controllers inside **Home Assistant**. By communicating directly over internal HVAC serial ports (`CN105`, `S21`, `SmartPort`, `CN-CNT`), OpenHVAC achieves instantaneous local control with zero cloud dependencies, zero subscription paywalls, and rock-solid reliability even when the external internet connection drops.

This integration (`ha-openhvac`) bridges the physical OpenHVAC hardware and the user's Home Assistant instance:
1. **Zero-Touch Plug & Play via GitHub**: End-users install the integration by pasting the repository link into HACS or clicking a **1-click "My Home Assistant"** badge.
2. **Zero Duplicate Cards & Buttery-Smooth UI**: Eliminates the mDNS discovery collision between core ESPHome and the custom integration, preventing duplicate devices, duplicate entities, and dashboard clutter.
3. **Dropdown-Driven Firmware OTA Engine**: Enables clients to view all official releases published by LinkerLabs directly from a Home Assistant dropdown, inspect changelogs, and flash pre-compiled differential `.ota.bin` images over the local network without needing compiler tools or an ESPHome dashboard.

---

## 2. End-to-End System Architecture

```mermaid
sequenceDiagram
    autonumber
    actor User as Client / Home Assistant User
    participant HA as Home Assistant (ha-openhvac)
    participant GH as GitHub Releases API
    participant Board as OpenHVAC ESP32 Board

    Note over Board: Connected to AC unit & Wi-Fi via Captive Portal
    Board->>HA: Zeroconf Broadcast (_esphomelib._tcp.local. / openhvac-*)
    HA->>HA: Match name pattern 'openhvac*' & Suppress generic ESPHome flow
    HA-->>User: Discovery Banner: "LinkerLabs OpenHVAC (Mitsubishi CN105)"
    User->>HA: Click "Configure" & Assign Area

    Note over HA,GH: Periodic Background Check (Cached with ETags)
    HA->>GH: GET /repos/linkerlabs/openhvac-firmware/releases
    GH-->>HA: Release Assets (release_manifest.json, *.ota.bin, SHA256SUMS.txt)
    HA->>HA: Populate Dropdown (select.openhvac_firmware_release)

    Note over User,Board: User-Initiated Firmware Update
    User->>HA: Select version "v1.0.1" from dropdown & click "Update"
    HA->>GH: Download openhvac-mitsubishi-rev1_0-1.0.1-*.ota.bin
    HA->>HA: Verify SHA-256 Checksum against release_manifest.json
    HA->>Board: Open TCP Socket to Port 3232 (ESPHome OTA v2)
    HA->>Board: Stream Binary Chunks with live progress (0% - 100%)
    Board->>Board: Write to ota_1 partition & verify MD5
    Board->>Board: Reboot into new partition (0x200000)
    Board->>HA: Reconnect Native API (Port 6053) & Report v1.0.1
    HA-->>User: Update Complete & Device Healthy
```

---

## 3. Firmware Interface Contracts (`openhvac-firmware`)

The OpenHVAC firmware provides strict hardware and network guarantees:

### 3.1 Network Services & Ports

| Service | Protocol / Port | Role in OpenHVAC |
| :--- | :--- | :--- |
| **ESPHome Native API** | `TCP 6053` | Real-time bi-directional local state streaming (climate, sensors, diagnostics). |
| **ESPHome OTA Server** | `TCP 3232` | Native OTA flashing engine (Protocol v2) listening for binary payloads. |
| **mDNS / Zeroconf** | `UDP 5353` | Broadcasts `_esphomelib._tcp.local.` with hostname `openhvac-<brand>.local.`. |
| **Captive Portal** | `HTTP 80` + DNS | Onboarding Wi-Fi AP (`OpenHVAC <Brand> Setup`) for initial network setup. |

### 3.2 Silicon Partition Layout (`yaml/board/partitions.csv`)

```csv
# Name,        Type, SubType, Offset,   Size
nvs,           data, nvs,     0x009000, 0x004000  # 16 KB - Runtime ESPHome storage (Wi-Fi, state)
otadata,       data, ota,     0x00D000, 0x002000  # 8 KB  - Active OTA boot slot pointer
factory_cal,   data, nvs,     0x00F000, 0x004000  # 16 KB - Factory Hardware Identity & ADC Calibration
phy_init,      data, phy,     0x013000, 0x001000  # 4 KB  - RF PHY calibration
ota_0,         app,  ota_0,   0x020000, 0x1E0000  # 1920 KB - Primary firmware slot
ota_1,         app,  ota_1,   0x200000, 0x1E0000  # 1920 KB - Secondary firmware slot
```

* **Protected Factory Calibration (`0xf000`)**: Holds 7 canonical keys (`board_name`, `board_rev_major`, `board_rev_minor`, `cal_vref`, `cal_divider`, `mfg_batch`, `schema_version`).
* **Differential OTA Updates**: Over-the-air updates write exclusively to `ota_0` or `ota_1`, ensuring factory calibration survives lifetime user resets and updates.

---

## 4. Repository Layout (`ha-openhvac`)

```
ha-openhvac/
├── .github/
│   └── workflows/
│       ├── validate.yaml            # Hassfest & HACS compliance validation
│       └── release.yaml             # Automated release packager
├── custom_components/
│   └── openhvac/
│       ├── __init__.py              # Component setup & coordinator orchestration
│       ├── manifest.json            # Domain, Zeroconf patterns, dependencies
│       ├── config_flow.py           # Auto-discovery & manual setup flows
│       ├── const.py                 # Domain constants & configuration keys
│       ├── coordinator.py           # DataUpdateCoordinator for state polling & API events
│       ├── ota_client.py            # Async Python client for ESPHome OTA v2 (Port 3232)
│       ├── github_client.py         # GitHub Releases & release_manifest.json fetcher
│       ├── climate.py               # Climate platform (HVAC modes, target temp)
│       ├── select.py                # Vertical/Horizontal Vane & Firmware Version Dropdown
│       ├── update.py                # Home Assistant UpdateEntity (1-click OTA update)
│       ├── sensor.py                # Voltage rail, outdoor temp, compressor freq, RSSI
│       ├── binary_sensor.py         # Power faults, cable disconnect, profile mismatch
│       ├── switch.py                # Verbose logging toggle
│       ├── button.py                # Restart board & check for updates
│       ├── strings.json             # English UI text & error translations
│       └── translations/
│           └── en.json              # Compiled localization
├── docs/
│   ├── architecture.md              # System architecture & data flow (this file)
│   ├── discovery_and_card_prevention.md # Preventing duplicate cards & entities
│   ├── ota_engine.md                # Dropdown firmware OTA update engine
│   └── testing_and_development.md   # Clean-slate testing & developer workflow
├── hacs.json                        # HACS repository configuration
├── README.md                        # Customer-facing documentation & quick start
└── LICENSE                          # MIT License
```
