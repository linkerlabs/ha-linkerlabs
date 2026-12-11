# OTA bench: what it reads from Home Assistant (no HA work required)

Rewritten 2026-11-28. **The bench needs no change in this repo.** It is a client of APIs that exist today.
- Context: a program in the jig repo runs OTA scenarios on a real board, pushes firmware without HA (`scripts/push_ota.py`),
  cuts the board's power, and records the board's UART/TCP output plus HA's view of the same run. An analyst agent then judges
  each case from the bundle. HA is both a witness (its view is recorded) and a system under test.
- Jig spec (how the tool works): `RP2040_HVAC_Jig/doc/18_OTA_BENCH_RECORDER_HANDOFF.md`.
- Expected behaviour per case (A1..E1, including what HA must show): `openhvac-firmware/docs/indepth/ota_bench_cases.md`. Not repeated here.

## 1. Read-only contract (verified against the code, 2026-11-28)

Auth: long-lived token of an **admin** user (see live facts below). No login flow, no token caching, never in a repo or a log.

| What | Exact request | Admin | Fields the bench uses |
| :--- | :--- | :--- | :--- |
| Board events | ws `subscribe_events`, `event_type: "esphome.openhvac_event"` (the integration listens to the same name, `core/node_events.py` `EVENT_NAMES`) | no | `data.mac`, `data.event` plus the event's own keys; `time_fired` |
| Node state | ws `{"type": "linkerlabs/fleet/get_devices"}` (`WS_TYPE_GET_FLEET`) | yes | result `managed_nodes[]` (others: `product`, `fleet_count`, `unmanaged_candidates`, `summary`, `catalog`, `focused_node_id(s)`). Node keys: `entry_id`, `node_id`, `name`, `mac`, `clean_mac`, `host`, `brand`, `installed_version`, `active_slot`, `is_online`, `presence_state`, `ota_state`, `ota_in_progress`, `ota_progress`, `status_message`, `flash_status`, `trial_active`, `trial_remaining_s`, `fail_reason`, `health`, `health_reasons`, `ac_response`, `previous_firmware` (`status`, `can_revert`, ...), `failures`, `rollback_alert`, `has_rollback_alert`, `official_build`, `bus_status`, `recipe`, `advanced_telemetry` (merged raw slices) |
| Activity trail | ws `{"type": "linkerlabs/fleet/get_activity", "entry_id": <entry_id>, "source"?: ..., "limit"?: 1..300}` | yes | `result.entries[]`, oldest first, each `{first_at, at, count, source, event, fields}`; ring buffer of 300 per node, repeats folded (`count`). No `since` parameter: read the whole trail |
| Call a board service | ws `call_service`, domain `esphome`, service `<node>_rollback_boot_slot` or `<node>_apply_hvac_recipe` (suffixes `SERVICE_SUFFIX_*` in `const.py`) | HA user permissions (the admin token covers it) | see below |
| Restart HA | ws `call_service` `homeassistant.restart` | yes | none |
| HA log | REST `GET /api/error_log` (plain text), before and after a run | yes | new lines only; the activity mirror logs at DEBUG as `<label> <source> <event> k=v ...` on logger `custom_components.linkerlabs.activity` |

**Live facts (verified 2026-11-28 by the firmware session).** HA at `http://192.168.3.14:8123`. The bench uses an admin user
without MFA; the long-lived token "ota-bench" lives only in the Windows user env var `OPENHVAC_BENCH_HA_TOKEN` on the bench PC
(never in a repo, doc or bundle). Three OpenHVAC boards share this HA: the bench board `88:f1:55:93:63:a8` (node_id
`openhvac_88f1559363a8`, 192.168.3.150 via DHCP, Mitsubishi) and two Hisense boards `88:f1:55:93:4f:c8`, `88:f1:55:92:c2:d4`.
The bench MUST filter `esphome.openhvac_event` (`data.mac`) and `managed_nodes[]` (`mac`) by the bench MAC, compared lower-case in
colon form, and ignore the others.

**Service name `<node>`.** Seen: `esphome.openhvac_9363a8_rollback_boot_slot`, `esphome.openhvac_9363a8_apply_hvac_recipe`.
Rule: `<node>` = `openhvac_` + last 6 hex digits of the MAC (lower-case); it is NOT the `node_id`. Evidence: firmware
`yaml/services/common.yaml` has `esphome: name: ${name}` with `name_add_mac_suffix: true`, and the composer sets `name: "openhvac"`
(`toolchain/composer.py`), so ESPHome names the device `openhvac-9363a8`; its services are `<name with - as _>_<suffix>`.
`NodeRPC.resolve_esphome_service_name` (`core/node_rpc.py`) scans `hass.services` for `esphome` services ending in the suffix and
accepts the first containing the full clean MAC or the 6-hex MAC suffix (`mac_suffix`, `DEFAULT_MAC_SUFFIX_LEN`; this matches
`9363a8`), then the parent device slug, then the sole candidate. So HA finds it by MAC suffix. The bench should compute the name
by the rule above; `ha.esphome_node` is only an override.

`scripts/push_ota.py <ip> <file> [--port 3232] [--key-env NAME | --plain]` (output the bench parses; exit 0 ok, 1 transfer failed,
or the named key variable is missing, 2 file not found). The key of a keyed board comes from `OPENHVAC_OTA_NOISE_PSK`
(`docs/encryption_handoff.md` section 3):
- progress, stdout, every 10 %: `  50.0 %  ( 3.9 s)`
- failure, stderr: `FAILED: <ExceptionType>: <message> (code=<code>, stage=<stage>)`
- success, stdout: `Transfer accepted in <s> s. The board reboots by itself.`

## 2. Findings
HA bugs found by bench runs go into `docs/ota_trial_and_rollback_handoff.md` (sections 8-10 known, 11 bench findings), not here.

## 2b. Install via HA (optional path `push(via="ha")`)

Finding: there is **no HA `update` entity and no `async_install`**. The real user path is the panel, which calls admin ws commands
(`websocket/handlers/firmware.py`); the bench can call the same ones, so HA's install flow is exercised for real.
- **A. Catalog install** `{"type":"linkerlabs/fleet/flash_node","entry_id":E,"target_brand"?,"target_version"?}`. Returns at once
  (`flashing_started`); the work runs as a background task (`NodeOtaManager.async_flash_target_firmware`). Image X must be
  resolvable from `channels.json` (brand + version, with `sha256`) and fetched from there: the `.storage/openhvac_cache/<tag>/<file>`
  or flat `.storage/openhvac_cache/<file>` copy is used only if its SHA-256 equals the catalog's, else GitHub download. The
  `releases/v<ver>/` folder that `build_production.py --sync-ha` fills (plus `channels.json`) is NOT read for binaries
  (`releases_dir` is stored, never used), so sync-ha does not feed an install. To test a local build: place the `.ota.bin` in
  `<HA config>/.storage/openhvac_cache/` AND make the HA-visible `channels.json` list that exact version and sha256 (hard on a
  bench; prefer B).
- **B. Manual install (recommended for the bench)**: `POST /api/linkerlabs/ota_upload?filename=<name>` (admin Bearer token, body =
  raw `.ota.bin`, or multipart field `file`; max `MAX_OTA_BINARY_SIZE_BYTES`) returns `staging_id` + `metadata` (brand, version,
  validated by `ManualOtaManager`, TTL `STAGING_TTL_SEC`); then ws `{"type":"linkerlabs/fleet/flash_manual","entry_id":E,
  "staging_id":S}`. The staged file is deleted after the run. Any local image X works; no catalog or GitHub needed.
- **Observe**: ws `fleet/subscribe` pushes `ota_progress` payloads (`state`, `progress`, `status`, `flash_status`), or poll
  `get_devices`: `ota_state` (`OtaState`: preflight, downloading, verifying, flashing, rebooting, verifying_slot, awaiting_ac,
  completed, failed), `ota_in_progress`, `ota_progress` (0-100), `status_message`, `flash_status`, `failures` (typed `FailureCode`
  with stage/progress, e.g. `connection_lost`, `board_unreachable`, `verification_failed`, `file_not_found`, `checksum_mismatch`),
  `rollback_alert`. Every state change also lands in the activity trail (source `ota`, event `state`, `fields.state`). The ws result
  never carries the outcome (background task): the bench must read node keys. `fleet/cancel_flash` cancels HA's own stream only.
- **Cut at about 50 %: feasible.** HA streams over the same port 3232; the bench watches `ota_progress >= 50` with `ota_state ==
  flashing` (event or poll) and cuts jig power. Expect `failures` OTA entry with `connection_lost` or `timeout` at stage `flashing`,
  and after power returns the normal reboot/settle path. Poll granularity limits precision; use the board UART for the exact cut.
- **Preconditions**: node online, no other flash running, `entry_id` from `managed_nodes[]`.
- **Optional HA items (no code now)**: a final-outcome ws event (today only node keys); `releases/v<ver>/` as an install source so
  `--sync-ha` can feed installs.

## 3. Optional nice-to-haves (not required, the bench works without them)

- `push_ota.py`: a final machine line `RESULT {...}` and `--progress-step N` (today: fixed 10 %, enough for the 50 % cut).
- `scripts/dev_config.py`: `BENCH_DEVICE_IP` default (`192.168.3.214`) is stale (bench board is now 192.168.3.150); overridable already.
- Pin the node keys of section 1 with a test over `serialize_fleet_node`, and the activity entry shape, so a rename names the bench impact.
