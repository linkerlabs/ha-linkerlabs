# OpenHVAC 3-Tier Incoming Data Architecture Report

**Target Systems:** `ha-linkerlabs` (`custom_components/linkerlabs`) & `openhvac-firmware`  
**Architecture Classification:** Asynchronous IoT Separation of Concerns (ESPHome Core 2026.x Native API)  
**Status:** Authoritative Architectural Standard  

---

## 1. Executive Summary: Why the 3-Tier Separation Exists

Historically, IoT smart home integrations suffered from two opposing anti-patterns:
1. **Entity Flooding / Recorder Pollution**: Creating dozens of synthetic diagnostic entities (`sensor.free_heap`, `sensor.ip_address`, `sensor.v_cold_mv`, `sensor.flash_status`) that spam the Home Assistant state machine and inflate the SQLite/MariaDB recorder database with millions of redundant rows.
2. **The Silent Failure Anti-Pattern**: Relying on standard entity polling to catch firmware boot failures. When an ESP32 panics or watchdogs after an update, the bootloader automatically reverts to the safe slot (`ota_0`) in under 10 seconds. When Home Assistant finally connects, the failure is masked, and the user has no idea the new firmware crashed and rolled back.

**The Solution:** OpenHVAC strictly separates all incoming data into **three distinct architectural tiers**:

```mermaid
flowchart TD
    subgraph ESP32["OpenHVAC ESP32-WROOM-32UE Firmware"]
        T1_SRC["Climate Controller & Native Components"]
        T2_SRC["EventDispatcher (RAM/NVS Latched)"]
        T3_SRC["TelemetryDispatcher (Bounded Slices)"]
    end

    subgraph TRANSPORT["Protocol Transport Layer"]
        PORT_6053_STREAM["ESPHome Native API Stream (Port 6053)"]
        PORT_6053_EVENT["Native Event Bus ('openhvac_event')"]
        PORT_6053_RPC["Native API Service RPC ('request_telemetry')"]
    end

    subgraph HA_CORE["Home Assistant (ha-linkerlabs)"]
        T1_DEST["Tier 1: Daily User Control Plane\n(Lovelace Dashboard, Thermostat, Voice)"]
        T2_DEST["Tier 2: Event Router & System Health Plane\n(HA Repairs Dashboard, Rollback Alerts)"]
        T3_DEST["Tier 3: Fleet Hub Diagnostic Plane\n(Fleet Hub /openhvac, OTA Progress, Debug Drawer)"]
    end

    T1_SRC -->|State Push| PORT_6053_STREAM --> T1_DEST
    T2_SRC -->|Edge Trigger| PORT_6053_EVENT --> T2_DEST
    T3_SRC -->|On-Demand Query| PORT_6053_RPC --> T3_DEST
```

---

## 2. Comprehensive Tier-by-Tier Data Mapping

### Tier 1 — Operational Control Plane (Daily Smart Home Usage)

* **Objective**: Everyday climate control, voice assistants, and native dashboard cards. Zero synthetic entities, zero diagnostic clutter.
* **Transport**: ESPHome Native API (`aioesphomeapi`) state subscription over TCP port `6053`.
* **Cadence**: Push-on-change (real-time when climate state or setpoint changes).
* **Storage in HA**: Home Assistant State Machine (`hass.states`), recorded into long-term history/recorder.

| Entity Type | Entity ID / Key | Data Ingested | Description & Purpose |
| :--- | :--- | :--- | :--- |
| **`climate`** | `climate.<node_id>` | `hvac_mode` | Active mode (`heat`, `cool`, `dry`, `fan_only`, `off`). |
| | | `current_temperature` | Ambient room temperature read from indoor AC unit. |
| | | `target_temperature` | Target heating/cooling setpoint. |
| | | `fan_mode` | Fan speed (`auto`, `quiet`, `1`, `2`, `3`, `4`). |
| | | `swing_mode` | Vertical/Horizontal vane position. |
| **`sensor`** | `sensor.<node_id>_active_partition` | `ota_0` / `ota_1` | High-level diagnostic: identifies running flash slot (`EntityCategory.DIAGNOSTIC`). |
| **`sensor`** | `sensor.<node_id>_active_engine` | `Mitsubishi`, `Daikin`, etc. | High-level diagnostic: identifies loaded HVAC brand engine (`EntityCategory.DIAGNOSTIC`). |
| **`button`** | `button.<node_id>_restart_controller` | Press Action | Restarts controller via RPC / entity (`EntityCategory.CONFIG`). |
| **`button`** | `button.<node_id>_check_firmware_updates` | Press Action | Forces GitHub channel cache invalidation (`EntityCategory.DIAGNOSTIC`). |

> [!IMPORTANT]
> **Strict Pruning Rule**: Standard Home Assistant `update` entities (`Platform.UPDATE`) and `select` entities (`Platform.SELECT`) are completely eliminated from Tier 1. Firmware update authority belongs exclusively to the LinkerLabs Fleet Hub (Tier 3) to prevent accidental updates from generic Home Assistant update lists.

---

### Tier 2 — Asynchronous State-Transition Events (Edge-Triggered Push)

> **Event contract v2 (2026-11-29, push-first).** The board states what it runs in `device_boot` on every connect
> and announces each change as an event; HA replaces its state from them and no longer polls `static`, `ota`,
> `history` or `bus` on the normal path. Removed: `firmware_changed`, `bus_connected` / `bus_disconnected`,
> `recipe_cleared`, `profile_matched`. Source of truth: the firmware's `contract/ha_contract.json`
> (copy in `tests/fixtures/ha_contract.json`). The table below lists the current events.

* **Objective**: Instant notification of critical system state transitions, hardware faults, and OTA safety rollbacks.
* **Transport**: Native ESPHome event bus (`capi.fire_homeassistant_event("openhvac_event", kv_map)`).
* **Cadence**: **Zero periodic polling**. Dispatched strictly on discrete edge transitions. Latched in ESP32 RTC RAM/NVS if offline, flushed immediately upon Native API connection.
* **Storage in HA**: Ephemeral in Home Assistant Event Bus (`esphome.openhvac_event` / `openhvac_event`). Persisted into `node.rollback_alert` metadata and native Home Assistant **Repairs Dashboard** (`async_raise_node_issue()`). Zero recorder pollution.

| Event Name (`event_type`) | Incoming Payload Fields | Example Value | Destination & HA Action |
| :--- | :--- | :--- | :--- |
| **`ota_rollback`** | `device_id`<br>`node_id`<br>`failed_slot`<br>`failed_version`<br>`running_slot`<br>`reason` | `AA:BB:CC:DD:EE:FF`<br>`openhvac-974b30`<br>`ota_1`<br>`v1.0.1`<br>`ota_0`<br>`panic_crash` | 1. Maps silicon cause to diagnostic text (`Software Crash (Panic / Exception)`).<br>2. Raises issue in **HA Repairs Dashboard** (`OpenHVACIssue.OTA_ROLLBACK`).<br>3. Displays Crimson Alert Banner in Fleet Hub.<br>4. Unblocks active OTA watcher to state `OtaState.FAILED`. |
| **`flash_stability_sealed`** | `device_id`<br>`node_id`<br>`slot`<br>`uptime_sec` | `AA:BB:CC:DD:EE:FF`<br>`openhvac-974b30`<br>`ota_1`<br>`30` | 1. Signals that 30s probation elapsed stably + Wi-Fi connected.<br>2. Clears active rollback alerts & Repairs issues.<br>3. Unblocks active OTA watcher to `OtaState.COMPLETED`. |
| **`device_boot`** | `boot_id`<br>`contract_version`<br>`kind`, `from_*`<br>`prev_*`<br>`flash_status`, `trial_active`, `trial_remaining_s`<br>`bus_status`, `verbose_debug`, recipe keys | `a1b2c3d4e5f60718`<br>`2`<br>`update`<br>... | Sent FIRST on every API connect (also after an HA restart). Replaces the post-connect `static` / `ota` / `history` reads: the node REPLACES its state from it (`core/node_boot.py`). Deduped per `boot_id`; the logbook entry additionally per (`kind`, `from_sha`, `commit`). A `contract_version` other than 2 raises a Repairs issue and nothing else is applied. |
| **`bus_status_changed`** | `status`<br>`previous`<br>`hvac_online`<br>`latency_ms` | `cable_disconnected`<br>`synced`<br>`false` | One per verdict change (replaces `bus_connected` / `bus_disconnected`). Updates the live bus state; raises / clears `BUS_DISCONNECTED` once per transition. No `bus` polling. |
| **`recipe_changed`** | `source` (`service` / `reset` / `brand_switch`)<br>`recipe`, `recipe_src`, `recipe_ovr`, `uart_cfg`, `baud`<br>`persisted` | `service` | Confirms `apply_hvac_recipe` / `reset_hvac_config` (replaces the `bus` poll). `persisted=false`: applied live, lost at restart. `brand_switch`: informational (replaces `recipe_cleared`). |
| **`verbose_debug_changed`** | `enabled` | `true` | The board's real verbose state; drives the telemetry poll rate (HA keeps no private belief). |
| **`trial_extended`** | `slot`<br>`reason`<br>`wifi_gate`<br>`ceiling_s` | `ota_1`<br>`wifi_waiting`<br>`no_evidence`<br>`300` | The 30 s probation passed without a commit. Wait for `flash_stability_sealed` / `ota_rollback`; the ONLY state in which HA reads the `ota` slice (every 5 s). |
| **`ota_failed`** / **`ota_rejected`** | `stage`, `reason`, `progress_pct` / `reason`, `found_brand`, `running_brand` | `write`<br>`flash_write` | The board ended an install attempt (any client). Recorded as an OTA failure (`board_ota_error` / `image_rejected`) with the board's reason; beats the generic socket error of an HA install. |
| **`power_fault_triggered`** / **`power_fault_cleared`** | `dip_mv`<br>`supply_mv`<br>`reason` | `4100`<br>`undervoltage` | Raises / clears `POWER_SUPPLY_FAULT` in Repairs. |
| **`profile_mismatch`** | `newest_known`<br>`detected` | `1.0`<br>`1.2` | Informational Repairs issue: the board is a newer revision than the firmware knows and runs the newest known profile. |

---

### Tier 3 — On-Demand Diagnostic RPC (`request_telemetry`)

* **Objective**: Deep engineering telemetry, silicon health, partition utilization, and pre-flight/post-flight OTA verification.
* **Transport**: ESPHome Native API Service RPC (`esphome.<node>_request_telemetry(subpath=...)`) with `api.respond` bounded stack serialization (zero heap allocation, $\le 640\text{B}$).
* **Cadence**: **Strictly On-Demand**. Polled *only* when an administrator opens `/openhvac`, expands `<NodeDiagnosticsGrid />`, opens `<IntegrationDebugDrawer />` or the support report, and (`ota` slice, every 5 s) while a trial is extended (`trial_extended`). Identity, other slot, trial state and bus verdict arrive in `device_boot` / events (contract v2). If no `device_boot` arrives within 20 s of a connect (it was sent before HA's listener existed) the boot slices are read once as a fallback.
* **Storage in HA**: Ingested into `node.advanced_telemetry` and broadcast over WebSocket (`linkerlabs/fleet/subscribe`). Zero continuous background polling; zero database writes.

```mermaid
classDiagram
    class TelemetryPayload {
        +subpath: string
    }
    class BuildTelemetrySlice {
        +flash_status: string ("verified"|"verifying"|"rolled_back")
        +fail_reason: string ("none"|"panic_crash"|"task_watchdog"|...)
        +firmware_version: string ("v0.1.0-alpha.5")
        +hvac_lib_version: string ("2026.11.0")
        +commit: string ("60062ad")
        +running_slot: string ("ota_0"|"ota_1")
        +trial_remaining_s: uint16 (countdown seconds)
        +failed_slot: string
        +failed_ver: string
        +rollback_cnt: uint32
    }
    class PowerTelemetrySlice {
        +power_status: string ("nominal"|"fault")
        +supply_voltage: float (e.g. 3.28)
        +power_fault: bool
        +v_cold_mv: uint32 (3300)
        +voltage_dip_mv: int32
        +adc_divider: float (2.0)
    }
    class BusTelemetrySlice {
        +bus_status: string ("synced"|"desynced"|"polarity_inverted")
        +cable_disconnected: bool
        +polarity_reversed: bool
        +framing_errors: uint32
        +parity_errors: uint32
    }
    class IdentityTelemetrySlice {
        +identity_status: string ("signed"|"unsigned"|"unknown_revision")
        +is_signed: bool
        +board_rev: string ("1.0")
        +hw_sku: string ("LL-OH10-2C2D4")
        +auth_sig: string (Ed25519)
        +identity_source_name: string ("Factory data")
        +board_name: string ("openhvac")
    }
    class SystemTelemetrySlice {
        +boot_count: uint32
        +brownouts: uint32
        +unstable_boots: uint32
        +reset_reason: string ("Power On"|"Software Reset")
        +free_heap_kb: float
        +min_heap_kb: float
        +internal_temp_c: float (SoC Die Temp)
        +wifi_rssi: int8 (dBm)
        +uptime_s: uint32
    }

    TelemetryPayload <|-- BuildTelemetrySlice
    TelemetryPayload <|-- PowerTelemetrySlice
    TelemetryPayload <|-- BusTelemetrySlice
    TelemetryPayload <|-- IdentityTelemetrySlice
    TelemetryPayload <|-- SystemTelemetrySlice
```

#### Detailed Breakdown of Diagnostic Slices:

| Subpath Route | C++ Slice Name | Fields Serialized | Frontend Card / UI Mapping |
| :--- | :--- | :--- | :--- |
| **`subpath="build"`** / **`"flash"`** | `BuildTelemetrySlice` | `flash_status`<br>`fail_reason`<br>`firmware_version`<br>`hvac_lib_version`<br>`commit`<br>`running_slot`<br>`trial_remaining_s`<br>`failed_slot`<br>`failed_ver`<br>`rollback_cnt` | • `<FirmwareFlashControl />` (Pre-flight slot target, live 30s probation countdown).<br>• Tile "OpenHVAC Firmware" (Displays version & commit).<br>• Tile "Boot Partition" (`ota_0` vs `ota_1`, target slot, `TRIAL` badge). |
| **`subpath="power"`** | `PowerTelemetrySlice` | `power_status`<br>`supply_voltage`<br>`power_fault`<br>`v_cold_mv`<br>`voltage_dip_mv`<br>`adc_divider` | • Tile **"MCU Rail Voltage"** (Displays `3.28 V` with `OK` or `Fault` badge).<br>• Hardware Alert Banner (Warns if supply rail dips $<2.97\text{V}$). |
| **`subpath="bus"`** | `BusTelemetrySlice` | `bus_status`<br>`cable_disconnected`<br>`polarity_reversed`<br>`framing_errors`<br>`parity_errors` | • Tile "HVAC Bus Cable" (Active, Disconnected, or Polarity Inverted).<br>• `<IntegrationDebugDrawer />` (Framing & parity error counters). |
| **`subpath="identity"`** | `IdentityTelemetrySlice` | `identity_status`<br>`is_signed`<br>`board_rev`<br>`hw_sku`<br>`auth_sig`<br>`identity_source`<br>`board_name` | • Top Accordion Header (Displays Serial Number `SN: LL-OH10-2C2D4`).<br>• Genuine Hardware Badge (`GENUINE HARDWARE` / `GENUINE SIGNED`).<br>• Tile "PCB Revision" (`Rev 1.0`, MAC address). |
| **`subpath="system"`** / **`"lifecycle"`** | `SystemTelemetrySlice` | `boot_count`<br>`brownouts`<br>`unstable_boots`<br>`reset_reason`<br>`free_heap_kb`<br>`min_heap_kb`<br>`internal_temp_c`<br>`wifi_rssi`<br>`uptime_s` | • Tile "Wi-Fi & LAN" (e.g. `-57 dBm (Excellent)`).<br>• Tile "PCB Revision" (Displays SoC Die Temp e.g. `52.2 °C`).<br>• `<IntegrationDebugDrawer />` (Boot counters, brownout history, FreeRTOS heap watermarks). |
| **`subpath="all"`** | Composite (Bounded $\le 640\text{B}$) | Combines all 5 slices in a single roundtrip | Ingested when expanding a node in the Fleet Hub to populate the complete diagnostics accordion in $<10\text{ms}$. |

---

## 3. Summary Matrix: Where Incoming Data Lives

| Data Element | Tier 1 (Daily Control) | Tier 2 (State Events) | Tier 3 (On-Demand RPC) |
| :--- | :---: | :---: | :---: |
| **Room Climate Control (Heat/Cool/Fan/Temp)** | **YES** | No | No |
| **Active Partition Slot (`ota_0`/`ota_1`)** | High-level Sensor | No | Full telemetry details |
| **Active HVAC Brand (`mitsubishi`/`daikin`)** | High-level Sensor | No | Full protocol details |
| **OTA Rollback Notification** | No | **YES** (`openhvac_event`) | Verified via `subpath="flash"` |
| **Silicon Crash Cause (`panic_crash`, etc.)** | No | **YES** (Repairs issue) | `fail_reason` in telemetry |
| **Hardware Profile Mismatch** | No | **YES** (Repairs issue) | `identity_status` in telemetry |
| **Power Supply Voltage (`3.28 V`)** | No | Edge fault only | **YES** (`supply_voltage`) |
| **HVAC Driver Library Version (`2026.11.0`)** | No | No | **YES** (`hvac_lib_version`) |
| **Flash Probation Countdown (`25s remaining`)** | No | Fast-track seal event | **YES** (`trial_remaining_s`) |
| **Internal SoC Die Temp / Heap Watermarks** | No | No | **YES** (`subpath="system"`) |
