"""Authoritative 3-tier telemetry pipeline models, routing, and cache policy.

Guiding Principle: "No Fallbacks, Fresh Everything."
Eliminates all monolithic composites and conditional subpath suppression.
Strict domain isolation across:
1. Static: Silicon identity, build artifacts, hardware calibration (queried once per boot).
2. Live: Real-time operational power, bus, and system metrics (1.0s REAL / 5.0s ECO).
3. OTA: Dual-partition swapping and 30-second probation countdown.
4. Granular: On-demand deep-dive slices (power, bus, system).
5. History: the other OTA slot and the last firmware change (see `node_history.py`).

Contract v2 is push-first: the board sends `device_boot` on every API connect (identity, build, recipe,
other slot, trial state, bus verdict) and events for every change, so `static`, `ota` and `history` are
on-demand views (diagnostics, support report, the extended-trial poll), not part of the normal path.
"""

from __future__ import annotations

import json
import logging
from enum import StrEnum
from typing import Any, Final

_LOGGER = logging.getLogger(__name__)


class TelemetrySubpath(StrEnum):
    """Authoritative discrete telemetry slices."""

    STATIC = "static"
    LIVE = "live"
    OTA = "ota"
    POWER = "power"
    BUS = "bus"
    SYSTEM = "system"
    HISTORY = "history"


VALID_TELEMETRY_SUBPATHS: Final[frozenset[str]] = frozenset(s.value for s in TelemetrySubpath)

# Slices that bypass routine flash shielding during port 3232 binary push
OTA_EXEMPT_SUBPATHS: Final[frozenset[str]] = frozenset({TelemetrySubpath.OTA.value})

# Build identity the previous firmware session reported; wrong the moment a new image boots.
STALE_BUILD_KEYS: Final[tuple[str, ...]] = (
    "commit",
    "git_commit",
    "build_time",
    "compile_time",
    "compilation_time",
)

# Per-boot trial state of the `ota` slice. It describes one boot only, so it is dropped when a new image
# starts or the board reboots, never shown stale while the fresh slice is on its way.
TRIAL_OTA_KEYS: Final[tuple[str, ...]] = (
    "running_slot",
    "flash_status",
    "trial_active",
    "trial_remaining_s",
    "seal_reason",
    "wifi_gate",
    "wifi_aps",
    "wifi_own_ssid",
    "wifi_last_reason",
    "fail_reason",
    "failed_slot",
    "failed_ver",
)

# Everything `device_boot` states about the board. A new `device_boot` REPLACES these (a key it leaves out
# means "not applicable now", never "keep the old value"), see `core/node_boot.py`.
BOOT_STATE_KEYS: Final[tuple[str, ...]] = (
    "boot_id",
    "contract_version",
    "recipe_caps",
    "brand",
    "firmware_version",
    "commit",
    "running_slot",
    "official_build",
    "build_time",
    "last_change",
    "changed_from_brand",
    "changed_from_version",
    "changed_from_commit",
    "changed_from_sha",
    "recipe",
    "recipe_src",
    "recipe_ovr",
    "uart_cfg",
    "baud",
    "reset_reason",
    "boot_count",
    "verbose_debug",
    "setup_state",
    "bus_status",
    "hvac_online",
    "prev_slot",
    "prev_status",
    "prev_brand",
    "prev_version",
    "prev_commit",
    "prev_sha",
    "prev_built",
    "prev_official",
    "flash_status",
    "trial_active",
    "trial_remaining_s",
    "seal_reason",
    "wifi_gate",
    # Boot-bound state of the `ota` slice that `device_boot` does not carry: gone with the previous boot.
    "wifi_aps",
    "wifi_own_ssid",
    "wifi_last_reason",
    "fail_reason",
    "failed_slot",
    "failed_ver",
    # Reboot detection must start fresh: the first reading of the new boot is not a "sag".
    "uptime_s",
)

# What `safe_recovery_entered` announced about one boot. `device_boot` never carries it, so only a NEW boot drops
# it (a reconnect of the same boot must not); a new boot still in safe recovery sends the event again, after `device_boot`.
SAFE_RECOVERY_KEYS: Final[tuple[str, ...]] = ("safe_recovery", "unstable_boots", "hvac_disabled")

# Identity keys WP-ID-1c adds to `device_boot`. Accepted when present, never required, never wiped when absent.
BOOT_IDENTITY_KEYS: Final[tuple[str, ...]] = (
    "board_name",
    "board_rev",
    "hw_sku",
    "hw_sku_name",
    "identity_status",
    "identity_source_name",
    "id_source",
    "id_block",
    "key_id",
)

# Keys a slice only carries while they apply (contract `conditional`). A complete slice REPLACES the stored
# one, so a conditional key it leaves out is dropped instead of keeping its last value.
SLICE_CONDITIONAL_KEYS: Final[dict[TelemetrySubpath, frozenset[str]]] = {
    TelemetrySubpath.STATIC: frozenset({"hvac_lib_version", "auth_sig", "rev_conflict", "hw_flags_conflict", "v_post_rf_mv"}),
    TelemetrySubpath.LIVE: frozenset(
        {"free_heap_kb", "min_heap_kb", "free_block_kb", "heap_frag_pct", "internal_temp_c"}
    ),
    TelemetrySubpath.OTA: frozenset(
        {
            "trial_remaining_s",
            "failed_slot",
            "failed_ver",
            "rollback_cnt",
            "seal_reason",
            "wifi_gate",
            "wifi_aps",
            "wifi_own_ssid",
            "wifi_last_reason",
        }
    ),
    TelemetrySubpath.POWER: frozenset({"v_post_rf_mv"}),
    TelemetrySubpath.SYSTEM: frozenset(
        {
            "free_heap_kb",
            "min_heap_kb",
            "free_block_kb",
            "heap_frag_pct",
            "internal_temp_c",
            "nvs_used",
            "nvs_free",
            "nvs_total",
            "nvs_ns",
        }
    ),
    TelemetrySubpath.HISTORY: frozenset(
        {
            "prev_brand",
            "prev_version",
            "prev_commit",
            "prev_sha",
            "prev_built",
            "prev_official",
            "changed_from_brand",
            "changed_from_version",
            "changed_from_commit",
            "changed_from_sha",
        }
    ),
}

# Keys that are internal transport metadata and must never pollute authoritative state
INTERNAL_TRANSPORT_KEYS: Final[frozenset[str]] = frozenset({"_cached", "error", "requested"})


def validate_telemetry_subpath(subpath: str | TelemetrySubpath) -> TelemetrySubpath:
    """Validate subpath against authoritative TelemetrySubpath enum.

    Strict validation: Raises ValueError on unknown or deprecated subpaths.
    Zero fallbacks to 'all' or empty strings.
    """
    if isinstance(subpath, TelemetrySubpath):
        return subpath

    if not isinstance(subpath, str):
        raise ValueError(f"Telemetry subpath must be a string, got {type(subpath).__name__}")

    normalized = subpath.strip().lower()
    try:
        return TelemetrySubpath(normalized)
    except ValueError:
        raise ValueError(
            f"Invalid telemetry subpath '{subpath}'. Must be one of: "
            f"{', '.join(sorted(VALID_TELEMETRY_SUBPATHS))}. Legacy 'all' and 'flash' are removed."
        ) from None


def extract_telemetry_error(data: Any) -> tuple[str | None, str | None]:
    """Extract error code and requested route from microcontroller response envelope, if present."""
    if not isinstance(data, dict):
        return (None, None)

    if "data" in data and isinstance(data["data"], str):
        try:
            payload = json.loads(data["data"])
            if isinstance(payload, dict) and "error" in payload:
                return (str(payload["error"]), payload.get("requested"))
        except (ValueError, TypeError, KeyError):
            return (None, None)

    if "error" in data:
        return (str(data["error"]), data.get("requested"))

    return (None, None)


def sanitize_telemetry_payload(data: Any) -> dict[str, Any] | None:
    """Unpack, validate, and sanitize incoming telemetry payload from Native API.

    Returns a clean dictionary of authentic telemetry keys, or None if payload is an error.
    """
    if not isinstance(data, dict):
        return None

    # Handle nested JSON string payload if delivered through legacy bridge
    if "data" in data and isinstance(data["data"], str):
        try:
            payload = json.loads(data["data"])
            if isinstance(payload, dict):
                data = payload
        except Exception:
            return None

    # Reject firmware error envelopes
    if "error" in data:
        _LOGGER.debug(
            "Microcontroller reported telemetry error: %s (requested: %s)",
            data.get("error"),
            data.get("requested"),
        )
        return None

    # Strip internal routing metadata
    cleaned = {k: v for k, v in data.items() if k not in INTERNAL_TRANSPORT_KEYS}
    return cleaned if cleaned else None


def get_slice_ttl(subpath: TelemetrySubpath, effective_interval_s: float | None = None) -> float:
    """Authoritative cache TTL per telemetry slice.

    - STATIC: Indefinite for the duration of the current boot session.
    - HISTORY: Indefinite too; it only changes at boot (and `device_boot` carries it).
    - LIVE: 70% of active polling cadence (0.5s to 2.0s).
    - OTA: 0.5s (live probation countdown).
    - Granular slices: 2.0s (on-demand UI tab protection).
    """
    if subpath in (TelemetrySubpath.STATIC, TelemetrySubpath.HISTORY):
        return float("inf")

    if subpath == TelemetrySubpath.OTA:
        return 0.5

    if subpath == TelemetrySubpath.LIVE:
        if isinstance(effective_interval_s, (int, float)) and effective_interval_s > 0:
            return min(max(effective_interval_s * 0.7, 0.5), 2.0)
        return 1.0

    # On-demand granular deep dives (power, bus, system)
    return 2.0


def is_reboot_detected(
    new_uptime_s: Any,
    last_uptime_s: Any,
    new_boot_count: Any,
    last_boot_count: Any,
) -> bool:
    """Evaluate whether incoming telemetry indicates a hardware reboot."""
    try:
        if new_boot_count is not None and last_boot_count is not None:
            if int(new_boot_count) > int(last_boot_count):
                return True
    except (ValueError, TypeError):
        pass

    try:
        if new_uptime_s is not None and last_uptime_s is not None:
            # Monotonic uptime drop of > 2.0 seconds indicates hardware reset
            if float(new_uptime_s) < (float(last_uptime_s) - 2.0):
                return True
    except (ValueError, TypeError):
        pass

    return False
