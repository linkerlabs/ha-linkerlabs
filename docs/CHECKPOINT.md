# Checkpoint: what is open

The working plan, kept short on purpose. **What is true now** is in the [chapters](README.md); **why** a decision was made is in
[chapter 11](11-quality-and-lessons.md#decisions-we-made-on-purpose); what was finished is in `git log`. This file lists only what
is still open, so a fresh session can continue without the conversation. Last triaged 2026-12-12.

Release target for the integration: **January 2027**. The product is not deployed: no fallbacks, no legacy or compatibility code,
no support for older firmware. Never `git commit` or `git push` unless the owner asks.

## Verify first

```powershell
py -3.13 -m pytest tests -q                    # the default `python` here is 3.11 and cannot import the code
py -3.13 -m ruff check custom_components
py -3.13 -m mypy custom_components/linkerlabs  # baseline 35 errors (HA is not installed, so stub noise); must only go down
python scripts/run_ha_tests.py                 # real Home Assistant, in Docker
python scripts/check_docs.py                   # links and paths in the docs
cd frontend; npm run build; npm test           # palette lint + tsc + vite; then Vitest
```

Gotchas: the stubs in `tests/conftest.py` make `sensor.py` and `button.py` unimportable in `tests/`, so only `tests_ha/` covers
them. Scripted edits: files may be CRLF (read with `newline=''`). `OPENHVAC_TEST_BYPASS=1 npm run build` lifts the panel guards for
hardware tests; **rebuild without the flag before committing `dist/`**. Deploying restarts the live Home Assistant: ask first.

## Open: needs a real board or a browser

Everything below is built and unit-tested but not seen on hardware. The scenarios are in the
[hardware checklist](hardware-test-checklist.md).

- Event contract v3 push-first path (`device_boot`, `trial_extended`, `ota_failed`), one full OTA, a rollback and a manual upload.
- Setup state: the wizard, *Run setup again* and *Factory reset* on a board (S1 to S6).
- The setup walkthrough ("Add adapter") clicked through in a browser, in light and dark themes and on a phone.
- Encryption: a keyed install from the panel (catalog and manual file), a wrong and a missing key; 8888 with a wrong or missing key
  and with a key set while a plain terminal is open; how long *Securing* shows on first setup and on a renewed key.
- Restart history: restart and update read as asked, a power cut reads as unexpected *Power On*, history survives an HA restart.
- Fail-safe visibility: an `hvac_disabled` Repairs issue and the *AC not controlled* label on a board in Safe Recovery.
- Authenticity on a **jig-provisioned** board. Boards signed before MAC binding show *not verified* until re-provisioned.
- `NodeHealth.IDENTIFYING` baseline retry (15 s) is unit-tested, not seen live.
- The newest support-bundle fix (no auto-start after an HA restart) wants one deploy with the panel left open.

## Open: code

- **A durable rollback alert** from `history.last_change == rollback` / `rollback_pending` when the event was lost to a power cut.
- **`advanced_telemetry` keeps the boot's `trial_active` / `flash_status` after the commit** (bench finding F4).
- **Duplicate MAC:** two config entries reporting one MAC should raise a repair issue (clone hint for authenticity).
- **Key state reported by the board** (proposal, a firmware contract change not agreed with the firmware): `api_key_set` in
  `device_boot` and `system`, plus an event `api_key_changed`, so the lock and *Securing* come from the board's own statement
  instead of being inferred from the ESPHome entry. Costs a contract version and raises `device_boot` past its 48-key capacity.
- **Frontend identity labels:** remove the old `genuine_calibrated` / `genuine_signed` / `bench_prototype` handling
  (`diagnosticsModel.ts`, `fleet/types.ts`, `dev.tsx`); statuses are `signed`, `unsigned`, `unknown_revision`. Check whether the
  numeric `identity_source` decode can go now that `identity_source_name` arrives.
- **Open question:** should `NodeIdentitySync._update_device_registry` keep writing sw/hw/model onto the ESPHome device, or leave it to ESPHome?
- **Copy:** "set up" still means two things on the card (the brand wizard, and the whole plug-in flow). Name the exact setup hotspot (`OpenHVAC XXXXXX Setup`, confirmed on a board) in the walkthrough step that says "join the setup Wi-Fi".
- **Proposals, not built:** whole-push retry before the board seals; a `NodeHealth` reason for a failed last update; keep the staged
  manual binary after a failure; un-ignore as a separate panel action; a panel view of the fleet activity; config subentries instead
  of one entry per board; per-kind hints for firmware changes; show ESPHome's pending key prompt on the card with plain wording.
- **Quality items 1, 5, 6, 7** in [chapter 11](11-quality-and-lessons.md#quality-status) (`DeviceInfo(connections=...)`, a Repairs
  issue for GitHub token and rate limit, `async_step_reconfigure`, localized WebSocket errors).
- Activity trail: `integration_started` and `board_subscribed`; duplicate presence entries on reboot
  ([chapter 11](11-quality-and-lessons.md#ideas-we-have-not-done)).
- Firmware repo note (read-only for us): boards log `Ignoring invalid setpoint 0` on every Hisense poll.

## Open: release notes

- The panel shows `notes` from `channels.json`, which nothing writes yet: every update says "No notes for this version" until
  the release tooling does. Handoff: `handoff_release_notes.md` in the firmware repository, under docs/notes.

## Open: process

- **CI.** `checks.yml` is manual-only on purpose while we develop. All jobs passed on `main` on 2026-12-12 except coverage, which
  has not run: run it once, then write the measured badges with `scripts/coverage_badge.py --write`. Add `push` /
  `pull_request` triggers when development settles.
- **Weekly Home Assistant beta test.** Agreed 2026-12-12 to wait until there are users: set it up once the first testers install
  release `0.1.0`. Run `python scripts/run_ha_tests.py --ha beta` weekly on the homeserver rather than as a GitHub schedule (GitHub
  disables those in a public repository after 60 days without activity). Notify on failure, treat a run that could not start as a
  failure, and send an occasional "still passing" message.
- **Docs.** Screenshots under docs/images (placeholders in the README and quick start). A user-facing page for ESPHome's own
  lost-key screens, written from the firmware's reset-key button flow once it has been run on a board (`R3` and `R4` of the firmware's
  encryption spike spec).
- **The repository is public** and still carries the rig's LAN addresses, SSH user and bench MAC (`scripts/dev_config.py`,
  `AGENTS.md`): move them to the git-ignored local file. Also add `.mypy_cache/` to `.gitignore`.
- **Repository rename** (old name to ha-linkerlabs): done, checked 2026-12-11. The git remote, the workspace file, `repos.json` and the
  sibling repositories carry the new name and no old-name reference is left (the `HA_OPENHVAC_EVENT_*` hits are C++ constants). Only
  HACS users of the old name need to re-add the repository.
- **Report upstream** the stale ESPHome discovery flow that stays on the `encryption_key` step
  ([chapter 6](06-security.md#deleted-an-adapter-and-home-assistant-asks-for-its-encryption-key)).

## Backlog: structure (not approved; propose, do not start unasked)

Do these after the owner has verified the current work on hardware. Keep the layout move as **one mechanical commit**.

1. **Backend layout.** Keep Home Assistant's entry points at the top of `custom_components/linkerlabs/`. Split the vague `core/` into
   `node/` (controller, events, identity, trial, ota, presence, telemetry, rpc, actions, recipe, releases, health, serializer),
   `fleet/` (hub, discovery_fsm, device_registry, manual_ota, repairs, adoption) and `domain/` (pure, no Home Assistant: mac,
   hvac_recipes, telemetry_pipeline, models, io). Delete the `core/helpers.py` re-export facade. Script it, let `ruff` fix the
   imports, update test patch paths, then regenerate the trees in `AGENTS.md` and chapter 2.
2. **Tests mirroring the package**, after item 1.
3. **Smaller leftovers.** About 60 broad `except Exception` remain (the silent ones log); about 24 frontend `any` at Home Assistant,
   Radix and RPC boundaries; no frontend component tests; `features/fleet` is really the shared contract (rename considered);
   `node_serializer` writes `node.last_seen` while serializing (a side effect).

## Reference

- Firmware contract: `openhvac-firmware/contract/ha_contract.json` (source of truth; `tests/fixtures/ha_contract.json` is a synced
  copy, Vitest reads it too). Run `python scripts/sync_contract.py` first whenever it changes.
- Guards: `tests/test_frontend_contract.py` (panel RPC calls against backend schemas; Python wire enums against TypeScript unions),
  `tests/test_admin_gate.py` (every WebSocket command is admin only), `tests/test_contract_sync.py`.
- Where things live: see the code map in [chapter 2](02-architecture.md#inside-the-integration).
