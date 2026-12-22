# 5. Firmware updates

> **In one minute.** Firmware is built in the firmware repository, published to GitHub with a catalog (`channels.json`), and
> installed by this integration over the LAN into the board's *standby* slot. The new image boots **on probation**: if it
> cannot prove itself the bootloader returns to the previous one, and the integration tells the user why. Nobody compiles
> anything for a brand with a published release, and no update ever starts on its own.

[← Adding an adapter](04-adding-an-adapter.md)

## Where an image comes from

```mermaid
flowchart LR
    gh["GitHub release<br/>(firmware repository)"] --> cat["channels.json<br/>per brand: stable, prerelease, history, recipes"]
    cat --> hub["Release catalog<br/>(net/github_client.py, ETag cache)"]
    hub --> dl["Download + SHA-256 check<br/>(cached in .storage/openhvac_cache)"]
    dl --> push["Push to port 3232<br/>(OTA protocol v2)"]
    push --> board["Standby slot<br/>ota_0 or ota_1"]
```

* **The catalog is `channels.json`**, fetched from the firmware repository (raw GitHub); if that fails, the copy cached on disk is
  used. For every brand it lists the `stable` and `prerelease` release, the `history`, the brand's compiled UART
  profile and its [recipes](#recipes-model-specific-connection-settings). Each release carries the download URL, size and
  SHA-256. The firmware repository owns the format.
* **Release notes** come from the same catalog: an optional `notes` field per release, plain text with one point per line,
  written for the owner of the adapter. The GitHub release body is not shown. When an update skips versions, the backend lists
  each version's notes (`update.changes`).
* **One place starts an update.** *Update to …* on the card or in the details opens the same dialog: what is new, then
  **Update**. *Update all* lists the notes once per brand and version step, and *Version history* shows them per version.
* **Be kind to GitHub.** Requests use ETags (a `304` costs nothing against the rate limit), the background check runs every
  6 hours, and an immediate check happens only when the user presses *Check for updates*. Unauthenticated access is enough;
  an optional token in the integration options lifts the rate limit and reaches a private repository.
* **A release track per board.** Each board follows `stable` (the default) or `prerelease`; the panel's *Track* setting stores it
  per MAC. The target is always "the newest release of this brand on this board's track", so a stable board is never offered a
  release candidate.
* **Any brand on any board.** OpenHVAC is a universal dongle: a board of one brand may be switched to another. The firmware
  only refuses an image that is not OpenHVAC firmware. The panel offers only brands that have a published release, and the wiring
  must still match: Hisense is RS485 and needs a transceiver on the UART board ([ports at a glance](https://github.com/LinkerLabs/openhvac/blob/main/docs/compatibility.md#ports-at-a-glance)).

## One update, start to finish

Every long process is a state machine ([chapter 2](02-architecture.md#inside-the-integration)); the update is `OtaState`
(`core/node_ota.py`):

```mermaid
stateDiagram-v2
    [*] --> PREFLIGHT
    PREFLIGHT --> DOWNLOADING
    DOWNLOADING --> VERIFYING: SHA-256 matches
    VERIFYING --> FLASHING: connected on 3232
    FLASHING --> REBOOTING: image written
    REBOOTING --> VERIFYING_SLOT: board is back
    VERIFYING_SLOT --> AWAITING_AC: sealed
    AWAITING_AC --> COMPLETED: the AC answers
    VERIFYING_SLOT --> FAILED: rolled back
    PREFLIGHT --> FAILED
    DOWNLOADING --> FAILED
    FLASHING --> FAILED
    COMPLETED --> [*]
```

1. **Preflight.** The board must be reachable and idle, and the target is resolved (explicit version, or the board's track).
2. **Download and verify.** The file comes from the cache or GitHub and must match the catalog's SHA-256 **before** any
   connection to the board is made. A binary above the partition ceiling (1,984 KB) is refused.
3. **Push.** `net/ota_client.py` speaks ESPHome's OTA protocol v2 on port `3232` with Nagle disabled, up to three connection
   attempts with backoff and separate timeouts for handshake, flash erase, each chunk and the final commit, so a slow erase is
   not mistaken for a dead link. On a board with an encryption key the whole upload is encrypted with that key and **never
   falls back to plain** ([chapter 6](06-security.md)). There is no OTA password; a board that asks for one is refused.
4. **Reboot.** The board restarts into the new slot. Presence goes to `RECONNECTING` and back.
5. **Probation.** See below. The result decides `COMPLETED` or `FAILED`.
6. **Confirm the AC.** After an install the integration watches the bus verdict (up to 45 s). The result is shown as
   *AC answering* or not; **a silent AC after an update is reported, never rolled back automatically**.

While an update runs, a second trigger for the same board is ignored, `fleet/cancel_flash` stops it, and a
restart or rollback never borrows the update's progress bar ([chapter 2](02-architecture.md#inside-the-integration)).

Other entry points go through the same sequence: **batch update** (`fleet/batch_flash`, throttled across the chosen boards),
**manual upload** (`fleet/flash_manual`) and the `linkerlabs.flash_firmware` service. A manual `.bin` is uploaded to
`/api/linkerlabs/ota_upload`, staged for 30 minutes and must pass the same gate: a valid ESP32 image whose application descriptor
carries an OpenHVAC project name. Anything else is rejected before it reaches a board.

### The wire protocol, for debugging

Port `3232` speaks ESPHome's OTA v2. The client (`net/ota_client.py`) goes through these steps, each with its own timeout, so a
slow flash erase is not mistaken for a dead link:

| Step | Client sends | Board answers | Timeout |
| :-: | :--- | :--- | :-: |
| 1 | Magic `6C 26 F7 5C 45` | `00` + version `02` | 15 s |
| 2 | Feature flags (`08 04` when keyed, else `00`) | `40` header OK (`48` + features when Noise is offered) | 15 s |
| 3 | *(keyed only)* Noise handshake, then everything below inside encrypted frames | | 15 s |
| 4 | Image size, 4 bytes big-endian | Erases the standby slot, `42` prepare OK | **45 s** |
| 5 | MD5 of the image, 32 ASCII hex | `43` MD5 OK | 15 s |
| 6 | Image in 8,192-byte chunks | `47` per chunk | 15 s each |
| 7 | | Verifies and commits: `44` receive OK, `45` end OK | **30 s** |
| 8 | `00` | Reboots into the new slot | |

Board error codes at or above `0x80` are translated into a `FailureCode` (for example `0x8B` MD5 mismatch on the board). The
`.ota.bin` writes only to an application slot; the read-only `factory_data` partition (identity and calibration) is never
touched by an update. Manifest-style factory images are a different artifact and are not installed over the LAN.

## Probation, seal and rollback

The ESP32 keeps two application slots. A new image boots on **probation**, and the bootloader reverts to the other slot unless
the image proves itself:

```mermaid
sequenceDiagram
    participant HA as Integration
    participant B as Board
    HA->>B: image into standby slot, reboot
    B->>HA: device_boot (trial_active) + ota_trial_started
    Note over B: 30 s probation (Wi-Fi up, no panic)
    alt passes
        B->>HA: flash_stability_sealed (reason)
        HA->>HA: clear alerts, COMPLETED
    else needs longer
        B->>HA: trial_extended (waits up to 300 s for Wi-Fi)
        HA->>B: read the ota slice every 5 s
        B->>HA: sealed, or rollback
    else fails
        B->>B: bootloader returns to the previous slot
        B->>HA: ota_rollback (reason), delivered even after the reboot
        HA->>HA: rollback alert + Repairs issue, FAILED
    end
```

* **While a trial is active** a second install and the *Factory reset* are disabled, and a revert is refused by the board
  (`slot_swap_refused`, reason `trial_active`). Starting an update during a trial seals the running image first
  (`ota_started`).
* **The rollback alert is delivered at least once.** The board re-sends `ota_rollback` until it was heard, so Home Assistant
  may restart mid-update and still learns the outcome. The alert persists until acknowledged or the next image is sealed.
* **Why a rollback happened** is translated once, in `core/firmware_reasons.py`, so the panel never shows a raw code:

| Reason (`fail_reason`) | Meaning |
| :--- | :--- |
| `reset_during_trial` | Power cut, crash or restart before it was verified; not necessarily a firmware bug |
| `wifi_cannot_associate` | The new image could not join Wi-Fi although the network is in range |
| `panic_crash`, `interrupt_watchdog`, `task_watchdog`, `other_watchdog`, `supply_brownout`, `bootloop_detected` | Crash or reset causes |
| `ota_component_failed`, `scheduler_starvation`, `dram_starvation`, `dram_fragmentation`, `stack_headroom_low` | The image failed its own health check |

* **Seal reasons** (`seal_reason`): `probation_passed` (normal), `ota_started`, `router_absent` and `credentials_changed` (sealed
  at the 300 s ceiling without Wi-Fi: the router was not visible, or its password seems to have changed), `setup_ap_ok`
  (updated through the setup hotspot, no Wi-Fi configured yet).
* **Wi-Fi gate** (`wifi_gate` in the `ota` slice): `connected`, `credentials_changed`, `router_absent`, `setup_ap_ok`,
  `wifi_cannot_associate`, `no_evidence`. A long `no_evidence` during a trial means the board is still waiting for evidence
  of a network; a reset in that window rolls the image back. `wifi_last_reason` carries the last ESP-IDF disconnect reason
  (202, 15 and 204 mean a wrong password). The scan evidence (`wifi_aps`, `wifi_own_ssid`) means nothing once connected and is
  shown only in advanced diagnostics.

The full state tables are in the firmware's [Home Assistant interface reference](https://github.com/linkerlabs/openhvac-firmware/blob/main/docs/indepth/ha_interface_reference.md).

## Going back

The **previous firmware** card reads the `history` slice: the other slot's status (`bootable`, `empty`, `invalid`,
`condemned` after a failed trial), its brand, version and commit, and what the last change was (`first_install`, `update`,
`downgrade`, `rebuild`, `brand_switch`, `rollback`, `revert`). The `rollback_boot_slot` service swaps back to the other slot
without a download; the board refuses it during a trial or when the other slot is not bootable (`slot_swap_refused`).

A **revert is a different operation from a rollback**: a rollback is the bootloader's reaction to a failed trial, a revert is the
user's choice. The panel words them differently, and a revert that fails after `ota_slot_swap_initiated` ends in `FAILED`, never
in a stuck "rolling back" state.

## Recipes: model-specific connection settings

The brand firmware compiles one UART profile per brand. Some indoor units need something different, mostly **inverted RX/TX
lines**. A *recipe* is a model-specific, additive override: it lists only the fields that differ and everything else stays as
the brand compiled it.

* Recipes come from the catalog (`recipes` per brand, `id`, `models`, `uart`, `verified`, `notes`) and the board reports which
  one is active (`recipe`, `recipe_src` = `compiled` or `nvs`, `recipe_ovr`, `recipe_caps`). **Home Assistant stores nothing
  about it.**
* Applying one (`node/apply_recipe`) calls `apply_hvac_recipe` (or `reset_hvac_config` for the standard profile), waits for the
  board's `recipe_changed`, lets the line settle for 8 s and then looks at the bus verdict for up to 45 s.
  `RecipeState`: `IDLE`, `APPLYING`, `AWAITING_AC`, `COMPLETED`, `FAILED`.
* If the AC stops answering the dialog says **"Didn't work"** and offers *Go back* (the previous recipe is kept in memory),
  *Try another* or *Keep*. A recipe is **never reverted automatically**.
* `persisted=false` in `recipe_changed` means the recipe was applied live but would be lost at the next restart; the panel says so.
* A brand switch erases a saved recipe of the old brand after the new image is committed (`recipe_changed source=brand_switch`).
* Pure logic (capabilities, matching a unit's model, building the call) is in `core/hvac_recipes.py`.
* A recipe entry in `channels.json` looks like this (the firmware repository owns the schema; recipe files live under its
  `data/recipes/<brand>/`):

```json
"uart": { "baud": 9600, "parity": "none", "stop_bits": 1, "inv_rx": false, "inv_tx": false },
"recipes": [{ "id": "AS-12UW4RYDTV02", "name": "Hisense AS-12UW4RYDTV02",
              "models": ["AS-12UW4RYDTV02", "AS-09UW4RYDTV02"],
              "uart": { "inv_rx": true, "inv_tx": true }, "verified": true, "notes": "Units with the AEH-W4 module" }]
```
  The brand's `uart` block is its **compiled** profile; a recipe lists only what differs. Today only line inversion is applied;
  baud, parity and stop bits are in the schema but gated behind a firmware capability bit (`recipe_caps`: `LAYERED`, `UART_FORMAT`).

## Failures are named

Every failure of an update goes through one mechanism (`failures.py`): a `FailureCode` plus the stage it happened in, for
example `DOWNLOAD_FAILED`, `NO_RELEASE`, `CHECKSUM_MISMATCH`, `IMAGE_REJECTED`, `BOARD_OTA_ERROR`, `TRIAL_ACTIVE`. The panel words each code once, offers
the right next step and lets the user dismiss it (`fleet/dismiss_failure`). Board-side errors (`ota_failed`, `ota_rejected`)
carry the board's own stage and reason and win over the generic socket error an install would show.

---

**Next:** [6. Security](06-security.md)  ·  [Map of all documents](README.md)
