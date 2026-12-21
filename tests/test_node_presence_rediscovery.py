"""The presence engine hands ESPHome the known address, again after the parent drops (ESPHome ignores it while it looks connected)."""

from __future__ import annotations

from types import SimpleNamespace
from unittest.mock import MagicMock

from custom_components.linkerlabs.core import node_presence as np

MAC = "88:f1:55:92:c2:d4"


def _manager(monkeypatch, host="192.168.3.233"):
    calls = []
    monkeypatch.setattr(np, "esphome_request_rediscovery", lambda hass, mac, h: calls.append(h) or True)
    entry = SimpleNamespace(entry_id="e1", data={"host": host})
    mgr = np.NodePresenceManager(MagicMock(), MAC, entry=entry)
    return mgr, calls


def test_discovery_hands_over_the_announced_address(monkeypatch):
    mgr, calls = _manager(monkeypatch)
    mgr.signal(np.PresenceSignal.DISCOVERY, {"host": "192.168.3.240"})
    assert calls == ["192.168.3.240"]


def test_a_down_parent_retries_with_our_entrys_address_at_most_once_per_cooldown(monkeypatch):
    mgr, calls = _manager(monkeypatch)
    t = [1000.0]
    monkeypatch.setattr(np.time, "monotonic", lambda: t[0])
    mgr.async_request_esphome_rediscovery()
    mgr.async_request_esphome_rediscovery()
    assert calls == ["192.168.3.233"]
    t[0] += np.ESPHOME_REDISCOVERY_COOLDOWN_SEC + 1
    mgr.async_request_esphome_rediscovery()
    assert calls == ["192.168.3.233"] * 2


def test_a_failing_hand_over_never_breaks_presence(monkeypatch):
    mgr, _ = _manager(monkeypatch)

    def boom(*_):
        raise RuntimeError("x")

    monkeypatch.setattr(np, "esphome_request_rediscovery", boom)
    mgr.async_request_esphome_rediscovery()  # must not raise
