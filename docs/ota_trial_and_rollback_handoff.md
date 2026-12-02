# Handoff from the firmware repo: OTA trial awareness, seal and rollback reasons, Wi-Fi gate

> Section 9 was added 2026-11-28 with board-test findings (stale `ota` slice still reproduces, Track, AC verdict, `profile_mismatch`).

From firmware packages WP-OTA-1 and WP-OTA-1b. All additions are optional telemetry keys or new event types (no
`contract_version` bump). Treat every key as OPTIONAL and never fail when it is missing; older firmware does not send it.
The authoritative contract is `openhvac-firmware/contract/ha_contract.json` (telemetry slice `ota`, events). Unknown
reasons must fall back to the raw string.

> **STATUS 2026-11-29 (HA, contract v2 implemented on branch `contract-v2`, uncommitted).** Sections 8 to 10 are mostly
> moot now: HA is push-first. The stale `ota` slice (8, 9.1, 10.1) is fixed at the root: the trial state is REPLACED from
> `device_boot` (and from a complete `ota` / `history` slice, which now drops conditional keys it leaves out, so no stale
> `trial_remaining_s` / `changed_from_*`); there is a single source for the slot (`device_boot.slot`, then events). The
> INTERIM polling is gone: no 2 s `ota` poll during a trial (the countdown is local, from `probation_s` /
> `trial_remaining_s`), no 1 s `history` re-poll (`prev_status` is never `pending`; the value was removed from HA's enum),
> no post-connect `static` / `history` fetch. The `ota` slice is read every 5 s ONLY after `trial_extended`. 9.2 (track),
> 10.3 (Wi-Fi evidence rows) and 10.4 (presence) are unchanged by this work. 9.3: the AC verdict now runs from
> `device_boot.kind` in (`revert`, `rollback`, `brand_switch`). 9.4: `profile_mismatch` now uses `newest_known`.
> 10.5b: `slot_swap_refused image_verify_failed` ends the attempt with its own failure code (`image_verify_failed`) and marks
> the other slot invalid locally. See `docs/identity_and_events_handoff.md` ("HA implemented") and `docs/CHECKPOINT.md`.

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
- The event can be re-sent on each connection until delivered, never again after a successful delivery. HA therefore
  does not dedupe it: every `ota_rollback` raises the alert and writes a logbook entry. (A dedupe on `rollback_count` hid
  genuine rollbacks: the count restarts after a power cut and the other four keys can repeat exactly. A reset in the
  instant between delivery and the firmware's acknowledgement shows one rollback twice, which is accepted.)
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
| 8 | A dismissed alert, then a new boot's `ota_rollback` with an identical payload (same `rollback_count`) | the alert is raised again, with a second logbook entry |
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

## 10. Board test 2026-11-28 evening (firmware WP-OTA-2c + event-drop race fix, Mitsubishi alpha.6 `36135aa-dirty`)
Evidence: two HA support reports and the activity log, MAC 88:f1:55:93:63:a8. Scenarios run: OTA onto the new firmware, OTA from
it (identical image), `rollback_boot_slot` (revert, identical image), power cut at 53 % of an OTA transfer.

**What is now correct on the HA side (keep):** after the seal the report shows `trial_active: false`, `flash_status: "verified"`,
`seal_reason: "probation_passed"` (section 9.1 is largely fixed); all trial, change and seal events arrived once each;
`ota_slot_swap_initiated` arrived; the failed-transfer message ("stopped at 53 %, switch power off and on") is good.

### 10.1 MUST: a slice replaces, it does not merge (omitted key = absent)
The firmware omits keys that have no meaning right now, so HA must not keep the last value of an omitted key.
| Slice | Key | Firmware rule | Seen |
|---|---|---|---|
| `ota` | `trial_remaining_s` | emitted only while a trial is running (`telemetry_dispatcher.h:187`) | support report 1 (uptime 66 s): `1`; report 2 (uptime 38 s): `2`, both long after the seal at 30 s |
| `history` | `changed_from_brand/version/commit/sha` | emitted only when the boot has a change to report | report 2: `last_change: "none"` but `changed_from_commit: "f54435f-dirty"`, `changed_from_sha: "31c83aa3b8214f9a"` from an OLDER boot |
Required: when a full slice for a subpath arrives, REPLACE the stored slice for that subpath; keys that are not in it disappear.
Do not special-case these two keys (more can become conditional); `TRIAL_OTA_KEYS` / `STALE_BUILD_KEYS` in
`core/telemetry_pipeline.py` then only matter for the window before the first fresh slice arrives. Applies to every subpath
(`static`, `live`, `ota`, `history`, `power`, `bus`, `system`). Acceptance: after a seal `trial_remaining_s` is absent within
one refresh; after a reboot with `last_change: none` no `changed_from_*` is shown; the support report matches the raw slice.

> **INTERIM (REMOVED 2026-11-29, see the status note at the top).** Sections 10.2 and the countdown polling were stopgaps. The target is push-first (no polling on the normal OTA
> path): see `identity_and_events_handoff.md`, addendum 2026-11-28 evening, and firmware spec `identity_and_events_wp_id1.md`
> section 12. Do the cheap re-poll below, but do not build more polling machinery.

### 10.2 "Previous firmware" shows `Checking…` for about 40 s
Observed: boot at 19:20:27, `history` re-polled with `keys=4` (pending) at 19:20:41, 19:20:53, first complete slice
(`keys=10`) at 19:21:08. Cause 1 is firmware (the other-slot inspection ran 30 s after Wi-Fi): changed in the firmware build that
follows this handoff to **about 3 s after Wi-Fi**, so the first request may already be complete. Cause 2 is HA: the re-poll while
`prev_status == "pending"` is too slow (about 12 s apart; the board was ready about 8 s before HA asked).
Required: while `prev_status == "pending"` re-request `history` every 1 s, up to 30 attempts, then every 10 s; stop the moment it
is not pending. Re-request once also after `firmware_changed` and after `ota_slot_swap_initiated`. The revert row text stays
"Checking…" (`previousFirmware.ts`) only while pending. Acceptance: with the new firmware the row is final within about 6 s of
the device coming online.

### 10.3 Wi-Fi gate evidence is shown while connected
Support report: `Networks seen: 0`, `Your network visible: No` while `Wi-Fi: Excellent (-50 dBm)` and `wifi_gate: "connected"`
(`wifi_aps: 0`, `wifi_own_ssid: false`, `wifi_last_reason: 0`). These are the radio-scan evidence for the 300 s Wi-Fi gate and
mean nothing once connected. Required: show them only while `wifi_gate` is not `connected` (or not at all outside a trial); in
the support report print "n/a (connected)".

### 10.4 Presence (investigate; no firmware dependency)
- Every reboot logs `presence offline ×2` and `presence online ×2` (19:17:31 and 19:17:35/36, 19:20:26 to 28, 19:22:03/04).
  Expect one pair per reboot. Find the second source (API connect/disconnect plus a ping or the OTA flow?) and de-duplicate.
- After the power cut during the transfer the OTA failed at 19:25:42 (`failed process=ota code=timeout stage=transfer`), but
  `presence offline` was logged only at 19:26:03, one second before the device came back (19:26:04). With a power loss the
  offline state is detected late. Decide if that is acceptable (API keepalive) or if a failed OTA should trigger an immediate
  reachability probe.
- `telemetry slice_timeout name=live probe=false` appears right after each reboot (HA asks before the board is ready). Benign;
  consider not requesting `live` until presence is online plus about 2 s, to keep the activity log clean.

### 10.5 After a failed OTA transfer
Verify on the board (owner) and in tests: the install state returns to `idle` once the device is back (the log shows
`state=failed` at 19:25:42 and no later `idle`), the update entity is available again, and the failure is dismissible. The
power cut leaves the OTHER slot half written: the firmware inspects headers only, so `prev_status` may still read `bootable`
and "Ready to revert" may show for an image that cannot boot. The firmware protects the swap (the full image check happens inside
`esp_ota_set_boot_partition`, and a failure cancels the swap, see `system_lifecycle_and_ota.md` 3.3). HA must show the
refusal when it arrives: `slot_swap_refused` with `trial_active` or `inactive_slot_invalid`, and a swap that did not start must not
leave HA waiting for a reboot. Confirm `firmwareReasons.ts` and `node_firmware_events.py` cover both reasons with text.

### 10.5b MUST: a revert that fails after `ota_slot_swap_initiated` leaves HA stuck (board test E1, 19:39 to 19:40)
Scenario: the other slot was half written by an interrupted OTA; the user pressed "revert". Board console: swap banner, then
`Checksum failed`, `esp_ota_set_boot_partition failed (full image verification): ESP_ERR_OTA_VALIDATE_FAILED`, a 323 ms loop stall,
and the board STAYED ON ITS SLOT, online, with `live` telemetry continuing. That is the correct safe behaviour. HA activity:
`19:39:28 ota_slot_swap_initiated`, nothing else from the board, then `19:40:14 failure process=action code=board_unreachable
stage=rebooting`. Two HA problems:
1. HA kept polling for a reboot that never came and ended with `board_unreachable`, although the board never went offline.
   Required: while waiting for a reboot after `ota_slot_swap_initiated`, (a) treat `slot_swap_refused` (any reason) as the end
   of the attempt and show its reason, and (b) if the board never goes offline and `live` telemetry keeps arriving, give up after
   about 15 s with "the adapter did not switch" (not `board_unreachable`). Never leave the poll running on an online board.
2. Texts: add `image_verify_failed` ("The previous firmware on the adapter is damaged (an earlier update was interrupted) and
   cannot be started.") next to `trial_active` and `inactive_slot_invalid` in `firmwareReasons.ts` / `node_firmware_events.py`.
Firmware change that goes with this (in the build after this handoff): a failed full verify now sends
`slot_swap_refused {reason: "image_verify_failed"}` right after the initiated event, and the other slot is then reported
`prev_status: "invalid"` (so `can_revert` turns false and the row reads "Not a valid image"). Re-fetch `history` after a
`slot_swap_refused` so the row updates. Tests: matrix rows 19 and 20 below.

### 10.6 Firmware-side facts for your tests (information only)
- A revert or OTA between IDENTICAL images reports `last_change: none` and no `firmware_changed` (stored SHA equals running SHA).
  Test `kind=revert` / `rollback` / `brand_switch` with two DIFFERENT builds. `ota_slot_swap_initiated` and `ota_trial_started`
  are still sent.
- The board ignores the HA buttons' state: it refuses on its own (`slot_swap_refused`), so keeping the buttons disabled during
  a trial is a UX layer, not the only protection.
- Latched events (`ota_trial_started`, `firmware_changed`, `flash_stability_sealed`, `ota_rollback`, ...) are now held until a
  client that SUBSCRIBED to actions receives them (retry every 500 ms), so they can arrive a few seconds after the connection;
  do not treat a short delay as loss.
- `Hardware SKU: -` stays until the firmware sends `hw_sku_name` / `identity_source_name` (WP-ID-1, firmware side).

### 10.7 HA test matrix (continue section 7)
| # | Scenario | Expected |
|---|---|---|
| 13 | Seal after an OTA | no `trial_remaining_s` in the node state or support report within one refresh |
| 14 | Reboot after a change, then a plain reboot | after the plain reboot `last_change` is none and no `changed_from_*` shown |
| 15 | Fresh boot with the new firmware | "Previous firmware" final within about 6 s; revert enabled once `can_revert` |
| 16 | Connected node | no "Networks seen / Your network visible" rows |
| 17 | One reboot | exactly one offline and one online presence entry |
| 18 | OTA power cut mid transfer, device returns | state back to `idle`, update available, no trial shown |
| 19 | Revert to a half-written other slot | within a few seconds: refusal text for `image_verify_failed`, no waiting spinner, no `board_unreachable` |
| 20 | Same, afterwards | `prev_status: invalid`, "Not a valid image", revert disabled, no retry loop |

## 11. Findings the OTA bench is expected to surface (moved from the old bench plan, 2026-11-28)
Only items not already in sections 8 to 10. The bench cases and what HA must show per case live in firmware
`docs/indepth/ota_bench_cases.md`; the bench itself needs no HA change (`ota_bench_ha_integration_plan.md`).

### 11.1 Activity trail completeness (case B8 depends on it)
`integration_started` (once per HA start) and `board_subscribed` (each time the integration subscribes to a board's actions)
are not recorded today (no such events in `custom_components`), so an HA restart is invisible in the trail. Add both, with typed
scalar fields only. The trail should also carry, once each: every handled `openhvac_event` with its key scalars (`slot`, `reason`,
`kind`, `version`), every action sent to the board with its outcome, and each `health` change. Check against the code which of
these already exist before adding. Acceptance: a bench run with an HA restart shows the restart in the trail, in order with the events.

### 11.2 HA restart inside a trial (B8) and out-of-order latched events
After a restart HA must take the board's state from telemetry and subscribe promptly: `trial_active` is not `false` just because the
process restarted, and a stale `verifying` does not survive after the board sealed. Latched events (`ota_trial_started`,
`firmware_changed`, `flash_stability_sealed`, `ota_rollback`) can arrive seconds after the subscription (the board retries every
500 ms, see 10.6) in any order; a late `ota_trial_started` after the `flash_stability_sealed` of the same boot must not re-open the
trial. Acceptance: tests with the mock event bus for "restart during trial, board seals meanwhile" and "events arrive sealed-first".

### 11.3 Log readability
A debug-level log of one OTA should read in under about 100 lines. `custom_components.linkerlabs.activity` (one line per record:
`<label> <source> <event> k=v ...`) exists for that reason; check that `custom_components.linkerlabs: debug` does not dump full
telemetry JSON per poll. Document the loggers and the line format next to the activity code.
