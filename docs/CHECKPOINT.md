# Checkpoint: cleanup and firmware-contract work (2026-11-27)

Written so a fresh session can continue without the conversation. Release target for the HA integration: January 2027.
The product is **not deployed**: no fallbacks, no legacy/compat code, no support for older firmware (see
`AGENTS.md` and memory `no-legacy-fallbacks`). Never `git commit` / `git push` (the user does that).

## Update 2026-11-29: event contract v2 implemented (branch `contract-v2`, uncommitted, no board test yet)

Firmware WP-ID-1a + 1b (commit `f0f5068`, `contract_version` 2) is implemented on the HA side. Details and the open questions for the firmware
session: `docs/identity_and_events_handoff.md` ("HA implemented"). Phase A items 1 to 3 and Phase C (except the identity names) are DONE by it.
- `core/node_boot.py` (new): `device_boot` on every connect; type coercion; contract gate (Repairs issue `contract_version`, nothing applied for another
  version); dedupe per (`mac`, `boot_id`) and, for the logbook/AC verdict, per (`kind`, `from_sha`, `commit`) (persisted in `NodeInventoryData.boot`); state
  REPLACED (`NodeTelemetryManager.apply_pushed`), `TrialStatus.replace_from_boot`. Identity keys of WP-ID-1c are accepted when present.
- Removed handlers: `firmware_changed`, `bus_connected/disconnected/bus_link`, `recipe_cleared`, `profile_matched`. Added: `bus_status_changed`, `recipe_changed`,
  `verbose_debug_changed`, `trial_extended`, `ota_failed`, `ota_rejected`, `power_fault_*`; `profile_mismatch` reads `newest_known` / `detected`.
- Polling removed: post-connect `static`/`ota`/`history` fetch, the 1 s `history` re-poll (`PrevSlotStatus.PENDING` is gone), the 2 s trial `ota` poll
  (countdown is local, `TrialStatus` deadline), the 2 s `bus` poll of the recipe engine (confirmed by `recipe_changed`, AC verdict from the pushed bus status),
  the AC verdict's `bus` refresh, `async_fetch_boot_baseline` after trial start / firmware change / reboot detection. Kept: the `ota` slice every 5 s ONLY after
  `trial_extended` (the passive watcher also waits up to `ceiling_s` + 30 s then); on-demand slices (diagnostics, support report); ONE fallback read of the boot
  slices when no `device_boot` arrived within 20 s (the event can be sent before HA's listener exists).
- Complete slices replace (conditional keys such as `trial_remaining_s`, `changed_from_*` vanish when absent; the panel also replaces `advanced_telemetry` with the reply).
- `verbose_debug` comes from the board (`device_boot`, `verbose_debug_changed`); `NodeActionsManager` keeps no belief any more.
- `rollback_count` (every rollback once, restarts after a power cut): the stored count is forgotten when a boot reports `reset_reason` Power On / Supply Brownout.
- New failure codes `image_verify_failed`, `image_rejected`, `board_ota_error` (+ `ProcessFailure.reason`), panel wording in `firmwareReasons.ts` / `copy.ts`; extended
  trial shows "Waiting for Wi-Fi" (`trial_extended`, `wifi_gate` on the node payload); recipe "not saved" note (`recipe.persisted`).
- Tests: `tests/test_device_boot.py` (35, the 16 handoff rows + contract coverage), `tests/fixtures/ha_contract.json` (copy of the firmware's
  `contract/ha_contract.json`; re-sync it by hand, the firmware file is the source of truth), `tests/contract_samples.py`; vitest reads the same JSON.
- Still to do: board acceptance (handoff section 7 + 1b), Phase D (authenticity), identity names (`hw_sku_name`, WP-ID-1c).

## How to verify (run these first)

```powershell
# Python (Python 3.13; the default `python` is 3.11 and cannot import the code)
py -3.13 -m pytest tests -q          # expected: 370 passed
py -3.13 -m ruff check custom_components   # expected: All checks passed
py -3.13 -m mypy custom_components/linkerlabs   # baseline: 35 errors (HA not installed => stub noise); must only go down
py -3.13 -m compileall -q custom_components

# Frontend
cd frontend
npx tsc --noEmit
npm run build                        # palette lint + tsc + vite; bundle about 324 kB / 83.5 kB gzip
npm test                             # 81 tests
```

Gotchas:
- `ruff` and `mypy` are installed (py 3.13) and listed in `requirements_dev.txt`; the HA stubs in `tests/conftest.py` make `sensor.py` / `button.py` unimportable
  in tests (their base classes are mocks), so those two platforms have no unit tests.
- When scripting edits, files may be CRLF; read with `newline=''` and normalise, or edits silently miss.
- The user tested the panel and OTA trial timer on real hardware after the refactors below: responsive, trial timer OK.

## What was done (all uncommitted unless the user says otherwise)

**Frontend:** cleanup pass (strict unused-code checks, fake settings removed, Vitest, decoders), `InspectorRow`
primitive, `any` reduction (`getErrorMessage`/`errorCode`, `toNumber`, `FlashStatus`), dependency cycle removed between
features, `ModalHost` registry (`apps/panel/ModalHost.tsx`), pure fleet event reducer (`store/fleetEvents.ts`),
`RecipeDialog` split (`components/recipe/`), `trial_remaining_s` now read from the node (not `advanced_telemetry`).

**Backend:**
- Security: all 25 WebSocket commands `@websocket_api.require_admin` (test `tests/test_admin_gate.py` enforces it);
  upload view requires admin.
- `hacs.json` min HA 2024.7.0; manifest codeowners/URLs fixed; `lovelace` moved to `after_dependencies`.
- Removed: `recipe_mock.py`, hub `MutableMapping` compat, `adopt_device` alias, legacy rollback-button / verbose-switch /
  reset-button paths, port-80 OTA HTTP fallback, `async_get_devices` fallback, coordinator mock fallbacks, repairs
  import fallback, `to_fleet_node_dict` alias.
- Coordinator is now 40 lines (`OpenHVACCoordinator(hass, entry, node)`); entities/descriptors read `coordinator.node`;
  `async_get_entry_node()` added.
- `flash_firmware` service has a schema and handles list targets (`_resolve_flash_target`).
- `core/node.py` 1189 -> about 720 lines via: dead setters removed; `core/node_events.py` (`NodeEventRouter`);
  `core/node_identity.py` (`NodeIdentitySync`); `core/node_trial.py` (`TrialStatus`, `FlashStatus`).
- Live event state (bus status, safe recovery, ...) lives in `NodeTelemetryManager.live`; the board's next report
  supersedes it; `node.effective_telemetry` = raw + live; `node.advanced_telemetry` and the persisted snapshot stay
  board-only. Recipe confirmation intentionally reads the raw dict.

**Firmware repo (read-only, one exception granted by the user):** wrote
`openhvac-firmware/docs/ha_integration_event_requests.md` (event proposals). No other firmware file was touched.
Firmware's own handoff to us: `docs/firmware_history_and_brand_switch_handoff.md`.
OTA trial, rollback reasons, Wi-Fi gate: `docs/ota_trial_and_rollback_handoff.md`.

**Done after the first checkpoint (same day):**
- Linters: ruff is clean on `custom_components` (auto-fixed imports/UP/SIM, real fixes: undefined `Any`/`Path`, duplicate
  `CONF_HOST`/`CONF_PASSWORD` import, blocking `Path.exists()` in `ota_client`, unused vars; `SIM102` and `ASYNC109`
  are deliberately ignored in `pyproject.toml`). mypy: 39 baseline errors, mostly stub noise; fixed the real ones
  (Active Engine sensor crashed on `brand=None`; brand-less `channels.json` entries are skipped).
- Audit item 9: `PARALLEL_UPDATES = 0` on sensor/button, entity names via `translation_key` + `entity` section in
  `strings.json`/`translations/en.json`, `icons.json`. (No `quality_scale.yaml`: not needed for a custom integration.)
- `node_ota.py` refactor (behaviour-preserving, 660 -> about 640 lines but long methods are gone): entry points share
  `_busy` / `_require_reachable` / `_run_flash`; the flash is phases `_async_push` -> `_begin_trial_observation` ->
  `_async_await_reboot` -> `_async_settle` -> `_async_confirm_ac` -> `_finish`; trial fields grouped in
  `TrialObservation` (`core/node_trial.py`); the duplicated sealed/rollback blocks in the trial watcher became
  `_async_trial_verdict`. `_dispatch_progress` alias, `_reset_bus_link` and the unused `initial_verdict` param are gone.
  The loopback-TCP scenario tests (`tests/test_scenario_ota.py`) pass unchanged. New: `tests/test_node_ota_phases.py`.
  NOT yet re-verified on a real board after this refactor: run one full OTA, a rollback and a manual upload.
- **Process failure mechanism (2026-11-28)**: `failures.py` (`ProcessKind`, `FailureCode`, `ProcessFailureError`,
  per-node `ProcessFailures`), wired into OTA (`_run_flash`, `_report_unsealed`), maintenance actions and recipes
  (the free-text `recipe.error` is gone). The OTA client raises typed errors with a stage, bounds every write/drain,
  and isolates progress-callback errors. Wire: `failures` on the node + `linkerlabs/fleet/dismiss_failure`. Panel:
  `ProcessFailures` banner, per-code wording in `copy.ts`, support report carries code/stage/detail. Triggered by a
  real mid-transfer stall (chunk-ack timeout at 14%). Not done (proposals): whole-push retry before the board seals,
  a `NodeHealth` reason for a failed last update, keeping the staged manual binary after a failure, a card-level hint.
- **Adding boards from the panel (2026-11-28)**:
  - `core/adoption.py`: one "Add adapter" press drives whatever is missing. Candidates have a `stage`
    (`esphome_pending` = announced, ESPHome flow waiting; `ready` = in ESPHome, LinkerLabs missing). Adopt confirms the
    pending ESPHome flow through the public `flow.async_configure` (only a plain confirm; any step with a required field,
    e.g. an encryption key, returns `needs_input` and the panel links to Home Assistant, so no secret passes through us),
    waits (30 s, event-driven) for the ESPHome device, then finishes the LinkerLabs flow that already exists (the old
    "start a second flow" aborted as `already_in_progress`, which is why the button looked dead) or starts one. An
    earlier "Ignore" of the board is dropped. Typed result `AdoptOutcome` (`added | waiting | needs_input | not_found |
    failed`); `adopt_node` now takes only `candidate_id`.
  - **Companion (hub) entry** (`entry_kind: hub`, unique id `linkerlabs_companion`): Home Assistant only loads an
    integration, and so its panel, once an entry exists. The hub entry holds no device; it is offered by "Add
    integration" (menu: companion / adapter now) and by the `_linkerlabs._tcp` / DHCP flows when nothing of ours is set
    up (one card for every board, keyed by the unique id). `async_setup_entry`/`async_unload_entry` return early for it.
  - **Activity trail** (`core/activity.py`): per-node and fleet ring buffer (300) of short scalar records, identical
    repeats counted (`x142`), mirrored to the `custom_components.linkerlabs.activity` logger. Hooks: presence, telemetry
    slices, firmware events, OTA phases, failures, adoption. Read via `linkerlabs/fleet/get_activity`, the panel's
    Diagnostics ("Show activity log"), the support report and the HA diagnostics download. Replaces turning on global
    debug: the flood in HA's log is `aioesphomeapi.connection` printing every service call/response, not ours.
  - Registry lookups moved off the deprecated `async_get_device(...)` (removal in HA 2027.8) to
    `async_get_device_by_connection` / `async_get_device_by_identifier`. NOT verified against a real HA: the test
    environment stubs Home Assistant; check the deprecation warning is gone and discovery still finds the parent device.
  - Recommended `configuration.yaml` while testing: `logger: {default: warning, logs: {custom_components.linkerlabs:
    debug, homeassistant.components.esphome.config_flow: debug}}`.
  - **Onboarding pass (2026-11-28)**: HA gives a custom panel no sidebar badge (no API; DOM injection needs the bundle
    loaded globally, which AGENTS forbids), so waiting adapters raise ONE Repairs issue `adapters_waiting`
    (`core/repairs.py`, not fixable, links to the panel; counts on the Settings badge, clears itself at zero). The hub
    publishes every candidate change through `_publish_candidates()` (panel event + issue) and rescans every 30 s
    because an ESPHome discovery flow raises no registry event. An ignored companion card no longer blocks setting the
    companion up by hand. Naming: integration, entry and panel are "LinkerLabs Companion"; the hardware/device is
    "LinkerLabs OpenHVAC". README rewritten (UTF-16 file, kept): fixed `domain=` link, steps 1-4 / 2 / 3, troubleshooting
    replaces a stale technical-debt box; panel empty state lists the three real steps.
  - **Area at add time**: the card has an Area select (HA's area list from `hass.areas`; hidden when absent, never
    invented). `adopt_node` takes an optional `area_id`; `WantedAreas` (`core/adoption.py`) applies it to the board's
    ESPHome device once that exists (hub registry listener), drops it if the add fails, ignores an unknown area.
  - Not done: un-ignore as a separate panel action, a panel view of the fleet activity (adopt steps are only in the
    diagnostics download and the logger), config subentries instead of one entry per board (proposal).

- **Real-HA findings (2026-11-28, verified on the Ubuntu rig, see memory `real-ha-test-rig`)**:
  - HA core now makes devices unique per config entry: `async_get_device_by_connection/identifier` need a `config_entry_id`. 
    `async_get_parent_device` now uses `async_get_devices(connections=...)` and picks the ESPHome-owned device (this crashed the 
    zeroconf step and the candidate scan, so no companion card appeared). Tests use a registry fake with the real signature.
    `NodeIdentitySync._update_device_registry` writes sw/hw/model onto that parent device (open question: leave those to ESPHome?).
  - A board adopted from the panel could stay on "Needs setup" with AC/Firmware "—": the identity (`static`) read at setup came back empty
    (ESPHome service not registered yet) and nothing retried. Now: `NodeTelemetryManager.baseline_read` + poller retry every 15 s, 
    `slice_skipped` / `baseline_missing` activity records, and `NodeHealth.IDENTIFYING` ("Reading adapter") for a brand that is merely
    unread; `NOT_CONFIGURED` only after the board answered without a brand. The retry path itself is unit-tested, not yet seen live.
  - Firmware repo note (read-only): boards log `[W][ac_hi:2399] Ignoring invalid setpoint 0` on every Hisense poll.

## Decisions already made by the user
- `hw_sku_name` (and `identity_source_name`) strings come from the firmware; HA stops decoding enums.
- Add the power-fault event handlers + repair.
- Revert to previous firmware always asks for confirmation (extra warning when the brand would change).
- Wait for the firmware contract before building the `history` / `firmware_changed` / new-event work.
- `node_ota.py` phases refactor: done (see above), pending the user's real-board re-check. `hub.py`: leave alone for now.

## Plan (next steps, in order)

**Phase A: no firmware dependency, can start immediately**
1. Handle `ota_rejected` in `NodeEventRouter`: one notification (Repairs or persistent notification) per rejection;
   dedupe the live and `after_reboot: true` pair; reasons `no_descriptor`, `invalid_image`; keys `reason`,
   `found_brand`, `running_brand`, `after_reboot`.
2. Handle `power_fault_triggered` / `power_fault_cleared` (keys `dip_mv`, `supply_mv`, `reason`): raise/clear the
   existing `OpenHVACIssue.POWER_SUPPLY_FAULT` repair (defined in `core/repairs.py`, currently never raised); put the
   state in `telemetry.live` (`power_fault`, `supply_voltage`) so health reacts instantly.
3. Fix `profile_mismatch`: the router reads `data.get("profile")` but the contract keys are `expected` / `detected`;
   update placeholders and `strings.json` + `translations/en.json` text: a newer board revision is a warning, "update
   the firmware", not a hardware fault.
4. Frontend labels: remove `genuine_calibrated` / `genuine_signed` / `bench_prototype` handling
   (`diagnosticsModel.ts`, `fleet/types.ts`, `dev.tsx`); identity statuses are `signed`, `unsigned`,
   `unknown_revision`. Make `hw_sku` string-only for now (decoder already returns undefined for numeric); keep numeric
   `identity_source` decode until `identity_source_name` exists. `identity_source` 2 already reads "Factory data".
5. (done: item 9, ruff, mypy; see above)

**Phase B: firmware history (contract landed 2026-11-28; items 1, 2 and the panel read-only row are DONE)**
Done: `TelemetrySubpath.HISTORY`; `core/node_history.py` (`PreviousFirmware`, `PrevSlotStatus`, `FirmwareChangeKind`, pure view of the
slice); `node.previous_firmware` + serialized `previous_firmware` (1:1 with `PreviousFirmware` in `features/fleet/types.ts`);
`async_fetch_static_baseline` renamed `async_fetch_boot_baseline` (static + history; history re-polled while `prev_status == pending`);
`firmware_changed` re-fetches the boot baseline, `recipe_cleared` re-reads bus + history; a brand change in identity sync resets
`target_brand` / `target_firmware_version` and refreshes releases; Diagnostics rows "Previous firmware" / "Last firmware change"
(`features/devices/previousFirmware.ts`, tested). Tests: `tests/test_node_history.py`, `src/__tests__/previousFirmware.test.ts`.
Logbook (item 3) DONE: `logbook.py` + `core/firmware_log.py` (pure wording per kind, parts the board did not report are left out);
the router fires `linkerlabs_firmware_changed` / `linkerlabs_recipe_cleared` (device-attached) after the boot baseline, and omits the
current brand/version/commit when that reply was cached (never describes the replaced firmware). Wording is English only (logbook
messages are not translatable through strings.json).
Revert UI (item 4) DONE in place: the existing "Go back to the previous firmware" row in Overview -> Advanced (`FirmwareAdvanced`) now shows the
target (`revertHint`), is disabled unless `previous_firmware.can_revert`, and `RollbackDialog` names the target and warns when the AC brand
changes. Presenters live in `features/fleet/previousFirmware.ts` (shared contract, avoids a devices <-> node-actions cycle).
Pre-switch recipe wipe REMOVED (`node_ota`: wipe, aborted-switch restart, `async_reset_hvac_config` on node and actions manager, their tests):
the firmware erases the other brand's recipe itself after probation (`recipe_cleared` -> logbook). Change-AC-brand dialog (`ChangeAcDialog`,
`brandSwitchNotes` in `copy.ts`): on a brand change the confirm step explains the protocol change, the saved-recipe reset (only if the
active recipe source is `nvs`) and that the old firmware stays on the adapter; "Switch back to X" after a silent AC uses the instant
rollback (no download) when `previous_firmware` is revertable to that brand, else reinstalls.
WS contract guard: `tests/test_frontend_contract.py` statically compares every panel call (`type: "linkerlabs/..."`) with the backend
`@websocket_command` schemas (unknown command, key outside the schema, missing required key). It caught the real bug where `rollback_node`,
`dismiss_rollback_alert` and `cancel_flash` sent a `node_id` their schemas reject.
**OTA trial and rollback handoff (`docs/ota_trial_and_rollback_handoff.md`) DONE 2026-11-28, untested on a board:** sections 1-9 except 9.4/9.5.
- Stale `ota` slice (section 8, 9.1): `NodeTelemetryManager.forget_boot_state()` (drops `STALE_BUILD_KEYS` + `TRIAL_OTA_KEYS` on trial start, `firmware_changed`
  and a detected reboot), boot baseline = static + ota + history (coalesced), `async_fetch_ota()` on sealed / rollback / refused, and
  `core/node_trial_poller.py` polling `ota` every 2 s while `trial_active`. `TrialStatus` treats a payload with `flash_status` as a complete slice
  (a missing `trial_remaining_s` clears it). Panel shows the running partition from `node.active_slot` only.
- Trial awareness: `node.trial_active` -> `HealthInputs.trial_active` (health `verifying`), `trial_active` on the wire, `features/devices/busy.ts` (`nodeBusy`) is
  the single "busy" definition used by every control (installs, revert, restart, Change AC, recipes, update-all); hint `TRIAL_HINT`.
  There are no `update` entities by design, so the handoff's "disable the update entity" became "disable the panel's install controls".
- Events: `slot_swap_refused` -> actions manager ends a waiting rollback with `FailureCode.TRIAL_ACTIVE` / `SLOT_NOT_BOOTABLE` (mirrored in `types.ts` and
  `copy.ts`) + logbook; sealed -> logbook once per (slot, version); rollback -> logbook; new reason wording in `core/firmware_reasons.py` (+ `firmwareReasons.ts`);
  `ota_rollback` re-sends de-duplicated on `rollback_count` (kept in the persisted alert, also after dismissal; telemetry path uses `rollback_cnt`).
  New modules: `node_firmware_events.py` (logbook + dedupe + verdict + refresh), `node_ac_verdict.py`, `node_trial_poller.py`, `firmware_log.py` registry `DESCRIBERS`.
- AC verdict (9.3): `AcVerdict` is shared by the OTA flow and `firmware_changed` kinds revert / rollback / brand_switch (skipped while HA's own install runs).
- Track (9.2): `runningBuildLabel()` (official -> channel from the version, local/community -> that label, never a channel); the followed channel is shown only as
  "Updates" / "Updates follow".
- Wi-Fi gate (section 4): Diagnostics rows `Wi-Fi check`, `Networks seen`, `Your network visible`, `Last Wi-Fi disconnect code`, `Verified by`, `Trial run`.
- Guards: `tests/test_frontend_contract.py` also pins every Python wire enum to its TypeScript union (11 enums).
- Open from that handoff: 9.4 `profile_mismatch` keys (Phase A item 3), 9.5 info only. Not built: a durable rollback alert from `history.last_change == rollback` /
  `rollback_pending` when the event was lost to a power cut.
Remaining for Phase B: per-kind panel hints are optional; real-board acceptance (section 3 of the firmware handoff).
Original list:

1. `TelemetrySubpath.HISTORY`; a `PreviousFirmware` state on the node (`prev_slot`, `prev_status`, `prev_brand`,
   `prev_version`, `prev_commit`, `prev_built`, `prev_official`, `last_change`, `changed_from_*`, `recipe_cleared`);
   every key optional, hide UI when absent.
2. `firmware_changed` handler: reconcile brand (`CONF_BRAND`), clear `target_brand`, recompute available brands/target
   version, rename device if the name was auto-generated (`format_openhvac_device_name`).
3. Logbook entry per `firmware_changed` kind (texts in the firmware handoff section 1.3); needs a `logbook.py` platform.
4. Panel: "Previous firmware" row + "Revert to previous firmware" (only when `prev_status == bootable`, confirmation
   dialog, brand-change warning). Calls the existing rollback RPC (`linkerlabs/fleet/rollback...` /
   `NodeActionsManager.async_rollback`).
5. Tests for each `kind` and for firmware without `history`.

**Phase C: when the new events exist in the firmware** (see the request doc)
`device_boot` (drop post-boot `static` fetch), `bus_status_changed` (drop 2 s bus polling in
`NodeOtaManager._async_await_ac_response` and `NodeRecipeEngine`), `recipe_applied`/`recipe_reset`, `verbose_debug`
key + event (replace HA's `_verbose_debug_enabled` guess), `hw_sku_name` / `identity_source_name`. 

## Phase D: device authenticity v2 (from `docs/device_authenticity_v2_ha_handoff.md`, firmware session 2026-11-27)
Not started; contract is optional until the firmware ships the `identity` telemetry slice (`id_block`, `key_id`, `mac`,
`id_source`). HA verifies an Ed25519 signature over `b"OHVC-DEV-ID-MAC" || block[0:32] || mac_bytes(6)` with
`cryptography`; public keys in a constant table `{key_id: 32-byte hex}` (key 0 = LinkerLabs Production Root Key v1, get the
hex from the jig; never ship a private key). Result `verified` / `invalid` / `unsigned` / `unknown_key` -> an
`authenticity` attribute and a device label ("Authentic LinkerLabs hardware", "Not verified", "Community / DIY hardware",
"Unknown signing key"). Verify once per (mac, id_block) and cache. Two config entries with the same MAC raise a clone
repair issue. It is a label, never a gate (never block setup, control or OTA). Suggested home: a pure `authenticity`
module (no HA imports) plus a table-driven unit test with a fixed test key pair covering every result row. Replace the
name-based `_has_openhvac_signature()` only if the user agrees (it also gates discovery).

## Backlog: structure and hygiene proposals (NOT approved yet; propose to the user, do not start unasked)
Proposed 2026-11-27 after the cleanup. Each item needs the user's go-ahead. Do them after the user has verified the
current work on hardware, and keep the layout move as ONE mechanical commit (no logic changes).

1. **Backend layout.** Keep HA entry points at the top of `custom_components/linkerlabs/` (`__init__`, `config_flow`,
   `options_flow`, `sensor`, `button`, `entity`, `coordinator`, `diagnostics`, `const`, manifest/strings/icons/services).
   Split the vague `core/` (25 files) into: `node/` (controller + events, identity, trial, ota, presence, telemetry, rpc,
   actions, recipe, releases, health, serializer), `fleet/` (hub, discovery_fsm, device_registry, manual_ota, repairs) and
   `domain/` (pure, no HA: mac, hvac_recipes, telemetry_pipeline, models, io). Delete the `core/helpers.py` re-export
   facade; modules import what they use. `net/`, `websocket/`, `http/` stay. Script the move, let `ruff` fix imports, update
   test patch paths (many patch `core.node_events.*`, `core.hub.*`, `core.helpers.*`), regenerate the tree in
   AGENTS.md section 3 and `docs/`. Names `node/ fleet/ domain/` are a proposal; ask the user.
2. **CI** (`.github/workflows/` is empty): Python job (`ruff check`, `pytest` on 3.13, `mypy` report that must not grow
   past the baseline), frontend job (`tsc`, `npm run lint:palette`, `npm test`, `npm run build`), plus the `hassfest` and
   HACS validation actions. Can be added independently of the layout move.
3. **Real-HA tests in CI.** The local stubs cannot import `sensor.py` / `button.py`. Add a CI job with
   `pytest-homeassistant-custom-component` to test entities, config flow and options flow for real (heavier; CI only).
4. **Tests layout.** After item 1, mirror the package (`tests/node/`, `tests/fleet/`, `tests/websocket/`).
5. **Docs consolidation** (17 files, overlapping/stale): stale or superseded = `REACTIVE_BOILERPLATE.md` (React era),
   `ota_engine.md` ("Dropdown-Driven": select/update entities were removed), `FIRMWARE_RECOMMENDATIONS.md`,
   `quality-scale-audit.md`; overlapping = `architecture.md` vs `architecture_and_philosophy.md`, `3tier_pipeline.md` vs
   `telemetry_and_event_driven_architecture.md`, the three testing docs. Target: one `docs/architecture.md`,
   `docs/reference/` (recipes, events, telemetry), `docs/handoffs/` (firmware handoffs), `docs/archive/` (stale),
   `CHECKPOINT.md` stays the working plan.
6. **Repo root.** Add `.mypy_cache/` to `.gitignore`; move or delete `history.md` (Nov 17 investigation log; git history
   keeps it); move rig-specific values in `scripts/dev_config.py` / `scripts/README.md` (test-rig IPs, SSH user) to a
   git-ignored local config before the repository becomes public.
7. **Smaller leftovers.** `hub.py` (578 lines): split focus handling / metadata persistence only if it grows past about
   700 lines or a feature makes it painful. About 60 broad `except Exception` remain (silent ones now log). 24 frontend
   `any` at HA/Radix/RPC boundaries. Frontend has no component tests. `features/fleet` is really the shared contract
   (rename considered). `node_serializer` writes `node.last_seen` while serializing (side effect).

## Reference
- Firmware contract: `openhvac-firmware/contract/ha_contract.json`; docs `openhvac-firmware/docs/indepth/ha_interface_reference.md`
  and `events_and_status_led.md`.
- Where things live now: events `core/node_events.py`; identity `core/node_identity.py`; trial `core/node_trial.py`;
  live/effective telemetry `core/node_telemetry.py`; health `core/node_health.py`; serializer `core/node_serializer.py`;
  panel modals `frontend/src/apps/panel/ModalHost.tsx`; fleet event reducer `frontend/src/store/fleetEvents.ts`.
- Known loose ends: `node_serializer` writes `node.last_seen` while serializing (side effect); `hub.py` (580 lines) is the
  largest file left; about 20 `any` remain at HA/Radix/RPC boundaries; `features/fleet` is
  really the shared contract (rename considered, skipped).

- **Hardware-test bypass (2026-11-28)**: `OPENHVAC_TEST_BYPASS=1 npm run build` lifts the panel guards (trial hold in `nodeBusy`, `can_revert` on "Go back") via `features/devices/testBypass.ts`; default builds compile it to `false`. Rebuild WITHOUT the flag before committing `dist/`. The board still refuses on its own.
