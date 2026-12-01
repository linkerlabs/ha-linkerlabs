# Handoff from the firmware repo: setup state (onboarding flag), factory reset and NVS statistics, contract v3

Written 2026-12-01 by the firmware session. **Decisions are final (owner, 2026-12-01); firmware is NOT implemented yet.**
Firmware spec: `openhvac-firmware/docs/indepth/setup_state_wp_setup1.md` (package WP-SETUP-1). The authoritative contract is
`openhvac-firmware/contract/ha_contract.json`, which goes to `contract_version: 3` when the package lands. No legacy and no
compatibility path on either side (no devices in the field). Firmware and this integration move in lockstep.

Scope split: the firmware session does `openhvac-firmware` and the `openhvac-production` docs; this repository (the integration) and
`openhvac-factory-jig` are done by their own sessions from handoffs like this one.

## 1. What the feature is, in one paragraph

Every dongle leaves the factory flashed with the **Mitsubishi** image and no Wi-Fi. The customer joins it to their Wi-Fi (setup AP /
captive portal), HA discovers it, and HA runs the onboarding: choose the brand (and recipe), switch brand by OTA when it is not
Mitsubishi, wait for the new image to be **committed**, then tell the board "setup is done" with `complete_setup`. The board keeps one
durable bit for this (`setup_state`: `virgin` / `configured`) so HA knows whether to raise the onboarding. The bit is **advisory**:
it never blocks the HVAC driver, the UART or anything else on the board. HA can also send the board back to `virgin` (two scopes).

## 2. Contract changes (firmware side, summary)

| Item | Detail |
| :--- | :--- |
| `contract_version` | **3**. `node_boot.py` compares with equality (`version == CONTRACT_VERSION`) and raises the `CONTRACT_VERSION` repair issue otherwise, so `const.py: CONTRACT_VERSION` must become 3 in the same release as the firmware (and a v3 firmware with a v2 HA shows the issue, as designed). |
| `device_boot` | one new key, always present: `setup_state` = `virgin` \| `configured`. Now 33 to **48** keys (the firmware payload is full at 48). |
| `request_telemetry` `system` | new `setup_state` (same values) plus the conditional NVS statistics `nvs_used`, `nvs_free`, `nvs_total` (int, entries of 32 B in the `nvs` partition) and `nvs_ns` (int, namespace count); all four are omitted when the board cannot read them. Read on demand: do not poll the slice for them. |
| new service `complete_setup` | no variables. Idempotent: when the board is already `configured` nothing is written. |
| new service `factory_reset` | variables `confirm: string` and `scope: string`; `confirm` must be exactly `FACTORY_RESET`, `scope` exactly `setup` or `full` (no default). Anything else is refused silently (log on the board, no event): keep your timeout. |
| new event `setup_state_changed` | immediate, checked delivery. Keys: `state` (`virgin` \| `configured`), `source` (`complete` \| `reset_setup` \| `reset_full`), `changed` (bool), `persisted` (bool). Wire values are strings like every event; `changed` and `persisted` are `true` / `false`. |
| unchanged | `static`, `identity`, `live`, `ota`, `power`, `bus`, `history`, every other event and service. |

Service names are looked up like the others (`SERVICE_SUFFIX_COMPLETE_SETUP = "complete_setup"`, `SERVICE_SUFFIX_FACTORY_RESET =
"factory_reset"`); `tests/test_ha_contract.py` on the firmware side already checks that your `SERVICE_SUFFIX_*` constants exist in the contract
when this repository sits next to it.

### 2.1 Event semantics

| `source` | When | `changed` | `persisted` | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `complete` | answer to `complete_setup` | `true` on the `virgin` to `configured` transition, `false` when it was already `configured` or the write failed | `true` unless the NVS write failed | A failed write leaves the board `virgin` (`state=virgin`, `persisted=false`): call again or tell the user. |
| `reset_setup` | answer to `factory_reset scope=setup` | `true` | `true`, or `false` when a step failed (board state unchanged from that step on) | The board does **not** restart and stays on Wi-Fi. A `recipe_changed source=reset` event arrives as well (the recipe goes back to the compiled brand profile). |
| `reset_full` | answer to `factory_reset scope=full` | `true` | same | Best effort: the board restarts about 1 s later and may drop the event. **The authoritative signal is the next `device_boot` (`setup_state=virgin`)**, which only arrives after the user has re-entered Wi-Fi through the setup AP. |

The event is an acknowledgement, not the source of truth: always reconcile with `device_boot.setup_state` (and `resend_device_boot` if
you suspect a miss).

## 3. What HA should do

### 3.1 Onboarding

1. **Gate on `contract_version >= 3`.** Below that, show nothing about setup state (the board predates the feature).
2. **Raise the onboarding when `device_boot.setup_state == "virgin"`.** Re-evaluate on every `device_boot` (dedupe one-shot work per
   `boot_id` as today) and on `setup_state_changed`. Never decide from `brand`, `recipe` or the bus verdict: a virgin board runs the
   Mitsubishi image and its bus verdict is normally `cable_disconnected` on a non-Mitsubishi unit; that is expected, not a fault.
3. Wizard: brand (and recipe) selection, then, when the chosen brand differs from the running one, the OTA of that brand
   (existing `channels.json` flow, existing probation handling).
4. **Call `complete_setup` only after the new image is committed**: `flash_stability_sealed` (or `device_boot` with
   `trial_active=false` and `kind=brand_switch` after the seal). If you call it earlier and the trial rolls back, the board is
   `configured` while still running the old brand. If the brand does not change, call it when the wizard finishes.
5. Treat `setup_state_changed source=complete state=configured` as success; on `persisted=false` offer a retry.
6. **Adopting a board that is already `virgin` but was never onboarded by this integration (DIY, bench)**: run the same flow or at
   least finish with `complete_setup`, so the bit is meaningful. A DIY board that never meets this integration simply stays `virgin`;
   that changes nothing on the board.

### 3.2 Two reset actions

| UI action | Call | What the user must be told |
| :--- | :--- | :--- |
| "Re-run setup" | `factory_reset(confirm="FACTORY_RESET", scope="setup")` | Erases the saved recipe and the setup bit; Wi-Fi is kept; the unit stays online; the onboarding starts again. |
| "Factory reset" | `factory_reset(confirm="FACTORY_RESET", scope="full")` | Also erases the Wi-Fi credentials and restarts: the unit goes **offline** until someone connects to its setup AP (`<name> Setup`) and enters Wi-Fi again, which needs physical proximity. |

- **Disable "Factory reset" (`scope=full`) while `trial_active` is true** (the board refuses it then, silently). "Re-run setup" is allowed
  during a trial.
- Neither action changes the installed brand, the firmware, the identity or the firmware history. After a full reset the next boot
  reports `kind=none` (not `first_install`).
- Ask for an explicit confirmation in the UI; the `confirm` string is only a guard against accidents, not a security measure (the
  API has no authentication yet, tracked as a separate security package).

### 3.3 NVS statistics

Optional diagnostic: show `nvs_used / nvs_total` in the support report (read the `system` slice on demand, for example when the
report is built). A healthy board uses a few dozen entries of roughly 500; there is no threshold to alert on yet.

## 4. Things to check on your side

- `scripts/reset_device.py` is a dev-only tool and looks stale: `dev_config.py` has `PARTITION_NVS_SIZE = 0x4000` while the firmware `nvs`
  partition is `0x5000` (`yaml/board/partitions.csv`), so the last 4 KB page survives, and it still talks about `factory_cal` at `0xf000`.
  Not part of any factory flow (flashing `factory.bin` already overwrites the NVS). Fix the size from the partition table or retire it; still
  **never** `erase_flash` (it wipes `factory_data` at `0x3FF000`).
- The recipe flow (`node_recipe.py`) keeps working unchanged. A `scope=setup` reset reuses `reset_hvac_config` internally, so your
  `recipe_changed source=reset` handling covers it; do not also call `reset_hvac_config` yourself for that case.
- The firmware keeps the flag in its own NVS namespace, so `reset_hvac_config`, `apply_hvac_recipe` and the brand-switch commit never
  touch it.

## 5. Acceptance (real board, after firmware lands; mirrors firmware spec section 11)

1. Any board that never completed setup (freshly factory-flashed, or simply updated by OTA to this firmware): `device_boot.setup_state=virgin`;
   the onboarding is offered. No erase is needed.
2. `complete_setup`: event `source=complete changed=true persisted=true`; after a power cycle `setup_state=configured`; no onboarding.
3. `complete_setup` again: `changed=false`.
4. Apply a recipe, reset the recipe, and run a Mitsubishi to Daikin to Mitsubishi brand switch: `setup_state` stays `configured`.
5. `scope=setup`: the board stays online, `recipe_changed source=reset` then `setup_state_changed source=reset_setup`, `setup_state=virgin`,
   the onboarding is offered again.
6. `scope=full`: the board restarts, the setup AP appears, after re-entering Wi-Fi `device_boot` shows `setup_state=virgin` and `kind=none`.
7. A wrong `confirm` or an unknown `scope`: nothing happens (your call times out).
8. `scope=full` during an OTA trial: nothing happens; your button is disabled anyway.

## 6. Unit-test rows for HA (replay against the contract; no board needed)

| Input | Expected |
| :--- | :--- |
| `device_boot` v3 with `setup_state=virgin` | onboarding raised |
| `device_boot` v3 with `setup_state=configured` | no onboarding |
| `device_boot` v2 (no `setup_state`) | contract-version issue (equality check), no setup logic |
| `setup_state_changed source=complete changed=true persisted=true` | node marked configured, wizard finishes |
| `setup_state_changed source=complete state=virgin persisted=false` | retry offered |
| `setup_state_changed source=reset_full` followed by connection loss | no error; the unit is shown offline until the next `device_boot` |
| `trial_active=true` | "Factory reset" disabled, "Re-run setup" enabled |
