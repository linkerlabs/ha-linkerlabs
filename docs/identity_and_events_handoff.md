# Handoff from the firmware repo: identity, `device_boot` and event contract v2

Written 2026-11-28 by the firmware session, in reply to `openhvac-firmware/docs/ha_integration_event_requests.md` (your
requests 1.1 to 1.7, section 5 questions). **Decisions are final (owner, 2026-11-28); firmware is NOT implemented yet.**
Firmware spec: `openhvac-firmware/docs/indepth/identity_and_events_wp_id1.md` (package WP-ID-1). The authoritative contract is
`openhvac-firmware/contract/ha_contract.json`, which will go to `contract_version: 2` when the package lands. No legacy and no
compatibility path on either side: firmware removes the old events, HA gates on `contract_version >= 2` and shows "-" otherwise.

## 1. Answers to your section 5 questions
| # | Question | Answer |
|---|---|---|
| 1 | Merge `firmware_changed` into `device_boot`? | Yes. `firmware_changed` is deleted. `kind` is always present (`none` when nothing changed) with `from_*` when relevant. |
| 2 | `bus_status_changed` debounced like `bus_connected`? `boot_grace -> synced` reported? | Yes to both. Same 1 s debounce: first change immediate, chatter absorbed, latest state wins, never more than one per change. `boot_grace -> synced` is an ordinary transition. |
| 3 | `device_boot` latched until the API connection? | Better than latched: it is sent on EVERY API client connect (also after an HA restart), with a per-boot `boot_id` you dedupe on. See section 3. |
| 4 | Which of 1.1 to 1.7 are cheap? | All accepted except 1.6 (skipped). 1.5 needs nothing from the firmware. |

## 2. Your requests
| Req | Verdict | Notes |
|---|---|---|
| 1.1 `device_boot` | Accepted, changed | Sent on every connect, not once per boot. Merged with `firmware_changed`. Adds `boot_id`, `verbose_debug`, `bus_status`, `hvac_online`, authenticity keys. |
| 1.2 `bus_status_changed` | Accepted | Replaces `bus_connected` / `bus_disconnected` (both removed). Also fires when only `hvac_online` changes (see section 5). |
| 1.3 `recipe_applied` / `recipe_reset` | Changed | One event `recipe_changed` with `source` = `service`, `reset`, `brand_switch`. `portal` and `boot` do not exist (below). `recipe_cleared` is removed. |
| 1.4 verbose debug | Accepted | `verbose_debug` in telemetry `system` and in `device_boot`; event `verbose_debug_changed {enabled}`. RAM only: false after every reboot. |
| 1.5 power fault events | No change | `power_fault_triggered` / `power_fault_cleared` keep `dip_mv`, `supply_mv`, `[reason]`. |
| 1.6 `wifi_quality_changed` | Skipped | Not worth the cost; keep polling `wifi_rssi`. |
| 1.7 enum names | Accepted | `hw_sku_name`, `identity_source_name` in `device_boot` and the new `identity` subpath; numeric `hw_sku`, `identity_source` stay in `static`. |
| 2 `ota_rejected` | Already done | Contract already has `reason`, `found_brand`, `running_brand`, `after_reboot`. |

## 3. Corrections to the request document
1. **No captive-portal recipe route exists.** Recipes change only through `apply_hvac_recipe`, `reset_hvac_config`, and the
   erase of a saved recipe of another brand at the OTA commit (brand switch). `recipe_changed.source` is exactly those three.
   For `source=service|reset` the UART was reconfigured; whether the AC answers is reported by `bus_status_changed`. For
   `source=brand_switch` the erased record was never applied, so the effective recipe does NOT change and nothing is
   reconfigured; treat it as a notice ("saved recipe of the previous brand discarded").
2. **`profile_mismatch`:** fires only when the board reports an UNKNOWN (newer) revision, informational, not an error. Keys
   are renamed: `newest_known` (newest board revision this firmware has a profile for; was `expected`) and `detected` (the
   board's own revision). The board runs on the newest known profile.
3. **`device_boot` is not once per boot.** It is rebuilt from live state and sent on every connect, always BEFORE any latched
   event of that connection. Dedupe one-shot facts per (`mac`, `boot_id`).
4. **Removed events:** `firmware_changed`, `bus_connected`, `bus_disconnected`, `recipe_cleared`. Telemetry `history` is
   unchanged (it still has `last_change`, `changed_from_*`, `recipe_cleared` as a bool).
5. `verbose_debug_changed` has one source: the `set_verbose_debug` service. The diagnostics TCP port cannot change it.
6. A rejected `apply_hvac_recipe` (validation failure) produces no event; keep your timeout.

## 4. New contract (firmware side, summary)
Common keys on every event: `mac` (`AA:BB:CC:DD:EE:FF`, upper case), `event`. Bool values are the strings `true`/`false`.

### 4.1 `device_boot`
| Key | Presence | Meaning / example |
|---|---|---|
| `boot_id` | always | 16 lowercase hex chars, random per boot, RAM only (`9f3a1c07b2e4d658`) |
| `contract_version`, `recipe_caps` | always | `2`; bit0 LAYERED, bit1 UART_FORMAT |
| `brand`, `firmware_version`, `commit`, `slot`, `official_build`, `build_time` | always | what runs; `slot` `ota_0`/`ota_1`; `build_time` unix s |
| `kind` | always | `none`, `first_install`, `update`, `downgrade`, `rebuild`, `brand_switch`, `rollback`, `revert` |
| `from_brand`, `from_version`, `from_commit`, `from_sha` | when `kind` is not `none` / `first_install` and the other slot held an OpenHVAC image | the firmware that ran before |
| `board_name`, `board_rev`, `hw_sku_name`, `identity_status`, `identity_source_name` | always | strings to show verbatim: `OH-ESP32-R10`; `eFuse (locked)`, `Factory data`, `Unprovisioned`, `Unknown`; `identity_status` `signed` only means "signature field present", NOT verified |
| `id_source`, `key_id`, `id_block` | `id_block` only with a factory block | numeric source (1 eFuse, 2 factory_data), key id, full 96-byte block as 192 lowercase hex |
| `recipe`, `recipe_src`, `recipe_ovr`, `uart_cfg`, `baud` | always | effective recipe now (`recipe` may be empty) |
| `reset_reason`, `boot_count` | always | why / how often it booted |
| `verbose_debug` | always | board's real state |
| `bus_status`, `hvac_online` | always | current bus verdict, so no first poll is needed |

Not in `device_boot` (still in `static`, fetch only for diagnostics/support report): `branch`, `hvac_integration`,
`hvac_lib_version`, `mfg_batch`, `adc_divider`, `v_cold_mv`, `v_post_rf_mv`, `auth_sig`, `rev_conflict`, numeric `hw_sku`,
`identity_source`.

### 4.2 Other new or changed events
| Event | Keys | Delivery |
|---|---|---|
| `bus_status_changed` | `status` (`boot_grace`, `synced`, `cable_disconnected`, `polarity_inverted`, `noisy`, `parity_error`, `protocol_mismatch`), `previous`, `hvac_online`, `latency_ms`, `[reason]` (`active`, `bus_silent`, `timeout`, `framing_fault`) | debounced, one per change |
| `recipe_changed` | `source`, `recipe`, `recipe_src`, `recipe_ovr`, `uart_cfg`, `baud` (state after the change), `persisted` (`false` = applied live but the NVS write failed, lost at next reboot) | immediate for `service` / `reset`; latched until connect for `brand_switch` |
| `verbose_debug_changed` | `enabled` | immediate |
| `profile_mismatch` | `newest_known`, `detected` | latched |

### 4.3 Telemetry
New subpath `identity`: `board_name`, `board_rev`, `hw_sku_name`, `identity_status`, `identity_source_name`, `id_source`,
`key_id`, `mac`, `[id_block]`. `system` gains `verbose_debug`. Everything else unchanged.
The event keys above are copied from the firmware spec; if they differ from `ha_contract.json` once it lands, the JSON wins.

## 5. What HA should do
1. **Gate** on `contract_version >= 2` (from `device_boot`); older firmware: show "-", no fallbacks.
2. **Drop the post-connect `static` fetch** (and the one after an HA restart). Build identity, recipe state, capabilities,
   verbose state and the bus verdict from `device_boot`. Fetch `static` only for diagnostics.
3. **Dedupe** on (`mac`, `boot_id`): first sight does the one-shot work (logbook entry when `kind` is not `none`, Revert and
   brand reconciliation, the AC check for `revert`/`rollback`/`brand_switch`); a seen `boot_id` only refreshes live state.
   Persist the last `boot_id` per `mac` so an HA restart does not log again. A reboot always produces a new `boot_id`.
4. **Drop the 2 s `bus` polling** in the OTA "waiting for the AC" step and in recipe confirmation: wait for
   `bus_status_changed` (`status` and `hvac_online`). Note it can fire with `previous == status` when only `hvac_online`
   changed. Confirm a recipe from `recipe_changed`, then the AC verdict from `bus_status_changed`.
5. Replace the `bus_connected` / `bus_disconnected`, `firmware_changed` and `recipe_cleared` handlers; remove them.
6. **Authenticity:** verify Ed25519 from `device_boot` (or `identity`): message `b"OHVC-DEV-ID-MAC" || block[0:32] || mac_bytes`,
   `block = bytes.fromhex(id_block)`, `mac_bytes` from `mac`; per `device_authenticity_v2_ha_handoff.md` (labels, clone hint,
   cache per (`mac`, `id_block`)). It is a label, never a gate.
7. **Show names verbatim:** `hw_sku_name`, `identity_source_name`; delete HA's enum decoding. Missing name shows "-".
8. Wire `power_fault_*` events and the Repairs entry (unchanged payload). `profile_mismatch` Repairs text: "Board revision
   {detected} is newer than this firmware knows; running with the rev {newest_known} profile. Update the firmware when available."
9. `verbose_debug` from `device_boot` / `system` / `verbose_debug_changed` drives the poll rate; stop keeping a private belief.
10. Keep polling `live` only for numbers a user is looking at.

## 6. Delivery caveat
Events are only delivered to clients that already sent the action subscription. Firmware waits 2 s after the connect before
sending `device_boot`, then the latched events, so HA should have subscribed actions before the connect finishes
(`subscribe_service_calls` early in your connect sequence). If you ever see `device_boot` missing after a connect, report it;
the firmware logs "Home Assistant event ... dropped" when it happens.

## 7. Acceptance (real board, after firmware lands)
- Power-cycle: correct brand, version, slot, hardware names and authenticity label within seconds; no `static` request in the HA log.
- Restart HA while the board runs: same `boot_id` arrives, no second logbook entry, verbose state correct.
- Reboot the board: new `boot_id`; an OTA with a changed image logs exactly one entry (`kind`).
- Unplug/replug the HVAC cable, provoke noise/parity: card and health change on `bus_status_changed` before any poll.
- Apply a recipe from HA and `reset_hvac_config`: confirmed from `recipe_changed`, AC verdict from `bus_status_changed`, no `bus` polling.
- Hisense OTA with a saved Mitsubishi recipe: `device_boot kind=brand_switch`, then `recipe_changed source=brand_switch`.
- `set_verbose_debug` on, restart HA: still verbose; `verbose_debug_changed` on each change.
- Trip and clear a power fault: one Repairs issue appears and clears.
- Jig-signed board shows "Authentic LinkerLabs hardware"; the same block on another board shows "Not verified".
- Firmware with `contract_version` 1: HA shows "-" and hides the new elements without errors.

## Addendum 2026-11-28 evening: push-first OTA state (firmware spec section 12)
Owner decision: HA must not poll on the normal OTA path. The firmware will carry the facts in `device_boot` and in events; HA
replaces its state from them and never merges a slice over stale values. Details and exact keys: firmware spec
`identity_and_events_wp_id1.md` section 12. What changes for HA when it lands (until then keep the interim polling of
`ota_trial_and_rollback_handoff.md` section 10, marked INTERIM there):
1. **`device_boot` also carries the other slot** (`prev_slot`, `prev_status`, `[prev_brand]`, `[prev_version]`, `[prev_commit]`,
   `[prev_sha]`, `[prev_built]`, `[prev_official]`). `prev_status` is never `pending` (the board inspects the other slot in
   `setup()`). Drop the `history` re-poll; after a `slot_swap_refused image_verify_failed` mark the slot invalid locally.
2. **`device_boot` also carries the OTA state**: `flash_status`, `trial_active`, `[trial_remaining_s]` (only while active),
   `[seal_reason]`, `[wifi_gate]`. After an HA restart in the middle of a trial HA resyncs from this one event, no `ota` poll.
3. **Trial countdown is local**: `ota_trial_started.probation_s` plus the event time. Stop polling `ota` every 2 s.
4. **New event `trial_extended`** (`slot`, `reason=wifi_waiting`, `wifi_gate`, `ceiling_s`): sent once if 30 s pass without a
   commit. From then on wait for `flash_stability_sealed` or `ota_rollback`; polling `ota` (5 s) is allowed ONLY in this state.
5. **New event `ota_failed`** (`stage`, `reason`, `[progress_pct]`): device-side OTA error from any client (HA, CLI, web). It
   may be lost with the connection; treat it as additional detail, not as the only failure signal.
6. **Ordering**: the board will deliver latched events in chronological order (`device_boot`, rollback, recovery, trial_started,
   mismatch, rejected, sealed, recipe). Until then a late subscriber can see `flash_stability_sealed` BEFORE `ota_trial_started`:
   do not let a late `ota_trial_started` re-open a trial that a `flash_stability_sealed` of the same boot already closed.
7. **`bus_connected`** is currently sent twice per boot (`reason=hvac_online`, then `reason=active`); ignore the duplicate. It is
   replaced by `bus_status_changed` (one per transition) in this package.
8. **Handlers missing in HA today**: `ota_rejected`, `power_fault_triggered`, `power_fault_cleared` are emitted but not consumed.
9. **Contract `values` lists**: `ha_contract.json` will list the allowed values of every enumerated key (`reason`, `kind`,
   `status`, `stage`, `prev_status`, `flash_status`, `seal_reason`). Read it for your mapping tables and add a test that every
   listed value has text (the `image_verify_failed` value was added to `slot_swap_refused` without any test on either side).
10. **Delivery is now checked on the board**: latched events are held until a client with an action subscription actually
   receives them (retry every 500 ms), so they may arrive a few seconds after the connection; that is not a loss.
