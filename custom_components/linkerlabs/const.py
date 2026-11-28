"""Constants for the LinkerLabs Firmware Manager integration."""

from __future__ import annotations

from typing import Final

try:
    from homeassistant.const import Platform
except ImportError:
    from enum import StrEnum

    class Platform(StrEnum):
        UPDATE = "update"
        BUTTON = "button"
        SELECT = "select"
        SENSOR = "sensor"

DOMAIN: Final = "linkerlabs"
DOMAIN_DISCOVERY_FSM: Final = "linkerlabs_discovery_fsm"

# Bus events fired for the logbook (see logbook.py / core/firmware_log.py)
EVENT_FIRMWARE_CHANGED: Final = "linkerlabs_firmware_changed"
EVENT_RECIPE_CLEARED: Final = "linkerlabs_recipe_cleared"
MANUFACTURER: Final = "LinkerLabs"

# Default Network Ports
DEFAULT_OTA_PORT: Final = 3232
PORT_ESPHOME_API: Final = 6053
DEFAULT_API_PORT: Final = 6053
PORT_HTTP_PROBE: Final = 80
DEFAULT_DIAG_PORT: Final = 8888

# Diagnostic Stream Watchdog & Buffering
DIAG_HEARTBEAT_INTERVAL_SEC: Final = 4
DIAG_BUFFER_MAX_LINES: Final = 500
DIAG_CONNECT_TIMEOUT_SEC: Final = 5.0

# Configuration & Options Keys
CONF_HOST: Final = "host"
CONF_OTA_PORT: Final = "ota_port"
CONF_DIAG_PORT: Final = "diag_port"
CONF_API_PORT: Final = "api_port"
CONF_PASSWORD: Final = "password"
CONF_MAC: Final = "mac"
CONF_MODEL: Final = "model"
CONF_BOARD_REV: Final = "board_rev"
CONF_BRAND: Final = "brand"
CONF_FIRMWARE_VERSION: Final = "firmware_version"
CONF_ACTIVE_SLOT: Final = "active_slot"
CONF_TARGET_BRAND: Final = "target_brand"
CONF_GITHUB_TOKEN: Final = "github_token"
CONF_RELEASE_CHANNEL: Final = "release_channel"
CONF_GITHUB_REPO: Final = "github_repo"
CONF_TELEMETRY_MODE: Final = "telemetry_mode"
CONF_MAX_FOCUSED_NODES: Final = "max_focused_nodes"
DEFAULT_MAX_FOCUSED_NODES: Final = 2

# Release Channels
CHANNEL_STABLE: Final = "stable"
CHANNEL_PRERELEASE: Final = "prerelease"
DEFAULT_RELEASE_CHANNEL: Final = CHANNEL_STABLE

# Telemetry Modes & Cadences
TELEMETRY_MODE_RESPONSIVE: Final = "responsive"
TELEMETRY_MODE_ECO: Final = "eco"
DEFAULT_TELEMETRY_MODE: Final = TELEMETRY_MODE_RESPONSIVE

TELEMETRY_INTERVAL_REAL: Final = 1.0
TELEMETRY_INTERVAL_ECO: Final = 5.0
TELEMETRY_INTERVAL_FOCUSED_RESPONSIVE: Final = 1.0
TELEMETRY_INTERVAL_FOCUSED_ECO: Final = 2.5
TELEMETRY_INTERVAL_RELAXED_RESPONSIVE: Final = 5.0
TELEMETRY_INTERVAL_RELAXED_ECO: Final = 10.0
TELEMETRY_RPC_TIMEOUT_SEC: Final = 3.0
TELEMETRY_FAST_TIMEOUT_SEC: Final = 2.5
TELEMETRY_COOLDOWN_SEC: Final = 2.0
TELEMETRY_CONSECUTIVE_TIMEOUTS_THRESHOLD: Final = 2

# Reachability Probing Timeouts & Concurrency
PROBE_TIMEOUT_DEFAULT: Final = 1.5
PROBE_TIMEOUT_EXTENDED: Final = 3.0
PROBE_TIMEOUT_DISCOVERY: Final = 1.5
PROBE_TIMEOUT_HYDRATION: Final = 4.0
OFFLINE_PROBE_COOLDOWN_SEC: Final = 60.0
DEFAULT_FLEET_PROBE_CONCURRENCY: Final = 3

# Board Reboot & Post-OTA Lifecycle
REBOOT_INITIAL_SETTLE_SEC: Final = 4.0
REBOOT_MAX_TIMEOUT_SEC: Final = 45.0
# Post-OTA window for the new protocol engine to report a working HVAC bus.
AC_RESPONSE_TIMEOUT_SEC: Final = 45.0
REBOOT_POLL_INTERVAL_SEC: Final = 1.5
POST_RECONNECT_TELEMETRY_DELAY_SEC: Final = 2.0

# Hardware & Identity Configuration
SKU_PREFIX: Final = "LL-OH10-"
DEFAULT_MAC_SUFFIX_LEN: Final = 5

# Home Assistant Bus Events & Service Suffixes
ESPHOME_DOMAIN: Final = "esphome"
SERVICE_SUFFIX_REQUEST_TELEMETRY: Final = "request_telemetry"
SERVICE_SUFFIX_ROLLBACK_BOOT_SLOT: Final = "rollback_boot_slot"
SERVICE_SUFFIX_SET_VERBOSE_DEBUG: Final = "set_verbose_debug"
SERVICE_SUFFIX_RESET_HVAC_CONFIG: Final = "reset_hvac_config"
SERVICE_SUFFIX_APPLY_HVAC_RECIPE: Final = "apply_hvac_recipe"
# Recipe apply: settle before trusting the bus verdict, then poll the bus slice.
RECIPE_SETTLE_SEC: Final = 8.0
RECIPE_POLL_SEC: Final = 2.0
SWITCH_SUFFIX_VERBOSE_DEBUG: Final = "verbose_debug"
SWITCH_SUFFIX_VERBOSE_UART: Final = "verbose_uart_sniffer"

# Storage & Cache Identifiers
STORAGE_METADATA_KEY: Final = f"{DOMAIN}.metadata"
STORAGE_METADATA_VERSION: Final = 1
CACHE_DIR_NAME: Final = "openhvac_cache"
CACHE_RELEASES_FILE: Final = "releases.json"
ENV_GITHUB_TOKEN: Final = "OPENHVAC_GITHUB_TOKEN"
URL_PANEL_NAVIGATE: Final = "homeassistant://navigate/openhvac"

# Frontend Assets & URLs
URL_BASE: Final = "/linkerlabs_dist"
FRONTEND_FILE: Final = "openhvac-panel.js"
# Retired Lovelace card bundle; only referenced to purge stale Lovelace resources.
LEGACY_CARD_FILE: Final = "openhvac-card.js"

# Services
SERVICE_FLASH_FIRMWARE: Final = "flash_firmware"

# GitHub Releases & OTA Management
GITHUB_FIRMWARE_REPO: Final = "LinkerLabs/openhvac-firmware"
GITHUB_API_RELEASES_URL: Final = (
    f"https://api.github.com/repos/{GITHUB_FIRMWARE_REPO}/releases"
)
CHANNELS_RAW_URL: Final = (
    f"https://raw.githubusercontent.com/{GITHUB_FIRMWARE_REPO}/main/channels.json"
)
CHANNELS_PAGES_URL: Final = (
    "https://linkerlabs.github.io/openhvac-firmware/channels.json"
)
CACHE_CHANNELS_FILE: Final = "channels.json"
CHANNELS_FILENAME: Final = "channels.json"
MAX_OTA_BINARY_SIZE_BYTES: Final = 1984 * 1024  # 1,984 KB partition ceiling (2,031,616 bytes)
MANIFEST_FILENAME: Final = "release_manifest.json"
GITHUB_TIMEOUT_RELEASES_SEC: Final = 15
GITHUB_TIMEOUT_MANIFEST_SEC: Final = 20
GITHUB_TIMEOUT_BINARY_SEC: Final = 90
GITHUB_UPDATE_CHECK_INTERVAL_HOURS: Final = 6

# Supported Platforms for the Supervisor Plane (Single Source of Truth)
PLATFORMS: Final = [
    Platform.BUTTON,
    Platform.SENSOR,
]

# Legacy Diagnostic Entities to Purge on Startup (Non-Backward-Compatibility Mandate)
LEGACY_DIAGNOSTIC_ENTITY_SUFFIXES: Final = (
    "_firmware_version",
    "_ip_address",
    "_mac_address",
    "_connected_ssid",
)

# Silicon Crash Reasons & Diagnostic Formatting Engine
SILICON_CRASH_REASONS: Final[dict[str, str]] = {
    "panic_crash": "Software Crash (Panic / Exception)",
    "interrupt_watchdog": "Interrupt Watchdog Timeout (ISR hang)",
    "task_watchdog": "Task Watchdog Timeout (FreeRTOS lockup)",
    "other_watchdog": "Hardware Watchdog Reset",
    "supply_brownout": "Power Supply Voltage Dip (Brownout)",
    "wifi_timeout": "Wi-Fi Reachability Timeout",
    "bootloop_detected": "Consecutive Crash Threshold Exceeded",
    "manual_rollback": "User-Requested Rollback",
    "ota_rollback_triggered": "Trial Qualification Rollback",
}


def format_rollback_reason(reason: str | None) -> str:
    """Format canonical firmware rollback cause into user-friendly diagnostic text."""
    if not reason or str(reason).lower() in ("none", "unknown", ""):
        return "Unknown Fault"
    clean = str(reason).lower().strip()
    return SILICON_CRASH_REASONS.get(clean, clean.replace("_", " ").title())


