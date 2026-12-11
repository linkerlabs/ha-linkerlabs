# OpenHVAC Telemetry & Event-Driven Architecture Specification

**Target Integration:** `ha-linkerlabs` (`custom_components/linkerlabs`)  
**Firmware Version:** `v0.1.0-alpha.3+`  
**Document Status:** Approved Architecture Standard  
**Backward Compatibility Policy:** **STRICT BREAKING CHANGE — ZERO BACKWARD COMPATIBILITY**

---

## 1. Executive Summary & Paradigm Shift

Historically, IoT firmware integrations in Home Assistant have suffered from two opposing architectural anti-patterns:
1. **The Polling / Entity Flooding Anti-Pattern:** Creating dozens of synthetic diagnostic entities (`sensor.ip_address`, `sensor.firmware_version`, `sensor.mac_address`, `sensor.free_heap`, `sensor.flash_status`) that update continuously. This clutters the user's entity registry, pollutes the Home Assistant SQLite/MariaDB recorder database with millions of redundant rows, and wastes CPU cycles.
2. **The Silent Failure Anti-Pattern:** Relying on standard Home Assistant `update.*` entities or polling loops to detect firmware failures. During a crash loop or boot failure, the ESP32 reboots and rolls back to `ota_0` within 10 seconds—*before* the Wi-Fi or ESPHome Native API handshake completes. Once rebooted into the stable slot, volatile RTC registers are cleared, the integration connects normally, and neither the user nor the dashboard is ever notified that an OTA update crashed and rolled back.

### The New Architecture: Strict Three-Tier Separation

OpenHVAC enforces a strict three-tier plane separation across the firmware and the Home Assistant integration:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                                 OPENHVAC FIRMWARE                                      │
└──────────────┬─────────────────────────┬───────────────────────────────┬───────────────┘
               │                         │                               │
    Tier 1: Daily Control        Tier 2: Discrete Events         Tier 3: Deep Diagnostics
       (Zero Custom Code)          (Edge-Triggered Push)            (On-Demand RPC Only)
               │                         │                               │
               ▼                         ▼                               ▼
    ┌──────────────────────┐  ┌──────────────────────┐        ┌──────────────────────┐
    │ ESPHome Native API   │  │ ESPHome Native API   │        │ ESPHome Native API   │
    │ Entities             │  │ fire_homeassistant_  │        │ User-Defined Service │
    │                      │  │ event()              │        │ "request_telemetry"  │
    └──────────┬───────────┘  └──────────┬───────────┘        └──────────┬───────────┘
               │                         │                               │
               │ Standard State Stream   │ "openhvac_event"              │ Single RPC Response
               ▼                         ▼                               ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                           HOME ASSISTANT (ha-linkerlabs)                                 │
│                                                                                        │
│   • Tier 1: climate.openhvac_* (User Dashboard Controls)                              │
│   • Tier 2: LinkerLabsNode Event Router -> Immediate Rollback Alert Banner             │
│   • Tier 3: Fleet Hub Diagnostic Modal -> node.async_request_telemetry()               │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

1. **Tier 1 — Operational Control Plane (Standard Home Assistant Entities):**
   - Strictly reserved for daily user control: `climate.*`, ambient temperature, target setpoint, fan mode, swing mode.
   - Zero diagnostic or pseudo-static sensors in the primary entity registry.
2. **Tier 2 — Asynchronous State-Transition Events (Edge-Triggered Push):**
   - Emitted *strictly* upon discrete state transitions (`ota_rollback`, `flash_stability_sealed`, `power_fault`, `bus_link`, `profile_mismatch`).
   - Uses native `capi.fire_homeassistant_event("openhvac_event", ...)` with zero JSON serialization overhead.
   - Firmware latches events if offline, delivering them immediately upon Native API client connection.
   - Zero database recorder pollution (Home Assistant does not record events unless explicitly configured).
3. **Tier 3 — On-Demand Diagnostic RPC (`request_telemetry`):**
   - Rich internal metrics (partition map, heap watermark, DRAM/IRAM usage, ADC voltages, UART frame errors, build hashes, fault tokens) are serialized into a single bounded JSON payload (~512 bytes).
   - **Only polled when requested** by the user opening the Fleet Hub diagnostic card or running an audit.
   - Zero continuous background polling; zero database writes.

---

## 2. Strict Breaking Change Policy (No Backward Compatibility)

> [!CAUTION]
> **Zero Backward Compatibility Notice:**  
> The `ha-linkerlabs` integration starting with this release **drops all backward compatibility** with pre-v0.1.0-alpha.3 firmware that relied on synthetic diagnostic entities or periodic event spamming.

### Rationale
- Carrying backward compatibility shims forces the Home Assistant integration to maintain complex heuristic fallback code, check for missing entities, and guess whether a device failed to update or simply rebooted.
- Firmware prior to `v0.1.0-alpha.3` has the **Firmware Amnesia bug** (volatile RTC rollback loss). It cannot reliably signal rollback state to Home Assistant.
- Clean break allows deleting dozens of lines of legacy sensor polling, event deduplication hacks, and database mitigation logic.

### Integration Requirements
1. **No Fallback Entity Discovery:** The integration must not register or expect `sensor.firmware_version`, `sensor.ip_address`, `sensor.mac_address`, or `sensor.connected_ssid`.
2. **Entity Registry Auto-Purge:** The integration must automatically detect and unregister legacy orphaned diagnostic entities left behind from previous firmware versions upon setup.
3. **Firmware Floor:** The integration enforces a minimum firmware requirement of `v0.1.0-alpha.3` for supervisor operations.

---

## 3. What Was Changed in Firmware

### A. Dedicated C++ Subsystem: `EventDispatcher`
A dedicated, lightweight domain component was introduced at `components/openhvac_core/modules/event_dispatcher.h`:
- **Direct Native API Dispatch:** Directly calls `capi.fire_homeassistant_event("openhvac_event", kv_map)`.
- **Pre-Connection Latching:** If a rollback or hardware fault occurs before Wi-Fi or Home Assistant Native API connects, the event is latched in `pending_rollback_`. When `on_client_connected` fires in `yaml/services/common.yaml`, the latched event is immediately flushed to Home Assistant.
- **Edge-Trigger Filtering:** Internal deduplication ensures that continuous signals (e.g., bus online/offline, power rail good/fault) only fire an event on actual edge transitions, preventing any possibility of event spamming.

### B. Firmware Amnesia Resolution: SHA-256 Token Acknowledgment
ESP-IDF's `esp_ota_get_last_invalid_partition()` returns the failed partition perpetually until a new flash overwrites it. To prevent eternal rollback alerts:
1. When booting into `ota_0`, `OtaSlotManager::detect_and_acknowledge_rollback()` inspects `esp_ota_get_last_invalid_partition()`.
2. If an invalid partition exists, it extracts its ELF SHA-256 hash and computes a 32-bit token.
3. It compares this token with `ack_fail_tok` stored in NVS namespace `openhvac_ota`.
4. If the token is new, it sets `ota_rolled_back = true` and immediately writes the token to NVS.
5. On subsequent normal reboots, the token matches NVS, so `ota_rolled_back` is `false`. The rollback event is fired **exactly once** per failure incident.

### C. 30-Second Stability Sealing
When an OTA candidate runs stably for 30 seconds without crashing or triggering hardware faults, `SystemLifecycle` permanently marks the slot as valid (`esp_ota_mark_app_valid_cancel_rollback()`) and invokes `stability_callback_`, dispatching the `flash_stability_sealed` event to Home Assistant.

### D. Redundant Entity Removal
The following template sensors were completely removed from `yaml/services/common.yaml`:
- `Firmware Version` (`sensor.*_firmware_version`)
- `IP Address` (`sensor.*_ip_address`)
- `MAC Address` (`sensor.*_mac_address`)
- `Connected SSID` (`sensor.*_connected_ssid`)

All of this data is already natively available in Home Assistant via the ESPHome device registry (`device_info`), or dynamically retrieved via the Tier-3 diagnostic RPC.

---

## 4. What Was Changed in `ha-linkerlabs`

In `custom_components/linkerlabs/core/node.py`:
1. **Native Event Subscription:** Subscribed to `esphome.openhvac_event` and `openhvac_event` during `async_setup()` and properly unsubscribed in `async_teardown()`.
2. **State-Transition Event Handler:**
   - On `ota_rollback`: Extracts `failed_slot`, `failed_version`, `running_slot`, and `reason`, and calls `async_set_rollback_alert()`.
   - On `flash_stability_sealed`: Automatically clears the rollback alert via `async_clear_rollback_alert()`.
3. **On-Demand Telemetry Synchronization:** In `_sync_hardware_from_telemetry()`, added verification of `flash_status == "rolled_back"` to set the rollback alert even if Home Assistant was offline when the event fired.
4. **Public Alert Properties:** Added `rollback_alert` and `has_rollback_alert` to `LinkerLabsNode`.

---

## 5. Event Specification (`openhvac_event`)

Every event emitted by the firmware carries the following base schema in Home Assistant:

| Field | Type | Description | Example |
| :--- | :--- | :--- | :--- |
| `event_type` | string | Specific OpenHVAC event name | `"ota_rollback"` |
| `device_id` | string | ESP32 MAC address (colon-delimited uppercase) | `"AA:BB:CC:DD:EE:FF"` |
| `node_id` | string | Configured device hostname/node identifier | `"openhvac-livingroom"` |
| `timestamp` | string | Firmware uptime in seconds at dispatch | `"42"` |

### Event Types & Payloads

#### 1. `ota_rollback`
Dispatched when the device fails to boot a newly flashed firmware and rolls back to the previous partition.
```json
{
  "event_type": "ota_rollback",
  "device_id": "AA:BB:CC:DD:EE:FF",
  "node_id": "openhvac-mitsubishi",
  "failed_slot": "ota_1",
  "failed_version": "0.1.0-alpha.3",
  "running_slot": "ota_0",
  "reason": "bootloop_detected"
}
```

#### 2. `flash_stability_sealed`
Dispatched when a newly flashed firmware reaches the 30-second stability threshold and cancels rollback.
```json
{
  "event_type": "flash_stability_sealed",
  "device_id": "AA:BB:CC:DD:EE:FF",
  "node_id": "openhvac-mitsubishi",
  "slot": "ota_1",
  "uptime_sec": "30"
}
```

#### 3. `power_fault`
Dispatched when the 3.3V DC/DC buck converter rail drops below 2.97V or recovers above 3.10V.
```json
{
  "event_type": "power_fault",
  "device_id": "AA:BB:CC:DD:EE:FF",
  "node_id": "openhvac-mitsubishi",
  "fault": "true",
  "voltage_mv": "2850",
  "threshold_mv": "2970"
}
```

#### 4. `bus_link`
Dispatched when the HVAC communication bus transitions between online and offline.
```json
{
  "event_type": "bus_link",
  "device_id": "AA:BB:CC:DD:EE:FF",
  "node_id": "openhvac-mitsubishi",
  "link_state": "connected",
  "brand": "mitsubishi",
  "baud": "2400"
}
```

#### 5. `profile_mismatch`
Dispatched on boot if the compiled firmware target does not match the PCB hardware revision provisioned in eFuse/NVS.
```json
{
  "event_type": "profile_mismatch",
  "device_id": "AA:BB:CC:DD:EE:FF",
  "node_id": "openhvac-mitsubishi",
  "expected": "rev1_0",
  "detected": "rev1_1"
}
```

---

## 6. What Needs to Be Done Next in `ha-linkerlabs`

To complete the end-to-end integration of this architecture, the following tasks must be executed within `ha-linkerlabs`:

### Task 1: Orphaned Entity Registry Migration
Implement an entity migration utility in `custom_components/linkerlabs/__init__.py` during `async_setup_entry`:
- Query `homeassistant.helpers.entity_registry` for entities matching the device ID.
- Check for legacy unique IDs:
  - `*_firmware_version`
  - `*_ip_address`
  - `*_mac_address`
  - `*_connected_ssid`
- Unregister and purge them from the registry to prevent ghost entities on user dashboards.

### Task 2: Frontend Alert Banner in Fleet Hub Card
Update the frontend custom card (`frontend/src/`):
- Connect the card state to `node.has_rollback_alert`.
- When `has_rollback_alert == true`, render a high-priority banner at the top of the card:
  - Background: Rose / Crimson warning container (`var(--error-color, #ef4444)`).
  - Icon: Warning triangle (`mdi:alert-octagon`).
  - Text: `"Firmware Rollback Detected: Version <failed_version> failed to boot and rolled back to <running_slot> (<reason>)."`
  - Actions:
    - **Dismiss / Acknowledge:** Clears the banner in Home Assistant.
    - **Inspect Diagnostics:** Opens the on-demand diagnostic RPC modal.
    - **Retry Flash:** Directs to the firmware updater with log inspection.

### Task 3: WebSocket Dismiss / Acknowledge API
Expose a Home Assistant WebSocket handler:
- `linkerlabs/node/acknowledge_rollback`
- Parameters: `entry_id: string`, `node_id: string`
- Clears `node.rollback_alert = None` and triggers state listeners to re-render the card without the banner.

### Task 4: On-Demand Diagnostics Tab
In the Fleet Hub card:
- The "Diagnostics" tab must not poll on a timer.
- When clicked, it calls `node.async_request_telemetry()`.
- Renders the returned payload:
  - Boot slot status (`ota_0` vs `ota_1`).
  - Free SRAM & IRAM watermarks.
  - Flash partition utilization.
  - VREF / 3.3V rail voltage.
  - HVAC bus frames & CRC error counters.

---

## 7. Verification & QA Checklist

- [x] Host C++ SIL tests pass for rollback latching and token persistence (`tests/cpp/test_event_dispatcher.cpp`).
- [x] Production toolchain test suite passes (`python production/build_production.py --test`).
- [x] Sibling Home Assistant test suite passes (`pytest ha-linkerlabs/tests`).
- [x] Docker firmware compilation succeeds without errors for target brands.
- [ ] Orphaned legacy diagnostic entities are purged from Home Assistant registry upon device load.
- [ ] Fleet Hub card renders the rollback alert banner immediately when `ota_rollback` event fires.
- [ ] User dismissal clears the banner without requiring a device reboot.

## Addendum 2026-11-29: contract v2 is push-first

- `device_boot` arrives on EVERY API connect and replaces the post-connect `static` fetch and the resync polling. HA
  REPLACES the state it carries (other-slot facts, `flash_status`, `trial_active`, `trial_remaining_s`, `seal_reason`,
  `wifi_gate`, bus verdict, `verbose_debug`, recipe); an absent key means "not applicable now".
- Change events: `bus_status_changed`, `recipe_changed`, `verbose_debug_changed`, `trial_extended`, `ota_failed`
  (plus the unchanged lifecycle events). Removed: `firmware_changed`, `bus_connected`, `bus_disconnected`, `recipe_cleared`.
- The trial countdown is local (`probation_s`, `trial_remaining_s`). The `ota` slice is read, every 5 s, only after
  `trial_extended` until the verdict event; `history` is never re-polled (the board never reports `pending`).
- Dedupe: per (`mac`, `boot_id`) for one-shot facts; the firmware change is at-least-once, so the logbook entry also
  dedupes on (`kind`, `from_sha`, `commit`). Both are persisted per node (`NodeInventoryData.boot`).
- Code: `core/node_boot.py` (mapping, contract gate, dedupe, replace), `core/node_events.py` (router),
  `core/node_firmware_events.py` (logbook, AC verdict), `core/node_trial.py` (local countdown), `core/node_trial_poller.py`
  (extended trial only). Tests: `tests/test_device_boot.py` (the 16 handoff rows).
