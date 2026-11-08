# OpenHVAC Home Assistant Integration Architecture

**Document Version:** 1.1.0  
**Target Component:** `custom_components/openhvac/` (Companion Firmware & Release Manager)  
**Target Repository:** [`linkerlabs/ha-openhvac`](https://github.com/LinkerLabs/ha-openhvac)  
**Firmware Counterpart:** [`linkerlabs/openhvac-firmware`](https://github.com/LinkerLabs/openhvac-firmware)  
**Hardware Revision:** OpenHVAC Rev 1.0 (ESP32-WROOM-32UE)  
**Author:** LinkerLabs Engineering  

---

## 1. Executive Summary & Market Mission

**OpenHVAC** turns commercial mini-split air conditioners and heat pumps into first-class, fully local smart devices inside **Home Assistant**. By communicating directly over internal HVAC serial ports (`CN105`, `S21`, `SmartPort`, `CN-CNT`), OpenHVAC achieves instantaneous local control with zero cloud dependencies, zero subscription paywalls, and rock-solid reliability even when external internet goes down.

### The Lean Companion Architecture
Rather than re-inventing what ESPHome already provides natively, **LinkerLabs OpenHVAC adopts a clean dual-engine model**:

1. **Home Assistant Core ESPHome Integration (The Driver)**:
   - Manages real-time bi-directional climate control (`climate.openhvac_<brand>`).
   - Manages airflow vane selectors (`select.vertical_vane`, `select.horizontal_vane`).
   - Streams 24+ hardware diagnostics and rail health sensors directly from C++ over native API port `6053`.
2. **LinkerLabs OpenHVAC Companion Integration (The Firmware & Release Manager)**:
   - Binds to the **exact same physical device** in Home Assistant's Device Registry via MAC address.
   - Adds the **Target Firmware Release Dropdown** (`select.openhvac_target_firmware`).
   - Adds the **1-Click Firmware Update Entity** (`update.openhvac_firmware`) with live 0–100% LAN streaming progress.
   - Pushes pre-compiled differential `.ota.bin` images over TCP port `3232`—**no compiler, no ESPHome dashboard, and no WAN access required for the HVAC board**.

---

## 2. End-to-End System Architecture

```mermaid
sequenceDiagram
    autonumber
    actor User as Client / Home Assistant User
    participant HA_Core as HA Core ESPHome Integration
    participant HA_Mgr as ha-openhvac Companion Manager
    participant GH as GitHub Releases API
    participant Board as OpenHVAC ESP32 Board

    Note over Board: Connected to AC unit & Wi-Fi via Captive Portal
    Board->>HA_Core: Zeroconf Broadcast (_esphomelib._tcp.local.)
    HA_Core->>Board: Connect Native API (Port 6053)
    HA_Core->>HA_Core: Provision native Climate, Vanes, & Diagnostic Sensors

    Board->>HA_Mgr: Zeroconf Match (openhvac-*)
    HA_Mgr->>HA_Mgr: Bind to existing Device Entry via MAC connection

    Note over HA_Mgr,GH: Periodic Background Check (Cached with ETags)
    HA_Mgr->>GH: GET /repos/linkerlabs/openhvac-firmware/releases
    GH-->>HA_Mgr: Release Assets (release_manifest.json, *.ota.bin)
    HA_Mgr->>HA_Mgr: Populate Dropdown (select.openhvac_target_firmware)

    Note over User,Board: User-Initiated Firmware Update
    User->>HA_Mgr: Select version "v1.0.1" from dropdown & click "Update"
    HA_Mgr->>GH: Download openhvac-mitsubishi-rev1_0-1.0.1-*.ota.bin
    HA_Mgr->>HA_Mgr: Verify SHA-256 Checksum against release_manifest.json
    HA_Mgr->>Board: Open TCP Socket to Port 3232 (ESPHome OTA v2)
    HA_Mgr->>Board: Stream Binary Chunks with live progress (0% - 100%)
    Board->>Board: Write to ota_1 partition & verify MD5
    Board->>Board: Reboot into new partition (0x200000)
    Board->>HA_Core: Native API Reconnects & Reports new version v1.0.1
    HA_Mgr-->>User: Update Complete & Device Healthy
```

---

## 3. Unified Device Registry Model

In Home Assistant, both the core `esphome` integration and the `openhvac` companion integration declare the physical hardware MAC address:

```python
_attr_device_info = DeviceInfo(
    connections={(CONNECTION_NETWORK_MAC, coordinator.mac)},
    identifiers={(DOMAIN, coordinator.mac)},
    name=f"OpenHVAC ({coordinator.brand.title()})",
    manufacturer="LinkerLabs",
    model=f"OpenHVAC Rev {coordinator.board_rev} ({coordinator.brand.title()})",
    sw_version=coordinator.installed_version,
)
```

**Result on the Home Assistant Device Page**:
```
┌─────────────────────────────────────────────────────────┐
│  OpenHVAC (Mitsubishi)                                  │
│  Manufacturer: LinkerLabs    Model: OpenHVAC Rev 1.0     │
│  Integrations: ESPHome, LinkerLabs OpenHVAC             │
│                                                         │
│  Controls:                                              │
│    • Thermostat (Climate)                               │
│    • Vertical Airflow Vane                              │
│    • Horizontal Airflow Vane                            │
│    • Target Firmware Release [ v1.0.1 (Latest)   ▼ ]    │
│    • Firmware [ Update Available (v1.0.1)          ]    │
│                                                         │
│  Diagnostic Telemetry:                                  │
│    • Supply Voltage: 3.31 V                             │
│    • Wi-Fi RSSI: -56 dBm                                │
│    • Uptime: 4 days                                     │
│    • Power Health: OK                                   │
│    • Bus State: Active / 0 Errors                       │
└─────────────────────────────────────────────────────────┘
```
**Zero duplicate devices. Zero duplicate cards.**

---

## 4. Repository Layout (`ha-openhvac`)

```
ha-openhvac/
├── hacs.json                        # HACS integration manifest
├── AGENTS.md                        # AI agent guidelines, guardrails, & performance rules
├── README.md                        # Customer-facing documentation with 1-click badges
├── docs/
│   ├── architecture.md              # System architecture (this file)
│   ├── discovery_and_card_prevention.md # Duplicate card prevention & registry unification
│   ├── ota_engine.md                # Dropdown firmware OTA update engine
│   └── testing_and_development.md   # Clean-slate testing & developer workflow
└── custom_components/
    └── openhvac/
        ├── manifest.json            # Domain, Zeroconf patterns, requirements
        ├── const.py                 # Domain constants, default ports (API 6053, OTA 3232)
        ├── strings.json             # Localization source
        ├── translations/
        │   └── en.json              # English strings for config flow & entities
        ├── config_flow.py           # Auto-discovery & manual IP flow
        ├── coordinator.py           # Release lifecycle & target version coordinator
        ├── github_client.py         # GitHub Releases & release_manifest.json fetcher (ETag safe)
        ├── ota_client.py            # Async Python client for ESPHome OTA v2 (Port 3232)
        ├── select.py                # Target Firmware Version Dropdown
        ├── update.py                # Home Assistant UpdateEntity (1-click OTA update)
        ├── button.py                # Force Release Check & Restart buttons
        └── __init__.py              # Integration lifecycle & platform forwarding
```
