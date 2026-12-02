# Handoff from the firmware repo: HANDOFF ha-linkerlabs encryption support

Written 2026-12-02. Audited against the HA code and the ESPHome 2026.10.2 source, and amended with the owner's decisions, the same
day. **Status: sections 1 to 5 are built (section 5 lists how they were tested). Nothing is proven on hardware.**
All ESPHome and Home Assistant behaviour below comes from source reading. The firmware side of the design is in
`openhvac-firmware/checkpoint.md` section 8 ("Encryption/authentication feature"). Where the two differ, the owner's decisions below
are the newer ones; otherwise that text wins. Code references are to branch `react_boilerplate`, commit `5fc34e4`.

## Owner's decisions (2026-12-02)

| Topic | Decision |
| :--- | :--- |
| Minimum Home Assistant | **2026.10.0** |
| Diagnostics port 8888 | **Stays plain for now** (section 6) |
| OTA password field | **Delete it completely** (section 1): nothing uses it |
| Upload client (sections 2 and 3) | Discussed with the owner |
| Starting point | No boards are in users' hands, so **users start on encrypted firmware directly** |

**To carry into the firmware repo** (its checkpoint still says otherwise): 8888 is not keyed for now, and there is no unkeyed
release in users' hands to upgrade from.

## 0. Context

The firmware will use Home Assistant's ESPHome API key (Noise) for the API (6053) and OTA (3232). Diagnostics (8888) follow later.

No units are in users' hands: the first firmware users get is the encrypted one. The integration must still handle **both** states,
because a dongle is unkeyed until Home Assistant pushes the key, and again after it loses the key (section 8). Boards on
`0.1.0-rc.1` or other plain builds exist only on the bench.

Firmware design in short:

- `api: encryption:` without a key: the device boots unkeyed, HA creates the key once and pushes it.
- Once keyed, the firmware sets a random OTA password that nobody knows. Plain uploads fail; Noise uploads skip the password.
- Web upload works only on the setup hotspot (fallback when Wi-Fi is unavailable).
- A "reset security key" button on the hotspot page erases only the key.
- 8888 stays plain for now.

**Order.** Sections 1 and 4 are safe to do now. Sections 2 and 3 (OTA client) are recommended after the firmware spike, which first
uses ESPHome's own uploader, so that HA is built against proven firmware. This integration must be able to upload over Noise before
the first units with encrypted firmware reach users.

**Not handled, on purpose: rollback from keyed to unkeyed firmware.** It needs an older plain image on the board, which no user unit
will have. On a bench board it can happen: HA then holds a key and the board is plain, so the strict uploader refuses it until the
"encryption removed" prompt in ESPHome is confirmed.

## 1. Key access

**Done.** The lookup is `core/esphome_key.py`; every install reads it just before the upload. Checked against the Home Assistant
2026.10.0 source: the ESPHome entry's unique ID is the MAC, and a newly provisioned key is written to `noise_psk` in its data.

- Read `noise_psk` from the device's **ESPHome** config entry (not the LinkerLabs entry), matched by MAC.
- Read it **fresh for every operation**. Do not cache it at node creation: the key appears, disappears and can change at runtime.
- Pass it into each upload call. Do not keep it as an attribute of `ota_client`, which lives as long as the node.
- Never store a copy, show it or log it.
- No key (or no ESPHome entry) means "use the plain path". It does not prove the dongle is unkeyed: a manual setup without a
  companion entry stores the host as the MAC, and an ESPHome entry can be removed while the dongle is offline. A keyed dongle then
  refuses the plain upload (section 2, error 3).

**The OTA password is deleted.** Official OpenHVAC firmware sets none, and the lock password is one nobody knows. The field also cannot
work with ESPHome 2026.10.2: the client sends feature byte `0x00`, so a device with a password answers `0x82` ("SHA256 required")
before any challenge, and the old challenge code sent a hash of the password without the nonce and cnonce. Removed:

- the optional field in the manual config flow, with its strings and translations;
- `password` in the entry data model, `CONF_PASSWORD`, and its use by the node and the OTA manager;
- the `password` argument and the challenge code in `net/ota_client.py` (a password request now fails as `auth_failed`);
- `--password` in `scripts/push_ota.py` and in the docs that showed it (the jig's direct push does not pass it).

Keep `password` in `SECRET_KEYS` (`support/redaction.py`): redacting it costs nothing and covers old stored entry data.

## 2. OTA client (`net/ota_client.py`)

**Done** (`net/ota_client.py`, framing and handshake in `net/ota_noise.py`). `auth_failed` is error 3; the new codes are `wrong_key`,
`encryption_not_offered` and `encryption_unsupported`.

**No key:** today's plain upload, unchanged (it sends feature byte `0x00`).

**Key present:**

| Item | Detail |
| :--- | :--- |
| Client features | `0x08` (Noise) \| `0x04` (extended protocol) |
| Server answer | `0x48` + server feature byte; the device offers Noise with bit `0x04` |
| Noise | `Noise_NNpsk0_25519_ChaChaPoly_SHA256` via `aioesphomeapi.noise.NoiseHandshake(psk, prologue)` |
| Prologue | `"NoiseOTAInit"` + magic (5) + `[0x00, version, client features]` + `[0x48, server features]` |
| Frame | `0x01` \| length (16 bit, big-endian) \| payload |
| Handshake frames | payload prefixed by a status byte `0x00`; non-zero is a reject, followed by a reason text |
| After the handshake | the whole upload runs inside encrypted frames, at most 1024 bytes of plaintext each; no password step |
| Error `0x94` | encryption required |

Reference, verify there: ESPHome 2026.10.2 `esphome/espota2.py` and `esphome/components/esphome/ota/ota_esphome_noise.cpp` (plus
`ota_esphome.cpp` beside it). Differences from today's flow that are easy to miss:

- With the extended protocol, an OTA type byte (`0x00` = application) is sent after the auth OK and before the size.
- Each control field (type, size, MD5, final ack) goes in its own frame; only the image data is split across frames.
- Offer no compression or deflate bits.
- Import `aioesphomeapi.noise` only when a key is present, and not on the event loop. Unkeyed uploads need nothing extra.
- If the connection drops after the whole image was sent, do not retry by itself: the board may already be rebooting into it.

**Strict:** with a key, never fall back to plain, whatever fails.

Distinct errors (new `FailureCode` values in `failures.py` need panel wording):

1. Wrong key. The device rejects the handshake with the reason `Handshake MAC failure`.
2. A key exists but the device does not offer encryption.
3. Plain upload refused. A locked OpenHVAC dongle does **not** answer `0x94` (that is for ESPHome's "required" build mode). It runs
   the password path: today's client (features `0x00`) gets `0x82` "SHA256 required". Treat a password request (`0x01`, `0x02`) the
   same way. The wording should say that the dongle needs its key from the ESPHome integration.
4. This Home Assistant is too old for encrypted upload (`NoiseHandshake` cannot be imported).

## 3. `scripts/push_ota.py` (used by the factory jig bench for direct pushes)

**Done** on this side. Open in the other repos: the jig installs `aioesphomeapi` and sets the key variable; the workspace rule.

- Read the key from an environment variable, never as a command-line value. Proposed name: `OPENHVAC_OTA_NOISE_PSK`; another variable
  can be selected with `--key-env NAME`.
- Key set: encrypted and strict.
- A variable named with `--key-env` that is missing or empty fails with exit code 1. Never fall back to plain. (The jig reads exit
  code 2 as "file not found".)
- A deliberate `--plain` switch for the bench case "plain upload is refused".
- Keep the exit codes (0, 1, 2), the progress lines and the `Pushing` / `Transfer accepted` / `FAILED` line formats **exactly**.
- It must still run without Home Assistant: extend `_load_ota_client` for any new module.
- An encrypted push needs `aioesphomeapi` in the caller's Python. The jig installs it (change in the jig repo). The workspace
  `AGENTS.md` still says Python tooling is standard library only; the owner accepts a justified library (firmware checkpoint), so
  that rule should name this exception.

## 4. Secrets

**Done**, with tests for the bundle (including the captured stream) and for both redaction policies.

- `noise_psk` is in `SECRET_KEYS` in `support/redaction.py` (`encryption_key` already was).
- The key **value** from the ESPHome entry is added to the exact-value secrets of the support bundle (`support/sources.py`,
  `sensitive_values` in `support/snapshot.py`), so it is also scrubbed from log lines and the captured stream.
- Never ask testers for the key.

## 5. Versions and tests

**Done.**

- The minimum in `hacs.json` and the README is **`2026.10.0`**: the first release that pushes a new key over Noise.
- `NoiseHandshake` first appears in `aioesphomeapi` 46.0.0. HA 2026.9.0 pins 46.2.0 and is the first release that has it
  (2026.8.1 to 2026.8.3 pin 45.6.1, without it). HA 2026.10.0 pins 46.6.0 and 2026.11.0 pins 46.25.0.
- `manifest.json`: `after_dependencies` keeps `esphome`.
- Mock board that speaks Noise: `tests/test_ota_noise.py`.
- Interoperability run (2026-12-02, throwaway, not part of the suite): ESPHome 2026.10.2 compiled for its host platform in
  Docker (needs `libssl-dev` in the image), with `api: encryption:` without a key and a fixed OTA password standing in for the
  lock. Through `push_ota.py` with `aioesphomeapi` 46.12.0: plain refused (`auth_failed`); a key before provisioning gives
  `encryption_not_offered`; after provisioning the key as HA does (zero-key Noise) a wrong key gives `wrong_key`, the right key
  uploads, and again after the restart into the uploaded program.
- Not covered by it: an ESP32, the firmware's runtime password, flash timing, memory, a trial or rollback.

## 6. Later, not now

`net/terminal.py` over Noise. **Decided: 8888 stays plain for now**, also on keyed dongles, so anyone on the LAN can still read the
diagnostics. When it is taken up, an HA release that speaks the new 8888 must reach users before firmware that requires it, or the
terminal and the live capture in support bundles stop working. The wire format is not defined. Proposal, not agreed: 8888 stays plain
while unkeyed and uses Noise once keyed, with its own prologue, and the client is dropped on a key change. Also proposed: bench
scripts read diagnostics through HA by default, using the existing `linkerlabs/terminal/subscribe` websocket command (the jig reads
TCP 8888 directly today).

## 7. Do not change

- `core/adoption.py` still never answers an encryption-key step (`NEEDS_INPUT`).
- After a full factory reset HA asks the user to confirm "encryption removed" (one click). No auto-confirm.

## 8. Lost-key behaviour (reference, from source reading, not tested)

| Case | What happens |
| :--- | :--- |
| Device loses the key (`factory_reset` `full`, cable flash erase, ESPHome erasing all NVS when it cannot open it at boot) | HA starts reauth, probes in plain, asks the user to confirm "encryption removed", then connects and sends its stored key again. Until then the unit is unkeyed and another LAN client could claim it. |
| Device removed from HA while online | The device key is cleared (only if HA's key store holds it); the unit is unkeyed and can be added again. |
| Device removed while offline | The key stays on the unit. |
| Device keyed, HA lost the key (reinstall without backup, moved to another HA without removal) | HA tries stored and dashboard keys, else asks the user to type it. It never overwrites. The "reset security key" button is for this case. |

HA creates the key once and never rotates it.

## 9. Open for discussion

- The panel does not react to an ESPHome reauth prompt. After a lost key (section 8) the adapter simply looks unreachable until the
  user answers it. Proposal, not agreed: show the pending prompt on the adapter.
