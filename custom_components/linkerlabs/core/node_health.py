"""Authoritative node health, release-track and update resolution for OpenHVAC.

Everything in this module is pure (no I/O) so the UI contract can be unit tested in
isolation. The frontend renders exactly what is resolved here and never re-derives
health, track or update availability on its own (AGENTS.md §2.6 / §2.7).
"""

from __future__ import annotations

from collections.abc import Iterable
from dataclasses import dataclass, field
from enum import StrEnum
from typing import TYPE_CHECKING, Any

from ..const import CHANNEL_PRERELEASE, CHANNEL_STABLE
from .hvac_recipes import serialize_recipe

if TYPE_CHECKING:
    from ..net.github.models import BrandChannelData, ChannelRelease, ChannelsCatalog


class NodeHealth(StrEnum):
    """Single resolved health state per node, in strict priority order (first match wins)."""

    KEY_PROBLEM = "key_problem"
    SECURING = "securing"
    OFFLINE = "offline"
    UPDATING = "updating"
    MAINTENANCE = "maintenance"
    VERIFYING = "verifying"
    IDENTIFYING = "identifying"
    NOT_CONFIGURED = "not_configured"
    ROLLED_BACK = "rolled_back"
    SAFE_RECOVERY = "safe_recovery"
    FAULT = "fault"
    NO_AC_RESPONSE = "no_ac_response"
    UPDATE_AVAILABLE = "update_available"
    OK = "ok"


class HealthReasonCode(StrEnum):
    """Machine-readable reasons backing a health state (translated by the frontend)."""

    POWER_FAULT = "power_fault"
    POLARITY_REVERSED = "polarity_reversed"
    CABLE_DISCONNECTED = "cable_disconnected"
    BUS_SILENT = "bus_silent"
    ROLLED_BACK = "rolled_back"
    SAFE_RECOVERY = "safe_recovery"
    KEY_REMOVED = "key_removed"
    KEY_NEEDED = "key_needed"
    KEY_PROMPT = "key_prompt"


class HealthSeverity(StrEnum):
    """Severity of a single health reason."""

    INFO = "info"
    WARN = "warn"
    FAULT = "fault"


class TrackState(StrEnum):
    """Availability of the device's effective release track for its current brand."""

    AVAILABLE = "available"
    EARLY_ACCESS_ONLY = "early_access_only"
    NO_RELEASES = "no_releases"


class BusLink(StrEnum):
    """Resolved link state of the physical HVAC bus."""

    OK = "ok"
    PENDING = "pending"
    SILENT = "silent"
    UNKNOWN = "unknown"


# Firmware-reported bus_status values that mean "the AC is answering".
BUS_STATUS_OK = frozenset({"synced", "connected", "ok"})
# Firmware-reported bus_status values that mean "still settling after boot".
BUS_STATUS_PENDING = frozenset({"boot_grace"})


@dataclass(frozen=True)
class HealthReason:
    """One concrete reason behind a node's health state."""

    code: HealthReasonCode
    severity: HealthSeverity
    params: dict[str, Any] = field(default_factory=dict)

    def as_dict(self) -> dict[str, Any]:
        """Serialize for WebSocket transport."""
        return {"code": self.code.value, "severity": self.severity.value, "params": self.params}


@dataclass(frozen=True)
class UpdateInfo:
    """Resolved update availability for a node on its effective track."""

    available: bool
    from_version: str | None
    to_version: str | None
    channel: str | None
    # What the update brings: one entry per release newer than the installed one, up to the target, newest first.
    changes: tuple[dict[str, str], ...] = ()

    def as_dict(self) -> dict[str, Any]:
        """Serialize for WebSocket transport."""
        return {
            "available": self.available,
            "from_version": self.from_version,
            "to_version": self.to_version,
            "channel": self.channel,
            "changes": [dict(c) for c in self.changes],
        }


# ---------------------------------------------------------------------------
# Version helpers
# ---------------------------------------------------------------------------


def _strip_version(version: str | None) -> str | None:
    if not version:
        return None
    v = version.strip()
    if "/" in v:
        v = v.split("/")[-1]
    if "(" in v:
        v = v.split("(")[0].strip()
    return v.lstrip("v") or None


def _semver_key(version: str) -> tuple[int, int, int, int, tuple[Any, ...]]:
    """SemVer precedence key (stable > prerelease, numeric prerelease identifiers compared numerically)."""
    core, _, pre = version.partition("-")
    parts = core.split(".")
    nums: list[int] = []
    for p in parts[:3]:
        try:
            nums.append(int(p))
        except ValueError:
            nums.append(0)
    while len(nums) < 3:
        nums.append(0)
    if not pre:
        return (nums[0], nums[1], nums[2], 1, ())
    ids: list[tuple[int, Any]] = []
    for ident in pre.split("."):
        ids.append((0, int(ident)) if ident.isdigit() else (1, ident))
    return (nums[0], nums[1], nums[2], 0, tuple(ids))


def is_newer_version(candidate: str | None, installed: str | None) -> bool:
    """Return True if candidate is strictly newer than installed (SemVer precedence)."""
    c = _strip_version(candidate)
    i = _strip_version(installed)
    if not c:
        return False
    if not i:
        return True
    return _semver_key(c) > _semver_key(i)


# ---------------------------------------------------------------------------
# Catalog / track resolution
# ---------------------------------------------------------------------------


def brand_has_release(brand: BrandChannelData) -> bool:
    """Return True if a brand has anything installable published."""
    return brand.stable is not None or brand.prerelease is not None


def resolve_effective_channel(node_override: str | None, global_channel: str | None) -> str:
    """Per-device channel wins, then the integration-wide option, then stable."""
    for value in (node_override, global_channel):
        if value in (CHANNEL_STABLE, CHANNEL_PRERELEASE):
            return value
    return CHANNEL_STABLE


def resolve_track_state(brand: BrandChannelData | None, channel: str) -> TrackState:
    """Resolve whether the effective channel has an installable release for this brand."""
    if brand is None or not brand_has_release(brand):
        return TrackState.NO_RELEASES
    if channel == CHANNEL_PRERELEASE:
        # Early access follows the newest of prerelease/stable, so any release is installable.
        return TrackState.AVAILABLE
    if brand.stable is not None:
        return TrackState.AVAILABLE
    return TrackState.EARLY_ACCESS_ONLY


def resolve_target_release(brand: BrandChannelData | None, channel: str) -> ChannelRelease | None:
    """Resolve the release a device should run on its track (never silently crosses tracks).

    * stable: the stable release, else None (the UI asks the user to opt into early access).
    * prerelease: the newest of the prerelease and stable releases.
    """
    if brand is None:
        return None
    if channel == CHANNEL_PRERELEASE:
        candidates = [r for r in (brand.prerelease, brand.stable) if r is not None]
        if not candidates:
            return None
        return max(candidates, key=lambda r: _semver_key(_strip_version(r.version) or "0.0.0"))
    return brand.stable


def _changes(
    from_v: str | None, target: ChannelRelease, releases: Iterable[ChannelRelease]
) -> tuple[dict[str, str], ...]:
    """The notes of every release this update brings. A stable target never lists pre-releases it skipped."""
    to_v = _strip_version(target.version)
    found: dict[str, str] = {}
    for rel in (target, *releases):
        version = _strip_version(rel.version)
        if not version or version in found:
            continue
        if version != to_v:
            skipped = from_v and is_newer_version(version, from_v) and is_newer_version(to_v, version)
            if not skipped or (target.channel == CHANNEL_STABLE and rel.channel == CHANNEL_PRERELEASE):
                continue
        found[version] = rel.notes
    ordered = sorted(found, key=_semver_key, reverse=True)
    return tuple({"version": v, "notes": found[v]} for v in ordered)


def resolve_update(
    installed_version: str | None,
    target: ChannelRelease | None,
    channel: str,
    releases: Iterable[ChannelRelease] = (),
) -> UpdateInfo:
    """Resolve update availability on the device's effective track."""
    from_v = _strip_version(installed_version)
    if target is None:
        return UpdateInfo(available=False, from_version=from_v, to_version=None, channel=channel)
    to_v = _strip_version(target.version)
    available = is_newer_version(to_v, from_v)
    return UpdateInfo(
        available=available,
        from_version=from_v,
        to_version=to_v,
        channel=target.channel or channel,
        changes=_changes(from_v, target, releases) if available else (),
    )


def serialize_catalog(catalog: ChannelsCatalog | None) -> dict[str, Any]:
    """Serialize channels.json for the UI, hiding brands with nothing published."""
    if catalog is None:
        return {"brands": [], "generated_at": None}

    def _rel(rel: ChannelRelease | None) -> dict[str, Any] | None:
        if rel is None:
            return None
        return {
            "version": _strip_version(rel.version),
            "channel": rel.channel,
            "published_at": rel.published_at,
            "size_bytes": rel.size_bytes,
            "notes": rel.notes,
        }

    brands = [
        {
            "key": b.brand,
            "brand_name": b.brand_name,
            "protocol_port": b.protocol_port,
            "stable": _rel(b.stable),
            "prerelease": _rel(b.prerelease),
            "history": [_rel(h) for h in b.history],
            # Compiled UART profile (the base a connection recipe overrides) + published recipes.
            "uart": b.uart.as_dict() if getattr(b, "uart", None) else None,
            "recipes": [serialize_recipe(r) for r in getattr(b, "recipes", ())],
            # Authoritative install target per track (what "Change AC" will flash).
            "targets": {
                CHANNEL_STABLE: _rel(resolve_target_release(b, CHANNEL_STABLE)),
                CHANNEL_PRERELEASE: _rel(resolve_target_release(b, CHANNEL_PRERELEASE)),
            },
        }
        for b in sorted(catalog.brands.values(), key=lambda x: x.brand_name.lower())
        if brand_has_release(b)
    ]
    return {"brands": brands, "generated_at": catalog.generated_at or None}


# ---------------------------------------------------------------------------
# Health resolution
# ---------------------------------------------------------------------------


def resolve_bus_link(telemetry: dict[str, Any] | None) -> BusLink:
    """Resolve the physical HVAC bus link from authoritative telemetry only."""
    t = telemetry or {}
    status = str(t.get("bus_status") or "").lower()
    if t.get("cable_disconnected") is True or status == "cable_disconnected":
        return BusLink.SILENT
    if status in BUS_STATUS_PENDING:
        return BusLink.PENDING
    if status in BUS_STATUS_OK:
        return BusLink.OK
    if status:
        # Any other reported state (polarity_inverted, safe_recovery, ...) is not a working link.
        return BusLink.SILENT
    return BusLink.UNKNOWN


@dataclass(frozen=True)
class HealthInputs:
    """Plain snapshot of the node facts health depends on."""

    is_online: bool
    ota_in_progress: bool
    ota_state: str
    action_in_progress: bool
    brand: str | None
    has_rollback_alert: bool
    rollback_alert: dict[str, Any]
    telemetry: dict[str, Any]
    update_available: bool
    # The running image is on probation (not yet sealed), however the install was started.
    trial_active: bool = False
    # The board has answered its identity slice this session. False means the brand is merely unknown.
    identity_read: bool = True
    # ESPHome is asking the user about the security key (`esphome_reauth.py`): why the adapter cannot be reached.
    key_problem: HealthReasonCode | None = None
    # A new key was just stored and the adapter is reconnecting with it (`key_securing.py`).
    securing: bool = False


def collect_reasons(inputs: HealthInputs) -> list[HealthReason]:
    """Collect every active reason (ordered by severity), independent of the chosen state."""
    t = inputs.telemetry or {}
    status = str(t.get("bus_status") or "").lower()
    reasons: list[HealthReason] = []

    if t.get("power_fault") is True:
        params: dict[str, Any] = {}
        if t.get("supply_voltage") is not None:
            params["supply_voltage"] = t.get("supply_voltage")
        reasons.append(HealthReason(HealthReasonCode.POWER_FAULT, HealthSeverity.FAULT, params))
    if t.get("polarity_reversed") is True or status == "polarity_inverted":
        reasons.append(HealthReason(HealthReasonCode.POLARITY_REVERSED, HealthSeverity.FAULT))
    if inputs.has_rollback_alert:
        alert = inputs.rollback_alert or {}
        params = {k: alert[k] for k in ("attempted_version", "reverted_slot", "reason") if alert.get(k)}
        reasons.append(HealthReason(HealthReasonCode.ROLLED_BACK, HealthSeverity.WARN, params))
    if t.get("safe_recovery") is True or status == "safe_recovery":
        params = {}
        if t.get("unstable_boots") is not None:
            params["unstable_boots"] = t.get("unstable_boots")
        if t.get("reset_reason"):
            params["reset_reason"] = t.get("reset_reason")
        # The HVAC library is off: the air conditioner is not controlled by this adapter, which is a fault, not a pause
        hvac_disabled = t.get("hvac_disabled") is True
        if hvac_disabled:
            params["hvac_disabled"] = True
        reasons.append(
            HealthReason(HealthReasonCode.SAFE_RECOVERY, HealthSeverity.FAULT if hvac_disabled else HealthSeverity.WARN, params)
        )
    if t.get("cable_disconnected") is True or status == "cable_disconnected":
        reasons.append(HealthReason(HealthReasonCode.CABLE_DISCONNECTED, HealthSeverity.FAULT))
    elif inputs.brand and resolve_bus_link(t) == BusLink.SILENT and status not in (
        "polarity_inverted",
        "safe_recovery",
    ):
        reasons.append(HealthReason(HealthReasonCode.BUS_SILENT, HealthSeverity.FAULT))
    return reasons


def resolve_health(inputs: HealthInputs) -> tuple[NodeHealth, list[HealthReason]]:
    """Resolve the single health state for a node plus its supporting reasons.

    A pending key prompt wins over offline, which it explains; a running install is shown as itself.
    Offline wins over faults: a fault reading we can't refresh is stale, so the reasons
    are still returned (as last-known) but the state is OFFLINE.
    """
    reasons = collect_reasons(inputs)
    codes = {r.code for r in reasons}

    if inputs.key_problem is not None and not inputs.ota_in_progress:
        return NodeHealth.KEY_PROBLEM, [HealthReason(inputs.key_problem, HealthSeverity.WARN), *reasons]
    if inputs.securing and not inputs.ota_in_progress:
        return NodeHealth.SECURING, reasons
    if not inputs.is_online:
        return NodeHealth.OFFLINE, reasons
    if inputs.ota_in_progress:
        if inputs.ota_state in ("verifying_slot", "awaiting_ac"):
            return NodeHealth.VERIFYING, reasons
        return NodeHealth.UPDATING, reasons
    if inputs.trial_active:
        return NodeHealth.VERIFYING, reasons
    if inputs.action_in_progress:
        return NodeHealth.MAINTENANCE, reasons
    if not inputs.brand:
        # Unknown is not "unconfigured": only a board that has told us its identity can need setup.
        return (NodeHealth.NOT_CONFIGURED if inputs.identity_read else NodeHealth.IDENTIFYING), reasons
    if HealthReasonCode.ROLLED_BACK in codes:
        return NodeHealth.ROLLED_BACK, reasons
    if HealthReasonCode.SAFE_RECOVERY in codes:
        return NodeHealth.SAFE_RECOVERY, reasons
    if codes & {HealthReasonCode.POWER_FAULT, HealthReasonCode.POLARITY_REVERSED}:
        return NodeHealth.FAULT, reasons
    if codes & {HealthReasonCode.CABLE_DISCONNECTED, HealthReasonCode.BUS_SILENT}:
        return NodeHealth.NO_AC_RESPONSE, reasons
    if inputs.update_available:
        return NodeHealth.UPDATE_AVAILABLE, reasons
    return NodeHealth.OK, reasons
