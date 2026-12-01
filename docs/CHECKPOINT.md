# Checkpoint: open work and plan (cleaned 2026-12-01)

Written so a fresh session can continue without the conversation. Release target for the integration: January 2027.
The product is **not deployed**: no fallbacks, no legacy/compat code, no support for older firmware (see `AGENTS.md` and
memory `no-legacy-fallbacks`). Never `git commit` / `git push` (the user does that). Finished work is in git history and in the
topic docs (`docs/identity_and_events_handoff.md`, `docs/ota_trial_and_rollback_handoff.md`, `docs/hvac-recipes.md`,
`docs/firmware_history_and_brand_switch_handoff.md`); this file lists only what is still open.

## How to verify (run these first)

```powershell
# Python (Python 3.13; the default `python` is 3.11 and cannot import the code)
py -3.13 -m pytest tests -q                    # 470 passed (2026-12-01)
py -3.13 -m ruff check custom_components       # All checks passed
py -3.13 -m mypy custom_components/linkerlabs  # baseline 35 errors (HA not installed => stub noise); must only go down
py -3.13 -m compileall -q custom_components

# Frontend
cd frontend
npx tsc --noEmit
npm run build                                  # palette lint + tsc + vite
npm test                                       # 103 tests
```

Gotchas:
- The HA stubs in `tests/conftest.py` make `sensor.py` / `button.py` unimportable in tests, so those two platforms have no unit tests.
- Rig uploads: `https://ha.homeserver.lan` goes through nginx (default 1 MiB body limit, now 4m for the HA block); `:8123` bypasses it. A manual
  OTA upload that fails with a plain-HTML 413 is the proxy, not HA or us (details: `docs/testing_and_development.md` 3.1.1).
- When scripting edits, files may be CRLF; read with `newline=''` and normalise, or edits silently miss.
- README.md is UTF-16 (kept on purpose): edit it as bytes / with the right encoding.
- `OPENHVAC_TEST_BYPASS=1 npm run build` lifts the panel guards for hardware tests (trial hold, `can_revert`) via
  `features/devices/testBypass.ts`. Rebuild WITHOUT the flag before committing `dist/`. The board still refuses on its own.
- Real-HA rig: see memory `real-ha-test-rig` (`scripts/deploy.py`, `monitor.py`). Deploying restarts the live HA: ask first.

## Standing decisions
- `hw_sku_name` / `identity_source_name` strings come from the firmware; HA does not decode enums.
- Revert to previous firmware always asks for confirmation (extra warning when the AC brand would change).
- `hub.py`: leave alone unless it grows past about 700 lines.
- Companion (hub) entry is never created without the user's confirmation (AGENTS.md 2.2.7).

## Open work

**Support bundle ("Collect diagnostics", plan agreed 2026-12-01)**
Backend and panel DONE (`features/support/`, `supportSlice`, a "Collect diagnostics" button on the Diagnostics tab that shows the running job); tested with fakes (`custom_components/linkerlabs/support/`, ws `support/collect|watch|cancel`, download view, issue form in
`.github/ISSUE_TEMPLATE/`): job of phases reading -> capturing (10/30/60 s, default 30) -> packaging -> ready, redacted zip (IP, Wi-Fi names, tokens
removed; MAC and serial kept), signed 10-minute download. Open: run it on the rig and look inside a real zip (needs a deploy, which restarts the live HA: ask first). Option "Restart the adapter first" (default off; refused offline, on probation or while busy): a `restarting` phase uses the existing restart action, the recording connection is retried (the diagnostic server comes up after the API), and the log is recorded BEFORE the slices are read. Decisions made: redact IP / SSID / tokens by default; the panel passes its rendered support report; the stream capture reuses the shared
terminal session (verbose debug is switched on by it and off again by the last subscriber).

**Setup state / onboarding (contract v3, `docs/setup_state_handoff.md`; owner decisions 2026-12-01)**
Wizard reuses the Change-AC dialog as a stripped setup variant; `complete_setup` is called automatically once the new image is
sealed (or when the wizard finishes without a brand change). Steps, one commit each:
1. Contract v3 plumbing: DONE (`CONTRACT_VERSION` 3, fixture synced, `setup_state` in `device_boot`, `setup_state_changed` handler,
   NVS keys, `core/setup_state.py`, `core/wire.py`).
2. DONE: `core/node_setup.py` (SetupPhase FSM: `start_complete` / `start_reset`). `evaluate` runs on every `device_boot` and on the
   seal and completes the setup when the board states virgin + `kind=brand_switch` + no trial, so no wizard flag is remembered. The
   boot it acted on (or reset) is recorded in the persisted boot record (`setup_handled`), because `kind` stays true for the whole boot.
   Websocket `node/setup_complete|reset`, `setup` block in the fleet node, `ProcessKind.SETUP`, TS types. Only gap: a second board
   reboot before HA looks reports `kind=none`; the wizard then finishes with `setup_complete`.
3. DONE: `features/setup/` (SetupDialog, ResetDialogs, pure step model). Change AC and the setup share `BrandPicker`, `BrandConfirm`,
   `planFor` and `useInstallWatch`. The device card shows "Set up" while `setup.needs_onboarding`; the card menu has "Run setup again" and
   "Factory reset" (disabled on probation, with the trial hint). Not seen on a board yet.
4. DONE: `scripts/reset_device.py` retired with the `PARTITION_*` constants (it described a layout the firmware does not have), the
   `factory_partition` sensor attribute dropped, AGENTS.md 2.4 and the docs rewritten: the panel's "Factory reset" is the dev reset now.
5. DONE: Diagnostics shows "Setup" and "Settings storage" (`nvs_used` of `nvs_total` entries, groups); "Copy for support" reads the
   `system` slice once before building the report (never polled). Not seen on a board yet.

All five steps are in. Next: board acceptance of the setup state (handoff section 5), once the firmware lands.

**Board acceptance (not yet seen on hardware)**
- Event contract v2 (`device_boot` push-first, handoff section 7 + 1b): run on a real board.
- After the `node_ota.py` phases refactor: one full OTA, a rollback and a manual upload.
- OTA trial / rollback handoff (sections 1-9): untested on a board. Not built: a durable rollback alert from
  `history.last_change == rollback` / `rollback_pending` when the event was lost to a power cut.
- Registry lookups moved off deprecated `async_get_device`: check on a real HA that the warning is gone and discovery still finds
  the parent device (`async_get_parent_device`).
- `NodeHealth.IDENTIFYING` baseline retry (15 s) is unit-tested, not seen live.
- Open question: should `NodeIdentitySync._update_device_registry` keep writing sw/hw/model onto the ESPHome parent device, or leave
  that to ESPHome?

**Found by the first real support bundles (2026-12-01)**
- A Repairs issue `safe_recovery_<mac>` was open for an adapter that was healthy (bus synced, no unstable boots, restarted cleanly). Only
  `safe_recovery_cleared` clears it; `device_boot` does not reconcile it, so a missed event leaves it forever. Proposal: clear it on every
  `device_boot` whose `bus_status` is not `safe_recovery` (state, not event). Not built.

**Phase A leftover**
- Frontend identity labels: remove `genuine_calibrated` / `genuine_signed` / `bench_prototype` handling (`diagnosticsModel.ts`,
  `fleet/types.ts`, `dev.tsx`); identity statuses are `signed`, `unsigned`, `unknown_revision`. `hw_sku` string-only; keep numeric
  `identity_source` decode until `identity_source_name` exists (WP-ID-1c: check whether the names now arrive and the decode can go).

**Phase C leftover**
- Identity names (`hw_sku_name`, `identity_source_name`, WP-ID-1c keys are already accepted when present).

**Proposals not built**
- Process failures: whole-push retry before the board seals, a `NodeHealth` reason for a failed last update, keeping the staged manual
  binary after a failure, a card-level hint.
- Adoption: un-ignore as a separate panel action, a panel view of the fleet activity (adopt steps are only in the diagnostics
  download and the logger), config subentries instead of one entry per board.
- Per-kind panel hints for `firmware_changed` (optional).
- Firmware repo note (read-only): boards log `[W][ac_hi:2399] Ignoring invalid setpoint 0` on every Hisense poll.

**Phase D: device authenticity v2** (`docs/device_authenticity_v2_ha_handoff.md`; not started; optional until the firmware ships the
`identity` slice with `id_block`, `key_id`, `mac`, `id_source`)
HA verifies an Ed25519 signature over `b"OHVC-DEV-ID-MAC" || block[0:32] || mac_bytes(6)` with `cryptography`; public keys in a
constant table `{key_id: 32-byte hex}` (key 0 = LinkerLabs Production Root Key v1, take the hex from the jig; never ship a private
key). Result `verified` / `invalid` / `unsigned` / `unknown_key` -> an `authenticity` attribute and a label ("Authentic LinkerLabs
hardware", "Not verified", "Community / DIY hardware", "Unknown signing key"). Verify once per (mac, id_block) and cache. Two config
entries with the same MAC raise a clone repair issue. It is a label, never a gate. Home: a pure `authenticity` module (no HA imports)
plus a table-driven test with a fixed test key pair. Replace the name-based `_has_openhvac_signature()` only if the user agrees (it
also gates discovery).

## Repository rename: ha-openhvac -> ha-linkerlabs (2026-12-01)
- Done here: all `ha-openhvac` references, `hacs.json` / `pyproject.toml` display name ("LinkerLabs Companion"), stale
  `custom_components\openhvac` doc paths. Uncommitted.
- Owner steps: rename the GitHub repo (LinkerLabs/ha-openhvac -> ha-linkerlabs), rename the local folder, tell HACS users to re-add the
  repository, update `OpenHVAC.code-workspace` and the workspace `AGENTS.md`. The My Home Assistant badge in the README already points to
  the new name.
- Sibling repos (read-only for this agent) need their own edits: `openhvac-production` (`repos.json`, `workspace.py` `HA_REPO_NAMES` and
  the legacy env `HA_OPENHVAC_DIR`, `sync_ha.py`, `channels.py`, `tests/test_sync_ha.py`), `openhvac-firmware`
  (`tests/test_ha_contract.py:676`, which silently skips otherwise, plus doc paths), `openhvac-factory-jig` (`bench/config.py`,
  `workstation_config.yaml`, `fake_rig.py` / `test_bench_config.py`, docs 16/18/21/22, `generate_master_keys.py`).
- Config-flow title changed to "Configure LinkerLabs Companion" in `strings.json` / `translations/en.json` (2026-12-01). Strings that
  name the OpenHVAC adapter hardware (adapter found, Add an OpenHVAC adapter) stay as they are.

## Backlog: structure and hygiene proposals (NOT approved; propose to the user, do not start unasked)
Do them after the user has verified the current work on hardware; keep the layout move as ONE mechanical commit (no logic changes).

1. **Backend layout.** Keep HA entry points at the top of `custom_components/linkerlabs/` (`__init__`, `config_flow`, `options_flow`,
   `sensor`, `button`, `entity`, `coordinator`, `diagnostics`, `const`, manifest/strings/icons/services). Split the vague `core/` into
   `node/` (controller, events, identity, trial, ota, presence, telemetry, rpc, actions, recipe, releases, health, serializer),
   `fleet/` (hub, discovery_fsm, device_registry, manual_ota, repairs, adoption) and `domain/` (pure, no HA: mac, hvac_recipes,
   telemetry_pipeline, models, io). Delete the `core/helpers.py` re-export facade. `net/`, `websocket/`, `http/` stay. Script the move,
   let `ruff` fix imports, update test patch paths, regenerate the tree in AGENTS.md section 3 and `docs/`. Names are a proposal.
2. **CI** (`.github/workflows/`): Python job (`ruff`, `pytest` on 3.13, `mypy` not past the baseline), frontend job (`tsc`,
   `lint:palette`, `npm test`, `npm run build`), plus `hassfest` and HACS validation. Independent of the layout move.
3. **Real-HA tests in CI** with `pytest-homeassistant-custom-component` for entities, config flow and options flow.
4. **Tests layout** mirroring the package, after item 1.
5. **Docs consolidation** (stale or superseded: `REACTIVE_BOILERPLATE.md`, `ota_engine.md` ("Dropdown-Driven"),
   `FIRMWARE_RECOMMENDATIONS.md`, `quality-scale-audit.md`; overlapping: `architecture.md` vs `architecture_and_philosophy.md`,
   `3tier_pipeline.md` vs `telemetry_and_event_driven_architecture.md`, the three testing docs). Target: one `docs/architecture.md`,
   `docs/reference/`, `docs/handoffs/`, `docs/archive/`; `CHECKPOINT.md` stays the working plan.
6. **Repo root.** Add `.mypy_cache/` to `.gitignore`; move or delete `history.md`; move rig-specific values in
   `scripts/dev_config.py` / `scripts/README.md` (test-rig IPs, SSH user) to a git-ignored local config before the repo goes public.
7. **Smaller leftovers.** About 60 broad `except Exception` remain (silent ones log). About 24 frontend `any` at HA/Radix/RPC
   boundaries. No frontend component tests. `features/fleet` is really the shared contract (rename considered). `node_serializer`
   writes `node.last_seen` while serializing (side effect).

## Reference
- Firmware contract: `openhvac-firmware/contract/ha_contract.json` (source of truth; `tests/fixtures/ha_contract.json` is a hand-synced
  copy, vitest reads it too); docs `openhvac-firmware/docs/indepth/ha_interface_reference.md` and `events_and_status_led.md`.
- Where things live: events `core/node_events.py`; boot `core/node_boot.py`; identity `core/node_identity.py`; trial `core/node_trial.py`
  (+ `node_trial_poller.py`, `node_firmware_events.py`, `node_ac_verdict.py`, `node_history.py`); live/effective telemetry
  `core/node_telemetry.py`; health `core/node_health.py`; serializer `core/node_serializer.py`; adoption `core/adoption.py`; activity
  `core/activity.py`; failures `failures.py`; panel modals `frontend/src/apps/panel/ModalHost.tsx`; fleet event reducer
  `frontend/src/store/fleetEvents.ts`.
- Guards: `tests/test_frontend_contract.py` (panel RPC calls vs backend schemas; 11 Python wire enums vs TypeScript unions),
  `tests/test_admin_gate.py` (every WebSocket command is admin-only).
