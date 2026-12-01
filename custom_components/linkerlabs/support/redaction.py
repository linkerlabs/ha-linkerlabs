"""What may leave the machine: the key sets and the pure redaction of structured data.

Three kinds of values, three policies:

* **Secrets** (passwords, tokens): never leave, in any export.
* **Network** (addresses, Wi-Fi names, scanned neighbours): never leave in a support bundle that is meant for a public issue.
* **Identity** (MAC, serial): support needs them to find the board, so the support bundle keeps them; Home Assistant's own
  "Download diagnostics" file follows the stricter HA convention and redacts them too.

Pure functions, no Home Assistant import, so the policy is unit-tested (HA is not installed in the test environment).
"""

from __future__ import annotations

from collections.abc import Iterable, Mapping
from typing import Any, Final

REDACTED: Final = "**REDACTED**"

# Literal key names on purpose: they are the wire/storage names (`const.py` CONF_*, telemetry keys); a test keeps them in sync.
SECRET_KEYS: Final[frozenset[str]] = frozenset(
    {"password", "github_token", "token", "access_token", "api_key", "authorization", "encryption_key"}
)
NETWORK_KEYS: Final[frozenset[str]] = frozenset(
    {"host", "ip_address", "ip", "ssid", "wifi_own_ssid", "wifi_aps", "wifi_last_ssid"}
)
IDENTITY_KEYS: Final[frozenset[str]] = frozenset({"mac", "mac_address", "clean_mac", "serial_number", "id_block"})

# Support bundle: identity stays, secrets and network go.
BUNDLE_REDACT_KEYS: Final[frozenset[str]] = SECRET_KEYS | NETWORK_KEYS
# Home Assistant's "Download diagnostics" (HA convention): everything goes.
HA_DIAGNOSTICS_REDACT_KEYS: Final[frozenset[str]] = SECRET_KEYS | NETWORK_KEYS | IDENTITY_KEYS


def redact_data(data: Any, keys: Iterable[str]) -> Any:
    """A copy of `data` with the value of every key in `keys` replaced, at any depth (case-insensitive).

    Mappings and lists are walked; anything else is returned as is. The input is never modified.
    """
    wanted = {k.lower() for k in keys}
    return _walk(data, wanted)


def _walk(value: Any, wanted: set[str]) -> Any:
    if isinstance(value, Mapping):
        return {
            k: REDACTED if isinstance(k, str) and k.lower() in wanted else _walk(v, wanted) for k, v in value.items()
        }
    if isinstance(value, list | tuple):
        return [_walk(v, wanted) for v in value]
    return value
