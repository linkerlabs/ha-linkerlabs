"""Unit tests for the pure node health / track / update resolution contract."""

from __future__ import annotations

from custom_components.linkerlabs.core.node_health import (
    BusLink,
    HealthInputs,
    HealthReasonCode,
    NodeHealth,
    TrackState,
    is_newer_version,
    resolve_bus_link,
    resolve_effective_channel,
    resolve_health,
    resolve_target_release,
    resolve_track_state,
    resolve_update,
    serialize_catalog,
)
from custom_components.linkerlabs.net.github.models import parse_channels_catalog

CATALOG = parse_channels_catalog(
    {
        "schema_version": 1,
        "generated_at": "2026-11-20T16:42:10+00:00",
        "brands": {
            "daikin": {
                "brand": "daikin",
                "brand_name": "Daikin",
                "display_name": "Daikin (S21)",
                "protocol_port": "S21",
                "stable": None,
                "prerelease": None,
                "history": [],
            },
            "mitsubishi": {
                "brand": "mitsubishi",
                "brand_name": "Mitsubishi Electric",
                "display_name": "Mitsubishi Electric (CN105)",
                "protocol_port": "CN105",
                "stable": None,
                "prerelease": {
                    "version": "0.1.0-alpha.6",
                    "channel": "prerelease",
                    "tag": "mitsubishi/v0.1.0-alpha.6",
                },
                "history": [],
            },
            "midea": {
                "brand": "midea",
                "brand_name": "Midea",
                "display_name": "Midea",
                "protocol_port": "UART SmartPort",
                "stable": {"version": "1.0.0", "channel": "stable", "tag": "midea/v1.0.0"},
                "prerelease": {
                    "version": "1.1.0-beta.1",
                    "channel": "prerelease",
                    "tag": "midea/v1.1.0-beta.1",
                },
                "history": [],
            },
        },
    }
)


def _inputs(**overrides) -> HealthInputs:
    base = {
        "is_online": True,
        "ota_in_progress": False,
        "ota_state": "idle",
        "action_in_progress": False,
        "brand": "mitsubishi",
        "has_rollback_alert": False,
        "rollback_alert": {},
        "telemetry": {"bus_status": "synced"},
        "update_available": False,
    }
    base.update(overrides)
    return HealthInputs(**base)


def test_semver_precedence() -> None:
    assert is_newer_version("0.1.0-alpha.10", "0.1.0-alpha.9")
    assert is_newer_version("1.0.0", "1.0.0-rc.1")
    assert not is_newer_version("v1.0.0", "1.0.0")
    assert is_newer_version("1.0.0", None)
    assert not is_newer_version(None, "1.0.0")


def test_effective_channel_priority() -> None:
    assert resolve_effective_channel("prerelease", "stable") == "prerelease"
    assert resolve_effective_channel(None, "prerelease") == "prerelease"
    assert resolve_effective_channel(None, None) == "stable"
    assert resolve_effective_channel("bogus", None) == "stable"


def test_track_state_and_target_never_cross_tracks() -> None:
    mitsu = CATALOG.brands["mitsubishi"]
    assert resolve_track_state(mitsu, "stable") == TrackState.EARLY_ACCESS_ONLY
    assert resolve_target_release(mitsu, "stable") is None
    assert resolve_track_state(mitsu, "prerelease") == TrackState.AVAILABLE
    assert resolve_target_release(mitsu, "prerelease").version == "0.1.0-alpha.6"

    midea = CATALOG.brands["midea"]
    assert resolve_target_release(midea, "stable").version == "1.0.0"
    assert resolve_target_release(midea, "prerelease").version == "1.1.0-beta.1"

    assert resolve_track_state(CATALOG.brands["daikin"], "prerelease") == TrackState.NO_RELEASES


def test_update_resolution() -> None:
    midea = CATALOG.brands["midea"]
    upd = resolve_update("v0.9.0", resolve_target_release(midea, "stable"), "stable")
    assert upd.available and upd.from_version == "0.9.0" and upd.to_version == "1.0.0"
    upd = resolve_update("1.0.0", resolve_target_release(midea, "stable"), "stable")
    assert not upd.available
    upd = resolve_update("0.1.0", None, "stable")
    assert not upd.available and upd.to_version is None


def test_catalog_hides_unreleased_brands() -> None:
    brands = serialize_catalog(CATALOG)["brands"]
    keys = [b["key"] for b in brands]
    assert "daikin" not in keys
    assert keys == ["midea", "mitsubishi"]
    mitsu = brands[1]
    assert mitsu["targets"]["stable"] is None
    assert mitsu["targets"]["prerelease"]["version"] == "0.1.0-alpha.6"
    assert brands[0]["targets"]["prerelease"]["version"] == "1.1.0-beta.1"


def test_bus_link() -> None:
    assert resolve_bus_link({"bus_status": "synced"}) == BusLink.OK
    assert resolve_bus_link({"bus_status": "boot_grace"}) == BusLink.PENDING
    assert resolve_bus_link({"cable_disconnected": True}) == BusLink.SILENT
    assert resolve_bus_link({}) == BusLink.UNKNOWN


def test_health_ok_and_update() -> None:
    assert resolve_health(_inputs())[0] == NodeHealth.OK
    assert resolve_health(_inputs(update_available=True))[0] == NodeHealth.UPDATE_AVAILABLE


def test_health_offline_beats_fault_but_keeps_reasons() -> None:
    health, reasons = resolve_health(
        _inputs(is_online=False, telemetry={"power_fault": True, "bus_status": "synced"})
    )
    assert health == NodeHealth.OFFLINE
    assert [r.code for r in reasons] == [HealthReasonCode.POWER_FAULT]


def test_health_priority_order() -> None:
    assert resolve_health(_inputs(ota_in_progress=True, ota_state="flashing"))[0] == NodeHealth.UPDATING
    assert resolve_health(_inputs(ota_in_progress=True, ota_state="awaiting_ac"))[0] == NodeHealth.VERIFYING
    assert resolve_health(_inputs(action_in_progress=True))[0] == NodeHealth.MAINTENANCE
    assert resolve_health(_inputs(brand=None))[0] == NodeHealth.NOT_CONFIGURED
    assert (
        resolve_health(_inputs(has_rollback_alert=True, telemetry={"power_fault": True}))[0]
        == NodeHealth.ROLLED_BACK
    )
    assert resolve_health(_inputs(telemetry={"bus_status": "safe_recovery"}))[0] == NodeHealth.SAFE_RECOVERY
    assert resolve_health(_inputs(telemetry={"bus_status": "polarity_inverted"}))[0] == NodeHealth.FAULT
    assert resolve_health(_inputs(telemetry={"cable_disconnected": True}))[0] == NodeHealth.NO_AC_RESPONSE


def test_reason_params_are_authoritative_only() -> None:
    _, reasons = resolve_health(_inputs(telemetry={"bus_status": "safe_recovery"}))
    assert reasons[0].code == HealthReasonCode.SAFE_RECOVERY
    # No synthetic defaults (e.g. "3 crashes", "Panic") when the firmware didn't report them.
    assert reasons[0].params == {}


def test_unread_identity_is_identifying_not_needs_setup():
    """No brand because the board has not answered yet is unknown, not 'needs setup'."""
    assert resolve_health(_inputs(brand=None, identity_read=False))[0] == NodeHealth.IDENTIFYING
    assert resolve_health(_inputs(brand=None, identity_read=True))[0] == NodeHealth.NOT_CONFIGURED
    assert resolve_health(_inputs(brand="hisense", identity_read=False))[0] == NodeHealth.OK


def test_update_lists_the_notes_of_every_release_it_brings():
    def release(version, channel="stable"):
        return {"version": version, "channel": channel, "tag": f"midea/v{version}", "notes": f"notes {version}"}

    brand = parse_channels_catalog(
        {
            "schema_version": 1,
            "brands": {
                "midea": {
                    "brand": "midea",
                    "brand_name": "Midea",
                    "stable": release("1.3.0"),
                    "history": [release("1.3.0"), release("1.2.0-rc.1", "prerelease"), release("1.1.0"), release("1.0.0")],
                }
            },
        }
    ).brands["midea"]
    upd = resolve_update("v1.0.0", brand.stable, "stable", brand.history)
    assert upd.as_dict()["changes"] == [
        {"version": "1.3.0", "notes": "notes 1.3.0"},
        {"version": "1.1.0", "notes": "notes 1.1.0"},
    ]
    assert resolve_update("1.3.0", brand.stable, "stable", brand.history).changes == ()
