"""Constants for the LinkerLabs Companion integration."""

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
EVENT_FIRMWARE_VERIFIED: Final = "linkerlabs_firmware_verified"
EVENT_FIRMWARE_ROLLED_BACK: Final = "linkerlabs_firmware_rolled_back"
EVENT_SLOT_SWAP_REFUSED: Final = "linkerlabs_slot_swap_refused"
EVENT_ADAPTER_RESTARTED: Final = "linkerlabs_adapter_restarted"  # unexpected restarts only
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

# The companion (hub) entry: it holds no device. It exists so the integration, and with it the sidebar
# panel, is loaded before any board has been added; boards are then added from the panel.
CONF_ENTRY_KIND: Final = "entry_kind"
# The ESPHome config entry this board was paired with (see core/orphans.py); absent for a manually added host.
CONF_ESPHOME_ENTRY_ID: Final = "esphome_entry_id"
ENTRY_KIND_HUB: Final = "hub"
HUB_UNIQUE_ID: Final = "linkerlabs_companion"

# Configuration & Options Keys
CONF_HOST: Final = "host"
CONF_OTA_PORT: Final = "ota_port"
CONF_DIAG_PORT: Final = "diag_port"
CONF_API_PORT: Final = "api_port"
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

# Event contract version this integration speaks (`device_boot.contract_version`, `static.contract_version`).
# A board reporting another version gets a Repairs issue; there is no legacy support.
CONTRACT_VERSION: Final = 3

# The probation is 30 s and is counted down locally (no polling). Only when the board announces
# `trial_extended` (waiting for Wi-Fi, up to 300 s) is the `ota` slice read, every 5 s, until the
# verdict event arrives; the cap stops that if no verdict ever comes.
TRIAL_POLL_INTERVAL_SEC: Final = 5.0
TRIAL_POLL_MAX_SEC: Final = 330.0
# How long HA waits for the board's own `device_boot` after (re)connecting before it falls back to reading
# the boot slices once (the event can be missed if it was sent before HA's listener existed).
BOOT_FALLBACK_AFTER_SEC: Final = 20.0
REBOOT_POLL_INTERVAL_SEC: Final = 1.5
POST_RECONNECT_TELEMETRY_DELAY_SEC: Final = 2.0

# Hardware & Identity Configuration
SKU_PREFIX: Final = "LL-OH10-"
DEFAULT_MAC_SUFFIX_LEN: Final = 5

# Home Assistant Bus Events & Service Suffixes
ESPHOME_DOMAIN: Final = "esphome"
# Least time between two address hand-overs to ESPHome for one board (see core/esphome_bridge.py)
ESPHOME_REDISCOVERY_COOLDOWN_SEC: Final = 60.0
# The API encryption key in the data of an ESPHome config entry (`core/esphome_key.py`).
ESPHOME_CONF_NOISE_PSK: Final = "noise_psk"
SERVICE_SUFFIX_REQUEST_TELEMETRY: Final = "request_telemetry"
SERVICE_SUFFIX_ROLLBACK_BOOT_SLOT: Final = "rollback_boot_slot"
SERVICE_SUFFIX_SET_VERBOSE_DEBUG: Final = "set_verbose_debug"
SERVICE_SUFFIX_RESET_HVAC_CONFIG: Final = "reset_hvac_config"
SERVICE_SUFFIX_APPLY_HVAC_RECIPE: Final = "apply_hvac_recipe"
SERVICE_SUFFIX_COMPLETE_SETUP: Final = "complete_setup"
SERVICE_SUFFIX_FACTORY_RESET: Final = "factory_reset"
# `factory_reset` arguments: the board refuses (silently) anything else. `confirm` only guards against accidents.
FACTORY_RESET_CONFIRM: Final = "FACTORY_RESET"
# Recipe apply: the board confirms with `recipe_changed` (wait at most this long, a rejected apply sends
# nothing), then HA settles before trusting the bus verdict (`bus_status_changed`, read locally).
RECIPE_CONFIRM_TIMEOUT_SEC: Final = 10.0
# Setup: how long HA waits for the board's `setup_state_changed` (a refused request sends nothing).
SETUP_CONFIRM_TIMEOUT_SEC: Final = 10.0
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

# Where a support bundle is sent (the issue form asks for the .zip). Kept equal to `manifest.json` `issue_tracker` by a test.
ISSUE_TRACKER_URL: Final = "https://github.com/linkerlabs/ha-linkerlabs/issues"
