# Checkpoint: open work and plan (cleaned 2026-12-01)

Written so a fresh session can continue without the conversation. Release target for the integration: January 2027.
The product is **not deployed**: no fallbacks, no legacy/compat code, no support for older firmware (see `AGENTS.md` and
memory `no-legacy-fallbacks`). Never `git commit` / `git push` (the user does that). Finished work is in git history and in the
topic docs (`docs/identity_and_events_handoff.md`, `docs/ota_trial_and_rollback_handoff.md`, `docs/hvac-recipes.md`,
`docs/firmware_history_and_brand_switch_handoff.md`); this file lists only what is still open.

## How to verify (run these first)

```powershell
# Python (Python 3.13; the default `python` is 3.11 and cannot import the code)
py -3.13 -m pytest tests -q                    # 632 passed (2026-12-11; plus `test_contract_sync`, see below)
py -3.13 -m ruff check custom_components       # All checks passed
py -3.13 -m mypy custom_components/linkerlabs  # baseline 35 errors (HA not installed => stub noise); must only go down
py -3.13 -m compileall -q custom_components

# Frontend
cd frontend
npx tsc --noEmit
npm run build                                  # palette lint + tsc + vite
npm test                                       # 122 tests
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
- **Diagnostics first, from now on.** Whenever something is tested on the rig or a bug is reported, collect the bundle (panel > adapter >
  Diagnostics > Collect diagnostics; tick "Restart the adapter first" for anything about startup, Wi-Fi or the bus handshake) and read it
  with the checklist below before guessing. Bug reports on GitHub go through `.github/ISSUE_TEMPLATE/bug_report.yml`, whose last field takes
  the zip; keep that form and the dialog's wording in step.
- **Anything that can hold a secret or a name goes through `support/redaction.py`.** A new config/telemetry key that may carry a token,
  password, address, Wi-Fi name or signature is added to `SECRET_KEYS` / `NETWORK_KEYS` there (a test fails for a new `CONF_*TOKEN`,
  `*PASSWORD` or `*SECRET`). Identity (MAC, serial) is the only thing the bundle keeps on purpose.
- The event loop is never blocked, also by support code: file, process and package-metadata reads run in an executor
  (`tests/test_support_event_loop.py` guards the bundle).
- **Firmware contract changes** (the firmware repo owns `contract/ha_contract.json`; we keep a copy as `tests/fixtures/ha_contract.json`):
  run `python scripts/sync_contract.py` first. It copies the file and lists what changed (version, services, slices, events, keys, values,
  wire types); then run the tests: the ones that fail say what is left to implement. `tests/test_contract_sync.py` fails when the copy is
  stale (only when the firmware checkout sits next to this repo), when a typed key is not accounted for (parsed, or carried as text on
  purpose), and when the contract offers something not used and not listed as knowingly unused (today: service `resend_device_boot`,
  slice `identity`). Decided 2026-12-01: no code generation from the contract until a missed key has hurt twice.
- Home Assistant access tokens last 30 minutes and the panel stays open for hours. Anything that cannot use the websocket (the manual OTA
  upload) gets its Bearer token from `freshAccessToken` (refreshes a dying token, one retry after a 401); never read `hass.auth` directly.
- A websocket subscription that STARTS something is never resubscribed by the library after a reconnect (`resubscribe: false`); the panel
  re-watches instead (`supportSlice`).

### Checklist: reading a support bundle (what to look for before trusting it)
1. `manifest.json`: `slices` all `ok`, `capture.error` null, `restart` as asked, `parts` all `ok`, `redaction.scrubbed` sensible.
2. Leaks: no raw IPv4 (`grep -E '([0-9]{1,3}\.){3}[0-9]{1,3}'`), no `eyJ` / `ghp_`, no `id_block` / `auth_sig` value, no room names or other
   adapters' MACs and device names in `ha_log.txt`, `node.json`, `support_report.md`.
3. Noise: `ha_log.txt` mostly this adapter's own lines; no `Detected blocking call`, no `Overwriting panel`, no stale Repairs in
   `repairs.json`; `diag_stream.log` has no colour codes and, with restart first, shows the boot banner and the `BOOT -> WAIT_WIFI` states.
4. State: `bus_status`, `unstable_boots`, `setup_state`, `nvs_used` / `nvs_total`, `uptime_s` match what the panel showed.

## Done on 2026-12-01 (details in `git log`)
- Setup state / onboarding (contract v3), five steps (section below), plus the dev-reset script retired because it described a flash layout
  the firmware does not have.
- A manual OTA upload failing with a plain-HTML 413 was nginx's 1 MiB default in front of HA on the rig (fixed on the host with
  `scripts/ha_nginx_body_limit.sh`; the panel now explains it; `docs/testing_and_development.md` 3.1.1).
- HA's own "Download diagnostics" leaked the GitHub token (not redacted): fixed, one redaction policy for every export.
- **Support bundle** built and verified on the rig (below). Real bundles then exposed and got fixed: other ESPHome devices' traffic and other
  adapters' MACs in the log excerpt, room names in entity ids, the signed identity block, a browser version read as an IP, terminal colour
  codes, blocking I/O in the event loop, a stale `safe_recovery` Repairs issue, three "Overwriting panel" warnings (panel registered by
  every entry at once), and a page left open across an HA restart starting a collection (and an adapter restart) by itself.

## Open work

**Support bundle ("Collect diagnostics"): DONE, verified on the rig 2026-12-01**
`custom_components/linkerlabs/support/` (redaction, capture, snapshot, halog, bundle, archive, collector, sources), websocket
`support/collect|watch|cancel`, signed admin-only download view, panel dialog `features/support/` and `supportSlice`, issue form
`.github/ISSUE_TEMPLATE/bug_report.yml`. Job of phases (restarting) -> capturing (10/30/60 s, default 30) -> reading -> packaging -> ready;
the log is recorded BEFORE the adapter is read; redacted zip kept 10 minutes. Option "Restart the adapter first" (default off; refused
offline, on probation or while busy) records the startup. Known limits: a Wi-Fi name is hidden only when the adapter reported it in its
telemetry (an offline adapter's is unknown); other devices' lines are dropped by matching this adapter's MAC suffix and address. Open:
nothing; the newest fix (no auto-start after an HA restart, `7f1d983`) still wants one deploy with the panel left open to confirm.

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
- A Repairs issue `safe_recovery_<mac>` stayed open on a healthy adapter (only `safe_recovery_cleared` ended it). FIXED: a fresh board
  payload with `unstable_boots == 0` clears it (`NodeEventRouter.reconcile_safe_recovery`). Check on the rig that the issue is gone from Repairs.

**Found by the OTA bench (2026-12-02), fixed in HA, unit-tested only (not deployed, not seen on a board)**
- F2: a genuine rollback raised no alert (dedupe on `rollback_count`). The dedupe is gone; the alert stores the `boot_id`
  so the telemetry fallback cannot revive an alert dismissed during the same boot. Check: rogue cases R1 to R5 each alert.
- F3: `safe_recovery` stayed on a recovered node. A new `boot_id` now ends it, and `unstable_boots == 0` clears a stale
  flag without an open issue. Check: after R6 health is `ok`.
- Firmware (handled in the firmware session): a pending `safe_recovery_entered` can be delivered after the recovery ended,
  and `safe_recovery_cleared` is not retried.
- Left alone on purpose: an HA restart during safe recovery loses the flag (`device_boot` does not state it; the state
  lasts about 30 s).
- Open: F4 (`advanced_telemetry` keeps the boot's `trial_active` / `flash_status` after the commit).

**Encryption (`docs/encryption_handoff.md`, owner's decisions at its top)**
- Done, not deployed, not seen on a board: sections 1 to 5 (OTA password deleted, key read from the ESPHome entry,
  redaction, encrypted upload in HA and `push_ota.py`, `hacs.json` minimum 2026.10.0). Unit tests plus one interoperability
  run against ESPHome 2026.10.2 built for the host (handoff section 5).
- Check on the rig with the firmware spike: keyed install from the panel (target and manual file), wrong and missing key,
  and a support bundle read with the checklist above.
- Other repos: the jig installs `aioesphomeapi` and passes the key; the workspace `AGENTS.md` names that library exception.
- 8888 over Noise (`docs/diag_encryption_handoff.md`, 2026-12-03): built and deployed; the owner reports it works and the
  extracted diagnostics look fine. The factory jig follows. Not reported as checked on the rig: a wrong and a missing key,
  and setting a key while a plain terminal is open.
- Restart history (2026-12-03): one stored entry per new boot (`core/restart_history.py`, cap 200 per adapter, boot loops
  folded), shown in the Diagnostics tab, `restarts.json` in the bundle, the diagnostics download, and a logbook line for
  unexpected ones. Not deployed. Check on the rig: restart and update from the panel read as asked, a power cut as
  unexpected "Power On", the history survives an HA restart. A restart pressed on ESPHome's own button reads unexpected.
- Securing and details (2026-12-03): a new key in the ESPHome entry shows "Securing" until the adapter is back (at most
  60 s, `core/key_securing.py`); the details view has a security panel (`SecurityPanel.tsx`: verdict, then control,
  updates, diagnostics). Not reported as deployed. Check on the rig: how long "Securing" shows on first setup and on a
  renewed key; the panel inside Home Assistant, in the light theme and on a phone (previewed only in desktop dark).
- Next session, in order: deploy and check the line above; the firmware reset button (`docs/key_reset_handoff.md`), then
  the `key_needed` wording from its screens; ESPHome's lost-key screens for the user documentation; jig and production
  readers of 8888.
- Card (2026-12-03): a lock says whether ESPHome holds a key (`has_security_key`, `SecurityBadge.tsx`); the "Working" pill
  is gone from healthy cards (the dot says it). Deployed.
- Security key problem (2026-12-03): a pending ESPHome reauth is shown on the adapter with a link to ESPHome
  (`core/esphome_reauth.py`, polled every 5 s). Deployed; seen on the rig 2026-12-03: a dongle that lost its key shows
  "Security key problem", "The adapter lost its security key", the amber lock and "Open ESPHome"; the owner reports it works.
  "Open ESPHome" works and the owner renewed the key there. Open: ESPHome's screens for the user documentation, the
  `key_needed` case, the firmware reset button (`docs/key_reset_handoff.md`).

**Logging (2026-12-02)**
- The rig's `configuration.yaml` logs at `default: warning` (the debug block is gone; the old file is beside the config folder
  as `configuration.yaml.before-debug-removal-2026-12-02`). For the install lines, add `custom_components.linkerlabs: info`.
- Message cleanup done, not deployed: plain wording for an install (adapter, brand, version, encrypted or not, kept slot);
  discovery, device naming and the update's own restart moved to debug. Each adapter also logs whether ESPHome holds a key
  for it, and when that key appears, changes or goes away (never the key).

**Phase A leftover**
- Frontend identity labels: remove `genuine_calibrated` / `genuine_signed` / `bench_prototype` handling (`diagnosticsModel.ts`,
  `fleet/types.ts`, `dev.tsx`); identity statuses are `signed`, `unsigned`, `unknown_revision`. `hw_sku` string-only; keep numeric
  `identity_source` decode until `identity_source_name` exists (WP-ID-1c: check whether the names now arrive and the decode can go).

**Phase C leftover**
- Identity names (`hw_sku_name`, `identity_source_name`, WP-ID-1c keys are already accepted when present).

**Proposals not built**
- **Key state reported by the board** (proposed 2026-12-03, firmware contract change, not agreed with the firmware): today the lock
  and "Securing" are inferred from the ESPHome entry and from the adapter reconnecting. Proposal: `api_key_set` (bool) in
  `device_boot` and the `system` slice, plus an event `api_key_changed` (`has_key`) latched until delivered, because the board
  drops its sessions when the key changes. Never the key or anything derived from it. HA would then show the lock from the
  board's own statement, end "Securing" on confirmation, and flag a board and an entry that disagree. Costs: a contract version
  (HA compares it with `==`), and `device_boot` is at the full `EventPayload` capacity (48 keys), so it must be raised.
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

**HA guideline audit, device naming and setup walkthrough (2026-12-11, owner discussion; code reading plus the rig; proposals are NOT built)**
Owner order: (1) fix the naming, (2) then the setup walkthrough, (3) compliance quick wins, (4) isolate the ESPHome coupling. The naming
needs a decision that touches the firmware repo (read-only for this agent): propose, do not edit it.

*Built and deployed to the rig in this discussion (uncommitted):* a board leaves LinkerLabs when its ESPHome entry is removed
(`core/orphans.py`: `esphome_entry_id` recorded at setup, check 5 s after a device-registry `remove` and once at start; hand-added hosts
never auto-removed; `async_remove_entry` purges metadata and discovery state); panel "Remove from LinkerLabs"
(`linkerlabs/fleet/remove_node`, admin, refused during OTA; it never deletes ESPHome's entry); single-owner devices
(`get_device_owner_entry_id` reads only `DeviceEntry.config_entry_id`: HA 2026.10 warns on `config_entries` / `primary_config_entry`);
`scripts/deploy.py --clean` (backup tarball on the server, then wipes `custom_components/linkerlabs`). Verified on the rig (HA 2026.11.0,
`homeserver@192.168.3.14`, SSH key): loads, 3 boards registered, pairing recorded, no deprecation warnings, 15 entities still sit on the
ESPHome-owned devices. NOT run live: deleting an ESPHome entry (would remove a real board), the panel remove button in a browser. The rig
still holds 14 stale LinkerLabs entities of three old entries (`update.testing_...`, `button.living_room_...`, `button.bedroom_...`):
delete them in HA. Credentials never go into this repo (AGENTS.md 4.4).

*Audit against the quality scale (`docs/quality-scale-audit.md` is out of date; superseded by this block):*
- Bronze gaps: **test-before-setup** (`async_setup_entry` swallows every node-setup error and continues degraded, `__init__.py` ~278; HA
  expects `ConfigEntryNotReady`); **config-flow-test-coverage** (all tests run on stubbed HA modules).
- Silver gaps: **action-exceptions** (`ServiceValidationError` at `__init__.py` ~203 has no translation key). No reauth flow (ESPHome owns
  the key prompt on purpose).
- Gold gaps: **reconfiguration-flow** (no `async_step_reconfigure`); **exception-translations**; repair issues are not fixable (links
  only); **devices / stale-devices** deliberately non-standard (companion overlay, see below).
- Platinum: **strict-typing** (mypy not strict, no `py.typed`); no `quality_scale` in the manifest; no CI (`.github` has only issue
  templates). Possible double reload per options save (`OptionsFlowWithReload` plus the update listener): not confirmed.
- Not audited: appropriate-polling, entity-category / device-class, websession, the docs rules.
- Cross-integration coupling (HA docs neither forbid nor describe it; the risk is fragility): reads ESPHome's `noise_psk` and
  `runtime_data` (`esphome_key.py`, `node_presence.py`); drives ESPHome's config flow to adopt (`adoption.py`); rewrites the ESPHome
  device name, `configuration_url`, serial and its entry title (`device_registry.py`); purges entities. Entities sit on ESPHome's device
  through `self.device_entry`, which the 2026 device-registry post recommends for linking to a device you do not own, so that part is the
  closest to standard. Plan item 4: put every ESPHome touch behind one `esphome_bridge` module with defensive reads and tests.
- The "Configure" button of the device-less companion entry aborts ("unknown": the options flow needs a node).

*1. Device naming (investigated 2026-12-11; no change made):*
- **Firmware** (`openhvac-firmware`): `esphome.name` is `openhvac` with `name_add_mac_suffix: true` (`yaml/services/common.yaml:12`), so the
  hostname is `openhvac-<mac6>`, the only name that tells boards apart. `friendly_name` is `"<Brand> - OpenHVAC"` for every board of a
  brand (`toolchain/composer.py:72`) and the setup hotspot is `"${friendly_name} Setup"` (`common.yaml:146`): two boards of one brand in
  setup mode at once look the same. Not verified on a board: whether ESPHome appends the suffix to `friendly_name` or the SSID itself.
- **Why the integration renames** (`core/device_registry.py` `async_canonicalize_openhvac_device_name`, commit `3d4b301`, 2026-11-16):
  cosmetic. Unless the user set `name_by_user`, a name that starts with `openhvac` or ends in 5 to 6 hex characters becomes
  `"<Brand> - OpenHVAC"` (MAC suffix removed), plus `configuration_url` and serial; the ESPHome entry title is rewritten the same way.
  Nothing in the code needs that name.
- **Effects seen on the rig:** two Hisense boards are both "Hisense - OpenHVAC" (device and ESPHome entry title). Entity ids come from the
  device name at creation, so they collide (`_2`) or carry a stale brand: a device named Hisense has `button.living_room_mitsubishi_
  openhvac_restart_controller`. The name changes with the AC brand (a software choice) while the hardware is the same board. The panel
  card title comes from the same device name (`extract_device_friendly_name`, to be checked). In a fleet nobody can tell them apart
  except by area.
- **Proposal (owner to decide):** (A, recommended) HA code stops renaming ESPHome's device and entry. The firmware names the board
  brand-free and unique: `friendly_name` `"OpenHVAC"` so ESPHome's suffix gives `OpenHVAC 92C2D4` (hostname already `openhvac-92c2d4`),
  hotspot `"OpenHVAC 92C2D4 Setup"` (matches the board label and the jig QR), brand shown as model / sw_version / panel field, not in the
  name. Needs a firmware change (other repo: write it as instructions for that session, do not edit). (B) keep the rename but keep the
  suffix: `"<Brand> - OpenHVAC 92C2D4"`; still flips with the brand and still rewrites another integration's objects. The product is not
  deployed, so no migration of existing names (testers start in January). Keep `LinkerLabs OpenHVAC (92C2D4)` for the standalone device.
- **Research (2026-12-11, read from sources):** (1) HA's ESPHome integration rewrites the device registry name from the board's
  `friendly_name` (or `name`) on every connect (`homeassistant/components/esphome/manager.py` `_async_setup_device_registry`, summary of
  the source, not read line by line), and never writes `name_by_user`. So our rename is a tug of war we cannot win: ESPHome puts its
  name back at the next reconnect (likely why a rig device flipped from Hisense to Mitsubishi after a restart); a user's own
  `name_by_user` is the only name that sticks. (2) ESPHome docs: `friendly_name` is "used by Home Assistant as the integration and
  device name"; `name_add_mac_suffix` makes the hostname `<name>-aabbcc`; the docs do NOT say whether `friendly_name` or the hotspot name
  get the suffix: verify on a board before relying on it. (3) Shipped example verified: Home Assistant Voice PE (`esphome/home-assistant-
  voice-pe`): `name: home-assistant-voice`, `friendly_name: Home Assistant Voice`, `name_add_mac_suffix: true`, no custom AP name: product
  name plus per-unit suffix, no variant in the name. Apollo, Athom, Everything Presence, Shelly, Tasmota: NOT checked. (4) HA naming
  guidance: entity names short, HA puts the device name in front; entity ids are built from the names when the entity is first
  registered and are not regenerated on rename; no rule about manufacturer in a device name.
- Open: confirm A; who edits the firmware; whether the panel keeps showing brand next to the name; whether the Add step offers a "Name"
  (sets `name_by_user`, the user-owned field; area is already set that way).

*AGREED PACKAGE "stop being brittle" (owner, 2026-12-11; order 1..7; each item with tests, then `deploy --clean` and a rig check; nothing
committed by the agent).* Firmware side of the naming: `openhvac-firmware/docs/device_naming_handoff.md` (written, not built; the HA side
must work without it). Decisions: keep setting `configuration_url` and the serial on the ESPHome device (a panel link, not fought by
ESPHome); a failed node setup keeps the degraded card but is reported (activity record + Repairs issue), no `ConfigEntryNotReady`;
real-HA tests (`pytest-homeassistant-custom-component`, needs pip) are allowed in this repo only, as their own package afterwards.
1. Name-agnostic: stop renaming the ESPHome device name / entry title; panel `display_name` (user name, else HA name plus the MAC suffix
   when missing; replaces the suffix stripping in `node_serializer.extract_device_friendly_name`); board recognition from manufacturer,
   model, project name and the `openhvac-` hostname only (no free-text names, no `str(entry.data)`).
2. `scripts/rig_check.py` after each deploy (loaded, nodes = entries, no deprecation warnings, entities on the owner device, no duplicate
   names).
3. `core/esphome_bridge.py`: every ESPHome read/flow in one place, defensive, one activity record when a shape is unexpected.
4. One device-registry dispatcher with an event filter instead of five listeners.
5. Strict node lookup: exact by entry id and by MAC; drop the fuzzy matching in `hub.get_node`.
6. Failed node setup reported (narrow except, activity record, Repairs issue).
7. Options flow without the double reload; translated `flash_firmware` error.
Then, separately: the setup walkthrough (below), real-HA tests, CI.

*2. Setup walkthrough (after the naming; proposal, nothing built):* today the empty state is a static three-line list, the header has no
"Add adapter" button once a board exists (a new board shows only if discovered), a board that never appears gets no help, "setup" means
two things (the brand wizard, and the whole plug-in to done flow), and HA's own entry point is the dead "Configure". Plan: (a) an always
visible "Add adapter" in the panel header opening a guided dialog (plug in, join the setup Wi-Fi, finding it live from
`candidates_updated`, add with area, choose the brand with the existing `SetupDialog`, done); state comes from facts (candidate stage,
`node.setup`), never from the dialog; (b) after about 90 s without a candidate show a checklist (same network, ESPHome installed: cheap
pre-check, "add by IP" = the existing manual step); (c) companion entry "Configure" becomes a menu (open the panel / add an adapter) and
the panel takes a deep link `/openhvac?add=1`; (d) one wording for "set up" on cards and in the dialog. With unique hotspot names the
second step can name the exact network to join.

*3. Compliance quick wins:* translate the service exception; `async_step_reconfigure`; `ConfigEntryNotReady` for a failed node setup (the
node stays registered for the panel); check the double reload; CI with hassfest and the HACS action; real-HA tests (backlog item 3).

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

**PACKAGE "stop being brittle": DONE and deployed to the rig (2026-12-11, nothing committed).** All 7 items, each with tests;
`deploy --clean --check` and `scripts/rig_check.py` pass (3 of 3 boards loaded, log clean, 116 files match).

1. Name-agnostic: no rename of ESPHome's device or entry title any more (`async_link_device_to_panel` only sets the panel URL and
   serial once). The panel name is `core/display_name.py` (user name, else HA name + 6-char MAC tail). A board is recognised by
   manufacturer `linkerlabs` + model `openhvac*` or hostname `openhvac-*`, never by a free-text name.
2. `scripts/rig_check.py` (+ `deploy.py --check`): reads the rig (log since last start, registries, files); FAIL/WARN/PASS.
3. `core/esphome_bridge.py`: the only reader of ESPHome entries/`runtime_data` (guard test fails if another module reads them).
4. `core/registry_events.py`: one device-registry bus listener for the whole integration (filter must be a `@callback`: HA
   refused it on the rig while the stubbed tests passed, which is why the rig check exists).
5. `hub.get_node` is exact (entry id, node id, full MAC, host); hostname via `get_node_by_hostname` only when one board fits;
   the "only board answers to `all`" alias is gone.
6. A board that fails to start: narrow except, activity record `setup_failed`, Repairs issue `node_setup_failed` (cleared on a good
   start); a bug (not OSError/Timeout/Value/Key/Runtime) fails the entry and leaves no ghost card.
7. Options reload once (removed our own update listener; `OptionsFlowWithReload` reloads); `flash_firmware` error is translated.

Open: `tests/test_contract_sync.py` fails because the firmware's working copy has a newer `contract/ha_contract.json`
(`safe_recovery_entered.hvac_disabled` text -> bool); run `python scripts/sync_contract.py` when the firmware change is accepted.
Rig note: `docker logs --since` returns nothing on the rig, so the check cuts the log at the last HA start marker.

**REAL-HA TESTS: DONE (2026-12-11).** `tests_ha/` (10 tests) run in Docker with `python scripts/run_ha_tests.py`: companion load/unload,
board on the ESPHome device (name never rewritten), two boards, unload, real ESPHome-entry removal -> ours removed after 5 s,
hand-added board kept, one registry dispatcher, failed start -> real Repairs issue, bug -> SETUP_ERROR and no card, options reload
exactly once. Mutation check: dropping `@callback` on the bus filter fails all 10. Bugs found by it and fixed:
- `hub.async_teardown()` was never called (listeners, orphan timer, support jobs leaked; hub metadata not saved at stop):
  now runs on `EVENT_HOMEASSISTANT_STOP`.
- `available_brands` was `[None]` for a board with no brand yet: the options form crashed in HA's selector.
Next: CI (hassfest + HACS action + both suites), then the setup walkthrough.

**FAIL-SAFE VISIBILITY (2026-12-11).** Firmware 39b469a: in Safe Recovery the HVAC library is disabled (`mark_failed`), the count is
kept 5 min, it ends only by a requested restart, a power cycle or a new image; `safe_recovery_cleared` is no longer sent;
`safe_recovery_entered` carries `hvac_disabled`. Silent for the user = a climate that does nothing while the AC keeps its last state
and its own thermostat/remote. Now: `hvac_disabled` -> Repairs issue `hvac_disabled` (ERROR, says the AC is not controlled, runs on
its own, restart / unplug), health reason severity FAULT, panel label "AC not controlled" with the same plain text; the old
warning stays for firmware without the flag; every clear path (new boot, reconcile, cleared event) clears both issues. Not done
here (firmware/HA side): the ESPHome climate entity itself is not marked unavailable by the firmware, so its card still looks
usable; a user automation can watch the Repairs issue or the adapter's health.

**RENAME + BRAND CHIP (2026-12-11).** Rename = `name_by_user` on the adapter's HA device (`linkerlabs/fleet/rename_node`, "Rename" in
the card menu): the thermostat card, the device page and the panel follow it, ESPHome never overwrites it (real-HA test), entity ids
are NOT changed (automations). Blank = back to the default. The card and the modal title show the AC brand as a text chip.

**BRAND LOGOS: investigated, decision = text for now (2026-12-11).** What was found (sources are web pages, not legal advice):
- Simple Icons (a common source of logo SVGs) is CC0 for the files, but states that this does not cover the brands' trademarks;
  I could not confirm which of Daikin, Hisense, Midea, Panasonic, Mitsubishi Electric it includes.
- Trademark law lets a project NAME a product to identify it (nominative use). Policies of open-source foundations (Apache,
  HashiCorp, Meta) limit that to the word mark and ask not to use marks more prominently than needed; logos are the grey area.
- Midea's site terms forbid displaying its logos without permission; I found no terms text for the other four (not verified, not
  evidence of permission).
- Loading logos from the internet at run time contradicts the README ("100% local, no cloud") and fails on an offline LAN, so any
  logo would have to be bundled and redistributed in this public MIT repository.
- Using the logo "to represent the AC itself" is the strongest argument (identification, not branding of our product), but it does
  not remove the need for each owner's logo terms.
Decision: names only. If logos are wanted later: ask each brand (or check its published brand guidelines), bundle monochrome
marks with a "not affiliated" notice, never fetch them at run time, and ship them only for brands that agree.

**SETUP WALKTHROUGH: BUILT (2026-12-11), not yet clicked through in a browser.** Panel header "Add adapter" (always) and the empty
state button open `AddAdapterDialog` (`frontend/src/features/devices/addAdapter/`): Connect (plug in, join the setup Wi-Fi, "looking
for adapters", after 90 s a checklist: power, home Wi-Fi, same network, ESPHome installed, add by IP) -> Add (found adapters with area,
shared `useAdopt` with the grid card) -> Name (optional, the rename) -> Set up the AC (the same flow as the card, `useSetupFlow`, embedded in the dialog; 
ChangeAcDialog like the card's "Set up"). The step is computed from facts in `walkthrough.ts` (candidates, node with the same MAC,
`acSetupPending`), never from a counter. Companion entry "Configure" (options flow step `hub`) shows links to the panel and to
`/openhvac?add=1`, which the panel reads once and cleans from the address. Not done: naming the exact setup Wi-Fi (needs the unique
hotspot name from the firmware handoff), and "set up" still means two things in the card copy (wizard vs whole flow).

**KEY PROMPT AFTER DELETING AN ADAPTER: investigated, NOT fixed in code (2026-12-11).** Hisense `88:f1:55:93:4f:c8`: after its ESPHome entry
was deleted, adding it again asked for an encryption key, from the panel and from ESPHome's own screen. The board had no key
(hotspot page "Security key: Not set"; plain reply on 6053, plain stream on 8888). Facts from the rig's HA 2026.11.0 source and files:
- ESPHome saves a key it generated in `.storage/esphome.encryption_keys` (by MAC) and, on entry removal, wipes it from the board
  only for keys found there (`_async_clear_dynamic_encryption_key`); keys typed by hand are left on the board. On add it tries
  stored key, then dashboard key, then asks.
- The same ESPHome flow (one flow id) sat on `encryption_key` for 45 min and every adopt press resumed it ("needs_input").
  Aborting it (`DELETE /api/config/config_entries/flow/<id>`) and adding by IP created the entry at once, key generated and saved.
- Repeating the delete on the same board opened a clean `discovery_confirm` flow in 3 s: not reproducible on demand. Reading: a
  timing race in HA discovery at the delete (cf. core#188216), not firmware, not LinkerLabs.
- HA writes the key to the board first and saves its own copy after, so an interruption between the two leaves a keyed board with
  no saved key (a real lockout; hotspot "Reset security key" is the way out). Not proven for this board.
Tried and reverted by decision: an adopt-step workaround (probe the board with one plaintext hello; if it answers without a key,
abort the stale ESPHome flow and add by IP). Removed to keep the code clean; the README section "Deleted an adapter and Home Assistant
asks for its encryption key?" carries the findings and the manual way out. Open: report the stale flow upstream; a clean reproduction
needs a delete while HA discovery races the wipe.

**DEVICE AUTHENTICITY: HA VERIFIER BUILT (2026-12-11).** `core/authenticity.py` verifies the jig's Ed25519 signature over
`b"OHVC-DEV-ID-MAC" || block[0:32] || mac` with the published production key (`PUBLIC_KEYS[0]`, derived from the jig's
`master_signing.key`, equals `expected_public_key` in the jig config). Results `verified / invalid / unsigned / unknown_key / unknown`
in the node as `authenticity {status,label}`; card shield (green genuine, warning when a signature fails, nothing for community
boards), Diagnostics "Authenticity" row. A label only: never gates setup, control or OTA. Test vector equals the jig's doc 16
(signature `4eee2cbc12609c83...437a00e`). Not done: repair issue for two entries reporting one MAC; rig boards signed before the
MAC binding show "Not verified" until re-provisioned on the jig.
