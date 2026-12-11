"""Hardware authenticity: did this board come from the LinkerLabs shop?

The jig signs `PREFIX || factory_block[0:32] || mac(6)` with the production Ed25519 key and stores the 64-byte
signature behind the block. The board only streams that block (`id_block`, 96 bytes as hex); this module is the one
verifier. It is a label, never a gate: nothing here blocks setup, control or OTA.

Spec: openhvac-factory-jig doc 16 and openhvac-firmware docs/indepth/device_authenticity_v2.md. The prefix and the
block layout must stay byte-identical to the jig (tests pin both against a known answer).
"""

from __future__ import annotations

from enum import StrEnum
from functools import lru_cache
from typing import Any, Final

from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PublicKey

# Domain separator shared with the jig (15 ASCII bytes, no NUL). Never per device, never configurable.
DEVICE_ID_PREFIX: Final = b"OHVC-DEV-ID-MAC"

# key_id (byte 13 of the block, chosen by the jig) -> raw 32-byte Ed25519 public key, hex.
# 0 = LinkerLabs Production Root Key v1. A public key is safe to publish; the private key never leaves the jig.
PUBLIC_KEYS: Final[dict[int, str]] = {
    0: "8d68cc5a4b524bfba20776e0654560a5309374438c58bde724ba2660d1bd8b43",
}

BLOCK_SIZE: Final = 96
SIGNED_LEN: Final = 32
SIGNATURE_LEN: Final = 64
MAC_LEN: Final = 6
KEY_ID_OFFSET: Final = 13  # header (8) + pcb_major, pcb_minor, hw_variant, mfg_year, mfg_week


class Authenticity(StrEnum):
    """Result of checking one board. Values are the wire strings the panel renders."""

    VERIFIED = "verified"  # the shop's signature is valid for this exact MAC
    INVALID = "invalid"  # a signature is present but does not match (copied block, other key, tampering)
    UNSIGNED = "unsigned"  # no block, or an all-zero signature: community / DIY hardware
    UNKNOWN_KEY = "unknown_key"  # signed with a key this integration does not know
    UNKNOWN = "unknown"  # the board has not reported its identity yet


LABELS: Final[dict[Authenticity, str]] = {
    Authenticity.VERIFIED: "Genuine LinkerLabs hardware",
    Authenticity.INVALID: "Not verified",
    Authenticity.UNSIGNED: "Community / DIY hardware",
    Authenticity.UNKNOWN_KEY: "Unknown signing key",
    Authenticity.UNKNOWN: "Not read yet",
}


def mac_bytes(mac: str | None) -> bytes | None:
    """`88:F1:55:93:73:90`, `88-f1-…` or `88f155937390` -> 6 bytes in printed order; None when malformed."""
    if not isinstance(mac, str):
        return None
    digits = "".join(ch for ch in mac if ch not in ":-. ")
    try:
        raw = bytes.fromhex(digits)
    except ValueError:
        return None
    return raw if len(raw) == MAC_LEN else None


def signed_message(block: bytes, mac: bytes) -> bytes:
    """The exact 53 bytes the jig signed."""
    return DEVICE_ID_PREFIX + block[:SIGNED_LEN] + mac


@lru_cache(maxsize=256)
def _check(id_block: str, mac: str, key_id: int) -> Authenticity:
    try:
        block = bytes.fromhex(id_block)
    except ValueError:
        return Authenticity.INVALID
    raw_mac = mac_bytes(mac)
    if len(block) != BLOCK_SIZE or raw_mac is None:
        return Authenticity.INVALID
    signature = block[SIGNED_LEN:BLOCK_SIZE]
    if not any(signature):
        return Authenticity.UNSIGNED
    key_hex = PUBLIC_KEYS.get(key_id)
    if key_hex is None:
        return Authenticity.UNKNOWN_KEY
    try:
        Ed25519PublicKey.from_public_bytes(bytes.fromhex(key_hex)).verify(signature, signed_message(block, raw_mac))
    except InvalidSignature:
        return Authenticity.INVALID
    return Authenticity.VERIFIED


def verify_identity(id_block: object, mac: object, key_id: object) -> Authenticity:
    """Check one board's reported identity. Verified once per (block, mac, key) and cached.

    `key_id` is read from the block body when the board did not send it, so a missing field never hides a result.
    """
    if not isinstance(id_block, str) or not id_block:
        return Authenticity.UNKNOWN if id_block is None else Authenticity.UNSIGNED
    try:
        block = bytes.fromhex(id_block)
    except ValueError:
        return Authenticity.INVALID
    if isinstance(key_id, bool) or not isinstance(key_id, int):
        key_id = block[KEY_ID_OFFSET] if len(block) > KEY_ID_OFFSET else 0
    return _check(id_block.lower(), str(mac or ""), key_id)


def authenticity_of(telemetry: dict[str, Any], mac: str | None) -> dict[str, str]:
    """The `{status, label}` pair the panel shows, from a node's telemetry.

    The board's own `mac` (what the jig signed) wins over the node's; they are the same chip's base MAC.
    """
    if "id_block" not in telemetry:
        # `device_boot` leaves the block out when the board has none (DIY build); a board that never booted is unknown.
        known = telemetry.get("identity_status") is not None or telemetry.get("board_name") is not None
        status = Authenticity.UNSIGNED if known else Authenticity.UNKNOWN
    else:
        status = verify_identity(telemetry.get("id_block"), telemetry.get("mac") or mac, telemetry.get("key_id"))
    return {"status": status.value, "label": LABELS[status]}
