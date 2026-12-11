"""What the Home Assistant log says at the default-visible levels: updates in plain words, no routine noise."""

from __future__ import annotations

import logging
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import AsyncMock, MagicMock

import pytest

from custom_components.linkerlabs.core.node_ota import NodeOtaManager
from custom_components.linkerlabs.core.node_presence import NodePresenceManager, PresenceState

MAC = "a0:a3:b3:97:4b:30"
KEY = "q83vEjRWeJCrze8SNFZ4kKvN7xI0VniQq83vEjRWeJA="  # made up


@pytest.mark.parametrize(("stored", "how"), [(KEY, "encrypted"), ("", "unencrypted")])
async def test_the_install_line_names_the_adapter_the_firmware_and_whether_it_is_encrypted(
    caplog: pytest.LogCaptureFixture, tmp_path: Path, stored: str, how: str
) -> None:
    esphome = SimpleNamespace(unique_id=MAC, data={"noise_psk": stored})
    node = MagicMock()
    node.mac, node.host = MAC, "192.0.2.7"
    node.hass.config_entries.async_entries = lambda domain: [esphome]
    manager = NodeOtaManager.__new__(NodeOtaManager)
    manager.node, manager.ota_client = node, MagicMock(async_flash_binary=AsyncMock())
    manager.dispatch_progress = MagicMock()
    manager.ota_progress_percentage = 0.0

    with caplog.at_level(logging.INFO, logger="custom_components.linkerlabs"):
        await NodeOtaManager._async_push(manager, tmp_path / "5f1c-staged.bin", "mitsubishi", "0.1.0")

    assert [r.getMessage() for r in caplog.records] == [
        f"Installing mitsubishi 0.1.0 on {MAC} (192.0.2.7): sending the file {how}"
    ]
    assert KEY not in caplog.text


@pytest.mark.parametrize(("restarting", "logged"), [(True, 0), (False, 2)])
def test_presence_is_not_reported_while_an_update_restarts_the_adapter(
    caplog: pytest.LogCaptureFixture, restarting: bool, logged: int
) -> None:
    presence = NodePresenceManager(hass=MagicMock(), mac=MAC, restart_expected=lambda: restarting)

    with caplog.at_level(logging.INFO, logger="custom_components.linkerlabs"):
        presence._transition_to(PresenceState.OFFLINE)
        presence._transition_to(PresenceState.ONLINE)

    assert len(caplog.records) == logged
