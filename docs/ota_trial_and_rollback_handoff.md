# Handoff from the firmware repo: OTA trial awareness, seal and rollback reasons, Wi-Fi gate

> Section 9 was added 2026-11-28 with board-test findings (stale `ota` slice still reproduces, Track, AC verdict, `profile_mismatch`).

From firmware packages WP-OTA-1 and WP-OTA-1b. All additions are optional telemetry keys or new event types (no
`contract_version` bump). Treat every key as OPTIONAL and never fail when it is missing; older firmware does not send it.
The authoritative contract is `openhvac-firmware/contract/ha_contract.json` (telemetry slice `ota`, events). Unknown
reasons must fall back to the raw string.

## 1. How HA knows a trial is active
| Signal | Where | Meaning |
|---|---|---|
| `trial_active` (bool) | telemetry subpath `ota` (`request_telemetry subpath: "ota"`) | The running image is on OTA probation and not yet sealed VALID. Use this as the trial flag. |
| `flash_status == "verifying"` | same slice (existing) | Same condition; fallback for older firmware that lacks `trial_active` |
| `trial_remaining_s` | same slice (existing, only while > 0) | Countdown of the first 30 s. Absent while probation waits for Wi-Fi (up to 300 s): do not use it as the flag |
| `ota_trial_started` event | existing, latched | Trial start (`slot`, `version`, `probation_s`, `boot_count`) |
| `flash_stability_sealed` event | existing, latched | Trial end (sealed VALID); carries `reason` and, when known, `wifi_gate` |

Poll `ota` when `ota_trial_started` arrives, until `flash_stability_sealed` arrives or `trial_active` is false. A trial that
ends in a rollback ends with `ota_rollback` instead of the seal event.

## 2. Disable controls while a trial is active
- **Firmware update entity:** while `trial_active` is true report it as not installable (in-progress style state) with the
  text "The firmware is still being verified". The device seals the running image itself if an update starts during the
  trial (`reason: ota_started`), so updating is not dangerous, but waiting avoids a needless early seal and gives the new
  image a clean 30 s test.
- **Revert button** (`rollback_boot_slot`): disable it while `trial_active`. The device refuses anyway (section 3), so the UI
  rule is a courtesy; an older HA will just see the refusal event.

## 3. Events
All on `esphome.openhvac_event` with `mac` and `event`.

| Event | Keys | Delivery | HA behaviour |
|---|---|---|---|
| `slot_swap_refused` (new) | `reason`: `trial_active` or `inactive_slot_invalid` | immediate | Toast or persistent notification, not an error. `trial_active`: "Revert refused: the running firmware is still being verified, try again in a minute". `inactive_slot_invalid`: "The other firmware slot is not bootable". |
| `flash_stability_sealed` (extended) | `slot`, `uptime_s`, `reason`, `[wifi_gate]` | latched | See seal reasons below. |
| `ota_rollback` (reasons added) | `failed_slot`, `failed_ver`, `reverted_slot`, `reason`, `rollback_count` | latched, re-sent until delivered (section 6) | See rollback reasons below. |

### 3.1 Seal reasons (`flash_stability_sealed.reason`, also `seal_reason` in `ota`)
| Reason | Meaning | Suggested logbook text |
|---|---|---|
| `probation_passed` | normal: 30 s passed with Wi-Fi up | "New firmware {version} verified" |
| `ota_started` | an update began during the trial, so the running image was sealed first | no second "verified" message if one was already shown; otherwise as `probation_passed` |
| `router_absent` | sealed at the 300 s ceiling, the router was not visible | "Firmware verified without Wi-Fi: the router was not visible" |
| `credentials_changed` | sealed at the 300 s ceiling, router visible but the password seems wrong | "Firmware verified; the Wi-Fi password seems to have changed, update it via the setup hotspot" |
| `setup_ap_ok` | device has no Wi-Fi credentials and was updated via its setup hotspot; commits at about 30 s | as `probation_passed`, optionally with a "Set up Wi-Fi" hint |

### 3.2 Rollback reasons (`ota_rollback.reason`, also `fail_reason` in `ota`)
| Reason | Suggested text |
|---|---|
| `reset_during_trial` | "The new firmware was reset (power cut, crash or restart) before it was verified, so the device went back to the previous firmware." Not necessarily a firmware bug (no crash record existed). |
| `wifi_cannot_associate` | "The new firmware could not join your Wi-Fi although the network is in range, so it was rolled back." |
| `ota_component_failed`, `scheduler_starvation`, `dram_starvation`, `dram_fragmentation`, `stack_headroom_low` | "The new firmware failed its health check ({reason}) and was rolled back." |
| `panic_crash`, `interrupt_watchdog`, `task_watchdog`, `other_watchdog`, `supply_brownout`, `bootloop_detected` | unchanged |

`wifi_timeout` no longer exists (replaced by `wifi_cannot_associate` and the Wi-Fi gate verdicts). Qualification failures
used to be reported as watchdog reasons by mistake; they now have their own names. `fail_reason` in `ota` also still
takes `none`, `power_fault`, `brownout_reset`, `ota_rollback_triggered`.

## 4. Wi-Fi gate verdicts (telemetry `ota`, present on trial boots and afterwards)
| Key | Type | Meaning |
|---|---|---|
| `wifi_gate` | string | `connected`, `credentials_changed`, `router_absent`, `setup_ap_ok`, `wifi_cannot_associate`, `no_evidence` |
| `wifi_aps` | int | APs listed by ESPHome's latest scan |
| `wifi_own_ssid` | bool | the configured SSID was in that scan |
| `wifi_last_reason` | int | last Wi-Fi disconnect reason (ESP-IDF `wifi_err_reason_t`; 202, 15, 204 mean wrong password) |
| `seal_reason` | string | see 3.1; present once sealed on a trial boot |

User-facing text per verdict:
| `wifi_gate` | Logbook / diagnostics text |
|---|---|
| `connected` | "Wi-Fi connected" (no message needed) |
| `credentials_changed` | "The Wi-Fi password seems to have changed. Update it via the setup hotspot." |
| `router_absent` | "The router was not visible. Check that it is powered and in range." |
| `setup_ap_ok` | "Updated through the setup hotspot; no Wi-Fi is configured yet. Set up Wi-Fi to bring the device online." |
| `wifi_cannot_associate` | "The device sees your network but cannot join it." (usually followed by a rollback) |
| `no_evidence` | "Verifying firmware, waiting for Wi-Fi (no networks seen)" |

While `trial_active` and `wifi_gate == "no_evidence"` for a long time, the device is waiting on the trial (no APs seen, or no
credentials and the hotspot is down); a reset during that wait rolls the image back.

## 5. Requested HA changes
1. Read `trial_active` (fallback `flash_status == "verifying"`) and gate the update entity and revert button (section 2).
2. Logbook entries for `flash_stability_sealed` (3.1), `ota_rollback` (3.2), `slot_swap_refused`.
3. Optional diagnostics sensor or attribute for `wifi_gate` (section 4).

## 6. `ota_rollback` delivery change
Before, the firmware cleared its persistent rollback alert as soon as it detected the rollback, so a reboot before HA
connected lost the event. Now the alert is cleared only after the event was delivered to the API client.
- The event can be re-sent on each connection until delivered, never again after a successful delivery. Dedupe on
  `(mac, rollback_count)` as usual.
- After a power loss (RTC RAM lost) an undelivered event is still dropped. Use `rollback_pending` / `rollback_cnt` in `ota`
  and `firmware_changed kind=rollback` (`history`) as the durable record.

## 7. HA test matrix
| # | Scenario | Expected |
|---|---|---|
| 1 | `trial_active` true then false across an OTA | update entity and revert button disabled, then enabled |
| 2 | Revert pressed during a trial (UI rule bypassed) | `slot_swap_refused reason=trial_active` toast |
| 3 | `slot_swap_refused reason=inactive_slot_invalid` | "other slot not bootable" message |
| 4 | `ota_rollback` with each reason in 3.2, and an unknown one | text rendered; unknown shows the raw string |
| 5 | `flash_stability_sealed reason=ota_started` | no duplicate "new firmware verified" message |
| 6 | `reason=router_absent` / `credentials_changed` | advisory text from 3.1 |
| 7 | Update via setup hotspot, no credentials | `flash_stability_sealed reason=setup_ap_ok wifi_gate=setup_ap_ok`, rendered like `probation_passed` |
| 8 | Same `ota_rollback` received twice (same `rollback_count`) | one logbook entry |
| 9 | Older firmware without `trial_active` / `wifi_gate` | no errors, fallback to `flash_status`, new UI hidden |
| 10 | OTA reboot without presence drop | partition label and `trial_active` update within 5 s |

## 8. Bug found on the board (2026-11-28): stale `ota` slice after an OTA reboot
**Symptom:** the device ran `ota_1` (boot banner, scorecard), but the HA support report showed `Running partition: ota_0`
and raw telemetry `running_slot: "ota_0"`, `trial_active: false`, no `seal_reason`, i.e. the `ota` slice of the PREVIOUS boot.
`uptime_s` and `boot_count` were fresh (the live/system slices refresh). The firmware is correct: `running_slot` is read live
from `esp_ota_get_running_partition()`.

**Root cause (HA):**
1. The `ota` subpath is only fetched in `async_hydrate_telemetry()` (`custom_components/linkerlabs/core/node.py`, lines 598-612),
   which runs at entry setup (line 514) and on a presence transition to online (`_on_presence_transition`, lines 580-585).
   An OTA reboot is quick, so presence never goes offline and nothing re-hydrates.
2. `_on_trial_started` (`core/node_events.py`, lines 147-167) sets `node.active_slot` from the event, pops only
   `STALE_BUILD_KEYS` (`commit`, `build_time`, ...; not `running_slot`, `flash_status`, `trial_active`, `seal_reason`,
   `wifi_gate*`), calls `invalidate_slice()` (clears cache timestamps only) and re-fetches only the static baseline.
   The trial watcher `async_watch_trial_qualification` (`core/node_ota.py`, line 567) does not request the `ota` slice either.
3. The frontend prefers the stale telemetry over the event-confirmed slot: `frontend/src/features/devices/diagnostics/supportReport.ts:55`
   (`t.running_slot ?? node.active_slot`) and `diagnosticsModel.ts:241` (`str(t.running_slot) ?? str(node.active_slot)`;
   note `str()` is never nullish, so the fallback there is dead code).

**Impact:** besides the wrong partition label, the new trial fields (`trial_active`, `trial_remaining_s`, `seal_reason`,
`wifi_gate`, ...) are never refreshed during a trial, so "disable the update entity and revert button while `trial_active`"
(section 2) would act on stale data.

**Required HA changes:**
- Force-fetch the `ota` slice (plus static) on `ota_trial_started`, `flash_stability_sealed`, `ota_rollback`,
  `slot_swap_refused`, and whenever a reboot is detected (`is_reboot_detected` in `core/telemetry_pipeline.py`, line 137;
  uptime went backwards or `boot_count` increased).
- While `trial_active` is true, poll the `ota` slice periodically (every 2-5 s; the 0.5 s TTL in `get_slice_ttl`,
  `core/telemetry_pipeline.py` line 114, exists but nothing polls it) until sealed or rolled back.
- Pop the OTA keys (`running_slot`, `flash_status`, `trial_active`, `trial_remaining_s`, `seal_reason`, `wifi_gate`,
  `wifi_aps`, `wifi_own_ssid`, `wifi_last_reason`, `fail_reason`, `failed_slot`, `failed_ver`) on trial start and on reboot
  so stale values are never shown.
- Use a single source for the partition label: event-confirmed `node.active_slot` once an event arrived this boot, else
  fresh telemetry.

## 9. Board test 2026-11-28 (firmware WP-OTA-2/2b, Hisense brand switch, revert)
Evidence: HA support reports from the board, MAC 88:f1:55:93:63:a8.

### 9.1 Section 8 still reproduces, also after a successful seal
| Case | Device | Support report (HA) |
|---|---|---|
| Hisense OTA (brand switch, Mitsubishi ota_1 -> Hisense ota_0) | committed at uptime 30 s, delivered `flash_stability_sealed` | report at uptime 51 s: `trial_active: true`, `flash_status: "verifying"`, `trial_remaining_s: 25`, yet `seal_reason: "probation_passed"` |
| Revert (Hisense ota_0 -> Mitsubishi ota_1 via `rollback_boot_slot`) | same | report at uptime 92 s: `trial_active: true`, `flash_status: "verifying"`, `trial_remaining_s: 25` |

`trial_remaining_s: 25` was fetched at about 5 s of uptime and never refreshed. `running_slot` was right both times only
because the reboot caused a re-fetch. Consequence: the section 2 rule (disable the update entity and revert button while
`trial_active`) would stay disabled after the trial ended. **The section 8 fix is now a must-have before testers.**

New test-matrix rows (continue section 7):
| # | Scenario | Expected |
|---|---|---|
| 11 | After `flash_stability_sealed` on an OTA | `ota` slice shows `trial_active: false`, `flash_status: "verified"`, no `trial_remaining_s`, within 5 s; update entity and revert button enabled |
| 12 | Same after a revert (`rollback_boot_slot`) trial | same as 11 |

### 9.2 "Track" is wrong after a revert to a local build
After reverting to a LOCAL Mitsubishi build (`official_build: false`, commit `f54435f-dirty`) HA showed `Track: Early access`,
apparently carried over from the official Hisense image (`official_build: true`, early-access channel). Before the brand
switch the same build showed `Track: Stable`.
- Where HA computes it: `node_serializer.py:199` sends `track = node.effective_release_channel`; `node.py:257-262` resolves
  it from the per-device override or the entry option (`resolve_effective_channel`, `node_health.py:168`); the label is
  rendered at `frontend/src/features/devices/diagnostics/supportReport.ts:52`. So today it is a user setting (what the device
  FOLLOWS for updates), not a property of the running image. It is probably switched to early access by the Hisense flow and
  never switched back (HA to confirm).
- Required: show the track of the RUNNING image, derived from fresh `official_build`, commit, brand and version (see
  `frontend/src/features/devices/buildInfo.ts:22-29`), and re-derive it on reboot and on `firmware_changed`. A local or
  unofficial build shows a local/unofficial label, never a channel name. Keep the followed channel as a separate field.

### 9.3 "AC answering after last install" shows "-" after a revert
After the Hisense OTA it showed `ok`; after the revert to Mitsubishi it showed `-` although `bus_status: synced` and
`hvac_online: true`. Cause: `ac_response` is set only in the install flow (`core/node_ota.py:509-510`, via
`_async_await_ac_response`, and in `node_recipe.py:252`), and reset at `node_ota.py:425`. A revert goes through
`rollback_boot_slot`, never through that flow. Required: run the same AC-verdict check for any `firmware_changed` with kind
`revert`, `rollback` or `brand_switch`, as for an install.

### 9.4 `profile_mismatch` key meaning (correction to the HA event-request doc)
Firmware (`openhvac-firmware/components/openhvac_core/openhvac_core.cpp`, about line 369): the event fires ONLY when the
board reports an UNKNOWN (newer) revision.
| Key | Meaning |
|---|---|
| `expected` | newest board revision this firmware has a profile for |
| `detected` | the board's own revision |

The board then runs on the newest known profile. It is informational, not an error. Suggested Repairs text:
"Board revision {detected} is newer than this firmware knows; running with the rev {expected} profile. Update the firmware
when available." The firmware may rename `expected` to `newest_known` in the next identity/events package (not decided);
do not hard-code more than needed (accept both). Current HA handler `core/node_events.py:333-342` reads neither key (it only
passes `profile`/brand as `flashed_profile`), so the placeholders need changing.

### 9.5 Firmware-side findings, information only (no HA action)
- Hisense bus frames longer than 32 B were split in the diag sniffer (fixed in firmware WP-OTA-2c).
- The slot-swap console banner showed the ESPHome version instead of the OpenHVAC version (fixed in WP-OTA-2c). If
  `ota_slot_swap_initiated.target_version` changes meaning, the contract will say so.
- `Hardware SKU: -` because HA cannot decode numeric `hw_sku: 1`. Already planned: `hw_sku_name` string from firmware
  (HA Phase C in `docs/CHECKPOINT.md`).
