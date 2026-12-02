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

## Addendum 2026-11-29: WP-ID-1a landed in firmware (contract_version stays 1)
Firmware package 1a (standalone, uncommitted until the owner commits; board test pending) implements the small, no-contract-bump
part of section 12. Everything below is already true on a 1a build; nothing here needs `contract_version` 2.
1. **Chronological delivery order.** Latched events that were pending when HA subscribed now arrive as: `ota_rollback`,
   `safe_recovery_entered`, `firmware_changed`, `ota_trial_started`, `profile_mismatch`, `ota_rejected` (after reboot), then
   `flash_stability_sealed`, then `recipe_cleared`. `flash_stability_sealed` can no longer overtake `ota_trial_started`, so the
   workaround of addendum item 6 (do not let a late `ota_trial_started` re-open a closed trial) is no longer needed on 1a
   firmware; keep it harmlessly for older builds. `device_boot` does not exist yet (1b).
2. **One `bus_connected` per transition.** The second event (`reason=hvac_online`) is gone: `bus_connected` always has
   `reason=active` (plus `bus_status=synced`, `polarity_inverted`). Remove the "ignore the duplicate" handling when you no longer
   support older builds. Undelivered bus / power-fault states are now retried by the board until a client subscribes, so a late HA
   gets the CURRENT bus state once (and the boot-time nominal `power_fault_cleared` arrives when HA first subscribes; harmless).
   Event names are unchanged (`bus_connected` / `bus_disconnected`; the rename is 1b).
3. **The other slot is inspected in `setup()`: `history.prev_status` is never `pending` after boot.** The first `history`
   read now carries the real `prev_slot` / `prev_status` (`bootable`, `empty`, `invalid`, `condemned`) and the `prev_*` details. The
   interim 1 s `history` re-poll while `pending` (`ota_trial_and_rollback_handoff.md` section 10.2) can go. Keep tolerating
   `pending` only for firmware older than 1a.
4. **New event `ota_failed`**: immediate, fire-and-forget, no latch. Keys: `stage` (`auth` | `prepare` | `write` | `verify` |
   `finish` | `unknown`), `reason` (short code: `flash_write`, `md5_mismatch`, `signature_invalid`, `version_downgrade`,
   `not_enough_space`, `no_update_partition`, `auth_invalid`, ..., `unknown_error`; full list in the contract), `[progress_pct]`
   (last transfer percentage the board saw; absent when no data had arrived). It comes from ESPHome's `OTA_ERROR`, so it covers HA,
   CLI and web OTA. ESPHome gives the board one error byte only: `unknown` / `unknown_error` is also what a client that stopped
   sending (timeout, connection lost mid-transfer) looks like, and web_server upload failures are always `unknown`. The connection
   usually dies with the transfer, so the event often never arrives: show it as extra detail on a failed install, not as the only
   failure signal (HA's own install error and "board comes back on the old version" stay authoritative).
5. **Contract `values` lists are in `contract/ha_contract.json`** (per event under `events.types.<event>.values`, per telemetry slice
   under `telemetry.<slice>.values`): slots, `reason` of `ota_rollback` / `flash_stability_sealed` / `slot_swap_refused`
   (includes `image_verify_failed`) / `ota_rejected` / `recipe_cleared` / `bus_*` / `power_fault_*` / `ota_failed`, `kind` of
   `firmware_changed`, `stage`, `bus_status`, `wifi_gate`, `flash_status`, `fail_reason`, `seal_reason`, `prev_status`, `last_change`,
   `power_status`, `identity_status`, `reset_reason`, `recipe_src`. A firmware test fails when the board can produce a value the
   list lacks. Add the matching test on your side: every listed value has a label / translation (or an explicit "show raw" decision),
   and an unknown value never raises.
6. **Still missing in HA** (unchanged): handlers for `ota_rejected`, `power_fault_triggered`, `power_fault_cleared`, and now `ota_failed`.
7. **Board acceptance for HA with a 1a build**: restart HA while a trial is pending and check the event order in the activity log
   (`ota_trial_started` before `flash_stability_sealed`); one `bus_connected` per boot; no `history keys=4` repeats while the board
   boots; interrupt an OTA (power cut or `kill` of the client) and look for `ota_failed` or, if the connection died, a clean next boot.

## Addendum 2026-11-29 (later): WP-ID-1b landed in firmware: contract_version 2
Firmware package 1b (uncommitted until the owner commits; board test pending) is the event contract v2. Authoritative sources:
`contract/ha_contract.json` (`contract_version` 2; if anything below differs, the JSON wins), firmware docs
`docs/indepth/ha_interface_reference.md` section 3 and `docs/indepth/identity_and_events_wp_id1.md` section 12.7. **Not in 1b:** the
identity and authenticity keys (`board_name`, `board_rev`, `hw_sku_name`, `identity_status`, `identity_source_name`, `id_source`,
`key_id`, `id_block`) and the `identity` subpath; they are WP-ID-1c and arrive in the same `device_boot` without restructuring it.
Sections 4.1 and 5 above describe the end state; this addendum is what exists after 1b.

### 1b.1 Events removed and added (no aliases, no legacy)
| Removed | Replacement |
|---|---|
| `firmware_changed` | `device_boot.kind` (+ `from_*`), `kind=none` when nothing changed |
| `bus_connected`, `bus_disconnected` | `bus_status_changed` |
| `recipe_cleared` | `recipe_changed source=brand_switch` |
| `profile_mismatch.expected` | `profile_mismatch.newest_known` (`detected` unchanged) |

New: `device_boot`, `bus_status_changed`, `recipe_changed` (`service`, `reset`, `brand_switch`), `verbose_debug_changed`, `trial_extended`.
Unchanged: `ota_rollback`, `flash_stability_sealed`, `ota_trial_started`, `safe_recovery_entered/cleared`, `ota_slot_swap_initiated`,
`slot_swap_refused`, `ota_rejected`, `ota_failed`, `power_fault_triggered/cleared` (see 1b.6).
`system` telemetry gains `verbose_debug` (always present). `static` is unchanged (and no longer needed after a connect).

### 1b.2 `device_boot` payload after 1b (26 to 39 keys incl. `mac`, `event`)
| Key | Presence | Meaning |
|---|---|---|
| `mac`, `event`, `boot_id` | always | `boot_id`: 16 lowercase hex, random per board boot |
| `contract_version`, `recipe_caps` | always | `2`; bit0 LAYERED, bit1 UART_FORMAT |
| `brand`, `firmware_version`, `commit`, `slot`, `official_build`, `build_time` | always | the running image |
| `kind` | always | `none`, `first_install`, `update`, `downgrade`, `rebuild`, `brand_switch`, `rollback`, `revert` |
| `from_brand`, `from_version`, `from_commit`, `from_sha` | when `kind` has a previous image in the other slot | the firmware that ran before (for `rollback` the failed one) |
| `recipe`, `recipe_src`, `recipe_ovr`, `uart_cfg`, `baud` | always | effective recipe now (`recipe` empty on the compiled base) |
| `reset_reason`, `boot_count`, `verbose_debug` | always | |
| `bus_status`, `hvac_online` | always | current bus verdict (no first poll) |
| `prev_slot`, `prev_status` | always | other slot; `prev_status` `bootable` / `empty` / `invalid` / `condemned`, never `pending` |
| `prev_brand`, `prev_version`, `prev_commit`, `prev_sha`, `prev_built`, `prev_official` | when the other slot holds an OpenHVAC image | |
| `flash_status`, `trial_active` | always | `verifying` / `verified` / `rolled_back` / `degraded`; `true` while the running image is on probation |
| `trial_remaining_s` | only while the countdown runs (absent at 0, also during the extended probation) | |
| `seal_reason` | once sealed on a trial boot | `probation_passed`, `ota_started`, `router_absent`, `credentials_changed`, `setup_ap_ok` |
| `wifi_gate` | while a Wi-Fi gate verdict exists (trial boots) | `connected`, `no_evidence`, ... |

Replace state from this event, never merge it over old values (an absent key means "not applicable now").

### 1b.3 Delivery and the `boot_id` dedupe rule
- The board sends `device_boot` on EVERY API connect (also a quick HA restart, a Wi-Fi flap, a second client), FIRST, through checked
  delivery: nothing else is sent before a client with an action subscription received it. There is no settle timer. After it the
  latched events follow in chronological order (`ota_rollback`, `safe_recovery_entered`, `ota_trial_started`, `profile_mismatch`,
  `ota_rejected`, `trial_extended`, `flash_stability_sealed`, `recipe_changed` with `source=brand_switch`).
- **Dedupe on (`mac`, `boot_id`)**: within one board boot the `boot_id` never changes and `kind` / `from_*` are fixed, so every reconnect
  repeats the same change. New (`mac`, `boot_id`): do the one-shot work (logbook entry when `kind` is not `none`, Revert / brand
  reconciliation, AC verdict check after `revert` / `rollback` / `brand_switch`) and persist the last `boot_id` per `mac`. Seen: refresh live state only.
- **At-least-once change reporting (owner decision).** The board stamps its firmware history (NVS) only AFTER `device_boot` was delivered.
  If the board resets before HA subscribed, the NEXT boot reports the SAME change again with a NEW `boot_id`. So one real change can
  arrive under two `boot_id`s. Dedupe the logbook entry additionally by (`kind`, `from_sha`, `commit`) of the last entry for that `mac`
  (or accept one repeated entry). An undelivered `rollback` stays `rollback` on every boot until delivered (it never turns into
  `update` / `downgrade` / `rebuild`); `kind=none` stays `none`. After delivery nothing repeats. Documented limits: a power cut before a trial
  image delivered its `device_boot` leaves no trace (`kind=none`); a power cut before an undelivered `revert` was delivered turns it
  into the plain image comparison (`update` / `downgrade` / `rebuild` / `brand_switch`).

### 1b.4 `ota_rollback.rollback_count` changed meaning
It now counts EVERY rollback since the board's power-on (RTC RAM, restarts at 0 after a power cut), including bootloader rollbacks
(a crash or reset during the trial, `reason=reset_during_trial`) and not only a trial image that condemned itself; each rollback is
counted exactly once however many reboots pass before it is delivered. `ota` telemetry `rollback_cnt` is the same number. A rollback
no longer has to be "managed" to be counted; do not read the count as "number of gate failures".

### 1b.5 New events in detail
| Event | Keys | Delivery |
|---|---|---|
| `bus_status_changed` | `status`, `previous` (the last status that REACHED HA, `boot_grace` for the first event of a boot), `hvac_online`, `latency_ms`, `[reason]` (`active`, `bus_silent`, `timeout`, `framing_fault`, or the status key) | debounced 1 s, leading edge immediate, one event per verdict or `hvac_online` change, undelivered state retried until a client subscribes; a latency change alone never sends. `status=cable_disconnected` + `reason=timeout` replaces the old `bus_status=timeout`. `hvac_online` means "the AC answered at least once since boot" (as in telemetry), so read the verdict from `status` |
| `recipe_changed` | `source` (`service`, `reset`, `brand_switch`), `recipe`, `recipe_src`, `recipe_ovr`, `uart_cfg`, `baud` (state AFTER the change), `persisted` | `service` after `apply_hvac_recipe`, `reset` after `reset_hvac_config`: immediate. A rejected `apply_hvac_recipe` emits nothing (HA times out). `persisted=false`: applied live, NVS write failed, lost at the next reboot. `brand_switch` is informational (the old brand's saved recipe was erased at the commit; the effective recipe does not change) and latched |
| `verbose_debug_changed` | `enabled` | immediate, real changes only; `verbose_debug` is RAM state (false after every reboot) |
| `trial_extended` | `slot`, `reason` (`wifi_waiting`), `wifi_gate`, `ceiling_s` (300) | once per trial when the 30 s probation passed without a commit; latched (delivered when HA connects) and dropped when the image is sealed, so it is never delivered after a commit. After it wait for `flash_stability_sealed` or `ota_rollback`; polling `ota` at 5 s is allowed only in this state |

### 1b.6 Other behaviour changes
- `power_fault_cleared` is sent only after a `power_fault_triggered` was sent in the same boot. The boot-time nominal baseline `cleared`
  that 1a delivered at first subscribe is gone (and a fault HA never heard of is not "cleared" either).
- `flash_stability_sealed` with `reason=ota_started` now carries the LIVE `wifi_gate` (for example `connected`), no longer `no_evidence`.
- Console tokens (bench only): `[OPENHVAC:DEVICE_BOOT]` (delivered), `[OPENHVAC:SWAP] state=refused` now fills `from`, `target`,
  `target_version`.
- Telemetry slices are unchanged apart from `system.verbose_debug`: `ota`, `history` and `static` stay as pull-on-demand views for diagnostics and the support report.

### 1b.7 Test rows for HA (replay against the contract; no board needed)
| # | Input | Expect |
|---|---|---|
| 1 | `device_boot` `kind=update` with `from_*`, `boot_id=A` | one logbook entry, `boot_id` stored |
| 2 | the same `device_boot` again (reconnect) | no second entry, live state refreshed |
| 3 | HA restarts, `device_boot` with the same `boot_id` | no entry, state rebuilt from the event, no `static` / `ota` / `history` request |
| 4 | board resets before delivery, new `device_boot` `kind=update`, same `from_sha` / `commit`, `boot_id=B` | one logbook entry in total (dedupe on `kind`+`from_sha`+`commit`), or two if HA chooses not to dedupe; never a crash |
| 5 | `device_boot` `kind=rollback` twice with different `boot_id`s (undelivered once) | one rollback notification; `ota_rollback` once |
| 6 | `device_boot` `kind=none` on every connect | no logbook entry |
| 7 | `device_boot` with `trial_active=true`, `trial_remaining_s=17` after an HA restart | countdown resumes locally, no `ota` poll |
| 8 | `device_boot` with `trial_active=true`, no `trial_remaining_s`, `wifi_gate=no_evidence` | "waiting for Wi-Fi" state, wait for `flash_stability_sealed` / `ota_rollback` |
| 9 | `trial_extended` then `flash_stability_sealed` | UI leaves the waiting state; `trial_extended` after a seal never arrives |
| 10 | `bus_status_changed` `status=synced previous=boot_grace` then `status=synced previous=synced hvac_online=false` (only the AC link changed) | verdict updated both times; second one has `previous == status` |
| 11 | `recipe_changed source=service persisted=false` | recipe shown as applied but "not saved"; no `bus` poll, the AC verdict comes from `bus_status_changed` |
| 12 | `recipe_changed source=brand_switch` | informational note ("saved recipe of the previous brand was discarded"), no recipe state change |
| 13 | `verbose_debug_changed enabled=true`, then `device_boot verbose_debug=false` after a reboot | poll rate follows the real state |
| 14 | an unknown `values` entry in any enumerated key | no exception (show raw) |
| 15 | `power_fault_cleared` without a prior `power_fault_triggered` in the session | cannot happen from 1b firmware; ignore harmlessly |
| 16 | `ota_rollback.rollback_count` 1, then 2 after a second rollback | counts rollbacks, not "managed failures" |

Board acceptance additions for HA with a 1b build: restart HA mid-trial (resync from `device_boot` alone); pull power while the board is
booting before HA is up and check the SAME `kind` arrives at the next boot; one `bus_status_changed` per verdict change; Hisense OTA with
a saved Mitsubishi recipe gives `device_boot kind=brand_switch` then, at the commit, `recipe_changed source=brand_switch`.

## WP-ID-1c landed (2026-11-29): identity strings and the authenticity stream

Firmware side of `device_authenticity_v2.md` is done (firmware worktree, uncommitted until the owner commits). Contract version stays **2** (these keys
were announced as part of v2); `contract/ha_contract.json` now lists them with `values`. The device does **no crypto and never verifies**: `identity_status`
`signed` only means "the 64-byte signature field is non-zero", never "genuine". Verifying is Home Assistant's job.

**New keys in `device_boot`** (8, so 33 keys minimum, 47 maximum): `board_name`, `board_rev`, `hw_sku_name` (the part number of the resolved board profile,
for example `OH-ESP32-R10`, `unknown` without one), `identity_status` (`signed` / `unsigned` / `unknown_revision`), `identity_source_name` (`eFuse (locked)`,
`Factory data`, `Unprovisioned`, `Unknown`), `id_source` (`1` eFuse, `2` factory_data, `3` unprovisioned; a string in the event), `key_id`, and `[id_block]`
(the 96-byte factory block as 192 lowercase hex chars; absent when the board has no valid factory block).

**New telemetry subpath `identity`** (`request_telemetry` with `subpath: "identity"`, about 394 bytes serialised): `board_name`, `board_rev`, `hw_sku_name`,
`identity_status`, `identity_source_name`, `mac` (`AA:BB:CC:DD:EE:FF`, the eFuse base MAC, exactly what is signed), `id_source` (a number here), `key_id`,
`[id_block]`. It carries the same values as the `device_boot` keys; use `device_boot` as the normal path and the subpath for a re-check. `static` is unchanged
(numeric `hw_sku`, `identity_source`, 8-byte `auth_sig` prefix for display only).

**What HA must verify.** Ed25519 (RFC 8032), 64-byte signature = `id_block` bytes 32..95, over the 53-byte message

    b"OHVC-DEV-ID-MAC" (15 ASCII bytes, no NUL) || block[0:32] || MAC[6]

where `block[0:32]` are the first 32 bytes of the decoded `id_block` (header + body, as stored, little-endian) and `MAC[6]` is the event/`identity` `mac`
decoded to 6 bytes in printed order (`88:F1:55:93:73:90` becomes `88 F1 55 93 73 90`). The public key is selected by `key_id` (`0` = LinkerLabs Production
Root Key v1; the key list is published in HA and the jig). Rules: no `id_block` or an all-zero signature means "not signed"; a signature that does not verify means
"not authentic"; an unknown `key_id` means "cannot verify". An unverified board keeps working (it is a label, not a lock). Display "Authentic LinkerLabs hardware" only
on a successful verification.

**Clone hint.** The signature binds the block to one MAC, but anyone who copies the whole block and spoofs the MAC in a modified firmware can pass the check
(accepted limit, see the authenticity doc). If two different devices in the fleet report the same `mac` (or the same `id_block` with different `mac` values), flag
both as "possible clone / duplicate identity" instead of trusting either.

**Test rows for HA (replay, no board needed)**
| # | Input | Expect |
|---|---|---|
| 1 | `device_boot` with a jig-signed `id_block` and its own `mac` | verification passes, "authentic" |
| 2 | the same `id_block` with another `mac` | verification fails ("not authentic", clone hint if both are seen) |
| 3 | `device_boot` without `id_block` (`id_source=1`, eFuse only) | "not signed", no exception |
| 4 | `id_block` whose signature bytes are all zero (`identity_status=unsigned`) | "not signed" (dev board) |
| 5 | `key_id` that HA has no public key for | "cannot verify", no exception |
| 6 | `request_telemetry identity` on a board with a block | 9 keys, same values as `device_boot` |
| 7 | an `identity_source_name` value HA does not know | show raw, no exception |

Bench boards still carry payload-only signatures until the jig does the full-chip reflash with the MAC-bound signature, so rows 1 and 2 need a freshly provisioned board.

### 1c additions requested by HA (firmware reply, 2026-11-29; contract_version stays 2)
1. **Resend `device_boot` on demand: new service `resend_device_boot`** (no variables; `esphome.<node>_resend_device_boot`, in `contract/ha_contract.json` `services`).
   It re-arms `device_boot` and sends it through the normal checked path: same `boot_id` as the connect before, payload rebuilt from live state. Idempotent and safe to
   repeat; it never changes any state. If no client is subscribed it stays pending and goes out when one subscribes. Chosen over "resend on `request_telemetry`": the device can only
   observe that an API client with an action subscription got the event, never whether HA's listener existed, so only HA knows it missed one. Suggested use: call it once when
   the listener is up and no `device_boot` was seen for that node (this replaces the 20 s fallback read); dedupe on (`mac`, `boot_id`) as before.
2. **`recipe_changed` carries `brand`** (unconditional, string): the RUNNING brand that reports the event. For `source=brand_switch` the discarded recipe belonged to the PREVIOUS brand;
   the board stores only a brand tag for it, not a name, so the old brand's name is `from_brand` of the same boot's `device_boot` (`kind=brand_switch`), which always arrives
   first. Logbook line suggestion: "saved <from_brand> recipe discarded after switching to <brand>".
3. **Wire types.** `contract/ha_contract.json` now has `events.wire_encoding` and `events.wire_types`: every event value travels as a STRING; per event, `wire_types` lists the keys
   that are `int` (decimal text) or `bool` (`"true"` / `"false"`); a key not listed is a plain string (including `id_block`, `brand`, `slot`, all `values`-enumerated names).
   `id_source` is an `int` in events (a number in telemetry JSON as well). A drift test checks that `wire_types` only names real keys.

## HA implemented 2026-11-29: contract v2 (WP-ID-1a + 1b), reply to the firmware session
Status: implemented and unit-tested on HA branch `contract-v2` (uncommitted); NOT yet run against a real board. Identity keys
(WP-ID-1c) are accepted when present and never required.
- **`device_boot`** (`core/node_boot.py`): handled on every connect. Mapped to the telemetry vocabulary (`slot` -> `running_slot`,
  `kind` -> `last_change`, `from_*` -> `changed_from_*`), types coerced (ESPHome may deliver `"true"`, `"17"`), state REPLACED.
  Dedupe: (`mac`, `boot_id`) persisted per node; the logbook entry + AC verdict additionally on (`kind`, `from_sha`, `commit`).
  Replaces the post-connect `static` fetch, the `history` re-poll and the 2 s `ota` poll. Test rows 1 to 16 are in
  `tests/test_device_boot.py`.
- **Removed handlers:** `firmware_changed`, `bus_connected` / `bus_disconnected` / `bus_link`, `recipe_cleared`, `profile_matched`.
  **Added:** `bus_status_changed`, `recipe_changed`, `verbose_debug_changed`, `trial_extended`, `ota_failed`, `ota_rejected`,
  `power_fault_triggered` / `power_fault_cleared`, `profile_mismatch` with `newest_known`.
- **Contract gate:** a `contract_version` other than 2 (from `device_boot`, or a `static` read) raises a Repairs issue and the
  rest of that event is not interpreted (no legacy support).
- **Remaining polling:** `ota` every 5 s only after `trial_extended`; slices on demand (diagnostics tab, support report); and ONE
  fallback read of `static` / `ota` / `history` when no `device_boot` arrived within 20 s of the connect (see below).
- **Unclear or wrong in the handoff (please check):**
  1. *Missed `device_boot`.* The board sends it as soon as ANY client with an action subscription received it. At HA start the ESPHome
     integration can connect (and fire the event on the HA bus) BEFORE LinkerLabs' listener exists; the event is then lost for us and
     the board will not repeat it for the same connection. HA therefore keeps a single 20 s fallback read of the boot slices. If the
     firmware can resend `device_boot` on request (a service) or on the next `request_telemetry`, HA could drop the fallback.
  2. *`rollback_count` and power cuts.* RESOLVED 2026-12-02 (HA): "same count = repeat" hid genuine rollbacks (OTA bench
     finding F2), and clearing the stored count on a `Power On` boot did not help when that boot never reached HA. HA no
     longer dedupes `ota_rollback` at all; the firmware sends it again only while undelivered. No contract change needed.
  3. *Value types.* The contract does not say whether event values reach HA as strings (ESPHome `fire_homeassistant_event` maps are
     string maps). HA coerces booleans and integers defensively; please state the wire types in `ha_contract.json`.
  4. *`trial_remaining_s` absent.* "Absent at 0 and during the extended probation" is ambiguous for the last second of a normal trial;
     HA treats `trial_active` without `trial_remaining_s` as the extended state (poll allowed) and corrects itself on the next event.
  5. *`device_boot.flash_status=rolled_back`* carries no `failed_ver` / reason; HA waits for the latched `ota_rollback` for those.
  6. `recipe_changed source=brand_switch` has no `brand` key, so the logbook line cannot name the old brand.

