# 6. Security: keys, encrypted channels and authenticity

> **In one minute.** A board secures itself with **one key**: the ESPHome API key that Home Assistant creates when the board
> is added. That key protects the Native API (6053), firmware upload (3232) and the diagnostic stream (8888). **ESPHome owns the
> key; we only read it, fresh for each use, and never store, show or log it.** Separately, a board can carry a factory
> signature that proves it is genuine hardware; it is shown as a label and never used as a lock.

[← Firmware updates](05-firmware-updates.md)

## One key, three doors

| Port | Unkeyed board | Keyed board |
| :-: | :--- | :--- |
| `6053` Native API | plain | Noise encrypted (ESPHome's own) |
| `3232` firmware upload | plain upload accepted | plain **refused**; upload only inside a Noise session |
| `8888` diagnostics | plain stream | silent until the client completes a Noise handshake; a plain client is rejected (`Encryption required`) |

A board is **unkeyed** until Home Assistant first connects and pushes the key; official firmware ships that way so nobody has to
know a secret at install time. Once keyed it also sets an OTA password that nobody knows, so a plain upload can never work.
There is no OTA password field anywhere in this integration: a board that asks for one is refused as `auth_failed`.

### How the integration uses the key (`core/esphome_key.py`)

* It is read from the board's **ESPHome** config entry (`noise_psk`), matched by MAC, **for every operation**, and passed into
  the call. It is never cached on a long-lived object because it appears, disappears and changes while Home Assistant runs.
* It is never stored, shown or logged. The diagnostics file scrubs it as a secret and also by exact value, so it cannot leak
  from a log line or the captured stream ([chapter 9](09-diagnostics-and-support.md)).
* With a key, **there is no fallback to plain**, whatever fails. A key that does not fit stays a failure.
* **We never answer a step that asks the user for a key.** Adoption stops at `needs_input` and sends the user to Home Assistant.
* The key is created once by Home Assistant and never rotated.

### Firmware upload under encryption (`net/ota_client.py`, `net/noise_channel.py`)

The client offers ESPHome's Noise feature and runs the whole upload inside encrypted frames
(`Noise_NNpsk0_25519_ChaChaPoly_SHA256`, at most 1024 plaintext bytes per frame, no password step). It imports the handshake
class from `aioesphomeapi` only when a key exists, and off the event loop. If the connection drops after the whole image was
sent it does **not** retry by itself, because the board may already be rebooting into it. Failures are named so the panel can
say something useful:

| `FailureCode` | Cause |
| :--- | :--- |
| `wrong_key` | The board rejected the handshake (`Handshake MAC failure`) |
| `encryption_not_offered` | We hold a key but the board does not offer encryption (it lost its key) |
| `encryption_unsupported` | This Home Assistant cannot do encrypted upload (too old) |
| `auth_failed` | Plain upload refused by a locked board, or a password was requested |

This needs **Home Assistant 2026.10** or newer, the first release that pushes a new key over Noise (the integration's minimum is
2026.11). The Noise handshake
class first appears in `aioesphomeapi` 46.0.0 (Home Assistant 2026.9 and later ship it; 2026.8 does not), and the manifest keeps
`esphome` in `after_dependencies`. **Not handled on purpose:** going back from keyed to unkeyed firmware. It needs an older plain
image on the board, which no user unit has; on a bench board Home Assistant holds a key, the board is plain, and the strict
uploader refuses until ESPHome's "encryption removed" prompt is confirmed.

### Diagnostics under encryption (`net/diag_link.py`, `net/terminal.py`)

A keyed board encrypts port 8888 with the same key and a different prologue (`OpenHVACDiag`). Handshake and the first
encrypted frame must finish within 2 s of the TCP connect, so the key is read **before** the socket opens. Frames from the
board carry up to 1024 bytes and have no relation to line boundaries (join first, then split); frames to the board carry at
most 32 bytes. One client is served at a time, and a newer authenticated one replaces it, so a session is reopened only when the
key changes, not when the board closes it for another reason (that would fight another client for the port). The Terminal and
the live capture of Collect diagnostics both use this. Not available while the board is in Safe Recovery (port closed).

### The state of the key, as the panel shows it

| Situation | What the panel says | Where it comes from |
| :--- | :--- | :--- |
| ESPHome just stored a new key and the board is reconnecting | A short *Securing* phase, never longer than a timeout | `core/key_securing.py` |
| Home Assistant holds a key the board does not accept | *Home Assistant needs the adapter's key* | health `key_needed` |
| ESPHome has a pending reauth prompt for the board | *ESPHome needs your attention* | `core/esphome_reauth.py` (health `key_problem`) |
| Home Assistant holds a key but the board has none | *Open ESPHome and confirm that encryption was removed* | same |

The integration **only reports** these states and sends the user to ESPHome. It never answers or aborts an ESPHome flow.

## When the key is lost

| Case | What happens |
| :--- | :--- |
| The board loses its key (full factory reset, a [cable flash](https://github.com/LinkerLabs/openhvac/blob/main/docs/flashing.md) that erased NVS) | Home Assistant starts a reauth, probes plain, asks the user to confirm "encryption removed", then sends its stored key again. Until then the board is unkeyed and any LAN client could claim it. |
| The board is removed from Home Assistant while online | The key on the board is cleared, but **only** for keys Home Assistant generated; it can be added again |
| The board is removed while offline | The key stays on the board |
| The board is keyed and Home Assistant lost the key (reinstall without a backup, moved to another Home Assistant) | Home Assistant tries stored and dashboard keys, then asks the user to type one. It never overwrites. |

**The way out of a lost key** is the board's setup hotspot: router off, join `<name> Setup`, press **Reset security key**
(confirmed on the page; it erases only the key, Wi-Fi and HVAC settings stay), router on, and Home Assistant keys the board
again. The button exists only while the hotspot is active and is refused from the home network; the firmware's
[captive portal reference](https://github.com/linkerlabs/openhvac-firmware/blob/main/docs/indepth/captive_portal.md) documents
it. A board on an older firmware without the button needs a cable reflash ([flashing](https://github.com/LinkerLabs/openhvac/blob/main/docs/flashing.md)). **Back up Home Assistant before removing anything:
the backup holds the keys.**

### Deleted an adapter and Home Assistant asks for its encryption key?

> **Open question, investigated but not fully explained.** Deleting an adapter's ESPHome entry and adding it again normally
> works by itself. We saw it fail once and could not make it happen again.

**What normally happens.** The key lives only in the adapter's ESPHome entry. When Home Assistant generated it, deleting the
entry also wipes it from the adapter, and adding the adapter again creates a new one. We checked this on a real adapter: the
key was gone within seconds and Home Assistant offered the adapter again right away.

**What we saw once (Hisense, 2026-12-11).** After a delete, the add screen kept asking for a key, from the panel and from
ESPHome's own screen, although the adapter had none: its hotspot page said **Security key: Not set** and it answered plain
connections on its ports. The same add screen had been stuck on the key step for 45 minutes. Aborting it and adding the adapter
by IP address worked first time. Neither the firmware nor LinkerLabs sets or asks for that key. It looks like a timing problem in
Home Assistant's ESPHome discovery, in the family of
[home-assistant/core#188216](https://github.com/home-assistant/core/issues/188216) and
[#121442](https://github.com/home-assistant/core/issues/121442), where a stale discovery flow stays on the `encryption_key` step.

**If it happens to you**
1. Open the adapter's hotspot page. **Security key: Not set** means there is no key to find.
2. Add it by address: *Settings, Devices & services, ESPHome, Add device*, and type its IP address.
3. Only if the page says **Security key: Set** and you do not have the key, use *Reset security key* as above.

We tried a workaround in the integration and removed it again at the owner's request: a clean integration that reports the
state and leaves ESPHome's flow alone is worth more than a patch for an upstream timing problem. If it is reproduced, the report
belongs upstream.

## Authenticity: is this genuine OpenHVAC hardware?

A genuine board is signed at the factory. The signature is **a label, not a gate**: setup, control and updates work the same on a
community board.

```mermaid
flowchart LR
    id["Identity block (32 bytes)<br/>+ signature (64 bytes)<br/>in factory_data"] --> rpc["identity slice<br/>(id_block, key_id, mac)"]
    rpc --> v["verify_identity()<br/>Ed25519, public key in the integration"]
    mac["MAC from the board"] --> v
    v --> st["verified, invalid, unsigned,<br/>unknown_key, unknown"]
    st --> ui["Genuine badge,<br/>Authenticity row in Diagnostics"]
```

* **What is signed:** `b"OHVC-DEV-ID-MAC" || identity_block[0:32] || mac(6)`, with Ed25519. Binding the **MAC** into the message
  means a signature cannot be copied to another board. The 64-byte signature sits behind the 32-byte block (a 96-byte record at
  `0x3FF000`); the byte at offset 13 is the `key_id` that selects the public key.
* **Where the public key lives:** `core/authenticity.py` (`PUBLIC_KEYS = {0: ...}`). It is a public value and is committed. The
  private key stays at the factory.
* **Where the data comes from:** the `identity` slice and the `device_boot` identity keys (`id_block`, `key_id`, `mac`).

| Status | Meaning | Panel |
| :--- | :--- | :--- |
| `verified` | The signature is valid for this MAC | Green shield *Genuine* |
| `invalid` | A signature is present and does not match | Warning shield |
| `unknown_key` | Signed with a `key_id` we do not know (a newer key than this integration) | Warning shield |
| `unsigned` | No signature (DIY, early boards) | Nothing shown |
| `unknown` | Not enough data yet | Nothing shown |

Boards provisioned before MAC-bound signing existed carry no valid signature and are not marked genuine until they are re-provisioned. A unit-test vector shared with
the factory tooling (`tests/test_authenticity.py`) pins the message format on both sides. How the hardware is tested:
[How we test](https://github.com/LinkerLabs/openhvac/blob/main/docs/testing.md).

## What we deliberately do not do

* No OTA password, no stored copy of the key, no automatic answer to ESPHome's key prompts.
* No gate on authenticity: a community board is a first-class citizen.
* No telemetry leaves the LAN. The only outbound traffic is to GitHub for the release catalog and the image.

---

**Next:** [7. Identity and events](07-identity-and-events.md)  ·  [Map of all documents](README.md)
