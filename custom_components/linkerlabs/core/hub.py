"""Fleet Hub domain manager for LinkerLabs OpenHVAC."""

from __future__ import annotations

import asyncio
import logging
import re
from collections.abc import Callable, Mapping
from datetime import timedelta
from types import MappingProxyType
from typing import TYPE_CHECKING, Any

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity_registry import EVENT_ENTITY_REGISTRY_UPDATED
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.storage import Store

from ..const import (
    DEFAULT_FLEET_PROBE_CONCURRENCY,
    DEFAULT_MAX_FOCUSED_NODES,
    PROBE_TIMEOUT_EXTENDED,
    STORAGE_METADATA_KEY,
    STORAGE_METADATA_VERSION,
)
from ..net.github_client import GitHubReleaseManager
from ..net.terminal import OpenHVACTerminalManager
from .activity import ActivityLog
from .adoption import (
    AdoptOutcome,
    WantedAreas,
    async_adopt,
    async_list_candidates,
    serialize_candidate,
)
from .discovery_fsm import get_discovery_fsm
from .helpers import clean_mac
from .manual_ota import ManualOtaManager
from .node_health import NodeHealth, serialize_catalog
from .registry_events import async_registry_events
from .repairs import async_clear_all_node_issues, async_sync_waiting_adapters

if TYPE_CHECKING:
    from ..support.collector import SupportBundleCollector

_LOGGER = logging.getLogger(__name__)

STORAGE_KEY = STORAGE_METADATA_KEY
CANDIDATE_SCAN_INTERVAL_SEC = 30
MAC_HEX_LEN = 12
# `openhvac-92c2d4.local.`: the firmware's hostname, ending in the last three bytes of the MAC
HOSTNAME_RE = re.compile(r"openhvac-([0-9a-f]{6})(?:\.local\.?)?")
STORAGE_VERSION = STORAGE_METADATA_VERSION
METADATA_WRITE_DELAY_SEC = 10


class OpenHVACFleetHub:
    """Singleton domain manager for LinkerLabs OpenHVAC fleet state and WebSockets.

    Nodes are keyed by config-entry id; read them through `nodes` / `get_node()` and change
    them through `async_register_node()` / `async_unregister_node()`.
    """

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize the OpenHVAC Fleet Hub."""
        self.hass = hass
        self.github_manager = GitHubReleaseManager(hass)
        self.terminal_manager = OpenHVACTerminalManager(hass)
        self.activity = ActivityLog("fleet")  # adding boards; per-device trails live on the nodes
        self.manual_ota = ManualOtaManager(hass)
        self.support: SupportBundleCollector | None = None  # attached by the integration setup
        self._store = Store[dict[str, Any]](hass, STORAGE_METADATA_VERSION, STORAGE_METADATA_KEY)
        self._metadata: dict[str, dict[str, Any]] = {}
        self._nodes: dict[str, Any] = {}
        self._focused_node_ids: list[str] = []
        self._max_focused_nodes: int = DEFAULT_MAX_FOCUSED_NODES
        self._subscribers: dict[int, Callable[[str, dict[str, Any]], None]] = {}
        self._sub_counter: int = 0
        self._unsub_listeners: list[Callable[[], None]] = []
        self._waiting_count: int | None = None  # last count given to Repairs
        self._wanted_areas = WantedAreas()  # areas picked while adding, applied once the device exists

    @property
    def nodes(self) -> Mapping[str, Any]:
        """Read-only view of the registered nodes, keyed by config-entry id."""
        return MappingProxyType(self._nodes)

    def get_node(self, identifier: str) -> Any | None:
        """The node with exactly this config-entry id, node id (`openhvac_<mac>`), MAC (any notation) or host; else None.

        Exact only: a guess that picks the wrong board would act on someone else's air conditioner. A hostname from
        discovery goes through `get_node_by_hostname`.
        """
        if not identifier:
            return None
        key = str(identifier)
        if key in self._nodes:
            return self._nodes[key]
        mac = clean_mac(key)
        wanted_host = key.lower()
        for node in self._nodes.values():
            if getattr(node, "entry_id", None) == key or getattr(node, "node_id", None) == key:
                return node
            if mac and len(mac) == MAC_HEX_LEN and clean_mac(getattr(node, "clean_mac", "") or "") == mac:
                return node
            host = getattr(node, "host", None)
            if isinstance(host, str) and host and host.lower() == wanted_host:
                return node
        return None

    def get_node_by_hostname(self, hostname: str | None) -> Any | None:
        """The node for an mDNS hostname `openhvac-<last 6 hex of the MAC>[.local[.]]`, only when exactly one board fits."""
        match = HOSTNAME_RE.fullmatch(str(hostname or "").strip().lower())
        if not match:
            return None
        tail = match.group(1)
        found = [n for n in self._nodes.values() if str(getattr(n, "clean_mac", "") or "").lower().endswith(tail)]
        return found[0] if len(found) == 1 else None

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
        """Return the most recently focused node ID (the single-focus accessor used by the focus RPC)."""
        return self._focused_node_ids[-1] if self._focused_node_ids else None

    @focused_node_id.setter
    def focused_node_id(self, val: str | None) -> None:
        """Set or update focused node with bounded LRU eviction."""
        prev_focused = set(self._focused_node_ids)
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

        new_focused = set(self._focused_node_ids)
        changed_ids = prev_focused ^ new_focused
        self._notify_focus_change(changed_ids)

    def set_node_focus(self, val: str | None, max_limit: int | None = None) -> None:
        """Set focused node with optional dynamic limit override."""
        if max_limit is not None:
            self._max_focused_nodes = max(1, int(max_limit))
        self.focused_node_id = val

    def _notify_focus_change(self, changed_node_ids: set[str] | None = None) -> None:
        """Wake up telemetry pollers so they adapt to new focus states and broadcast only modified nodes."""
        for node_id, node in self._nodes.items():
            state_changed = False
            if hasattr(node, "telemetry"):
                if hasattr(node.telemetry, "evaluate_state"):
                    old_state = getattr(node.telemetry, "state", None)
                    new_state = node.telemetry.evaluate_state()
                    if old_state != new_state:
                        node.telemetry._transition_to(new_state)
                        state_changed = True
                if hasattr(node.telemetry, "trigger_wake"):
                    node.telemetry.trigger_wake()

            is_affected = (
                changed_node_ids is None
                or node_id in changed_node_ids
                or getattr(node, "entry_id", None) in changed_node_ids
                or getattr(node, "node_id", None) in changed_node_ids
            )
            if state_changed or is_affected:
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

        health_counts: dict[str, int] = {h.value: 0 for h in NodeHealth}
        updatable_node_ids: list[str] = []
        for n in self._nodes.values():
            if not hasattr(n, "to_dict"):
                continue
            node_dict = n.to_dict()
            health = node_dict.get("health")
            if isinstance(health, str) and health in health_counts:
                health_counts[health] += 1
            update = node_dict.get("update") or {}
            if (
                isinstance(update, dict)
                and update.get("available") is True
                and node_dict.get("is_online")
                and not node_dict.get("ota_in_progress")
            ):
                updatable_node_ids.append(node_dict.get("node_id"))

        return {
            "health_counts": health_counts,
            "updatable_node_ids": updatable_node_ids,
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
            "available_versions": sorted(all_versions, reverse=True),
            "brands": brands,
        }

    def get_fleet_snapshot(self) -> dict[str, Any]:
        """Serialize all managed nodes and unmanaged candidates into standard DTO."""
        managed_nodes = [node.to_dict() for node in self._nodes.values()]

        unmanaged = self.get_unmanaged_candidates()

        return {
            "product": "OpenHVAC",
            "fleet_count": len(managed_nodes),
            "managed_nodes": managed_nodes,
            "unmanaged_candidates": unmanaged,
            "summary": self.get_fleet_summary(),
            "catalog": serialize_catalog(self.get_catalog()),
            "focused_node_id": self.focused_node_id,
            "focused_node_ids": self.focused_node_ids,
            "max_focused_nodes": self.max_focused_nodes,
        }

    def get_catalog(self) -> Any:
        """Return the shared channels.json catalog last fetched by any node (None until fetched)."""
        for node in self._nodes.values():
            catalog = getattr(node, "catalog", None)
            if catalog is not None and hasattr(catalog, "brands"):
                return catalog
        return None

    async def async_set_node_channel(self, node: Any, channel: str | None) -> None:
        """Persist a per-device release track override (None follows the entry option)."""
        await self.async_save_node_metadata(node.clean_mac, {"release_channel": channel})
        if hasattr(node, "async_refresh_releases"):
            await node.async_refresh_releases()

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

        self.async_dispatch("node_registered", {"node": node.to_dict()})
        self._publish_candidates()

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

    @callback
    def async_keep_node_metadata(self, clean_mac_val: str, updates: dict[str, Any], *, write: bool) -> None:
        """Keep frequently refreshed per-node data: current at once, written to storage only when `write` asks."""
        if clean := clean_mac(clean_mac_val):
            self._metadata.setdefault(clean, {}).update(updates)
            if write:
                self._store.async_delay_save(lambda: self._metadata, METADATA_WRITE_DELAY_SEC)

    async def async_unregister_node(self, entry_id: str) -> None:
        """Unregister a node controller and notify subscribers."""
        node = self._nodes.pop(entry_id, None)
        if node:
            clean_mac = getattr(node, "clean_mac", entry_id)
            node_id = f"openhvac_{clean_mac}"
            _LOGGER.info("FleetHub: unregistered node %s", node_id)
            if hasattr(node, "async_teardown"):
                await node.async_teardown()
            async_clear_all_node_issues(self.hass, clean_mac)
            self.async_dispatch("node_unregistered", {"entry_id": entry_id, "node_id": node_id})
            self._publish_candidates()

    @callback
    def keep_listener(self, unsub: Callable[[], None]) -> None:
        """Hand the hub a listener to release when the hub shuts down."""
        self._unsub_listeners.append(unsub)

    async def async_remove_node(self, entry_id: str) -> None:
        """Take a board out of LinkerLabs (its ESPHome entry and device stay). Our saved data goes with it."""
        await self.hass.config_entries.async_remove(entry_id)

    async def async_forget_node(self, mac: str) -> None:
        """Purge everything kept for a board whose LinkerLabs entry was removed, then show it as a candidate again."""
        if cleaned := clean_mac(mac):
            if self._metadata.pop(cleaned, None) is not None:
                await self._store.async_save(self._metadata)
            self._wanted_areas.forget(cleaned)
            get_discovery_fsm(self.hass).forget(cleaned)
        self._publish_candidates()

    @callback
    def _publish_candidates(self) -> None:
        """Tell the panel the candidate list changed and keep the Repairs notice in step with it."""
        candidates = self.get_unmanaged_candidates()
        self.async_dispatch("candidates_updated", {"candidates": candidates})
        if len(candidates) != self._waiting_count:
            self._waiting_count = len(candidates)
            async_sync_waiting_adapters(self.hass, self._waiting_count)

    def get_unmanaged_candidates(self) -> list[dict[str, Any]]:
        """Return list of candidate OpenHVAC devices not yet managed."""
        return [serialize_candidate(c) for c in async_list_candidates(self.hass)]

    async def async_probe_nodes(self, entry_id: str | None = None, force: bool = False) -> list[dict[str, Any]]:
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
            try:
                is_online = await target.async_check_reachability(timeout=PROBE_TIMEOUT_EXTENDED, force=force)
            except TypeError:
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

        await self.async_probe_nodes(force=True)
        self._publish_candidates()
        for node in list(self._nodes.values()):
            if hasattr(node, "to_dict"):
                self.async_dispatch("node_updated", {"node": node.to_dict()})

    async def async_adopt_candidate(self, candidate_id: str, area_id: str | None = None) -> AdoptOutcome:
        """Bring a discovered board under LinkerLabs (see `core/adoption.py`)."""
        outcome = await async_adopt(self.hass, candidate_id, self.activity, self._wanted_areas, area_id)
        _LOGGER.info("Adopt %s: %s", candidate_id, outcome.value)
        self._publish_candidates()
        return outcome

    async def async_batch_flash(
        self,
        node_ids: list[str] | None = None,
        target_version: str | None = None,
        target_brand: str | None = None,
        max_concurrency: int = 2,
    ) -> dict[str, Any]:
        """Trigger concurrency-throttled batch OTA flash across an explicit list of nodes.

        Each node resolves its own brand + track target unless target_version/brand are given,
        so a mixed-brand household updates every adapter to *its* latest release.
        """
        targets = []
        for nid in node_ids or []:
            node = self.get_node(nid)
            if node and getattr(node, "is_online", False) and not getattr(node, "ota_in_progress", False):
                targets.append(node)

        semaphore = asyncio.Semaphore(max_concurrency)

        async def _flash_with_semaphore(node: Any) -> bool:
            async with semaphore:
                try:
                    return await node.async_flash_target_firmware(
                        brand=target_brand or getattr(node, "brand", None),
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
                self._wanted_areas.apply_due(self.hass)
                self._publish_candidates()

        self._unsub_listeners.append(async_registry_events(self.hass).subscribe(_on_registry_change))
        self._unsub_listeners.append(
            self.hass.bus.async_listen(EVENT_ENTITY_REGISTRY_UPDATED, _on_registry_change)
        )

        # Discovery flows (an ESPHome card waiting for the user) raise no registry event, so look now and then.
        self._unsub_listeners.append(
            async_track_time_interval(
                self.hass, lambda _now: self._publish_candidates(), timedelta(seconds=CANDIDATE_SCAN_INTERVAL_SEC)
            )
        )
        self._publish_candidates()

    async def async_teardown(self) -> None:
        """Clean teardown on integration unload."""
        await self._store.async_save(self._metadata)
        if self.support is not None:
            self.support.async_teardown()
        await self.terminal_manager.async_teardown_all()
        for unsub in self._unsub_listeners:
            unsub()
        self._unsub_listeners.clear()
        self._subscribers.clear()
