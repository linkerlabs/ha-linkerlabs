"""The redaction policy of everything that leaves the machine (support bundle and HA's diagnostics download)."""

from __future__ import annotations

from custom_components.linkerlabs import const
from custom_components.linkerlabs.support.redaction import (
    BUNDLE_REDACT_KEYS,
    HA_DIAGNOSTICS_REDACT_KEYS,
    IDENTITY_KEYS,
    REDACTED,
    SECRET_KEYS,
    redact_data,
)


def test_every_secret_bearing_config_key_is_a_secret() -> None:
    """A new CONF_*TOKEN / PASSWORD / SECRET constant must be listed, or it would leak into a public issue."""
    secretish = {
        value
        for name, value in vars(const).items()
        if name.startswith("CONF_") and any(w in name for w in ("PASSWORD", "TOKEN", "SECRET"))
    }
    assert secretish, "the guard found nothing to check"
    assert secretish <= SECRET_KEYS, secretish - SECRET_KEYS


def test_the_github_token_in_the_entry_options_is_redacted() -> None:
    """Regression: HA's diagnostics download used to print `github_token` from the options."""
    options = {"github_token": "ghp_secret", "release_channel": "stable"}
    out = redact_data(options, HA_DIAGNOSTICS_REDACT_KEYS)
    assert out == {"github_token": REDACTED, "release_channel": "stable"}


def test_the_bundle_keeps_identity_and_the_ha_download_does_not() -> None:
    data = {"mac": "A0:A3:B3:97:4B:30", "serial_number": "SN1", "host": "192.168.1.5", "password": "x"}
    bundle = redact_data(data, BUNDLE_REDACT_KEYS)
    assert bundle["mac"] == "A0:A3:B3:97:4B:30" and bundle["serial_number"] == "SN1"
    assert bundle["host"] == REDACTED and bundle["password"] == REDACTED
    strict = redact_data(data, HA_DIAGNOSTICS_REDACT_KEYS)
    assert all(strict[k] == REDACTED for k in data)
    assert set() == IDENTITY_KEYS & BUNDLE_REDACT_KEYS


def test_redaction_walks_nested_data_ignores_case_and_never_modifies_the_input() -> None:
    data = {
        "entry": {"data": {"Host": "10.0.0.2"}, "list": [{"wifi_aps": ["Neighbour", "Home"], "ok": 1}]},
        "n": 3,
    }
    out = redact_data(data, BUNDLE_REDACT_KEYS)
    assert out["entry"]["data"]["Host"] == REDACTED
    assert out["entry"]["list"][0] == {"wifi_aps": REDACTED, "ok": 1}
    assert out["n"] == 3
    assert data["entry"]["data"]["Host"] == "10.0.0.2"  # untouched
