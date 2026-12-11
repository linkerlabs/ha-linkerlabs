"""The name the panel shows for a board: always unique, whatever the firmware sends.

Home Assistant's ESPHome integration puts the board's `friendly_name` on its device at every connect, and every board of one AC
brand has the same one. We do not rename another integration's device; the panel builds its own name instead. The user's own name
(`name_by_user`) always wins. No Home Assistant imports: a pure function.
"""

from __future__ import annotations

from .mac import clean_mac

# ESPHome's `name_add_mac_suffix` appends the last 3 bytes of the MAC: six hex characters.
SUFFIX_LEN = 6
GENERIC_NAME = "OpenHVAC"


def mac_tail(mac: str) -> str:
    """The six upper-case hex characters that tell boards apart (`92C2D4`)."""
    return clean_mac(mac)[-SUFFIX_LEN:].upper()


def device_display_name(name_by_user: str | None, name: str | None, mac: str) -> str:
    """User's name, else the Home Assistant device name with the MAC tail added when it is not already in it."""
    if name_by_user and name_by_user.strip():
        return name_by_user.strip()
    tail = mac_tail(mac)
    base = (name or "").strip()
    if not base:
        return f"{GENERIC_NAME} {tail}".strip()
    if tail and tail.lower() in base.lower():
        return base
    return f"{base} {tail}".strip()
