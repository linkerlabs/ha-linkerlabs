# 10. Developing and testing

> **In one minute.** Four layers of tests, cheapest first: stubbed unit tests, the frontend suite, real-Home-Assistant tests in
> Docker, and a deploy to a real rig with a real board. A change is not done until the layer that can see its risk has run.
> The first three need no hardware; the last has a [checklist](hardware-test-checklist.md).

[← Diagnostics and support](09-diagnostics-and-support.md)

## The test layers

| Layer | Run | Sees | Cannot see |
| :--- | :--- | :--- | :--- |
| **1. Unit tests** (`tests/`, about 60 files) | `pytest` | Domain logic, state machines, the OTA wire protocol against a loopback server, redaction, contract sync | Home Assistant itself: it is **stubbed**, so a changed API or a rule HA enforces passes unseen |
| **2. Frontend tests** (`frontend/src/__tests__`) | `cd frontend && npm test` | Pure model and formatter functions, the fleet reducer, copy | Rendering in a real browser |
| **3. Real Home Assistant tests** (`tests_ha/`) | `python scripts/run_ha_tests.py` | Registries, config entries, timers, decorators against a **real** HA core in Docker | Real boards and real mDNS |
| **4. The rig** | `python scripts/deploy.py`, then `python scripts/rig_check.py` | Real HA, real network, real board | Nothing, but it is slow and manual |

Layer 3 exists because layer 1 once passed 632 tests while a real rule (an `event_filter` must be a `@callback`) broke the rig.
Run it before any deploy that touches registries, entries, timers or decorators. It builds a Docker image with Python 3.14 and
`pytest-homeassistant`, Home Assistant's own test package; nothing is installed on your machine. `--ha stable` (the default),
`--ha beta` or `--ha 2026.11.0` picks the release, and a deprecation that points at the integration fails the test. **Do not mix
the suites:** `tests_ha/` needs the real `homeassistant`, `tests/` needs it stubbed.

Also gate every change with:

* `hassfest` (manifest, `strings.json`, `icons.json`, services): `docker run --rm -v "<repo>:/github/workspace" ghcr.io/home-assistant/hassfest:latest`
* `cd frontend && npm run build` (palette check, `tsc` with `noUnusedLocals`, bundle) and `npm run lint:palette`
* `python scripts/check_docs.py` (links, paths and reachability of these documents)
* `ruff` (configured in `pyproject.toml`)

### CI, and coverage

`.github/workflows/checks.yml` is **manual only** while the project is in development: nothing runs on push. Start it from the
Actions tab (*Run workflow*) or with `gh workflow run checks.yml`, and tick the jobs you want: lint, unit tests, real-HA tests,
hassfest, HACS, panel (including that `dist/` is the build of `src/`), docs, and coverage (off by default, it is slower). To make it
automatic later, add `push` and `pull_request` triggers to the `on:` block.

Coverage is measured in CI only (`coverage` for Python, `@vitest/coverage-v8` for the panel; nothing is installed locally).
`scripts/coverage_badge.py` prints the two percentages and the badge lines in the job summary; run it with `--write` on the
downloaded results to update the README badges, then commit. The badge is a static image of a measured number, with no third-party
service.

### Scenario tests

Bugs in this integration live **between** states, not inside functions, so some tests walk a device through a whole journey on
an in-memory loopback board with a fast-forwarded clock: `tests/test_scenario_ota.py` (flash, probation, rollback, cancel) and
`tests/test_scenario_presence.py` (silent drop, backoff, instant recovery). The principles are the same for new ones:

1. No hardware: loopback TCP on `127.0.0.1` and mocked HTTP.
2. Temporal dilation: a 60 s cooldown must cost milliseconds.
3. Cross-engine invariants: a state in one engine (a rollback) never leaks into another (OTA progress).
4. Every step must push a payload that matches the panel's schema.

Two more scenario pipelines were designed and are not written yet: **fleet bulkhead** (batch updates with one board failing
must not stop the others) and **adaptive telemetry** (the focus cadence, [chapter 3](03-data-flow.md#tier-3-on-demand)).

### The contract sync test

`tests/fixtures/ha_contract.json` is a verbatim copy of the firmware's `contract/ha_contract.json`. When the firmware contract
changes, run `python scripts/sync_contract.py` (it copies the file and lists what changed; `--check` only reports) and fix what
the tests then flag. Every enumerated value in the contract must have a label or an explicit "show raw" decision, and an unknown
value must never raise.

## The rig

A rig is a Home Assistant on the **same LAN as the boards**, with real mDNS. It is the gold standard; Docker Desktop on Windows
is the fallback for UI work only (no multicast).

| Rig | Discovery | OTA | Use |
| :--- | :--- | :--- | :--- |
| **Remote Linux host** (Docker, `network_mode: host`) | real mDNS | real | Primary development and end-to-end validation |
| **Local Docker** (`ha-dev`, port-mapped) | manual IP only | real outbound TCP | UI scaffolding and isolated debugging |
| **Loopback** (`pytest`) | synthetic | simulated | Regression and wire-protocol tests |

Addresses, the SSH target, the remote path and the bench board's MAC live in `scripts/dev_config.py`; override them without
touching tracked files in `scripts/dev_config.local.json` (git-ignored). **Credentials never go into the repository:** use SSH keys,
and give `sudo` through the environment or a `NOPASSWD` rule limited to the Docker commands.

| Script | Purpose |
| :--- | :--- |
| `deploy.py` | Builds the frontend, syncs `custom_components/linkerlabs` to the rig, restarts the container and tails the log. `--clean` first backs up and removes the old folder (so renamed files do not linger); `--check` verifies; `--test-bypass` builds a bundle with the panel's own guards off, for hardware tests only, never to be shipped |
| `rig_check.py` | Read-only PASS/WARN/FAIL checks of the **real** HA after a deploy (log since start, registries, files). Exit 1 on any FAIL |
| `monitor.py` | Live, coloured, filtered log of the rig's HA (`--all`, `--grep`, `--tail`) |
| `unpair_ha_device.py` | Stops HA, backs up and purges a board's entries and registry rows, restarts, so the board is discovered fresh |
| `reset_local_rig.py` | Wipes the local `ha-dev` `.storage` and restarts it in seconds |
| `push_ota.py` | Pushes an `.ota.bin` to a board on 3232 with **no Home Assistant in the loop**, using the integration's own client. A keyed board needs the key in `OPENHVAC_OTA_NOISE_PSK` (never on the command line) |
| `deploy_token.py` | Provisions a GitHub token for the integration on the rig |
| `sync_contract.py`, `run_ha_tests.py`, `check_docs.py` | As above |
| `ha_nginx_body_limit.sh` | See the finding below |

### A clean discovery cycle

Both sides keep state: the board caches Wi-Fi in its NVS, and Home Assistant caches discovered, adopted and ignored devices.

1. **Forget the board in Home Assistant:** delete the device in the UI, or `python scripts/unpair_ha_device.py --mac <mac>`.
2. **Make the board announce itself:** *Restart* in the panel, or cycle its power.
3. **Watch the panel** offer it as *New OpenHVAC adapter found*.

To start a board from the out-of-the-box state use **Factory reset** in the panel ([chapter 4](04-adding-an-adapter.md#starting-over)).

> **Never `esptool erase_flash`.** It wipes the read-only `factory_data` partition (`0x3FF000`): the board's identity, serial and
> factory calibration, which only the factory tooling can restore. A board that cannot be reached is re-flashed by cable through
> its test pads (the board has no USB port, see [flashing](https://github.com/LinkerLabs/openhvac/blob/main/docs/flashing.md)), never erased; a factory-signed
> unit gets its factory image.

### Drive the integration from outside

The OTA bench (a private tool that cuts power mid-update and records both sides) needs **no change** in this repository: it is a
client of APIs that exist. Treat them as a stable surface and change them knowingly:

| What | How | Admin |
| :--- | :--- | :-: |
| Board events | WebSocket `subscribe_events`, `event_type: esphome.openhvac_event`; filter by `data.mac` | no |
| Node state | `linkerlabs/fleet/get_devices` (`managed_nodes[]`, with `ota_state`, `ota_progress`, `failures`, `rollback_alert`) or `fleet/subscribe` | yes |
| Activity trail | `linkerlabs/fleet/get_activity` `{entry_id, source?, limit?}` | yes |
| Install a catalog image | `linkerlabs/fleet/flash_node` `{entry_id, target_brand?, target_version?}`: returns at once, the outcome is on the node | yes |
| Install a local image | `POST /api/linkerlabs/ota_upload?filename=<name>` (raw body or multipart `file`) returns a `staging_id`; then `linkerlabs/fleet/flash_manual` `{entry_id, staging_id}`. No catalog or GitHub needed | yes |
| Call a board service | `call_service` on domain `esphome`, service `<node>_<name>` ([chapter 3](03-data-flow.md#services-the-board-offers)) | per user |
| HA log | `GET /api/error_log` | yes |

Use a long-lived token of an admin user, kept in a user environment variable and never in a repository, doc or bundle. Filter by
the bench board's MAC (lower-case, colon form) because several boards may share the rig. A local build is **not** installable from
the catalog path unless `channels.json` lists its exact version and SHA-256, so use the manual path for bench images.

### Finding: a reverse proxy can reject OTA uploads

A manual upload failed with HTTP **413** because an nginx in front of Home Assistant allowed only 1 MiB and an `.ota.bin` is about
1.05 MB. It is told apart from our own limits: Home Assistant's is 16 MiB, our ceiling is 1,984 KB and we reply with JSON `400`
(the panel shows the exact "413" wording only when the reply is not JSON). Fix it with `client_max_body_size 4m;` in the Home
Assistant server block; `scripts/ha_nginx_body_limit.sh` does that safely (backup, `nginx -t`, restore on failure, `reload` never
`restart`). Users who run Home Assistant behind their own proxy hit the same wall with every image, which is why the panel words
it. Always compare against the URL in the browser's Network tab: the proxy and port 8123 behave differently.

## Verification before you say "done"

- [ ] Network I/O is `async` (`aiohttp`/`asyncio`); nothing blocks the loop
- [ ] Every entity unique ID derives from the MAC; diagnostic entities carry `EntityCategory.DIAGNOSTIC`
- [ ] No `update` or `select` platform was added; maintenance actions never touch OTA progress
- [ ] A new state exists in Python **and** TypeScript, with text in `copy.ts`; a missing value renders `—`
- [ ] User-facing strings are in `strings.json` and `translations/en.json`
- [ ] A new key that may hold a secret or a name is in `support/redaction.py`
- [ ] `pytest`, `npm test`, `npm run build`, `hassfest` and `check_docs.py` pass; layer 3 ran if registries or timers changed
- [ ] After a change to board behaviour, setup or OTA: a diagnostics file from the real rig was collected and read for leaks and new warnings
- [ ] No commit or push without the owner's explicit request

---

**Next:** [11. Quality and lessons](11-quality-and-lessons.md)  ·  [Map of all documents](README.md)
