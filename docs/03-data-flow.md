# 3. Data flow: what the board sends, and how

> **In one minute.** Everything the board tells Home Assistant travels on one of **three tiers**, chosen by how often it
> changes and who needs it. Daily control is ordinary ESPHome entities. Changes of state are pushed as **events**, and the
> board's first message after every connect (`device_boot`) states everything we need to know. Deep diagnostics are read
> **on demand** through one service call. Nothing is polled in the background, and nothing but the thermostat is recorded.

[← Architecture](02-architecture.md)

## Why three tiers

Two anti-patterns shaped this design:

* **Entity flooding.** Turning every internal value (heap, IP, voltage, flash status) into a sensor fills the entity registry
  and the recorder database with rows nobody reads.
* **The silent failure.** After a bad update the ESP32 reverts to the previous image within seconds, *before* Wi-Fi is up. When
  Home Assistant reconnects everything looks fine and nobody learns the update crashed. Only an event the board latches and
  delivers on reconnect can report it.

```mermaid
flowchart TD
    subgraph board["Board"]
        c["Climate and ESPHome components"]
        e["Event dispatcher<br/>(latched across reboots)"]
        t["Telemetry slices<br/>(bounded, built on request)"]
    end
    subgraph ha["Home Assistant"]
        t1["Tier 1: climate, 3 sensors, 2 buttons<br/>(ESPHome integration)"]
        t2["Tier 2: event router<br/>Repairs issues, alerts, OTA verdicts"]
        t3["Tier 3: node telemetry<br/>panel diagnostics, collect diagnostics"]
    end
    c -- "state push" --> t1
    e -- "openhvac_event" --> t2
    t -- "request_telemetry(subpath)" --> t3
```

| Tier | Carries | Transport | Cadence | Where it lands |
| :-: | :--- | :--- | :--- | :--- |
| **1** | Mode, temperatures, fan, vanes, plus three diagnostic sensors and two buttons | ESPHome state stream | on change | HA state machine and recorder |
| **2** | Boot, firmware changes, rollbacks, faults, bus verdicts, setup, recipes | `openhvac_event` on the HA event bus | on edge, **latched** while offline | Node state, Repairs, panel. Never the recorder. |
| **3** | Silicon, power, bus counters, heap, history, identity | service `request_telemetry` with a response | on request only | Node telemetry in memory, sent to the panel over WebSocket |

The Tier 1 diagnostic entities are the active partition, the firmware brand and the bus status, and the buttons are *Restart*
and *Check for updates*. There is no `update` or `select` entity; see [chapter 2](02-architecture.md#one-device-one-card).

## The contract

Tiers 2 and 3 are a **versioned contract** between firmware and integration. The firmware repository owns it as
`contract/ha_contract.json` (currently **version 3**); this repository keeps a verbatim copy in `tests/fixtures/ha_contract.json`
and a test fails when either side drifts from it. The integration refuses to interpret a board that speaks another version: it
raises a Repairs issue (`contract_version`) and applies nothing from that board. Version history and rationale live in the
firmware's [Home Assistant interface reference](https://github.com/linkerlabs/openhvac-firmware/blob/main/docs/indepth/ha_interface_reference.md);
this chapter explains only what the integration does with the data.

Event values may arrive as text (`"17"`, `"true"`), so everything goes through `core/wire.py` before use.

**No compatibility shims.** Contract changes are breaking on both sides: firmware and integration move in lockstep and
there are no fallbacks for older boards (no `bus_connected`, `firmware_changed` or `recipe_cleared`; they were replaced by
`bus_status_changed`, `device_boot.kind` and `recipe_changed`). A board on another contract version is told so, not guessed at.

### Services the board offers

The integration calls these as ESPHome services (`esphome.<node>_<service>`; `<node>` is `openhvac_` plus the last six hex
digits of the MAC, found by `NodeRPC` by scanning the registered services). A refused call sends no event, so every call has a timeout.

| Service | Used for |
| :--- | :--- |
| `request_telemetry` | Tier 3 (returns a response) |
| `apply_hvac_recipe`, `reset_hvac_config` | [Recipes](05-firmware-updates.md#recipes-model-specific-connection-settings) |
| `complete_setup`, `factory_reset` | [Setup and resets](04-adding-an-adapter.md#step-4-the-setup-wizard) |
| `rollback_boot_slot` | [Going back](05-firmware-updates.md#going-back) |
| `set_verbose_debug` | The panel's verbose switch (board state, RAM only, false after every reboot) |
| `resend_device_boot` | Offered by the board for a missed boot report; the integration does not need it |

## Tier 2: push first

On every Native API connect the board sends **`device_boot` first**. It carries identity, build, brand, recipe, the other
firmware slot, trial state, setup state and bus verdict. The node **replaces** its state from it (`core/node_boot.py`): a key
the board leaves out means "not applicable now", never "keep the old value". After that the board announces each change, and
the integration asks nothing on the normal path.

An event is attributed to a node by MAC, throttled if it floods (more than four per second, except lifecycle events), recorded
in the node's activity log and then handled (`core/node_events.py`).

| Event | What the integration does |
| :--- | :--- |
| `device_boot` | Replaces the node state; deduplicated per `boot_id`; checks the contract version; logs the boot |
| `ota_trial_started` | Marks the new image as on probation; adopts a trial begun outside Home Assistant too |
| `trial_extended` | The 30 s probation passed with no verdict yet: start the 5 s read of the `ota` slice until a verdict arrives |
| `flash_stability_sealed` | The image is committed: clear rollback alerts, finish the OTA as completed |
| `ota_rollback` | The bootloader reverted: raise the rollback alert and the Repairs issue, fail the OTA with the board's reason |
| `safe_recovery_entered` / `_cleared` | Repeated crashes: raise a warning, or an **error** if the board also disabled the HVAC library (`hvac_disabled`) |
| `ota_slot_swap_initiated` / `slot_swap_refused` | Acknowledges or reports a manual slot swap (rollback) |
| `ota_rejected` / `ota_failed` | The board refused an image or failed to write it: shown with the board's own stage and reason |
| `bus_status_changed` | Updates the live bus verdict; raises or clears *bus disconnected* once per transition |
| `recipe_changed` | Confirms an applied or reset HVAC recipe, or a brand-switch erasure of the old one |
| `setup_state_changed` | Confirms the setup bit changed (`complete_setup`, `factory_reset`) |
| `verbose_debug_changed` | Follows the board's real verbose state, which sets the telemetry rate |
| `power_fault_triggered` / `_cleared` | Raises or clears *power supply fault* |
| `profile_mismatch` | Informational Repairs issue: the board is a newer revision than the firmware knows |

Repairs issues are raised per node and cleared by the matching recovery event: `ota_rollback`, `safe_recovery`, `hvac_disabled`,
`hardware_profile_mismatch`, `power_supply_fault`, `bus_disconnected`, `firmware_floor_violation`, `contract_version` and
`node_setup_failed` (`core/repairs.py`).

If no `device_boot` arrives within 20 s of a connect (it was sent before our listener existed), the boot slices are read once
as a fallback.

## Tier 3: on demand

`request_telemetry(subpath)` returns one small, bounded slice. Each answers a different question:

| Slice | Question | Used by |
| :--- | :--- | :--- |
| `static` | What is this board and build? (identity, brand, firmware, recipe capabilities, calibration) | Diagnostics tab, Collect diagnostics |
| `live` | What is it doing now? (power, bus, recipe, heap, Wi-Fi, uptime) | The live tiles |
| `ota` | Where is the update? (slot, trial, rollback, Wi-Fi gate) | OTA verification, the extended-trial read |
| `power` | Supply voltage and noise | Power tile, hardware alert |
| `bus` | Serial link to the AC (status, framing and parity errors, FIFO overflows) | Bus tile, debug drawer |
| `system` | Boot count, brownouts, reset reason, heap, NVS, setup state, verbose flag | Diagnostics |
| `history` | The other slot and what the last firmware change was | Firmware history card |
| `identity` | Board name, revision, SKU, MAC, signing key id and the 32-byte identity block | Serial number, authenticity badge ([chapter 6](06-security.md)) |

The exact key list of each slice is in the contract file. When a value is missing the panel shows `—`; it never invents one.

**Cadence.** Tier 3 is read only while someone is looking: the panel is open on the board, its diagnostics are expanded, a
diagnostics collection is running, or an extended trial awaits its verdict. Two modes set the rate (`const.py`): *responsive* is 1 s
for a board in focus (up to two at a time) and 5 s for the rest, *eco* is 2.5 s and 10 s. With no viewer the integration reads
nothing. A read times out after 3 s.

## Where each fact lives

| Fact | Tier 1 | Tier 2 | Tier 3 |
| :--- | :-: | :-: | :-: |
| Mode, setpoint, room temperature, fan, vanes | **yes** | no | no |
| Active partition and brand | sensor | in `device_boot` | `ota`, `static` |
| Firmware change, rollback, seal | no | **yes** | `ota`, `history` for detail |
| Why it crashed (`fail_reason`) | no | in `ota_rollback` | `ota` |
| Bus verdict and AC answering | sensor | `bus_status_changed` | `bus` (counters) |
| Supply voltage and dips | no | edge fault only | **yes** (`power`) |
| Hardware revision, SKU, identity, signature | no | in `device_boot` | `identity`, `static` |
| Library version, calibration | no | no | `static` |
| Heap, SoC temperature, Wi-Fi level, NVS usage | no | no | **yes** (`system`, `live`) |
| Trial countdown | no | local, from `ota_trial_started` | `ota` (extended trial only) |

The `system` slice also reports NVS usage (`nvs_used`, `nvs_free`, `nvs_total`, `nvs_ns`), which the diagnostics file may include;
a healthy board uses a few dozen of roughly 500 entries, and there is no alert threshold yet. `wifi_rssi` is polled (no Wi-Fi
quality event exists on purpose).

## What is stored, and where

| Data | Where | Lifetime |
| :--- | :--- | :--- |
| Climate state, the three sensors | HA recorder | HA's own retention |
| Events | HA event bus only | not recorded |
| Node state and telemetry | memory in the node controller | rebuilt from `device_boot` after a restart |
| Rollback alert, restart history, last boot seen, release track, user notes | `.storage` through the hub | persistent |
| Activity log (what happened to this board) | memory, last 300 entries | cleared on restart; saved into the diagnostics file |

---

**Next:** [4. Adding an adapter](04-adding-an-adapter.md)  ·  [Map of all documents](README.md)
