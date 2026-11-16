"""Fleet Hub domain manager for LinkerLabs OpenHVAC."""

from __future__ import annotations

import asyncio
from collections.abc import Callable, Iterator, MutableMapping
import logging
from typing import Any

from homeassistant import config_entries
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers.device_registry import EVENT_DEVICE_REGISTRY_UPDATED
from homeassistant.helpers.entity_registry import EVENT_ENTITY_REGISTRY_UPDATED
from homeassistant.helpers.storage import Store

from ..const import (
    CONF_MAX_FOCUSED_NODES,
    DEFAULT_FLEET_PROBE_CONCURRENCY,
    DEFAULT_MAX_FOCUSED_NODES,
    DOMAIN,
    EVENT_ESPHOME_TELEMETRY,
    EVENT_OPENHVAC_TELEMETRY,
    PROBE_TIMEOUT_EXTENDED,
    STORAGE_METADATA_KEY,
    STORAGE_METADATA_VERSION,
)
from ..net.github_client import GitHubReleaseManager
from ..net.terminal import OpenHVACTerminalManager
from .helpers import async_get_unmanaged_openhvac_candidates, clean_mac
from .models import LinkerLabsConfigData

_LOGGER = logging.getLogger(__name__)

STORAGE_KEY = STORAGE_METADATA_KEY
STORAGE_VERSION = STORAGE_METADATA_VERSION


class OpenHVACFleetHub(MutableMapping[str, Any]):
    """Singleton domain manager for LinkerLabs OpenHVAC fleet state and WebSockets.
    
    Implements MutableMapping to maintain 100% backward compatibility with
    code and tests that treat hass.data[DOMAIN] as a dict of nodes/coordinators.
    """

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize the OpenHVAC Fleet Hub."""
        self.hass = hass
        self.github_manager = GitHubReleaseManager(hass)
        self.terminal_manager = OpenHVACTerminalManager(hass)
        self._store = Store[dict[str, Any]](hass, STORAGE_METADATA_VERSION, STORAGE_METADATA_KEY)
        self._metadata: dict[str, dict[str, Any]] = {}
        self._nodes: dict[str, Any] = {}
        self._focused_node_ids: list[str] = []
        self._max_focused_nodes: int = DEFAULT_MAX_FOCUSED_NODES
        self._subscribers: dict[int, Callable[[str, dict[str, Any]], None]] = {}
        self._sub_counter: int = 0
        self._unsub_listeners: list[Callable[[], None]] = []

    # MutableMapping interface for dict backward compatibility
    def __getitem__(self, key: str) -> Any:
        return self._nodes[key]

    def __setitem__(self, key: str, value: Any) -> None:
        self._nodes[key] = value

    def __delitem__(self, key: str) -> None:
        del self._nodes[key]

    def __iter__(self) -> Iterator[str]:
        return iter(self._nodes)

    def __len__(self) -> int:
        return len(self._nodes)

    def get_node(self, node_id_or_entry_id: str) -> Any | None:
        """Find a node controller by either entry_id, clean MAC, node_id, hostname, or IP."""
        if not node_id_or_entry_id:
            return None

        if node_id_or_entry_id in self._nodes:
            return self._nodes[node_id_or_entry_id]

        target = (
            str(node_id_or_entry_id)
            .lower()
            .replace(".local.", "")
            .replace(".local", "")
            .replace("openhvac_", "")
            .replace("openhvac-", "")
            .replace("openhvac", "")
            .replace(":", "")
            .replace("-", "")
        )
        for node in self._nodes.values():
            clean = getattr(node, "clean_mac", None)
            if clean:
                if clean.lower() == target:
                    return node
                if len(target) >= 6 and clean.lower().endswith(target[-6:]):
                    return node
            if getattr(node, "node_id", None) == node_id_or_entry_id:
                return node
            if getattr(node, "host", None) == node_id_or_entry_id:
                return node
            if getattr(node, "entry_id", None) == node_id_or_entry_id:
                return node

        # If exactly 1 node registered and lookup uses generic alias
        if len(self._nodes) == 1 and (node_id_or_entry_id in ("all", "default", "openhvac", "single")):
            return next(iter(self._nodes.values()))

        return None

    @property
    def max_focused_nodes(self) -> int:
        """Maximum number of simultaneously focused nodes allowed at high-frequency cadence."""
        return self._max_focused_nodes

    @max_focused_nodes.setter
    def max_focused_nodes(self, val: int) -> None:
        self._max_focused_nodes = max(1, int(val))
        # Trim LRU queue if needed
        if len(self._focused_node_ids) > self._max_focused_nodes:
            self._focused_node_ids = self._focused_node_ids[-self._max_focused_nodes:]
            self._notify_focus_change()

    @property
    def focused_node_ids(self) -> list[str]:
        """Return list of currently focused node IDs in LRU order."""
        return list(self._focused_node_ids)

    @property
    def focused_node_id(self) -> str | None:
        """Return the most recently focused node ID (for backward compatibility)."""
        return self._focused_node_ids[-1] if self._focused_node_ids else None

    @focused_node_id.setter
    def focused_node_id(self, val: str | None) -> None:
        """Set or update focused node with bounded LRU eviction."""
        if val is None or not str(val).strip():
            self._focused_node_ids.clear()
        else:
            node_id = str(val).strip()
            # If already in queue, bump to most recent position
            if node_id in self._focused_node_ids:
                self._focused_node_ids.remove(node_id)
            self._focused_node_ids.append(node_id)
            # Evict oldest if exceeding max_focused_nodes
            if len(self._focused_node_ids) > self._max_focused_nodes:
                evicted = self._focused_node_ids.pop(0)
                _LOGGER.debug(
                    "FleetHub: LRU focus evicted node '%s' (max_focused_nodes=%d)",
                    evicted,
                    self._max_focused_nodes,
                )

        self._notify_focus_change()

    def set_node_focus(self, val: str | None, max_limit: int | None = None) -> None:
        """Set focused node with optional dynamic limit override."""
        if max_limit is not None:
            self._max_focused_nodes = max(1, int(max_limit))
        self.focused_node_id = val

    def _notify_focus_change(self) -> None:
        """Wake up all telemetry pollers so they adapt to new focus states and broadcast updated telemetry state."""
        for node in self._nodes.values():
            if hasattr(node, "telemetry"):
                if hasattr(node.telemetry, "evaluate_state"):
                    new_state = node.telemetry.evaluate_state()
                    node.telemetry._transition_to(new_state)
                if hasattr(node.telemetry, "trigger_wake"):
                    node.telemetry.trigger_wake()
            self.async_dispatch("node_updated", {"node": node.to_dict()})

    @property
    def has_active_subscribers(self) -> bool:
        """Return True if at least one client (card/panel) is actively viewing."""
        return len(self._subscribers) > 0

    def async_subscribe(
        self, callback_fn: Callable[[str, dict[str, Any]], None]
    ) -> Callable[[], None]:
        """Subscribe to real-time fleet events. Returns an unsubscribe callback."""
        self._sub_counter += 1
        sub_id = self._sub_counter
        self._subscribers[sub_id] = callback_fn
        _LOGGER.debug("FleetHub: client #%s subscribed (active=%s)", sub_id, len(self._subscribers))

        # Wake up node telemetry pollers on client connection
        for node in self._nodes.values():
            if hasattr(node, "telemetry") and hasattr(node.telemetry, "trigger_wake"):
                node.telemetry.trigger_wake()

        @callback
        def _unsubscribe() -> None:
            self._subscribers.pop(sub_id, None)
            active_count = len(self._subscribers)
            _LOGGER.debug("FleetHub: client #%s unsubscribed (active=%s)", sub_id, active_count)

            # Dead-man failsafe: when all UI clients leave, automatically turn OFF verbose debug
            if active_count == 0:
                for node in self._nodes.values():
                    if hasattr(node, "actions") and getattr(node, "is_verbose_debug", False):
                        _LOGGER.info(
                            "FleetHub dead-man switch: all clients disconnected, turning OFF verbose debug on %s",
                            node.clean_mac,
                        )
                        self.hass.async_create_task(node.async_set_verbose_debug(False))
                    if hasattr(node, "telemetry") and hasattr(node.telemetry, "trigger_wake"):
                        node.telemetry.trigger_wake()

        return _unsubscribe

    @callback
    def async_dispatch(self, event_type: str, data: dict[str, Any]) -> None:
        """Broadcast a fleet event to all active WebSocket subscribers."""
        for sub_id, cb in list(self._subscribers.items()):
            try:
                cb(event_type, data)
            except Exception as err:
                _LOGGER.warning("FleetHub: Error dispatching event to subscriber #%s: %s", sub_id, err)

    def get_fleet_summary(self) -> dict[str, Any]:
        """Compute aggregate fleet telemetry and KPIs with strictly verified stable releases."""
        total = len(self._nodes)
        online = sum(1 for n in self._nodes.values() if getattr(n, "is_online", False))
        offline = total - online
        flashing = sum(1 for n in self._nodes.values() if getattr(n, "ota_in_progress", False))
        brands: dict[str, int] = {}
        all_versions: set[str] = set()

        # Fleet Firmware Banner ONLY promotes non-prerelease (stable) releases
        stable_brand_versions: dict[str, str] = {}
        outdated_stable = 0

        for n in self._nodes.values():
            b = getattr(n, "brand", "unknown")
            brands[b] = brands.get(b, 0) + 1
            node_stable = getattr(n, "latest_stable_version", None)
            node_installed = getattr(n, "installed_version", "")
            if node_stable:
                stable_brand_versions[b] = node_stable
                if node_installed != node_stable:
                    outdated_stable += 1
            versions = getattr(n, "available_releases", getattr(n, "available_versions", []))
            for v in versions:
                all_versions.add(v)

        has_stable_release = len(stable_brand_versions) > 0
        if has_stable_release:
            fleet_status = "updates_available" if outdated_stable > 0 else "all_current"
            if len(brands) == 1:
                latest_stable_version = stable_brand_versions.get(next(iter(brands.keys())))
            else:
                latest_stable_version = next(iter(stable_brand_versions.values()), None)
        else:
            fleet_status = "no_stable_release"
            latest_stable_version = None

        return {
            "total_nodes": total,
            "online_nodes": online,
            "offline_nodes": offline,
            "flashing_nodes": flashing,
            "outdated_nodes": outdated_stable,
            "has_stable_release": has_stable_release,
            "latest_stable_version": latest_stable_version,
            "stable_brand_versions": stable_brand_versions,
            "fleet_status": fleet_status,
            "channel": "stable" if has_stable_release else "no_stable_release",
            "available_versions": sorted(list(all_versions), reverse=True),
            "brands": brands,
        }

    def get_fleet_snapshot(self) -> dict[str, Any]:
        """Serialize all managed nodes and unmanaged candidates into standard DTO."""
        managed_nodes = []
        for node in self._nodes.values():
            if hasattr(node, "to_dict"):
                managed_nodes.append(node.to_dict())
            elif hasattr(node, "to_fleet_node_dict"):
                managed_nodes.append(node.to_fleet_node_dict())

        unmanaged = [
            {
                "entry_id": c.entry_id,
                "title": c.title,
                "host": c.host,
                "mac": c.mac,
                "brand": c.brand,
                "hw_rev": c.hw_rev,
            }
            for c in async_get_unmanaged_openhvac_candidates(self.hass)
        ]

        return {
            "product": "OpenHVAC",
            "fleet_count": len(managed_nodes),
            "managed_nodes": managed_nodes,
            "unmanaged_candidates": unmanaged,
            "summary": self.get_fleet_summary(),
            "focused_node_id": self.focused_node_id,
            "focused_node_ids": self.focused_node_ids,
            "max_focused_nodes": self.max_focused_nodes,
        }

    async def async_register_node(self, node: Any) -> None:
        """Register a node controller and notify subscribers."""
        entry_id = getattr(node, "entry_id", None) or getattr(node, "entry", None) and node.entry.entry_id
        if not entry_id:
            raise ValueError("Node must have an entry_id to register with FleetHub")

        # Hydrate node with persistent metadata if available
        clean = getattr(node, "clean_mac", None)
        if clean and clean in self._metadata:
            if hasattr(node, "hydrate_metadata"):
                node.hydrate_metadata(self._metadata[clean])

        self._nodes[entry_id] = node
        _LOGGER.info("FleetHub: registered node %s (%s)", getattr(node, "mac", "unknown"), entry_id)

        node_dict = node.to_dict() if hasattr(node, "to_dict") else (
            node.to_fleet_node_dict() if hasattr(node, "to_fleet_node_dict") else {}
        )
        self.async_dispatch("node_registered", {"node": node_dict})
        self.async_dispatch("candidates_updated", {"candidates": self.get_unmanaged_candidates()})

    async def async_save_node_metadata(
        self, clean_mac_val: str, metadata_updates: dict[str, Any]
    ) -> dict[str, Any]:
        """Save persistent field notes and installation metadata for a node."""
        clean = clean_mac(clean_mac_val)
        if not clean:
            raise ValueError(f"Invalid MAC address: {clean_mac_val}")

        current = self._metadata.setdefault(clean, {})
        current.update(metadata_updates)
        await self._store.async_save(self._metadata)

        node = self.get_node(clean)
        if node and hasattr(node, "hydrate_metadata"):
            node.hydrate_metadata(current)
            self.async_dispatch("node_updated", {"node": node.to_dict()})

        _LOGGER.info("FleetHub: saved persistent metadata for %s", clean)
        return current

    async def async_unregister_node(self, entry_id: str) -> None:
        """Unregister a node controller and notify subscribers."""
        node = self._nodes.pop(entry_id, None)
        if node:
            clean_mac = getattr(node, "clean_mac", entry_id)
            node_id = f"openhvac_{clean_mac}"
            _LOGGER.info("FleetHub: unregistered node %s", node_id)
            if hasattr(node, "async_teardown"):
                await node.async_teardown()
            self.async_dispatch("node_unregistered", {"entry_id": entry_id, "node_id": node_id})
            self.async_dispatch("candidates_updated", {"candidates": self.get_unmanaged_candidates()})

    def get_unmanaged_candidates(self) -> list[dict[str, Any]]:
        """Return list of candidate OpenHVAC devices not yet managed."""
        return [
            {
                "entry_id": c.entry_id,
                "title": c.title,
                "host": c.host,
                "mac": c.mac,
                "brand": c.brand,
                "hw_rev": c.hw_rev,
            }
            for c in async_get_unmanaged_openhvac_candidates(self.hass)
        ]

    async def async_probe_nodes(self, entry_id: str | None = None) -> list[dict[str, Any]]:
        """Probe targeted node or all nodes concurrently over TCP."""
        if entry_id:
            node = self.get_node(entry_id)
            targets = [node] if node else []
        else:
            targets = list(self._nodes.values())

        results: list[dict[str, Any]] = []
        loop = asyncio.get_running_loop()

        async def _probe_single(target: Any) -> dict[str, Any]:
            start_time = loop.time()
            is_online = await target.async_check_reachability(timeout=PROBE_TIMEOUT_EXTENDED)
            elapsed_ms = round((loop.time() - start_time) * 1000, 1)

            entry_id_val = getattr(target, "entry_id", None) or (
                target.entry.entry_id if hasattr(target, "entry") else ""
            )
            clean_mac_val = getattr(target, "clean_mac", None)
            if not clean_mac_val and hasattr(target, "mac"):
                clean_mac_val = clean_mac(target.mac)
            if not clean_mac_val:
                clean_mac_val = entry_id_val
            node_id_val = f"openhvac_{clean_mac_val}"

            res = {
                "entry_id": entry_id_val,
                "node_id": node_id_val,
                "is_online": is_online,
                "latency_ms": elapsed_ms,
            }
            self.async_dispatch("node_status", res)
            return res

        if targets:
            if len(targets) == 1:
                results = [await _probe_single(targets[0])]
            else:
                sem = asyncio.Semaphore(DEFAULT_FLEET_PROBE_CONCURRENCY)

                async def _probe_guarded(target: Any) -> dict[str, Any]:
                    async with sem:
                        return await _probe_single(target)

                results = await asyncio.gather(*[_probe_guarded(t) for t in targets])

        return results

    async def async_refresh_fleet(self) -> None:
        """Force refresh releases and hardware states across all nodes."""
        await self.github_manager.async_get_available_versions(force_refresh=True)

        for node in list(self._nodes.values()):
            if hasattr(node, "async_refresh_releases"):
                await node.async_refresh_releases(force_refresh=True)

        await self.async_probe_nodes()
        self.async_dispatch("candidates_updated", {"candidates": self.get_unmanaged_candidates()})
        for node in list(self._nodes.values()):
            if hasattr(node, "to_dict"):
                self.async_dispatch("node_updated", {"node": node.to_dict()})

    async def async_adopt_candidate(self, candidate_entry_id: str) -> bool:
        """Adopt an unmanaged ESPHome OpenHVAC candidate by triggering a companion discovery flow."""
        candidates = async_get_unmanaged_openhvac_candidates(self.hass)
        target = next(
            (c for c in candidates if c.entry_id == candidate_entry_id or c.mac == candidate_entry_id),
            None,
        )
        if not target:
            _LOGGER.warning("Candidate %s not found for adoption", candidate_entry_id)
            return False

        config_data = LinkerLabsConfigData(
            host=target.host,
            mac=target.mac,
            brand=target.brand,
        )
        self.hass.async_create_task(
            self.hass.config_entries.flow.async_init(
                DOMAIN,
                context={"source": config_entries.SOURCE_INTEGRATION_DISCOVERY},
                data=config_data.to_dict(),
            )
        )
        _LOGGER.info("Triggered companion adoption flow for %s (%s)", target.host, target.mac)
        return True

    async def async_batch_flash(
        self,
        node_ids: list[str] | None = None,
        target_version: str | None = None,
        target_brand: str | None = None,
        max_concurrency: int = 2,
    ) -> dict[str, Any]:
        """Trigger concurrency-throttled batch OTA flash across multiple nodes."""
        targets = []
        if node_ids:
            for nid in node_ids:
                node = self.get_node(nid)
                if node:
                    targets.append(node)
        else:
            targets = [
                n for n in self._nodes.values()
                if getattr(n, "is_online", False) and not getattr(n, "ota_in_progress", False)
            ]

        semaphore = asyncio.Semaphore(max_concurrency)

        async def _flash_with_semaphore(node: Any) -> bool:
            async with semaphore:
                try:
                    return await node.async_flash_target_firmware(
                        brand=target_brand,
                        version=target_version,
                    )
                except Exception as err:
                    _LOGGER.error("Batch flash failed for node %s: %s", getattr(node, "node_id", "unknown"), err)
                    return False

        for target in targets:
            self.hass.async_create_task(_flash_with_semaphore(target))

        return {
            "queued": len(targets),
            "target_nodes": [getattr(t, "node_id", "") for t in targets],
            "target_version": target_version,
        }

    async def async_get_release_notes(
        self, version: str | None = None, brand: str | None = None
    ) -> str | None:
        """Fetch release notes/changelog for a specific firmware release tag."""
        return await self.github_manager.async_get_release_notes(version, brand=brand)

    async def async_setup(self) -> None:
        """Attach registry listeners and event handlers for live diagnostics and telemetry."""
        # 1. Load persistent metadata from .storage
        try:
            loaded = await self._store.async_load()
            if loaded and isinstance(loaded, dict):
                self._metadata = loaded
                _LOGGER.debug("FleetHub: loaded metadata for %s nodes", len(self._metadata))
        except Exception as err:
            _LOGGER.warning("FleetHub: Could not load persistent metadata: %s", err)

        # 2. Registry listeners for live candidate and adoption tracking
        @callback
        def _on_registry_change(event: Any) -> None:
            if getattr(event, "data", {}).get("action") in ("create", "remove", "update"):
                self.async_dispatch("candidates_updated", {"candidates": self.get_unmanaged_candidates()})

        self._unsub_listeners.append(
            self.hass.bus.async_listen(EVENT_DEVICE_REGISTRY_UPDATED, _on_registry_change)
        )
        self._unsub_listeners.append(
            self.hass.bus.async_listen(EVENT_ENTITY_REGISTRY_UPDATED, _on_registry_change)
        )

        # 3. Global listener for on-demand & boot telemetry events from ESPHome
        @callback
        def _on_telemetry_event(event: Any) -> None:
            data = getattr(event, "data", {})
            _LOGGER.debug("FleetHub: received telemetry event on bus: %s", data)
            mac = data.get("mac")
            node = None
            if mac:
                node = self.get_node(mac)

            # Fallback 1: Resolve node from device_id in DeviceRegistry via CONNECTION_NETWORK_MAC
            if not node and "device_id" in data:
                dev_reg = dr.async_get(self.hass)
                device_entry = dev_reg.async_get(data["device_id"])
                if device_entry:
                    for conn_type, conn_val in device_entry.connections:
                        if conn_type == dr.CONNECTION_NETWORK_MAC:
                            node = self.get_node(conn_val)
                            if node:
                                mac = conn_val
                                break

            # Fallback 2: Single node environment fallback
            if not node and len(self._nodes) == 1:
                node = next(iter(self._nodes.values()))

            if node:
                clean = getattr(node, "clean_mac", None) or (clean_mac(mac) if mac else None)
                if clean:
                    node_meta = self._metadata.setdefault(clean, {})
                    node_meta["last_telemetry"] = data

                if hasattr(node, "handle_telemetry_event"):
                    node.handle_telemetry_event(data)

        self._unsub_listeners.append(
            self.hass.bus.async_listen(EVENT_OPENHVAC_TELEMETRY, _on_telemetry_event)
        )
        self._unsub_listeners.append(
            self.hass.bus.async_listen(EVENT_ESPHOME_TELEMETRY, _on_telemetry_event)
        )

    async def async_teardown(self) -> None:
        """Clean teardown on integration unload."""
        await self._store.async_save(self._metadata)
        await self.terminal_manager.async_teardown_all()
        for unsub in self._unsub_listeners:
            unsub()
        self._unsub_listeners.clear()
        self._subscribers.clear()
