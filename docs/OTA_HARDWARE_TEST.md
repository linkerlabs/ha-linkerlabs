# OTA / event hardware test checklist

Purpose: verify on a real board what the unit tests cannot (timing, the real HA runtime, real firmware events) after the
2026-11-27 refactors. The last commit that was tested on hardware is `0347854`. Everything after it is new:
`node.py` split (`node_events`, `node_identity`, `node_trial`), live/effective telemetry, the `node_ota.py` phases refactor,
ruff import fixes, entity `translation_key` + `icons.json`, coordinator slimming, and the terminal-in-detail-tab change.

## 0. Gates (do these first; stop if one fails)
1. **Commit** the working tree so a regression can be bisected against `0347854`.
2. **hassfest** (Docker, see AGENTS.md 4.1) passes: manifest, `strings.json`, `icons.json`, services.
3. **Boot real HA** (rig or `ha-dev`), restart it with the new code, then read the log:
   no `ImportError` / `Traceback` from `custom_components.linkerlabs`; the integration loads; the three sensors
   (Active Partition, Active Engine, HVAC Bus Status) and two buttons (Restart Controller, Check Firmware Updates) exist
   with those names; the panel opens; the device card shows the right brand/version/slot.
4. **Back up** the rig's `.storage/linkerlabs*` so you can return to a known state.

## 1. Observation setup
- Logger: `custom_components.linkerlabs: debug` (silent `except` blocks now log at debug); keep `default: warning` so
  `aioesphomeapi` stays quiet. The clean per-step trail is `custom_components.linkerlabs.activity` and, in the panel,
  Diagnostics -> "Show activity log".
- Developer tools -> Events -> listen to `esphome.openhvac_event` (the raw board events).
- Optional: DiagStream TCP 8888 (terminal tab) or `scripts/monitor.py` for the board side.
- Keep the panel open on the device (focus keeps telemetry at 1 s).

## 2. Matrix (cheapest to riskiest)
Expected OTA state sequence on a good flash:
`idle -> downloading -> verifying -> flashing -> rebooting -> verifying_slot -> awaiting_ac -> completed -> (5 s) idle`

| # | Scenario | Do | Expect |
|---|---|---|---|
| 1 | Same-brand update, trial seals | Update to a newer release | State sequence above; trial countdown visible in `verifying_slot`; `flash_status` verifying -> verified; `ac_response` ok; version/slot updated on the card; no leftover "rolled back" alert |
| 2 | Rollback | Flash the deliberately broken image | `verifying_slot` -> `failed` with "Update rolled back: <reason>. Reverted to safe partition"; health `rolled_back`; rollback alert + Repairs issue; `flash_status` rolled_back, `fail_reason` set; old slot/version restored |
| 3 | After a rollback, start a new update | Update again | Watch for a stale "rolled back" / failure reason shown during the new flash (known: trial status is not cleared at flash start); it must clear once the new trial starts |
| 4 | Manual upload | Upload a valid image in the panel | Same states as #1; staged binary removed afterwards; foreign/invalid image rejected with a clear message |
| 5 | Brand switch | Change AC brand | Logbook "AC brand changed from X to Y"; "Saved connection recipe ... was reset" entry about 30 s after the reboot (firmware-side, only if a recipe was saved); brand persisted; device name canonicalised; AC verdict shown |
| 6 | Cancel mid-flash | Cancel during `flashing` | `failed` "Flashing cancelled by user"; board still boots its old image; a new update can start |
| 7 | Duplicate trigger | Start an update while one runs | Second request ignored (warning in log), first unaffected |
| 8 | Offline target | Power the board off, try to update | Clear "offline / unreachable" error in the panel; no FAILED state left behind |
| 9 | HA restart mid-trial | Restart HA while `verifying_slot` | No stuck "verifying": the board's `device_boot` (sent on the reconnect) restates `trial_active` / `trial_remaining_s`, the countdown resumes locally, NO `ota` / `history` / `static` request in the activity log; rollback alert restored if one was active |
| 10 | AC silent after flash | Unplug the HVAC cable before step `awaiting_ac` | Update still ends `completed` with "- AC not responding", `ac_response` none, health `no_ac_response`; replugging recovers to `ok` |
| 11 | Bus events while idle | Unplug / replug the HVAC cable | One `bus_status_changed` per verdict change: health flips immediately (no poll wait) and a Repairs issue (`cable_disconnected`), cleared when `synced`; no `bus` poll; raw telemetry on the Diagnostics tab still shows only what the board reported |
| 12 | Safe recovery (if you can trigger it) | Force repeated crashes | Health `safe_recovery` with unstable boots/reset reason; cleared event restores `ok`; nothing stuck after an HA restart |
| 14 | Trial gating | During the 30 s trial open the detail view | "Go back", "Change AC brand", "Restart", "Install from a file" are disabled with "The firmware is still being verified"; health `verifying`; `Trial run` counts down (Diagnostics, Show all); within about 5 s of the seal everything is enabled again and `flash_status` reads verified with no leftover countdown (also after a revert) |
| 15 | Stale slice after reboot | OTA, then read the support report at 40-60 s uptime | `Running partition` is the new slot; no `trial_active: true` after the seal; `Verified by` filled |
| 16 | Revert during a trial (A3, see 2b) | Call `rollback_boot_slot` from Developer tools -> Actions, bypassing the UI | `slot_swap_refused`: logbook "Revert refused: ..."; the panel shows the "still being verified" failure, not a timeout |
| 17 | Revert, then AC verdict | Revert Hisense -> Mitsubishi | Logbook "Reverted from ..."; `AC answering` shows a fresh verdict (not "—" and not the previous install's); version line says Local build / Community for a dev image, never a channel |
| 18 | Dismissed rollback, then another | Roll back, dismiss the alert, reboot HA; then cause a second rollback (also after a power cycle, so `rollback_count` repeats) | After the HA reboot: no new logbook entry and no resurrected alert. The second rollback raises the alert and one logbook entry |
| 20 | Add from a clean HA | Fresh `.storage`, boards on, no integration set up | One "LinkerLabs Companion" card appears (not one per board); after adding it the sidebar item exists with no device; the boards show as "New OpenHVAC adapter found" |
| 21 | One-click add | Press "Set up adapter" on a board whose ESPHome is not set up | ESPHome is set up and LinkerLabs added with no card in Settings; an encrypted board ends in "Home Assistant needs something from you" with a link, never a prompt for the key |
| 22 | Ready board | Pick an Area, then press "Add adapter" on a board already in ESPHome | The card disappears and the device appears in that area (Settings -> Devices); a second press is not needed; an earlier "Ignore" does not block it; with "No area" the device has none |
| 23 | Waiting notice | With a board announced but not added, open Settings | Repairs shows "OpenHVAC adapters ready to add" (count) with a link into the panel; it disappears within about 30 s of adding the last one |
| 19 | Wi-Fi verdicts | Update with the router off / wrong password (if you can) | Logbook text per seal reason (`router_absent`, `credentials_changed`); `Wi-Fi check` row in Diagnostics |
| 13 | Terminal | Card terminal button | Opens the detail view on the Terminal tab (dialog layout and single-column inline); long frames scroll sideways on a phone; closing the tab disconnects the stream |

## 2b. Firmware tests with HA out of the loop (A3, A5)
These test the board's own refusals, so HA must not interfere. HA's UI cannot do them: while the first install is in
`verifying_slot`, `NodeOtaManager._busy()` (`ota_in_progress` also covers `verifying_slot`) and `_flash_lock` (held through
the trial wait and the AC check) silently drop a second install; only a warning reaches the HA log, nothing reaches the
activity trail. So talk to the board directly.

**Get a trial first.** Flash any image (panel or `push_ota.py`). On the board's serial log, `Dispatched pending OTA trial
started event` starts the 30 s window; `VERDICT ... COMMITTED` ends it.

**A3: revert during a trial (matrix 16).** Developer tools -> Actions, YAML mode, no data:
```yaml
action: esphome.<device name>_rollback_boot_slot
```
Perform it inside the window. Expect no reboot and `slot_swap_refused {reason: "trial_active"}`; HA shows the refusal text
("the running firmware is still being verified"), no waiting spinner, no `board_unreachable`.

**A5: OTA during a trial.** Push a second image the moment the trial starts (about 5-8 s transfer):
```
python scripts/push_ota.py <board ip> <path>\openhvac-<brand>-...ota.bin [--port 3232] [--key-env NAME | --plain]
```
A keyed board takes only an encrypted push: put its ESPHome API key in `OPENHVAC_OTA_NOISE_PSK` (needs `aioesphomeapi`).
`push_ota.py` uses the integration's own `OpenHVACOTAClient` without importing Home Assistant (no HA install needed), prints
progress every 10 %, and exits non-zero with the typed failure code and stage. Expect `flash_stability_sealed reason=ota_started`,
then a normal OTA, reboot, new trial and seal at 30 s. HA's activity trail shows only the board's events (no `ota flashing`
states): HA did not drive the install.

Use a DIFFERENT build for the second image (for example another brand). Identical images report `last_change: none` and no
`firmware_changed`, so nothing can be told apart.

**Panel guards for UI-driven tests.** `python scripts/deploy.py --test-bypass` builds, verifies and deploys a bundle with the
panel's own guards off (trial hold, "other slot not bootable", busy states); only being offline disables the controls, and
the Go back row reads "Test build: panel guards are off". It does NOT lift the backend `_busy()` / `_flash_lock`, so it cannot
start a second install during a trial. A plain `deploy.py` verifies the normal bundle. Never ship a bypass bundle.

## 3. Pass criteria
- No Traceback in the HA log for the whole run; no entity stays `unavailable` while the board is online.
- Every state sequence matches the table; the panel never shows two contradictory states (for example `completed` and
  "updating").
- Health returns to `ok` after each scenario without an HA restart.

## 4. If something fails, capture
HA log (debug) around the failure, the raw `esphome.openhvac_event` list, the node payload
(`linkerlabs/fleet/get_devices` result in the browser console), and the rig's `.storage/linkerlabs*`. Compare with
`git diff 0347854 -- custom_components/linkerlabs/core/` to see which module changed.

## 5. Known and out of scope for this run
Contract v2 (HA side, 2026-11-29): `device_boot`, `bus_status_changed`, `recipe_changed`, `verbose_debug_changed`,
`trial_extended`, `ota_failed`, `ota_rejected`, `power_fault_*` are handled and unit-tested (`tests/test_device_boot.py`); the
board acceptance list is in `docs/identity_and_events_handoff.md` (section 7 and the 1b addendum). Not yet run on a real board.
