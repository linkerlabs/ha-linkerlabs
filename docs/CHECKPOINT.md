# Checkpoint: cleanup and firmware-contract work (2026-11-27)

Written so a fresh session can continue without the conversation. Release target for the HA integration: January 2027.
The product is **not deployed**: no fallbacks, no legacy/compat code, no support for older firmware (see
`AGENTS.md` and memory `no-legacy-fallbacks`). Never `git commit` / `git push` (the user does that).

## How to verify (run these first)

```powershell
# Python (Python 3.13; the default `python` is 3.11 and cannot import the code)
py -3.13 -m pytest tests -q          # expected: 211 passed
py -3.13 -m compileall -q custom_components

# Frontend
cd frontend
npx tsc --noEmit
npm run build                        # palette lint + tsc + vite; bundle about 304 kB / 77.6 kB gzip
npm test                             # 35 tests
```

Gotchas:
- `ruff` / `mypy` are not installed here; the HA stubs in `tests/conftest.py` make `sensor.py` / `button.py` unimportable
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

## Decisions already made by the user
- `hw_sku_name` (and `identity_source_name`) strings come from the firmware; HA stops decoding enums.
- Add the power-fault event handlers + repair.
- Revert to previous firmware always asks for confirmation (extra warning when the brand would change).
- Wait for the firmware contract before building the `history` / `firmware_changed` / new-event work.
- `node_ota.py` phases refactor only AFTER the user runs a real-board OTA baseline. `hub.py`: leave alone for now.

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
5. Audit item 9: `PARALLEL_UPDATES`, `_attr_translation_key`/`has_entity_name`, `icons.json`, optional
   `quality_scale.yaml`. Add `ruff` + `mypy` to the dev setup (`requirements_dev.txt`) and fix the unused imports
   (pre-existing in `node_telemetry.py`, `node_ota.py`, `helpers.py`, ...).

**Phase B: when `contract/ha_contract.json` contains `history` and `firmware_changed`**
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
key + event (replace HA's `_verbose_debug_enabled` guess), `hw_sku_name` / `identity_source_name`. Then the
`node_ota.py` refactor (split `_async_stream_and_verify` (164 lines), `async_flash_target_firmware` (92) into named
phases; move the trial observer next to `TrialStatus`), only after the user's real-board OTA baseline.

## Reference
- Firmware contract: `openhvac-firmware/contract/ha_contract.json`; docs `openhvac-firmware/docs/indepth/ha_interface_reference.md`
  and `events_and_status_led.md`.
- Where things live now: events `core/node_events.py`; identity `core/node_identity.py`; trial `core/node_trial.py`;
  live/effective telemetry `core/node_telemetry.py`; health `core/node_health.py`; serializer `core/node_serializer.py`;
  panel modals `frontend/src/apps/panel/ModalHost.tsx`; fleet event reducer `frontend/src/store/fleetEvents.ts`.
- Known loose ends: `node_serializer` writes `node.last_seen` while serializing (side effect); `hub.py` (580 lines) and
  `node_ota.py` (660) are the largest files; about 20 `any` remain at HA/Radix/RPC boundaries; `features/fleet` is
  really the shared contract (rename considered, skipped).
