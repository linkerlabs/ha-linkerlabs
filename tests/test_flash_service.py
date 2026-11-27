"""flash_firmware target resolution.

With `target:` in services.yaml, Home Assistant passes `entity_id` / `device_id` as lists. The
handler used to pass the list straight to the registry; these tests pin the list handling.
"""

from __future__ import annotations

from types import SimpleNamespace
from unittest.mock import MagicMock, patch

import custom_components.linkerlabs as integration


def _hub(**nodes):
    hub = MagicMock()
    hub.nodes = nodes
    hub.get_node = lambda entry_id: nodes.get(entry_id)
    return hub


def test_resolves_from_entity_list() -> None:
    node = object()
    registry = MagicMock()
    registry.async_get = lambda eid: SimpleNamespace(config_entry_id="e1") if eid == "button.x" else None
    with patch.object(integration.er, "async_get", return_value=registry):
        found = integration._resolve_flash_target(MagicMock(), _hub(e1=node), {"entity_id": ["sensor.none", "button.x"]})
    assert found is node


def test_resolves_from_device_list() -> None:
    node = object()
    devices = MagicMock()
    devices.async_get = lambda did: SimpleNamespace(config_entries={"e2"}) if did == "d1" else None
    with (
        patch.object(integration.er, "async_get", return_value=MagicMock()),
        patch.object(integration.dr, "async_get", return_value=devices),
    ):
        found = integration._resolve_flash_target(MagicMock(), _hub(e2=node), {"device_id": ["d1"]})
    assert found is node


def test_single_node_is_the_default_target_but_several_are_ambiguous() -> None:
    only = object()
    with (
        patch.object(integration.er, "async_get", return_value=MagicMock()),
        patch.object(integration.dr, "async_get", return_value=MagicMock()),
    ):
        assert integration._resolve_flash_target(MagicMock(), _hub(e1=only), {}) is only
        assert integration._resolve_flash_target(MagicMock(), _hub(e1=only, e2=object()), {}) is None


def test_real_hub_exposes_a_read_only_nodes_view() -> None:
    """`hub.nodes` is what the service falls back on; the real hub must provide it (a mock hid its absence)."""
    import pytest

    from custom_components.linkerlabs.core.hub import OpenHVACFleetHub

    hub = OpenHVACFleetHub(MagicMock())
    only = object()
    hub._nodes["e1"] = only
    assert hub.nodes["e1"] is only
    with pytest.raises(TypeError):
        hub.nodes["e2"] = object()  # type: ignore[index]

    with (
        patch.object(integration.er, "async_get", return_value=MagicMock()),
        patch.object(integration.dr, "async_get", return_value=MagicMock()),
    ):
        assert integration._resolve_flash_target(MagicMock(), hub, {}) is only
