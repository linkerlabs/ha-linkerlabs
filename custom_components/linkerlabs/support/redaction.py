"""What may leave the machine: the key sets and the pure redaction of structured data.

Three kinds of values, three policies:

* **Secrets** (passwords, tokens): never leave, in any export.
* **Network** (addresses, Wi-Fi names, scanned neighbours): never leave in a support bundle that is meant for a public issue.
* **Identity** (MAC, serial): support needs them to find the board, so the support bundle keeps them; Home Assistant's own
  "Download diagnostics" file follows the stricter HA convention and redacts them too.

Pure functions, no Home Assistant import, so the policy is unit-tested (HA is not installed in the test environment).
"""

from __future__ import annotations

import re
from collections.abc import Iterable, Mapping
from typing import Any, Final

REDACTED: Final = "**REDACTED**"

# Literal key names on purpose: they are the wire/storage names (`const.py` CONF_*, telemetry keys); a test keeps them in sync.
SECRET_KEYS: Final[frozenset[str]] = frozenset(
    {
        "password",
        "github_token",
        "token",
        "access_token",
        "api_key",
        "authorization",
        "encryption_key",
        "noise_psk",  # the ESPHome API key
        # The signed identity block (and its signature) could let a counterfeit claim this board's authenticity.
        "id_block",
        "auth_sig",
    }
)
NETWORK_KEYS: Final[frozenset[str]] = frozenset(
    {"host", "ip_address", "ip", "ssid", "wifi_own_ssid", "wifi_aps", "wifi_last_ssid"}
)
IDENTITY_KEYS: Final[frozenset[str]] = frozenset({"mac", "mac_address", "clean_mac", "serial_number"})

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


# ---------------------------------------------------------------------------- free text

# Not after "name/" (a version such as Chrome/158.0.0.0), but after "//" (a URL).
_IPV4 = re.compile(r"(?<![\w.])(?<![A-Za-z]/)(?:\d{1,3}\.){3}\d{1,3}(?![\w.]*\w)")
_MIN_KNOWN_LEN: Final = 3  # a shorter value would rewrite unrelated text


def _is_ipv4(text: str) -> bool:
    parts = [int(part) for part in text.split(".")]
    return all(0 <= p <= 255 for p in parts) and parts[0] != 0  # 0.x.x.x is never a host address


class Scrubber:
    """Replaces what must not leave in free text (log lines, status messages), with stable pseudonyms.

    * every IPv4 address becomes `<ip-N>`;
    * the exact values in `names` (the home Wi-Fi name, host names) become `<name-N>` (an address in `names` becomes `<ip-N>`);
    * the exact values in `secrets` (tokens, passwords) become `<secret-N>`.

    The same value always gets the same pseudonym within one Scrubber, so a log stays readable ("the adapter at <ip-1>
    lost <ip-2>") without telling who or where. `summary()` says how many replacements of each kind were made.
    """

    def __init__(self, *, names: Iterable[str] = (), secrets: Iterable[str] = ()) -> None:
        self._known: list[tuple[str, str]] = sorted(
            [(v, _name_kind(v)) for v in names if _usable(v)] + [(v, "secret") for v in secrets if _usable(v)],
            key=lambda item: len(item[0]),
            reverse=True,  # the longest first, so "Home-5G" is replaced before "Home"
        )
        self._labels: dict[tuple[str, str], str] = {}
        self._counts: dict[str, int] = {"ip": 0, "name": 0, "secret": 0}

    def _label(self, kind: str, value: str) -> str:
        key = (kind, value)
        if key not in self._labels:
            self._labels[key] = f"<{kind}-{sum(1 for k in self._labels if k[0] == kind) + 1}>"
        self._counts[kind] += 1
        return self._labels[key]

    def scrub(self, text: str) -> str:
        for value, kind in self._known:
            if value in text:
                text = text.replace(value, self._label(kind, value))
        return _IPV4.sub(lambda m: self._label("ip", m.group(0)) if _is_ipv4(m.group(0)) else m.group(0), text)

    def scrub_data(self, data: Any) -> Any:
        """A copy of structured data with every string scrubbed (keys are left alone)."""
        if isinstance(data, str):
            return self.scrub(data)
        if isinstance(data, Mapping):
            return {k: self.scrub_data(v) for k, v in data.items()}
        if isinstance(data, list | tuple):
            return [self.scrub_data(v) for v in data]
        return data

    def summary(self) -> dict[str, int]:
        return dict(self._counts)


def _name_kind(value: str) -> str:
    """A known address is an `ip` (so it shares its pseudonym with the same address found by pattern), anything else a name."""
    return "ip" if _IPV4.fullmatch(value) and _is_ipv4(value) else "name"


def _usable(value: object) -> bool:
    return isinstance(value, str) and len(value) >= _MIN_KNOWN_LEN
