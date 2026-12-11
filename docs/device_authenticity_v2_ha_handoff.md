# Handoff: Device Authenticity (MAC-bound signature) — Home Assistant verification

From the firmware session, 2026-11-27. Canonical spec:
`openhvac-firmware/docs/indepth/device_authenticity_v2.md`. HA is the ONLY verifier; the device never verifies.
One scheme, **no legacy, no fallback** (no devices in the field; bench boards are re-provisioned on the jig).

## Why
- HA has no cryptographic verification today: `core/device_registry.py` `_has_openhvac_signature()` is a name/model match,
  and `identity_status: signed` from the firmware only means "signature bytes present".
- The firmware only streams a 16-hex `auth_sig` prefix, which cannot be verified.
- The jig currently signs without the MAC, so all boards of a batch share one signature (two boards observed with the same
  `auth_sig 278a5dd51a5655c1`). The jig is being fixed to sign the MAC.

## Firmware contract (new; treat as optional until the firmware ships it)
Telemetry subpath `identity`:
| Key | Meaning |
|---|---|
| `id_block` | full 96-byte factory block, lowercase hex (192 chars): header(8) + body(24) + signature(64). Absent if none. |
| `key_id` | selects the LinkerLabs public key |
| `mac` | device base MAC `AA:BB:CC:DD:EE:FF` (what the jig signed) |
| `id_source` | eFuse / factory_data, as `identity_source` |

## Verification (HA)
- Library: `cryptography` (ships with HA): `Ed25519PublicKey.from_public_bytes(pub).verify(sig, message)`.
- Public keys: a constant table `{key_id: 32-byte hex}` in the integration; `key_id 0` = LinkerLabs Production Root Key v1
  (get the hex from the jig: `KeyStore.resolve_public_key()`). Never ship a private key.
- Message (exactly one form): `b"OHVC-DEV-ID-MAC" || block[0:32] || mac_bytes(6)` (53 bytes). The prefix is a fixed
  15-byte ASCII constant (no NUL), identical to the jig's; `mac_bytes` in printed order (`88:F1:…` → `88 F1 …`).
- Result → `authenticity` attribute + device page label:
  | Result | Condition | Label |
  |---|---|---|
  | `verified` | signature valid for this MAC | "Authentic LinkerLabs hardware" |
  | `invalid` | signature present but does not verify | "Not verified" (no alarm; open-source boards are welcome) |
  | `unsigned` | no block or all-zero signature | "Community / DIY hardware" |
  | `unknown_key` | `key_id` not in the table | "Unknown signing key" |
- Verify once per (mac, id_block) and cache; re-verify when either changes.
- **Clone hint:** two config entries reporting the same `mac` → raise a repair issue ("Two devices report the same
  hardware identity"), regardless of the verification result.
- It is a label, not a gate: never block setup, control or OTA on the result.

## Acceptance
- A jig-provisioned board shows "Authentic LinkerLabs hardware"; the same block copied to another board shows
  "Not verified"; DIY boards show "Community / DIY hardware".
- Two entries with the same MAC raise the clone repair issue.
- Unit tests with a fixed test key pair covering every row of the table.
