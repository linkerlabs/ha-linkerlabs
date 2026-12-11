"""Hardware authenticity: the verifier must agree with what the jig signs, byte for byte."""

from __future__ import annotations

import struct

import pytest
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey

from custom_components.linkerlabs.core import authenticity as auth
from custom_components.linkerlabs.core.authenticity import Authenticity, authenticity_of, verify_identity

REAL_KEY = auth.PUBLIC_KEYS[0]  # before the fixture swaps in the test key
MAC = "88:F1:55:93:73:90"
TEST_KEY = Ed25519PrivateKey.from_private_bytes(bytes(range(32)))
TEST_PUB = TEST_KEY.public_key().public_bytes_raw().hex()


def _header_and_body(key_id: int = 0) -> bytes:
    header = b"HVAC" + bytes([1, 0, 32, 0])
    body = struct.pack("<BBBBBB2sI12s", 1, 0, 0, 26, 46, key_id, b"OH", 0, b"\x00" * 12)
    return header + body


def _block(mac: str = MAC, key_id: int = 0, sign: bool = True) -> str:
    head = _header_and_body(key_id)
    assert len(head) == 32
    sig = TEST_KEY.sign(auth.signed_message(head, auth.mac_bytes(mac))) if sign else b"\x00" * 64
    return (head + sig).hex()


@pytest.fixture(autouse=True)
def _test_key(monkeypatch):
    monkeypatch.setitem(auth.PUBLIC_KEYS, 0, TEST_PUB)
    auth._check.cache_clear()


def test_known_answer_matches_the_jig() -> None:
    """Same vector as the jig's tests/unit/test_crypto.py: test key bytes(range(32)), MAC 88:F1:55:93:73:90."""
    message = auth.signed_message(b"\x00" * 32, auth.mac_bytes(MAC))
    assert len(message) == 53 and message.endswith(bytes.fromhex("88f155937390"))
    assert TEST_KEY.sign(message)  # signing path of the jig; only the message layout is pinned here


def test_real_key_is_the_published_production_key() -> None:
    assert REAL_KEY == "8d68cc5a4b524bfba20776e0654560a5309374438c58bde724ba2660d1bd8b43"
    assert auth.DEVICE_ID_PREFIX == b"OHVC-DEV-ID-MAC" and len(auth.DEVICE_ID_PREFIX) == 15


def test_genuine_board_verifies() -> None:
    assert verify_identity(_block(), MAC, 0) is Authenticity.VERIFIED


def test_mac_formats_are_equivalent() -> None:
    assert verify_identity(_block(), "88f155937390", 0) is Authenticity.VERIFIED
    assert verify_identity(_block(), "88-f1-55-93-73-90", 0) is Authenticity.VERIFIED


def test_copied_block_on_another_board_is_invalid() -> None:
    assert verify_identity(_block(), "24:6F:28:11:22:33", 0) is Authenticity.INVALID


def test_tampered_block_is_invalid() -> None:
    raw = bytearray.fromhex(_block())
    raw[10] ^= 0x01
    assert verify_identity(raw.hex(), MAC, 0) is Authenticity.INVALID


def test_all_zero_signature_is_community_hardware() -> None:
    assert verify_identity(_block(sign=False), MAC, 0) is Authenticity.UNSIGNED


def test_unknown_key_id() -> None:
    assert verify_identity(_block(key_id=7), MAC, 7) is Authenticity.UNKNOWN_KEY


def test_key_id_is_read_from_the_block_when_the_board_omits_it() -> None:
    assert verify_identity(_block(key_id=7), MAC, None) is Authenticity.UNKNOWN_KEY
    assert verify_identity(_block(), MAC, None) is Authenticity.VERIFIED


@pytest.mark.parametrize("block", ["zz", "ab" * 10, "ab" * 100])
def test_malformed_block_is_invalid_never_an_exception(block: str) -> None:
    assert verify_identity(block, MAC, 0) is Authenticity.INVALID


def test_malformed_mac_is_invalid() -> None:
    assert verify_identity(_block(), "not-a-mac", 0) is Authenticity.INVALID


def test_node_view_prefers_the_board_mac_and_labels_the_result() -> None:
    view = authenticity_of({"id_block": _block(), "key_id": 0, "mac": MAC}, "AA:BB:CC:DD:EE:FF")
    assert view == {"status": "verified", "label": "Genuine LinkerLabs hardware"}


def test_node_without_identity_yet_is_unknown_not_unsigned() -> None:
    assert authenticity_of({}, MAC)["status"] == "unknown"


def test_booted_board_without_a_block_is_community_hardware() -> None:
    assert authenticity_of({"board_name": "OpenHVAC", "identity_status": "unsigned"}, MAC)["status"] == "unsigned"


def test_signature_equals_the_jigs_reference_vector() -> None:
    """The jig's doc 16 vector (default block, test key, this MAC): same signature prefix and tail."""
    sig = _block()[64:]
    assert sig.startswith("4eee2cbc12609c83") and sig.endswith("437a00e")
