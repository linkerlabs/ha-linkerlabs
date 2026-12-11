"""What the integration knows about one adapter, as plain data for the support bundle (before redaction).

Every part is built by its own small function and wrapped by `safe_part`: a part that cannot be built becomes
`{"error": "<ExceptionType>"}` and the bundle is still produced. Nothing here writes to the board or changes any state, except
`async_read_slices`, which asks the board for its telemetry slices (a read, like the Diagnostics tab does).
"""

from __future__ import annotations

import json
import logging
import platform
import sys
from collections.abc import Callable
from importlib import metadata
from pathlib import Path
from typing import TYPE_CHECKING, Any, Final

from ..const import DOMAIN
from ..core.telemetry_pipeline import TelemetrySubpath

if TYPE_CHECKING:
    from homeassistant.config_entries import ConfigEntry
    from homeassistant.core import HomeAssistant

    from ..core.node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)

MANIFEST_PATH: Final = Path(__file__).resolve().parents[1] / "manifest.json"

# Free text the owner wrote, and names that say where the adapter is: never part of a bundle.
PERSONAL_NODE_KEYS: Final = frozenset({"name", "area", "custom_notes", "location_tag"})
PERSONAL_INVENTORY_KEYS: Final = frozenset({"custom_notes", "location_tag"})

# The board's slices, in the order the Diagnostics tab trusts them (identity first).
SLICE_ORDER: Final[tuple[TelemetrySubpath, ...]] = (
    TelemetrySubpath.STATIC,
    TelemetrySubpath.LIVE,
    TelemetrySubpath.OTA,
    TelemetrySubpath.POWER,
    TelemetrySubpath.BUS,
    TelemetrySubpath.SYSTEM,
    TelemetrySubpath.HISTORY,
)

ProgressFn = Callable[[int, int], None]


def safe_part(build: Callable[[], Any]) -> Any:
    """`build()`, or `{"error": "<ExceptionType>"}` when it raises: one broken part never costs the whole bundle."""
    try:
        return build()
    except Exception as err:  # noqa: BLE001 - see the module doc
        _LOGGER.debug("Support bundle part failed: %s", err)
        return {"error": type(err).__name__}


async def async_read_slices(
    node: OpenHVACNodeController, *, timeout: float, on_progress: ProgressFn | None = None
) -> dict[str, str]:
    """Ask the board for every slice (fresh); returns `{slice: "ok" | "empty" | "error:<Type>"}`.

    The replies update the node's telemetry state, which is dumped afterwards as `telemetry.json`.
    """
    outcome: dict[str, str] = {}
    for index, subpath in enumerate(SLICE_ORDER, start=1):
        try:
            reply = await node.async_request_advanced_telemetry(subpath=subpath, timeout=timeout, force=True)
            outcome[subpath.value] = "ok" if reply and not reply.get("_cached") else "empty"
        except Exception as err:  # noqa: BLE001 - an unreadable slice is a finding, not a failure
            outcome[subpath.value] = f"error:{type(err).__name__}"
        if on_progress is not None:
            on_progress(index, len(SLICE_ORDER))
    return outcome


# ---------------------------------------------------------------------------- the parts


def node_part(node: OpenHVACNodeController) -> dict[str, Any]:
    """The panel's view of the adapter (what `get_devices` serves), without the owner's names and notes and without
    the telemetry (its own file)."""
    data = dict(node.to_dict())
    for key in PERSONAL_NODE_KEYS | {"advanced_telemetry"}:
        data.pop(key, None)
    # Entity ids carry the owner's room names ("kitchen_openhvac_..."): keep what each entity says, not what it is called.
    entities = data.get("diagnostics")
    if isinstance(entities, dict):
        data["diagnostics"] = [
            {k: v for k, v in entity.items() if k not in ("entity_id", "name")} | {"label": entity.get("name")}
            for entity in entities.values()
            if isinstance(entity, dict)
        ]
    return data


def inventory_part(node: OpenHVACNodeController) -> dict[str, Any]:
    own_file = PERSONAL_INVENTORY_KEYS | {"restarts"}  # `restarts.json`
    return {k: v for k, v in node.inventory.to_dict().items() if k not in own_file}


def telemetry_part(node: OpenHVACNodeController) -> dict[str, Any]:
    return dict(node.effective_telemetry or node.last_telemetry_snapshot or {})


def entry_part(entry: ConfigEntry) -> dict[str, Any]:
    return {
        "entry_id": entry.entry_id,
        "version": entry.version,
        "domain": entry.domain,
        "state": str(getattr(entry, "state", "")),
        "data": dict(entry.data),
        "options": dict(entry.options),
    }


def versions_part(hass: HomeAssistant) -> dict[str, Any]:
    from homeassistant.const import (
        __version__ as ha_version,  # lazy: Home Assistant is not importable in unit tests
    )

    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    return {
        "home_assistant": ha_version,
        "integration": manifest.get("version"),
        "python": sys.version.split()[0],
        "platform": platform.platform(),
        "time_zone": str(hass.config.time_zone),
        "libraries": {name: _library_version(name) for name in ("aioesphomeapi", "aiohttp")},
    }


def repairs_part(hass: HomeAssistant, node: OpenHVACNodeController) -> list[dict[str, Any]]:
    from homeassistant.helpers import issue_registry as ir

    mac = node.clean_mac
    return [
        {
            "issue_id": issue.issue_id,
            "severity": issue.severity.value if issue.severity else None,
            "translation_key": issue.translation_key,
            "is_persistent": issue.is_persistent,
        }
        for (domain, _), issue in ir.async_get(hass).issues.items()
        if domain == DOMAIN and mac in issue.issue_id
    ]


def _library_version(name: str) -> str | None:
    try:
        return metadata.version(name)
    except metadata.PackageNotFoundError:
        return None


# ---------------------------------------------------------------------------- what must be hidden


def entity_ids(node: OpenHVACNodeController) -> list[str]:
    """The entity ids of this adapter's device (their names come from the owner's rooms)."""
    entities = node.to_dict().get("diagnostics")
    if not isinstance(entities, dict):
        return []
    return [str(e["entity_id"]) for e in entities.values() if isinstance(e, dict) and e.get("entity_id")]


def sensitive_values(
    node: OpenHVACNodeController, entry: ConfigEntry, *, noise_psk: str | None
) -> tuple[list[str], list[str]]:
    """`(names, secrets)` for the scrubber: this adapter's address and Wi-Fi names, and its tokens and passwords.

    The Wi-Fi names come from the board's own telemetry (`wifi_own_ssid`, `wifi_aps`: the networks it can see are
    the neighbours', so they go too).
    `noise_psk` is the adapter's key, read from its ESPHome entry (`core/esphome_key.py`): it is not in our own entry.
    """
    telemetry = telemetry_part(node)
    names = [str(node.host or "")]
    names.extend(entity_ids(node))  # "button.kitchen_openhvac_..." names a room, also inside log lines
    if own := telemetry.get("wifi_own_ssid"):
        names.append(str(own))
    aps = telemetry.get("wifi_aps")
    if isinstance(aps, list):
        names.extend(str(ap) for ap in aps)
    elif isinstance(aps, str):
        names.append(aps)
    secrets = [
        str(value)
        for source in (entry.data, entry.options)
        for key, value in source.items()
        if key.lower() in {"password", "github_token"} and value
    ]
    if noise_psk:
        secrets.append(noise_psk)
    # The board prints a prefix of its identity signature in its own log: hide the value wherever it appears.
    secrets.extend(str(telemetry[key]) for key in ("auth_sig", "id_block") if telemetry.get(key))
    return [n for n in names if n], secrets

