# Handoff to the firmware repo: "Reset security key" on the setup hotspot

Written 2026-12-03 by the integration session. Nothing in the firmware repository was changed. Firmware state read at
`b831bdf`.

## Why

A dongle whose key Home Assistant no longer has (reinstall without a backup, or moved to another Home Assistant without
removing it first) cannot be controlled or updated: ESPHome asks the user to type a key they have never seen. The owner's
procedure for this is: make the router unavailable, join the dongle's setup hotspot, reset the key there.

**The last step does not exist yet.** At `b831bdf` the portal accepts only `POST /wifisave` (`portal_logic.h`,
`decide_portal_route`) plus the web OTA upload, and an upload keeps the stored key. `checkpoint.md` and
`docs/indepth/encryption_spike_spec.md` (stage 3) say "key reset not built".

## What was agreed (firmware `checkpoint.md` section 8, spike spec 3.6)

| Topic | Decision |
| :--- | :--- |
| Control | A "Reset security key" **web button** on our captive portal page; the board gets no physical button |
| Where | Setup hotspot only; refused from the home network (`POST /resetkey`, decided in `portal_logic.h`, host-testable) |
| Confirmation | Asked before it runs |
| Visibility | Shown only when a key is set |
| Effect | Erases only the API key; Wi-Fi and HVAC settings stay |
| Accepted risk | Anyone in radio range of the hotspot during an outage can press it (they can already upload firmware there) |

Things to get right, from reading the code, not tested:

- The OTA lock and the diagnostic port follow the key at run time: after a reset the unit must read as unkeyed (plain OTA
  accepted, 8888 plain) without relying on a power cycle, or restart itself.
- The reset must be deferred to the main loop, as the Wi-Fi save is (NVS is not written from the HTTP thread).
- Once the setup hotspot has a password (`factory_data`), pressing the button needs that password too.

## Acceptance (spike spec R4 and R5, plus the screens)

| ID | Test | Pass |
| :--- | :--- | :--- |
| R3 | Home Assistant's entry and stored key gone, unit still keyed | Home Assistant asks for a key (the lockout). Record the screens |
| R4 | From R3: router off, reset on the hotspot, router on | Home Assistant keys the unit again; Wi-Fi and HVAC settings kept. Record the screens |
| R5 | `POST /resetkey` from the home network | not reachable |

## Afterwards, in `ha-linkerlabs`

When the button ships, the `key_needed` wording in `frontend/src/features/devices/copy.ts` gains the three steps (router
off, reset on the hotspot, router on), written from the screens recorded in R4. Until then the panel only sends the user to
ESPHome and names no button.
