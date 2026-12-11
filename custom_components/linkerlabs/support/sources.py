"""The Home Assistant side of the support bundle: where each input comes from.

This is the only support module that knows the hub, the terminal manager and the registries; the collector gets it as
plain callables (`SupportSources`). Nothing here changes any state: it reads.
"""

from __future__ import annotations

from pathlib import Path
from typing import TYPE_CHECKING, Any

from ..const import DEFAULT_DIAG_PORT, ISSUE_TRACKER_URL
from ..core.esphome_bridge import esphome_noise_psk
from .bundle import Gathered
from .capture import Listener, Subscribe
from .collector import SLICE_TIMEOUT_S, SupportSources
from .halog import read_log_excerpt
from .snapshot import (
    async_read_slices,
    entry_part,
    inventory_part,
    node_part,
    repairs_part,
    safe_part,
    sensitive_values,
    telemetry_part,
    versions_part,
)

if TYPE_CHECKING:
    from homeassistant.core import HomeAssistant

    from ..core.hub import OpenHVACFleetHub

NO_LOG_NOTE = "(Home Assistant has no log file here; it may write its log to the console only.)"


def read_versions(hass: HomeAssistant) -> Any:
    """The versions part. BLOCKING (reads the manifest and the installed packages' metadata, asks the platform): always run
    it in an executor, never in the event loop (AGENTS.md 2.1)."""
    return safe_part(lambda: versions_part(hass))


def build_sources(hass: HomeAssistant, hub: OpenHVACFleetHub) -> SupportSources:
    async def read_slices(node: Any, on_progress: Any) -> dict[str, str]:
        return await async_read_slices(node, timeout=SLICE_TIMEOUT_S, on_progress=on_progress)

    async def gather(node: Any) -> Gathered:
        entry = node.entry
        data = {
            "node": safe_part(lambda: node_part(node)),
            "telemetry": safe_part(lambda: telemetry_part(node)),
            "inventory": safe_part(lambda: inventory_part(node)),
            "failures": safe_part(lambda: node.failures.as_dict()),
            "activity": safe_part(lambda: node.activity.entries()),
            "restarts": safe_part(lambda: node.restarts.snapshot()),
            "fleet_activity": safe_part(lambda: hub.activity.entries()),
            "entry": safe_part(lambda: entry_part(entry)),
            "repairs": safe_part(lambda: repairs_part(hass, node)),
        }
        # The ESPHome loggers name devices by their MAC suffix and address: keep only the lines about this adapter.
        about = [str(node.clean_mac)[-6:], str(node.clean_mac), str(node.host or "")]
        others = [
            ident for other in hub.nodes.values() if other is not node for ident in (str(other.clean_mac)[-6:], str(other.clean_mac))
        ]
        log = await hass.async_add_executor_job(
            read_log_excerpt, Path(hass.config.path("home-assistant.log")), about, others
        )
        versions = await hass.async_add_executor_job(read_versions, hass)
        # Not a `safe_part`: if what must be hidden cannot be determined, the bundle fails instead of leaking.
        names, secrets = sensitive_values(node, entry, noise_psk=esphome_noise_psk(hass, node.mac))
        return Gathered(
            data=data,
            texts={"ha_log.txt": log if log is not None else NO_LOG_NOTE},
            names=names,
            secrets=secrets,
            versions=versions,
        )

    def stream(node: Any) -> Subscribe:
        async def subscribe(listener: Listener) -> Any:
            return await hub.terminal_manager.async_subscribe(
                entry_id=node.entry_id,
                host=node.host,
                listener=listener,
                port=node.diag_port or DEFAULT_DIAG_PORT,
                mac=node.mac,
            )

        return subscribe

    async def restart(node: Any) -> bool:
        return bool(await node.async_restart())

    return SupportSources(
        read_slices=read_slices, gather=gather, stream=stream, restart=restart, issue_url=ISSUE_TRACKER_URL
    )
