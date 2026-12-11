# Handoff from the firmware repo: encrypted diagnostics (TCP 8888)

Written 2026-12-03 by the firmware session. **The firmware side is built and was checked on the bench board with
`aioesphomeapi`; nothing in this repository was changed except adding this file.** Code references are to branch
`react_boilerplate`, commit `950fe43`. Firmware definition and board results: `openhvac-firmware/docs/indepth/diag_encryption_spec.md`.
Reference client (small, synchronous): `openhvac-firmware/toolchain/diag_link.py`.

## Status in this repository (2026-12-03)

Sections 3 and 4 are built and deployed; the owner reports it works on the dongle (2026-12-03). Framing shared with OTA in
`net/noise_channel.py`, the link in `net/diag_link.py`, the session in `net/terminal.py`, panel wording in
`frontend/src/features/terminal/errors.ts`, mock board in `tests/test_diag_link.py`. A session is reopened only when the
ESPHome key changes, not when the board closes it for another reason (that would fight another client for the port).
Not reported as checked on a board: wrong and missing key, a key set while a plain terminal is open.

## Owner's decisions (2026-12-03)

- A keyed dongle encrypts 8888; an unkeyed one stays plain. This **replaces "8888 stays plain"** in `encryption_handoff.md`
  (decisions table and section 6).
- Wanted before the testers' release candidate. Home Assistant is done first, then the factory jig.
- Until this integration supports it, the terminal and the support bundle's live capture do not work on a keyed dongle.

## 1. What the board does

| Board state | Behaviour on 8888 |
| :--- | :--- |
| No API key | plain, exactly as before |
| API key set | sends nothing on connect; the client speaks first |
| Just booted, saved key not loaded yet | closes the connection |
| Safe Recovery | port not open (connection refused); the `[OPENHVAC:WIFI_ONLINE]` marker reads `port=0` |
| Key set, changed or cleared while connected | drops the connection |

## 2. Wire format (keyed)

`Noise_NNpsk0_25519_ChaChaPoly_SHA256`, pre-shared key = the ESPHome API key, framing as in `net/ota_noise.py`
(`0x01` | length, 16 bit big-endian | payload).

| Step | Content |
| :--- | :--- |
| Prologue | `b"OpenHVACDiag\x00\x01"` (no negotiation bytes, unlike OTA) |
| 1. client | frame: `0x00` + Noise message 1 |
| 2. board | frame: `0x00` + Noise message 2, or a reject: `0x01` + ASCII reason, then close |
| 3. client | **one encrypted frame at once** (`b"\n"`). The board serves nothing and drops nobody before it |
| Board to client | frames of 1 to 1024 plaintext bytes (+16 MAC) |
| Client to board | frames of 1 to **32** plaintext bytes (+16 MAC); more closes the connection |

- Steps 1 to 3 must finish **within 2 s of the TCP connect**. Import the handshake class (`async_load_handshake()`) and read the
  key **before** opening the socket.
- The decrypted stream is byte for byte the plain stream. **Frame boundaries mean nothing:** a line may span frames and one
  frame may hold many lines. Join first, then split lines.
- Keep-alive (`DIAG_HEARTBEAT_INTERVAL_SEC`, the board's watchdog is 10 s) and terminal input are encrypted frames; split input
  longer than 32 bytes. A frame starting with `q`, `Q`, `0x03` or `0x04` ends the session.
- One client is served at a time; a newer **authenticated** one replaces it. Two connections are authenticated in parallel at
  most, one per source address, so open a new one only after the previous attempt has ended.

Reject reasons: `Handshake MAC failure` (wrong key; same wire string as OTA), `Encryption required` (the client sent plain text
or nothing within 2 s), anything else: a handshake error.

## 3. What to change

| Where | Change |
| :--- | :--- |
| `net/terminal.py` | with a key (`core/esphome_key.esphome_noise_psk`, read fresh on every connect): handshake, confirm frame, decrypt, join, split lines; encrypt heartbeat and `async_send`. Without a key: today's path |
| `net/` | share the framing with `ota_noise.py` rather than a second copy; the handshake object stays inside the session |
| key changes | the board drops the session; reconnect with a freshly read key (`async_watch_esphome_key` already watches the entry) |
| errors | **Never fall back to plain when a key exists.** Distinct states below, with panel wording |
| `support/sources.py` | the capture goes through the terminal manager, so it follows. Check that its failure is reported in the bundle, not silently empty |
| secrets | the key must not reach terminal history, logs, bundles or error texts (`sensitive_values` already takes `noise_psk`) |
| `docs/encryption_handoff.md` | mark the "8888 stays plain" decision as replaced |

| Case | How the client sees it | Suggested meaning for the user |
| :--- | :--- | :--- |
| Key here, board has none (lost key, `lost_key_handoff.md`) | first byte back is not `0x01` (plain text) | the dongle has no key; check the ESPHome integration. Show none of the received text as a session |
| Wrong key | reject `Handshake MAC failure` | key mismatch, same wording family as OTA `wrong_key` |
| No key here, board keyed | the first bytes are a reject frame `0x01 .. 0x01 Encryption required` (after the first heartbeat or 2 s) | the dongle needs its key from the ESPHome integration |
| Home Assistant without `NoiseHandshake` | `ImportError` | not expected at the 2026.10.0 minimum |
| Connection refused with a healthy API | Safe Recovery | diagnostics are off while the dongle recovers |

`DIAG_CONNECT_TIMEOUT_SEC` (5 s) covers the TCP connect; give the handshake its own short limit.

## 4. Tests

- A mock board that speaks this (like `tests/test_ota_noise.py`): right key, wrong key, plain board with a key here, keyed board
  without a key, a line split over frames, many lines in one frame, input longer than 32 bytes, key change while connected.
- No test or fixture may print the key.
- Against the bench board: terminal and support bundle on the keyed dongle. The owner agrees before a deploy, which restarts the
  live Home Assistant.

## 5. Not proven

Interoperability was checked with the firmware's own client, not with this integration. Not run on the board: an unkeyed dongle
with this firmware, a key set while a plain client is connected, Safe Recovery.

## 6. Later, other repositories

The factory jig (TCP recorder, preflight banner check) and production's `ota_stress_test.py` and `test_rollback_bench.py` also read
8888 plain. They follow after this integration (`openhvac-firmware/docs/diag_encryption_handoff.md`).
