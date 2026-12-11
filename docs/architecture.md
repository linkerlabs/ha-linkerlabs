# OpenHVAC Home Assistant Integration Architecture

**Document Version:** 2.0.0  
**Target Component:** `custom_components/openhvac/` (Companion Firmware & Release Manager)  
**Target Repository:** [`linkerlabs/ha-linkerlabs`](https://github.com/LinkerLabs/ha-linkerlabs)  
**Firmware Counterpart:** [`linkerlabs/openhvac-firmware`](https://github.com/LinkerLabs/openhvac-firmware)  
**Hardware Revision:** OpenHVAC Rev 1.0 (ESP32-WROOM-32UE)  
**Author:** LinkerLabs Systems Architecture  

---

## 1. Executive Summary & Core Architectural Compromise

**OpenHVAC** turns commercial mini-split air conditioners and heat pumps into first-class, fully local smart devices inside **Home Assistant**. By communicating directly over internal HVAC serial buses (`CN105`, `S21`, `SmartPort`, `CN-CNT`), OpenHVAC achieves instantaneous local control with zero cloud dependencies, zero subscription paywalls, and rock-solid reliability even when external internet is offline.

### The 2-Tier "Linked Devices" Architecture

Rather than re-inventing the massive climate state machines and telemetry polling that ESPHome already provides, **LinkerLabs OpenHVAC enforces a clean, zero-bloat companion model**:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        THE PROVEN 2-TIER MODEL                         │
├──────────────────────────────────┬─────────────────────────────────────┤
│  1. Operational HVAC Engine      │  2. LinkerLabs Companion Supervisor │
│     (Home Assistant Core)        │     (ha-linkerlabs Companion)         │
├──────────────────────────────────┼─────────────────────────────────────┤
│ • Native ESPHome Core client     │ • Branded LinkerLabs supervisor     │
│ • Zero Python code maintenance   │ • Target Release & Profile Dropdown │
│ • Climate setpoint, fan, vanes   │ • Asynchronous Port 3232 OTA Pusher │
│ • Live rail diagnostics (3.3V)   │ • Automatic DHCP IP tracking        │
│ • Maintained by HA Core team     │ • Remote soft reboot execution      │
└──────────────────────────────────┴─────────────────────────────────────┘
```

---

## 2. End-to-End System Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor User as Client / Smart Home Installer
    participant Board as OpenHVAC ESP32 Board
    participant HA_Core as HA Core ESPHome Driver
    participant HA_Mgr as LinkerLabs Companion (ha-linkerlabs)
    participant GH as GitHub Releases API

    Note over Board: Connected to AC Header & Local Wi-Fi
    Board->>HA_Core: mDNS Broadcast (_esphomelib._tcp.local.)
    Note over HA_Core: HA shows ONE prompt: "Discovered: OpenHVAC (ESPHome)"
    User->>HA_Core: Clicks "Add" (Single Click Adoption)
    HA_Core->>Board: Open Native API (Port 6053)
    HA_Core->>HA_Core: Provisions Climate, Vanes, & Hardware Diagnostic Sensors

    Note over HA_Mgr: Zero-Click Companion Auto-Pairing
    HA_Mgr->>HA_Core: Detects active OpenHVAC ESPHome Config Entry
    HA_Mgr->>HA_Mgr: Auto-creates companion entry & stores esphome_entry_id
    HA_Mgr->>Board: Reads project metadata & inherits encryption key over Port 6053

    Note over HA_Mgr,GH: Periodic Background Catalog Check (Cached with ETags)
    HA_Mgr->>GH: GET /repos/linkerlabs/openhvac-firmware/releases
    GH-->>HA_Mgr: release_manifest.json + Pre-compiled Binaries (*.ota.bin)
    HA_Mgr->>HA_Mgr: Populates Dropdown (select.target_firmware_release)

    Note over User,Board: User-Initiated Firmware Flashing (No C++ Compiling)
    User->>HA_Mgr: Selects "v1.0.1" and clicks "Install" on Firmware entity
    HA_Mgr->>GH: Downloads openhvac-<brand>-rev1_0-v1.0.1.ota.bin
    HA_Mgr->>HA_Mgr: Verifies SHA-256 against release_manifest.json
    HA_Mgr->>Board: Streams Binary Chunks over TCP Port 3232 (ESPHome OTA v2)
    HA_Mgr-->>User: Reports live 0% ➔ 100% progress in Home Assistant UI
    Board->>Board: Writes to standby OTA slot (ota_1 at 0x200000) & verifies MD5
    Board->>Board: Reboots into new partition
    Board->>HA_Core: Re-establishes Port 6053 telemetry automatically
    HA_Mgr-->>User: Device is Up-To-Date & Healthy
```

---

## 3. The 3 Hardware Flashing Tiers

Because the physical OpenHVAC Rev 1.0 hardware **has no USB port**, firmware deployment relies on a deterministic 3-tier strategy:

| Tier | Environment | Target Interface | Mechanism | Use Case |
| :--- | :--- | :--- | :--- | :--- |
| **Tier 1** | Factory Assembly Line | Hardware Pogo-Pins (`UART0`) | `esptool.py` serial flashing | Burns bootloader, partition table, the factory identity into `factory_data`, and initial `.factory.bin`. |
| **Tier 2** | Everyday Smart Home | Local LAN (`Port 3232`) | `ha-linkerlabs` companion client | Routine version updates (`v1.0.0` ➔ `v1.0.1`) and in-app brand switching with 0–100% progress. |
| **Tier 3** | Emergency Rescue / Field Tech | Web Browser (`HTTP Port 80`) | On-board `web_server` | Drag-and-drop `.ota.bin` upload over local Wi-Fi when Home Assistant is offline or unavailable. |

---

## 4. Multi-Client Socket Coexistence on Port 6053

Port `6053` is the standard ESPHome Native API socket:
* **Multi-Client Concurrency:** ESPHome's internal server supports up to 8 simultaneous connections. Home Assistant Core maintains persistent climate telemetry, while LinkerLabs companion probes metadata and issues restart commands without contention.
* **Encryption (`noise_psk`) Inheritance:** When the companion binds to an ESPHome config entry, it automatically inherits the entry's `noise_psk`. The user never types an encryption key manually.
* **DHCP Resilience:** The coordinator references `esphome_entry_id`. If the local router issues a new IP address, ESPHome's mDNS tracker updates the entry, and LinkerLabs companion immediately switches to the new IP.

---

## 5. Home Assistant Core 2026 "Linked Devices" Integration

Starting with **Home Assistant Core 2026.8**, device identifiers are strictly scoped per config entry to prevent corrupting cross-integration states:
* **Top Layer:** `LinkerLabs OpenHVAC (<Brand>)` — Branded appliance manager containing:
  * `update.firmware` (1-Click OTA flashing with live progress)
  * `select.target_firmware_release` (Official release version dropdown)
  * `button.check_for_firmware_updates` (Force GitHub catalog refresh)
  * `button.restart_controller` (Remote Native API soft reboot)
* **Linked Device Card:** `OpenHVAC <Brand> (ESPHome)` — Hardware companion managing:
  * `climate.openhvac_<brand>` (Thermostat setpoint, heat/cool modes, fan speeds, vanes)
  * `sensor.supply_voltage` (3.3V DC rail health)
  * `sensor.wifi_signal`, `sensor.uptime`, boot diagnostics, and bus framing errors

This delivers commercial-grade separation: operational thermostat controls and firmware management operate independently without risking mutual downtime.

---

## 6. Repository Layout (`ha-linkerlabs`)

```text
ha-linkerlabs/
├── hacs.json                        # HACS repository metadata
├── AGENTS.md                        # AI agent guidelines & guardrails (No autonomous commits)
├── README.md                        # User documentation with 1-click badges
├── docs/
│   ├── architecture.md              # Complete system architecture (this file)
│   ├── discovery_and_card_prevention.md # Discovery mechanics & linked device pattern
│   ├── ota_engine.md                # Port 3232 socket protocol & ETag caching
│   └── testing_and_development.md   # Bench testing & ephemeral Docker workflows
└── custom_components/
    └── openhvac/
        ├── brand/
        │   ├── icon.png             # Official LinkerLabs 512x512 square emblem
        │   └── logo.png             # Official LinkerLabs horizontal brand logo
        ├── translations/
        │   └── en.json              # English localized strings
        ├── manifest.json            # Domain metadata (No Zeroconf beacon to avoid collisions)
        ├── const.py                 # Network ports (6053, 3232) & config keys
        ├── strings.json             # Master translation source template
        ├── __init__.py              # Lifecycle coordinator & zero-click auto-pairing listener
        ├── config_flow.py           # Dropdown selection of active ESPHome entries & manual fallback
        ├── coordinator.py           # GitHub release cache, DHCP tracker & reboot executor
        ├── entity.py                # Base entity class with unique MAC IDs
        ├── github_client.py         # Release catalog fetcher with ETag rate-limit protection
        ├── ota_client.py            # Non-blocking async TCP port 3232 ESPHome OTA v2 client
        ├── select.py                # Target firmware release dropdown entity
        ├── update.py                # Home Assistant UpdateEntity with live progress & changelog
        └── button.py                # Check Updates & Restart Controller buttons
```
