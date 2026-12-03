# Handoff from the firmware repo: a board that lost its key while Home Assistant still holds one

Written 2026-12-02. Follows `encryption_handoff.md` (sections 7, 8 and 9). One observation on real hardware; this file is the
only thing added to this repository.

## Status in this repository (2026-12-03)

Point 2 is built, deployed and seen on the rig for the "board lost its key" case (2026-12-03): an adapter with a pending ESPHome reauth shows "Security key problem",
what the pending step means, and a link to ESPHome (`core/esphome_reauth.py`, health `key_problem`). Nothing is answered
automatically. Points 1 and 3 are open: ESPHome's own screens and clicks are not recorded here. The way out
of a lost Home Assistant key needs the firmware's reset button (`key_reset_handoff.md`).

## What was seen

Bench board (MAC `88:f1:55:93:63:a8`), official Hisense build of firmware `95d7265`, Home Assistant 2026.11.0. The board had been
reflashed by the owner and booted without a key (`OTA lock: open (no API key, plain uploads accepted)`). Home Assistant still
held the key from before.

| Step | Evidence |
| :--- | :--- |
| The board joins the home network | repeated `Noise handoff failed HANDSHAKESTATE_READ_FAILED` from the HA host in the board log |
| Owner, in HA (their words) | "authentication expired, cleared the key, set up the device and finally worked" |
| HA sets a key | `Disconnecting all clients to reset PSK`, then `OTA lock: locked`, same boot, no restart |
| Setup finishes | `device_boot` delivered, `Setup complete (flag written)` |

## Difference from what we expected

Section 8 (from source reading) says: HA starts reauth, probes in plain, asks the user to confirm "encryption removed" (one
click), then sends its stored key again. The owner described an expired authentication and having to clear the key by hand. The
exact screens were not captured, so this may be the same flow in other words, or a different one.

## Asked

1. Reproduce (`factory_reset` scope `full`, then set Wi-Fi up again; also a cable flash that erases NVS) and record the exact
   screens and clicks. This is case R1 of the firmware's `docs/indepth/encryption_spike_spec.md`.
2. Decide on the section 9 proposal: show the pending reauth prompt on the adapter in the panel, with plain wording about what to
   click. Today the adapter only looks unreachable.
3. Put the observed steps into the user documentation.

Section 7 still holds: no automatic confirmation and no automatic answer to an encryption-key step.

## Firmware facts since `encryption_handoff.md` was written

- The lock and the port 80 change are on firmware `main` (`0dea131`), checked on the board: unkeyed reports open; once HA sets
  the key, plain uploads are refused without a restart; port 80 listens only while the setup hotspot is active.
- The hotspot "reset security key" button is **not built**.
- Not tried on hardware: an actual plain upload while unkeyed, a hotspot upload on a keyed board, Safe Recovery on a keyed board.
