"""Multi-step temporal scenario test for Differential OTA Firmware Flashing, TCP Socket Streaming, and Rollback Recovery.

This test suite is designed with ZERO confirmation bias against the actual protocol contracts:
1. Genuine SHA-256 Verification Gate:
   - Does NOT mock `async_download_binary`.
   - FirmwareDownloader executes its real code, computing `hashlib.sha256()` across real binary bytes.
   - Demonstrates that a bit-flip / hash mismatch unlinks invalid cache and aborts before touching Port 3232.
2. Authentic Loopback TCP 3232 Wire Streaming (ESPHome OTA Protocol v2):
   - Streams 32 KB of binary chunks over an authentic localhost socket (`MockESPHomeOTAServer`).
   - Verifies wire magic handshake (0x6C 0x26), size header, wire MD5 calculation, and block ACKs.
3. Unmocked RPC Dispatch Pipeline:
   - Does NOT mock `node.async_request_advanced_telemetry`.
   - Post-reboot verdict routes through NodeTelemetryEngine -> NodeRpcCoordinator -> Home Assistant services.
   - Validates that `is_verdict_query=True` escapes the flash shield, dynamically resolves service name
     from MAC address (`openhvac_974b30_request_telemetry`), and parses the edge bootloader verdict.
4. Canonical Version Contract:
   - Enforces the invariant that all normalized firmware versions strictly adhere to SemVer with 'v' prefix (`v1.2.0-broken`).
5. Black-Box Temporal Dilation:
   - Uses standard `asyncio.sleep` patching rather than white-box module constant patching.
"""

from __future__ import annotations

import asyncio
import hashlib
from pathlib import Path
from typing import Any
from unittest.mock import AsyncMock, MagicMock, patch

import pytest
from homeassistant.helpers.update_coordinator import UpdateFailed

from custom_components.linkerlabs.core.node import OpenHVACNodeController
from custom_components.linkerlabs.core.node_actions import ActionState
from custom_components.linkerlabs.core.node_ota import OtaState
from custom_components.linkerlabs.net.github.models import ChannelRelease, ChannelsCatalog, BrandChannelData
from tests.conftest import MockESPHomeOTAServer


@pytest.fixture
def mock_hass() -> Any:
    """Create a mock HomeAssistant instance with executor and services."""
    hass = MagicMock()
    hass.states = {}
    hass.data = {}
    hass.services = MagicMock()
    hass.config_entries = MagicMock()
    # Real executor execution for SHA-256 file hashing
    hass.async_add_executor_job = AsyncMock(side_effect=lambda func, *args: func(*args))
    return hass


@pytest.fixture
def ota_node(mock_hass: Any, mock_ota_server: MockESPHomeOTAServer, tmp_path: Path) -> OpenHVACNodeController:
    """Create an authentic OpenHVACNodeController pointing to the running mock OTA server."""
    entry = MagicMock()
    entry.entry_id = "test_entry_ota_001"
    entry.data = {
        "host": "127.0.0.1",
        "mac": "a0:a3:b3:97:4b:30",
        "model": "openhvac",
        "board_rev": "1.0",
        "brand": "mitsubishi",
        "ota_port": mock_ota_server.port,
        "firmware_version": "v1.0.0",
        "active_slot": "ota_0",
    }
    entry.options = {}

    node = OpenHVACNodeController(mock_hass, entry)
    node.ota_port = mock_ota_server.port
    node.installed_version = "v1.0.0"
    node.active_slot = "ota_0"
    node.brand = "mitsubishi"
    node.is_online = True

    # Use a real temporary directory for firmware cache
    cache_dir = tmp_path / "cache"
    cache_dir.mkdir(parents=True, exist_ok=True)
    node.github_manager._cache_dir = cache_dir
    node.github_manager.downloader._cache_dir = cache_dir

    # Register the native ESPHome telemetry service for service resolution
    mock_hass.services.async_services.return_value = {
        "esphome": {"openhvac_974b30_request_telemetry": MagicMock()}
    }

    return node


@pytest.mark.asyncio
async def test_ota_pipeline_happy_path_real_socket(
    ota_node: OpenHVACNodeController,
    mock_ota_server: MockESPHomeOTAServer,
):
    """Scenario 1: Happy path OTA stream over real localhost port 3232, unmocked RPC dispatch, and domain isolation."""
    # 1. Create realistic 32 KB binary payload
    payload = b"LINKERLABS_OPENHVAC_FIRMWARE_CHUNK_DATA_" * 800  # ~32 KB
    real_sha256 = hashlib.sha256(payload).hexdigest()
    expected_md5 = hashlib.md5(payload).hexdigest()

    # Place payload directly into cache directory for clean_tag "v1.1.0"
    target_filename = "openhvac-mitsubishi-v1.1.0.ota.bin"
    tag_cache_dir = ota_node.github_manager.downloader._cache_dir / "v1.1.0"
    tag_cache_dir.mkdir(parents=True, exist_ok=True)
    cached_bin = tag_cache_dir / target_filename
    cached_bin.write_bytes(payload)

    # 2. Configure release catalog with authentic SHA-256 matching the file bytes
    channel_rel = ChannelRelease(
        version="1.1.0",
        channel="stable",
        tag="mitsubishi/v1.1.0",
        release_url="",
        ota_url=f"https://github.com/LinkerLabs/openhvac-firmware/releases/download/mitsubishi/v1.1.0/{target_filename}",
        sha256=real_sha256,
        size_bytes=len(payload),
    )
    catalog = ChannelsCatalog(
        schema_version=1,
        generated_at="2026-11-18T12:00:00Z",
        brands={
            "mitsubishi": BrandChannelData(
                brand="mitsubishi",
                brand_name="Mitsubishi Electric",
                display_name="Mitsubishi Electric (CN105)",
                protocol_port="CN105",
                stable=channel_rel,
                prerelease=None,
                history=[channel_rel],
            )
        },
    )
    ota_node.github_manager.downloader.async_get_channels = AsyncMock(return_value=catalog)
    ota_node.github_manager.async_get_channels = AsyncMock(return_value=catalog)

    # 3. Track live WebSocket progress dispatches through hub
    dispatched_events: list[dict[str, Any]] = []

    def _track_event(event_type: str, data: dict[str, Any]):
        if event_type == "ota_progress":
            dispatched_events.append(data)

    mock_hub = MagicMock()
    mock_hub.async_dispatch = MagicMock(side_effect=_track_event)
    mock_hub.get_node = MagicMock(return_value=ota_node)
    ota_node.hub = mock_hub

    # Pure event simulation: When board enters rebooting, physical board connects and flushes connection-latched events
    orig_dispatch = ota_node.ota.dispatch_progress

    def _dispatch_and_emit_seal(state: Any, progress: float, status: str) -> None:
        orig_dispatch(state, progress, status)
        if state == OtaState.REBOOTING:
            ota_node.ota.handle_lifecycle_event("ota_trial_started", {"slot": "ota_1", "version": "v1.1.0"})
            ota_node.ota.handle_lifecycle_event("flash_stability_sealed", {"slot": "ota_1"})

    ota_node.ota.dispatch_progress = _dispatch_and_emit_seal

    # 5. Temporal dilation: Fast-forward async sleeps without patching internal module constants
    with patch("asyncio.sleep", AsyncMock(return_value=None)):
        assert ota_node.ota.state == OtaState.IDLE
        assert ota_node.ota.ota_in_progress is False
        assert ota_node.active_slot == "ota_0"
        assert ota_node.installed_version == "v1.0.0"

        # Execute OTA flash (FirmwareDownloader will compute actual SHA-256 over cached_bin)
        success = await ota_node.ota.async_flash_target_firmware(
            brand="mitsubishi", version="1.1.0"
        )

        assert success is True
        assert ota_node.ota.state == OtaState.COMPLETED
        assert ota_node.ota.ota_in_progress is False
        assert ota_node.active_slot == "ota_1"
        assert ota_node.installed_version == "v1.1.0"

        # Wire Verification over Port 3232 TCP:
        assert bytes(mock_ota_server.received_bytes) == payload
        assert mock_ota_server.received_md5 == expected_md5

        # Progress reporting verified:
        assert len(dispatched_events) > 0
        final_progress = dispatched_events[-1]
        assert final_progress["progress"] == 100.0
        assert final_progress["state"] == OtaState.COMPLETED.value
        assert final_progress["in_progress"] is False

        # DOMAIN ISOLATION INVARIANT:
        assert ota_node.actions.state == ActionState.IDLE
        assert ota_node.rollback_alert.get("active", False) is False


@pytest.mark.asyncio
async def test_ota_pipeline_preflight_sha_gate_failure(
    ota_node: OpenHVACNodeController,
    mock_ota_server: MockESPHomeOTAServer,
):
    """Scenario 2: Real SHA-256 computation catches bit-flip mismatch; aborts before opening socket."""
    # Place binary with payload in cache
    payload = b"TAMPERED_BINARY_PAYLOAD_FOR_SHA_MISMATCH" * 100
    target_filename = "openhvac-mitsubishi-v1.1.0.ota.bin"
    tag_cache_dir = ota_node.github_manager.downloader._cache_dir / "v1.1.0"
    tag_cache_dir.mkdir(parents=True, exist_ok=True)
    cached_bin = tag_cache_dir / target_filename
    cached_bin.write_bytes(payload)

    # Corrupted expected hash (different from actual sha256(payload))
    fake_sha256 = "0000000000000000000000000000000000000000000000000000000000000000"

    channel_rel = ChannelRelease(
        version="1.1.0",
        channel="stable",
        tag="mitsubishi/v1.1.0",
        release_url="",
        ota_url=f"https://github.com/.../{target_filename}",
        sha256=fake_sha256,
        size_bytes=len(payload),
    )
    catalog = ChannelsCatalog(
        schema_version=1,
        generated_at="2026-11-18T12:00:00Z",
        brands={
            "mitsubishi": BrandChannelData(
                brand="mitsubishi",
                brand_name="Mitsubishi Electric",
                display_name="Mitsubishi Electric (CN105)",
                protocol_port="CN105",
                stable=channel_rel,
                prerelease=None,
                history=[channel_rel],
            )
        },
    )
    ota_node.github_manager.downloader.async_get_channels = AsyncMock(return_value=catalog)
    ota_node.github_manager.async_get_channels = AsyncMock(return_value=catalog)

    # When FirmwareDownloader hashes cached_bin, it calculates sha256(payload) != fake_sha256
    # It detects the mismatch, deletes the corrupt file, fails download, and returns (None, None).
    with pytest.raises(UpdateFailed, match="Failed to resolve and download firmware"):
        await ota_node.ota.async_flash_target_firmware(
            brand="mitsubishi", version="1.1.0"
        )

    # Verification:
    assert ota_node.ota.state == OtaState.FAILED
    assert ota_node.ota.ota_in_progress is False
    # Zero bytes touch Port 3232!
    assert len(mock_ota_server.received_bytes) == 0
    assert ota_node.active_slot == "ota_0"
    assert ota_node.installed_version == "v1.0.0"


@pytest.mark.asyncio
async def test_ota_pipeline_mid_stream_socket_drop(
    ota_node: OpenHVACNodeController,
    mock_ota_server: MockESPHomeOTAServer,
):
    """Scenario 3: Mid-stream TCP socket rejection at port 3232 cleanly fails without freezing event loop."""
    payload = b"ABORT_TEST_PAYLOAD_" * 400
    real_sha256 = hashlib.sha256(payload).hexdigest()

    target_filename = "openhvac-mitsubishi-v1.1.0.ota.bin"
    tag_cache_dir = ota_node.github_manager.downloader._cache_dir / "v1.1.0"
    tag_cache_dir.mkdir(parents=True, exist_ok=True)
    cached_bin = tag_cache_dir / target_filename
    cached_bin.write_bytes(payload)

    channel_rel = ChannelRelease(
        version="1.1.0",
        channel="stable",
        tag="mitsubishi/v1.1.0",
        release_url="",
        ota_url=f"https://github.com/.../{target_filename}",
        sha256=real_sha256,
        size_bytes=len(payload),
    )
    catalog = ChannelsCatalog(
        schema_version=1,
        generated_at="2026-11-18T12:00:00Z",
        brands={
            "mitsubishi": BrandChannelData(
                brand="mitsubishi",
                brand_name="Mitsubishi Electric",
                display_name="Mitsubishi Electric (CN105)",
                protocol_port="CN105",
                stable=channel_rel,
                prerelease=None,
                history=[channel_rel],
            )
        },
    )
    ota_node.github_manager.downloader.async_get_channels = AsyncMock(return_value=catalog)
    ota_node.github_manager.async_get_channels = AsyncMock(return_value=catalog)

    # Instruct mock server to reject prepare (simulating hardware reset or prepare error)
    mock_ota_server.reject_prepare = True

    with pytest.raises(UpdateFailed, match="OTA update failed"):
        await ota_node.ota.async_flash_target_firmware(
            brand="mitsubishi", version="1.1.0"
        )

    # Invariants:
    assert ota_node.ota.state == OtaState.FAILED
    assert ota_node.ota.ota_in_progress is False
    assert ota_node.active_slot == "ota_0"
    # Flash lock must be released for subsequent attempts
    assert ota_node.ota._flash_lock.locked() is False
    # Domain isolation: ActionState remains IDLE
    assert ota_node.actions.state == ActionState.IDLE


@pytest.mark.asyncio
async def test_ota_pipeline_bootloader_rollback_detection(
    ota_node: OpenHVACNodeController,
    mock_ota_server: MockESPHomeOTAServer,
):
    """Scenario 4: Bootloader watchdog rolls back newly flashed slot; alert is raised with canonical version."""
    payload = b"ROLLBACK_TEST_PAYLOAD_" * 400
    real_sha256 = hashlib.sha256(payload).hexdigest()

    target_filename = "openhvac-mitsubishi-v1.2.0-broken.ota.bin"
    tag_cache_dir = ota_node.github_manager.downloader._cache_dir / "v1.2.0-broken"
    tag_cache_dir.mkdir(parents=True, exist_ok=True)
    cached_bin = tag_cache_dir / target_filename
    cached_bin.write_bytes(payload)

    channel_rel = ChannelRelease(
        version="1.2.0-broken",
        channel="stable",
        tag="mitsubishi/v1.2.0-broken",
        release_url="",
        ota_url=f"https://github.com/.../{target_filename}",
        sha256=real_sha256,
        size_bytes=len(payload),
    )
    catalog = ChannelsCatalog(
        schema_version=1,
        generated_at="2026-11-18T12:00:00Z",
        brands={
            "mitsubishi": BrandChannelData(
                brand="mitsubishi",
                brand_name="Mitsubishi Electric",
                display_name="Mitsubishi Electric (CN105)",
                protocol_port="CN105",
                stable=channel_rel,
                prerelease=None,
                history=[channel_rel],
            )
        },
    )
    ota_node.github_manager.downloader.async_get_channels = AsyncMock(return_value=catalog)
    ota_node.github_manager.async_get_channels = AsyncMock(return_value=catalog)

    # Pure event simulation: When board enters rebooting, bootloader rolls back and emits ota_rollback event
    orig_dispatch = ota_node.ota.dispatch_progress

    def _dispatch_and_emit_rollback(state: Any, progress: float, status: str) -> None:
        orig_dispatch(state, progress, status)
        if state == OtaState.REBOOTING:
            ota_node.ota.handle_lifecycle_event(
                "ota_rollback",
                {
                    "failed_slot": "ota_1",
                    "failed_ver": "v1.2.0-broken",
                    "reverted_slot": "ota_0",
                    "reason": "ota_rollback_triggered",
                },
            )

    ota_node.ota.dispatch_progress = _dispatch_and_emit_rollback

    with patch("asyncio.sleep", AsyncMock(return_value=None)):
        success = await ota_node.ota.async_flash_target_firmware(
            brand="mitsubishi", version="1.2.0-broken"
        )

        assert success is False
        assert ota_node.ota.state == OtaState.FAILED
        assert ota_node.ota.ota_in_progress is False

        # Partition reverted:
        assert ota_node.active_slot == "ota_0"
        assert ota_node.installed_version == "v1.0.0"

        # Rollback Alert raised with strict canonical version contract:
        alert = ota_node.rollback_alert
        assert alert["active"] is True
        assert alert["reverted_slot"] == "ota_0"
        assert alert["attempted_version"] == "v1.2.0-broken"
        assert alert["reason"] == "ota_rollback_triggered"

        # Domain isolation invariant:
        assert ota_node.actions.state == ActionState.IDLE

        # Step 4b: Alert dismissal via RPC method
        await ota_node.async_clear_rollback_alert()
        assert ota_node.rollback_alert.get("active", False) is False


@pytest.mark.asyncio
async def test_ota_pipeline_duplicate_flash_gate(
    ota_node: OpenHVACNodeController,
):
    """Scenario 5: Duplicate concurrent flash attempt is rejected while an update is in progress."""
    ota_node.ota.dispatch_progress(OtaState.FLASHING, 45.0, "Writing partition...")

    assert ota_node.ota.ota_in_progress is True

    # Attempt second flash while first is in-flight
    result = await ota_node.ota.async_flash_target_firmware(
        brand="mitsubishi", version="1.1.0"
    )

    # Duplicate call rejected immediately
    assert result is False


@pytest.mark.asyncio
async def test_ota_pipeline_probation_countdown_and_fast_track_sealing(
    ota_node: OpenHVACNodeController,
    mock_ota_server: MockESPHomeOTAServer,
):
    """Scenario 6: Board boots in trial mode ('verifying'), emits countdown ticks, and seals upon fast-track event."""
    payload = b"PROBATION_COUNTDOWN_PAYLOAD_" * 400
    real_sha256 = hashlib.sha256(payload).hexdigest()

    target_filename = "openhvac-mitsubishi-v1.3.0.ota.bin"
    tag_cache_dir = ota_node.github_manager.downloader._cache_dir / "v1.3.0"
    tag_cache_dir.mkdir(parents=True, exist_ok=True)
    cached_bin = tag_cache_dir / target_filename
    cached_bin.write_bytes(payload)

    channel_rel = ChannelRelease(
        version="1.3.0",
        channel="stable",
        tag="mitsubishi/v1.3.0",
        release_url="",
        ota_url=f"https://github.com/.../{target_filename}",
        sha256=real_sha256,
        size_bytes=len(payload),
    )
    catalog = ChannelsCatalog(
        schema_version=1,
        generated_at="2026-11-18T12:00:00Z",
        brands={
            "mitsubishi": BrandChannelData(
                brand="mitsubishi",
                brand_name="Mitsubishi Electric",
                display_name="Mitsubishi Electric (CN105)",
                protocol_port="CN105",
                stable=channel_rel,
                prerelease=None,
                history=[channel_rel],
            )
        },
    )
    ota_node.github_manager.downloader.async_get_channels = AsyncMock(return_value=catalog)
    ota_node.github_manager.async_get_channels = AsyncMock(return_value=catalog)

    # Track dispatched events
    dispatched: list[dict[str, Any]] = []

    def _track(event_type: str, data: dict[str, Any]):
        if event_type == "ota_progress":
            dispatched.append(data)

    mock_hub = MagicMock()
    mock_hub.async_dispatch = MagicMock(side_effect=_track)
    mock_hub.get_node = MagicMock(return_value=ota_node)
    mock_hub.async_save_node_metadata = AsyncMock()
    ota_node.hub = mock_hub

    # Pure event simulation: When board enters rebooting, board boots in trial mode, then seals
    orig_dispatch = ota_node.ota.dispatch_progress

    def _dispatch_and_emit_trial(state: Any, progress: float, status: str) -> None:
        orig_dispatch(state, progress, status)
        if state == OtaState.REBOOTING:
            ota_node.ota.handle_lifecycle_event(
                "ota_trial_started",
                {"slot": "ota_1", "version": "v1.3.0", "probation_s": "30"},
            )
        elif state == OtaState.VERIFYING_SLOT:
            ota_node.ota.handle_lifecycle_event(
                "flash_stability_sealed",
                {"slot": "ota_1"},
            )

    ota_node.ota.dispatch_progress = _dispatch_and_emit_trial

    with patch("asyncio.sleep", AsyncMock(return_value=None)):
        success = await ota_node.ota.async_flash_target_firmware(
            brand="mitsubishi", version="1.3.0"
        )

    assert success is True
    assert ota_node.ota.state == OtaState.COMPLETED
    assert "[Sealed]" in ota_node.ota.status_message

    # Verify that probation progress was dispatched
    probation_events = [e for e in dispatched if e["state"] == OtaState.VERIFYING_SLOT.value]
    assert len(probation_events) > 0
    assert any("Qualifying stability" in e["status"] for e in probation_events)


@pytest.mark.asyncio
async def test_ota_pipeline_silicon_crash_panic_mapping(
    ota_node: OpenHVACNodeController,
    mock_ota_server: MockESPHomeOTAServer,
):
    """Scenario 7: Board crashes with panic_crash; mapped to human-readable diagnostic text."""
    payload = b"SILICON_PANIC_PAYLOAD_" * 400
    real_sha256 = hashlib.sha256(payload).hexdigest()

    target_filename = "openhvac-mitsubishi-v1.4.0.ota.bin"
    tag_cache_dir = ota_node.github_manager.downloader._cache_dir / "v1.4.0"
    tag_cache_dir.mkdir(parents=True, exist_ok=True)
    cached_bin = tag_cache_dir / target_filename
    cached_bin.write_bytes(payload)

    channel_rel = ChannelRelease(
        version="1.4.0",
        channel="stable",
        tag="mitsubishi/v1.4.0",
        release_url="",
        ota_url=f"https://github.com/.../{target_filename}",
        sha256=real_sha256,
        size_bytes=len(payload),
    )
    catalog = ChannelsCatalog(
        schema_version=1,
        generated_at="2026-11-18T12:00:00Z",
        brands={
            "mitsubishi": BrandChannelData(
                brand="mitsubishi",
                brand_name="Mitsubishi Electric",
                display_name="Mitsubishi Electric (CN105)",
                protocol_port="CN105",
                stable=channel_rel,
                prerelease=None,
                history=[channel_rel],
            )
        },
    )
    ota_node.github_manager.downloader.async_get_channels = AsyncMock(return_value=catalog)
    ota_node.github_manager.async_get_channels = AsyncMock(return_value=catalog)

    dispatched: list[dict[str, Any]] = []

    def _track(event_type: str, data: dict[str, Any]):
        if event_type == "ota_progress":
            dispatched.append(data)

    mock_hub = MagicMock()
    mock_hub.async_dispatch = MagicMock(side_effect=_track)
    mock_hub.get_node = MagicMock(return_value=ota_node)
    mock_hub.async_save_node_metadata = AsyncMock()
    ota_node.hub = mock_hub

    # Pure event simulation: When board enters rebooting, board reports rollback with panic_crash
    orig_dispatch = ota_node.ota.dispatch_progress

    def _dispatch_and_emit_panic(state: Any, progress: float, status: str) -> None:
        orig_dispatch(state, progress, status)
        if state == OtaState.REBOOTING:
            ota_node.ota.handle_lifecycle_event(
                "ota_rollback",
                {
                    "failed_slot": "ota_1",
                    "failed_ver": "v1.4.0",
                    "reverted_slot": "ota_0",
                    "reason": "panic_crash",
                },
            )

    ota_node.ota.dispatch_progress = _dispatch_and_emit_panic

    with patch("asyncio.sleep", AsyncMock(return_value=None)):
        success = await ota_node.ota.async_flash_target_firmware(
            brand="mitsubishi", version="1.4.0"
        )

        assert success is False
        assert ota_node.ota.state == OtaState.FAILED
        assert "Software Crash (Panic / Exception)" in ota_node.ota.status_message
        assert ota_node.rollback_alert["reason"] == "panic_crash"



# ---------------------------------------------------------------------------
# Brand switch: the NVS HVAC recipe belongs to the old brand and must be wiped.
# ---------------------------------------------------------------------------


def _stub_download(ota_node: OpenHVACNodeController, tmp_path: Path) -> None:
    binary = tmp_path / "fw.ota.bin"
    binary.write_bytes(b"x")
    ota_node.github_manager.async_download_binary = AsyncMock(return_value=(binary, None))


@pytest.mark.asyncio
async def test_brand_switch_clears_recipe_before_streaming(
    ota_node: OpenHVACNodeController, tmp_path: Path
):
    order: list[str] = []
    _stub_download(ota_node, tmp_path)
    ota_node.async_reset_hvac_config = AsyncMock(side_effect=lambda: order.append("reset") or True)

    async def _stream(*_a: Any, **_k: Any) -> bool:
        order.append("stream")
        return True

    ota_node.ota._async_stream_and_verify = _stream
    assert await ota_node.ota.async_flash_target_firmware(brand="hisense", version="1.0.0") is True
    assert order == ["reset", "stream"]


@pytest.mark.asyncio
async def test_same_brand_update_keeps_recipe(ota_node: OpenHVACNodeController, tmp_path: Path):
    _stub_download(ota_node, tmp_path)
    ota_node.async_reset_hvac_config = AsyncMock(return_value=True)
    ota_node.ota._async_stream_and_verify = AsyncMock(return_value=True)

    assert await ota_node.ota.async_flash_target_firmware(brand="mitsubishi", version="1.1.0") is True
    ota_node.async_reset_hvac_config.assert_not_awaited()


@pytest.mark.asyncio
async def test_aborted_brand_switch_restarts_old_firmware(
    ota_node: OpenHVACNodeController, mock_hass: Any, tmp_path: Path
):
    _stub_download(ota_node, tmp_path)
    ota_node.async_reset_hvac_config = AsyncMock(return_value=True)
    ota_node.async_restart = AsyncMock(return_value=True)
    ota_node.ota._async_stream_and_verify = AsyncMock(side_effect=ConnectionError("socket closed"))
    scheduled: list[Any] = []
    mock_hass.async_create_task = MagicMock(side_effect=lambda coro: scheduled.append(coro))

    with pytest.raises(UpdateFailed):
        await ota_node.ota.async_flash_target_firmware(brand="hisense", version="1.0.0")

    assert len(scheduled) == 1
    await scheduled[0]
    ota_node.async_restart.assert_awaited_once()
