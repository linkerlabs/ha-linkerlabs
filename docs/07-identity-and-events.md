# 7. Identity and events: the board's promises, and ours

> **In one minute.** On every connect the board states who it is and what it runs (`device_boot`). We **replace** our picture
> of it from that message, do the one-time work (log a change, check the AC) **once per boot**, and then follow the board's
> events. This chapter is the set of rules that keep that picture honest, plus the Home Assistant events you can build
> automations on.

[← Security](06-security.md)

## What the board promises

* **`device_boot` comes first on every Native API connect**, also after a Home Assistant restart or a Wi-Fi flap, rebuilt from
  live state each time. It carries identity, build, brand, recipe, the other firmware slot, trial state, setup state and the
  bus verdict. `boot_id` (16 hex digits, random per boot) identifies the boot.
* **Events follow in chronological order**, latched on the board and re-sent until a client with an action subscription has
  really received them, so a late arrival is not a loss.
* **Every event value may be a string** (`"17"`, `"true"`); we coerce through `core/wire.py`.
* The contract itself, with all keys and allowed values, is the firmware's `contract/ha_contract.json`
  ([chapter 3](03-data-flow.md#the-contract)).

## What we promise in return

### 1. Replace, never merge

A new `device_boot` **replaces** every key it covers (`BOOT_STATE_KEYS`). A key the board leaves out means "not applicable
now", never "keep the old value". The same rule holds for every telemetry slice: a slice replaces, it does not merge. This is
what ended a family of bugs where a stale `trial_remaining_s` or `failed_slot` survived into the next boot.

### 2. Do one-time work once

| What | Deduplicated on |
| :--- | :--- |
| The state update | applied every time; cheap and idempotent |
| New-boot handling (clear stale safe-recovery issues, end an orphaned "rebooting") | `boot_id` |
| Logbook entry and AC check for a firmware change | (`kind`, `from_sha`, `commit`), because the board reports a change at least once: a reset before delivery repeats it under a new `boot_id` |
| Restart bookkeeping | `boot_id`, persisted per MAC so a Home Assistant restart does not log it again |

### 3. Show the board's words

Names such as `hw_sku_name`, `identity_source_name` (`eFuse (locked)`, `Factory data`, `Unprovisioned`, `Unknown`) and
`board_name` are displayed verbatim; we keep no decoding table that could drift from the firmware. A missing value is `—`.
`identity_status: signed` means only "a signature field is present", **not** that it verified; verification is separate
([chapter 6](06-security.md#authenticity-is-this-genuine-openhvac-hardware)).

### 4. Gate on the contract version

A board speaking another `contract_version` than this integration implements raises one Repairs issue (`contract_version`) and
nothing else from it is applied. No compatibility paths on either side: firmware and integration move in lockstep.

### 5. Push first, poll only what someone is looking at

The 2 s `bus` poll while waiting for the AC and the post-connect `static` read are gone. Waiting for the AC listens for
`bus_status_changed` (note it can fire with `previous == status` when only `hvac_online` changed); a recipe is confirmed from
`recipe_changed`, then the AC verdict from `bus_status_changed`. The only normal-path poll is the `ota` slice every 5 s while
a trial is extended ([chapter 5](05-firmware-updates.md#probation-seal-and-rollback)).

If no `device_boot` arrives within 20 s of a connect (the board sent it before our listener existed), the boot slices are read
once.

`bus_status` takes the values `boot_grace`, `synced`, `cable_disconnected`, `polarity_inverted`, `noisy`, `parity_error` and
`protocol_mismatch`; the transition from `boot_grace` to `synced` is an ordinary one. A virgin board on a non-Mitsubishi unit
reports `cable_disconnected` by design.

## What a user sees

* **Logbook.** A firmware change is logged once with its kind (`update`, `downgrade`, `rebuild`, `brand_switch`, `rollback`,
  `revert`, `first_install`); a rollback, a verified image and a refused slot swap each have their own entry.
* **Restart history.** Every boot is compared with what Home Assistant expected (`restart`, `update`, `revert`,
  `factory_reset`). A boot nobody asked for and that brought no new firmware is an **unexpected restart**, kept in a capped list
  where identical restarts in quick succession collapse into one line with a count, so a boot loop cannot push the history out. The board
  cannot tell a power cut from a pulled plug (both are *Power On*). Missed boots are counted from the board's `boot_count`.
* **Repairs.** The issues listed in [chapter 3](03-data-flow.md#tier-2-push-first).

## Events for your automations

The integration fires these on the Home Assistant event bus (`const.py`). They carry the board's MAC and the facts of the case.

| Event | When |
| :--- | :--- |
| `linkerlabs_firmware_changed` | A new firmware was detected on the board (any kind) |
| `linkerlabs_firmware_verified` | A new image passed probation and was sealed |
| `linkerlabs_firmware_rolled_back` | The bootloader returned to the previous image |
| `linkerlabs_slot_swap_refused` | The board refused a revert (trial active, or the other slot is not bootable) |
| `linkerlabs_adapter_restarted` | An **unexpected** restart only |
| `linkerlabs_recipe_cleared` | A saved recipe of another brand was discarded after a brand switch |

These are distinct from the firmware's own `openhvac_event` (the raw wire protocol, chapter 3). Build automations on the
`linkerlabs_*` names; they are stable even if the wire protocol changes.

## Delivery caveat

Events reach only clients that already sent the action subscription, which Home Assistant's ESPHome integration does for us. The
board waits 2 s after the connect before sending `device_boot`, then the latched events. If a `device_boot` is ever missing
after a connect, the firmware logs `Home Assistant event ... dropped`; report it with that line.

---

**Next:** [8. The panel](08-the-panel.md)  ·  [Map of all documents](README.md)
