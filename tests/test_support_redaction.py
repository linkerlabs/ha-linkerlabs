"""The redaction policy of everything that leaves the machine (support bundle and HA's diagnostics download)."""

from __future__ import annotations

import pytest

from custom_components.linkerlabs import const
from custom_components.linkerlabs.const import ESPHOME_CONF_NOISE_PSK
from custom_components.linkerlabs.support.redaction import (
    BUNDLE_REDACT_KEYS,
    HA_DIAGNOSTICS_REDACT_KEYS,
    IDENTITY_KEYS,
    REDACTED,
    SECRET_KEYS,
    Scrubber,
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


# ---------------------------------------------------------------------------- free text


def test_ip_addresses_get_stable_pseudonyms_and_versions_are_left_alone() -> None:
    s = Scrubber()
    out = s.scrub("adapter 192.168.3.150 lost 192.168.3.14, again 192.168.3.150; fw 0.1.0-alpha.6 v1.2.3 build 300.1.1.1")
    assert out == "adapter <ip-1> lost <ip-2>, again <ip-1>; fw 0.1.0-alpha.6 v1.2.3 build 300.1.1.1"
    assert s.summary()["ip"] == 3


def test_known_names_and_secrets_are_replaced_longest_first() -> None:
    s = Scrubber(names=["Home", "Home-5G"], secrets=["ghp_abc123"])
    out = s.scrub("joined Home-5G (not Home) with ghp_abc123")
    assert out == "joined <name-1> (not <name-2>) with <secret-1>"
    assert "ghp_abc123" not in out


def test_values_too_short_to_be_safe_are_not_used_as_patterns() -> None:
    s = Scrubber(names=["ab", ""], secrets=[])
    assert s.scrub("a cab ab") == "a cab ab"


def test_structured_data_is_scrubbed_in_every_string_and_the_input_is_untouched() -> None:
    s = Scrubber(names=["MyWifi"])
    data = {"status": "on MyWifi via 10.0.0.2", "list": ["x 10.0.0.3", 5], "n": 1}
    out = s.scrub_data(data)
    assert out == {"status": "on <name-1> via <ip-1>", "list": ["x <ip-2>", 5], "n": 1}
    assert data["status"] == "on MyWifi via 10.0.0.2"


def test_a_browser_version_is_not_an_address_but_a_url_host_is() -> None:
    s = Scrubber()
    assert s.scrub("Mozilla/5.0 Chrome/158.0.0.0 Safari/537.36") == "Mozilla/5.0 Chrome/158.0.0.0 Safari/537.36"
    assert s.scrub("open http://192.168.3.14:8123/ now") == "open http://<ip-1>:8123/ now"
    assert s.scrub("0.1.2.3") == "0.1.2.3"  # a first octet of 0 is never a host


def test_the_signed_identity_block_is_removed_from_structured_data() -> None:
    out = redact_data({"id_block": "48564143", "auth_sig": "d081", "mac": "A0"}, BUNDLE_REDACT_KEYS)
    assert out == {"id_block": REDACTED, "auth_sig": REDACTED, "mac": "A0"}


@pytest.mark.parametrize("keys", [BUNDLE_REDACT_KEYS, HA_DIAGNOSTICS_REDACT_KEYS])
def test_the_esphome_api_key_never_leaves_under_either_policy(keys: frozenset[str]) -> None:
    assert ESPHOME_CONF_NOISE_PSK in SECRET_KEYS
    assert redact_data({"data": {"noise_psk": "a-made-up-key="}}, keys) == {"data": {"noise_psk": REDACTED}}
