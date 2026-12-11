"""`device_boot`: what the board states about itself on every API connect (event contract v2).

The board sends it FIRST on every connect (HA restart, Wi-Fi flap, a second client), so it replaces the
post-connect `static` fetch and every resync poll. This module owns:

* the pure mapping from the event to the telemetry vocabulary (`boot_to_telemetry`, with the type
  coercion ESPHome events need: every value may arrive as a string),
* the contract version gate (a board speaking another version gets a Repairs issue, no legacy support),
* the one-shot work per boot: dedupe on (`mac`, `boot_id`), and on (`kind`, `from_sha`, `commit`) because the
  firmware reports a change at-least-once (a reset before delivery repeats it under a new `boot_id`),
* applying the state by REPLACING it (never merging a stale value over an absent key).

What the change means for the user (logbook, AC verdict) lives in `node_firmware_events.py`.
"""

from __future__ import annotations

import logging
from typing import TYPE_CHECKING, Any

from ..const import CONTRACT_VERSION
from .activity import ActivitySource
from .node_history import FirmwareChangeKind
from .repairs import OpenHVACIssue, async_clear_node_issue, async_raise_node_issue
from .setup_state import parse_setup_state
from .telemetry_pipeline import BOOT_IDENTITY_KEYS, BOOT_STATE_KEYS, SAFE_RECOVERY_KEYS
from .wire import as_bool, as_int

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)

# `device_boot` key -> telemetry key where the vocabularies differ (see `ha_contract.json`: `slot` is the
# `ota` slice's `running_slot`; `kind` / `from_*` are the `history` slice's `last_change` / `changed_from_*`).
_RENAMED = {
    "slot": "running_slot",
    "kind": "last_change",
    "from_brand": "changed_from_brand",
    "from_version": "changed_from_version",
    "from_commit": "changed_from_commit",
    "from_sha": "changed_from_sha",
}
_SAME_NAME = (
    "boot_id",
    "contract_version",
    "recipe_caps",
    "brand",
    "firmware_version",
    "commit",
    "official_build",
    "build_time",
    "recipe",
    "recipe_src",
    "recipe_ovr",
    "uart_cfg",
    "baud",
    "reset_reason",
    "boot_count",
    "verbose_debug",
    "setup_state",
    "bus_status",
    "hvac_online",
    "prev_slot",
    "prev_status",
    "prev_brand",
    "prev_version",
    "prev_commit",
    "prev_sha",
    "prev_built",
    "prev_official",
    "flash_status",
    "trial_active",
    "trial_remaining_s",
    "seal_reason",
    "wifi_gate",
)
_BOOLS = frozenset(
    {"official_build", "verbose_debug", "hvac_online", "prev_official", "trial_active"}
)
_INTS = frozenset(
    {
        "contract_version",
        "recipe_caps",
        "recipe_ovr",
        "uart_cfg",
        "baud",
        "boot_count",
        "prev_built",
        "trial_remaining_s",
        "build_time",
        "id_source",
        "key_id",
    }
)

# Kinds of firmware change worth a logbook entry (`none` is "nothing changed").
_LOGGED_KINDS = frozenset(k.value for k in FirmwareChangeKind if k is not FirmwareChangeKind.NONE)


def boot_to_telemetry(data: dict[str, Any]) -> dict[str, Any]:
    """Map a `device_boot` payload to telemetry keys with proper types. Absent keys stay absent."""
    out: dict[str, Any] = {}
    for key in _SAME_NAME:
        if key in data and data[key] not in (None, ""):
            out[key] = data[key]
    for src, dst in _RENAMED.items():
        if src in data and data[src] not in (None, ""):
            out[dst] = data[src]
    for key in BOOT_IDENTITY_KEYS:
        if key in data and data[key] not in (None, ""):
            out[key] = data[key]
    for key in _BOOLS & out.keys():
        parsed = as_bool(out[key])
        if parsed is None:
            del out[key]
        else:
            out[key] = parsed
    for key in _INTS & out.keys():
        parsed = as_int(out[key])
        if parsed is None:
            del out[key]
        else:
            out[key] = parsed
    if "setup_state" in out:  # an enum of the contract: a value outside it is not state
        parsed_state = parse_setup_state(out["setup_state"])
        if parsed_state is None:
            del out["setup_state"]
        else:
            out["setup_state"] = parsed_state.value
    # Free text: never a number, never padded.
    for key in ("boot_id", "recipe", "brand", "firmware_version", "commit"):
        if key in out:
            out[key] = str(out[key]).strip()
    return out


def change_key(data: dict[str, Any]) -> tuple[str, str, str] | None:
    """(kind, from_sha, commit) of a reported change; None when nothing changed or the kind is unknown."""
    kind = str(data.get("kind") or "").strip().lower()
    if kind not in _LOGGED_KINDS:
        return None
    return (kind, str(data.get("from_sha") or ""), str(data.get("commit") or ""))


class BootHandler:
    """Applies `device_boot` to one node and keeps the per-boot dedupe state."""

    def __init__(self, node: OpenHVACNodeController) -> None:
        self.node = node
        self._boot_id: str | None = None
        self._change: tuple[str, str, str] | None = None
        self._setup_handled: str | None = None  # the boot whose setup was completed or reset (see `node_setup.py`)
        self._loaded = False
        self.received = False  # a `device_boot` arrived this session

    # ------------------------------------------------------------------ persistence

    def _load(self) -> None:
        """Read the last seen boot from the persisted inventory once (it survives an HA restart)."""
        if self._loaded:
            return
        self._loaded = True
        stored = self.node.inventory.boot or {}
        self._boot_id = stored.get("boot_id") or None
        self._setup_handled = stored.get("setup_handled") or None
        change = stored.get("change")
        self._change = tuple(change) if isinstance(change, (list, tuple)) and len(change) == 3 else None  # type: ignore[assignment]

    def _persist(self) -> None:
        node = self.node
        stored = {
            "boot_id": self._boot_id,
            "change": list(self._change) if self._change else None,
            "setup_handled": self._setup_handled,
        }
        node.inventory.boot = stored
        if node.hub:
            node.hass.async_create_task(node.hub.async_save_node_metadata(node.clean_mac, {"boot": stored}))

    @property
    def boot_id(self) -> str | None:
        """The last boot the board announced (persisted, so it is known right after an HA restart)."""
        self._load()
        return self._boot_id

    # ------------------------------------------------------------------ setup bookkeeping

    @property
    def setup_handled_boot(self) -> str | None:
        """The boot whose setup HA already completed or reset: `kind=brand_switch` stays true for the whole boot."""
        self._load()
        return self._setup_handled

    def mark_setup_handled(self, boot_id: str | None) -> None:
        self._load()
        if boot_id and boot_id != self._setup_handled:
            self._setup_handled = boot_id
            self._persist()

    # ------------------------------------------------------------------ contract gate

    def check_contract(self, value: Any) -> bool:
        """True when the board speaks the contract this integration implements; else a Repairs issue is raised."""
        node = self.node
        version = as_int(value)
        if version == CONTRACT_VERSION:
            async_clear_node_issue(node.hass, node, OpenHVACIssue.CONTRACT_VERSION)
            return True
        async_raise_node_issue(
            node.hass,
            node,
            OpenHVACIssue.CONTRACT_VERSION,
            placeholders={
                "device_name": node.display_name,
                "board_version": "unknown" if version is None else str(version),
                "supported_version": str(CONTRACT_VERSION),
            },
        )
        node.activity.record(ActivitySource.FIRMWARE, "contract_mismatch", version=str(version))
        return False

    # ------------------------------------------------------------------ the event

    def on_device_boot(self, data: dict[str, Any]) -> None:
        """Handle one `device_boot`: gate the contract, replace the state, do the one-shot work once."""
        node = self.node
        self._load()
        if not self.check_contract(data.get("contract_version")):
            return  # no legacy support: the board's other keys are not interpreted

        state = boot_to_telemetry(data)
        boot_id = state.get("boot_id")
        new_boot = bool(boot_id) and boot_id != self._boot_id
        self.received = True
        first_boot = self._boot_id is None

        self._apply(state, new_boot=new_boot)
        node.telemetry.baseline_read = True

        if new_boot:
            # A new boot has not committed yet: `recipe_changed brand_switch` (delivered after this event) flips it at the commit.
            node.telemetry.apply_pushed({"recipe_cleared": False})
            node.actions.reset_if_orphaned()  # the board came back: a `rebooting` state nobody is waiting for is over
            # Whatever the previous boot announced is over: a rescue by OTA reboots before `safe_recovery_cleared`.
            async_clear_node_issue(node.hass, node, OpenHVACIssue.SAFE_RECOVERY)
            async_clear_node_issue(node.hass, node, OpenHVACIssue.HVAC_DISABLED)
            self._boot_id = boot_id
            key = change_key(data)
            fresh_change = key is not None and key != self._change
            if key is not None:
                self._change = key
            restart = node.restarts.new_boot(state, change=key[0] if key and fresh_change else None, first=first_boot)
            self._persist()
            if restart and restart["unexpected"]:
                node.firmware_events.on_unexpected_restart(restart)
            if fresh_change:
                node.firmware_events.on_boot_change(data)
        else:
            node.restarts.start(state)
        node.setup.evaluate()
        node.publish_state()

    def _apply(self, state: dict[str, Any], *, new_boot: bool) -> None:
        """REPLACE what the event covers. Identity keys (WP-ID-1c) overwrite when present, never wipe."""
        node = self.node
        telemetry = node.telemetry
        telemetry.apply_pushed(state, replace=BOOT_STATE_KEYS + (SAFE_RECOVERY_KEYS if new_boot else ()))

        node.ota.trial.replace_from_boot(state)
        slot = state.get("running_slot")
        version = state.get("firmware_version")
        # Identity from the event only: the other keys are boot state, not identity (and a `rolled_back`
        # flash status must not raise a rollback alert here; the latched `ota_rollback` event owns that).
        node.identity.sync_from_telemetry(
            {
                k: state[k]
                for k in (
                    "brand",
                    "firmware_version",
                    "running_slot",
                    "board_name",
                    "board_rev",
                )
                if k in state
            }
        )
        node.ota.adopt_trial(
            active=node.ota.trial.trial_active,
            extended=node.ota.trial.extended,
            slot=slot,
            version=version,
            brand=state.get("brand"),
        )
        if node.ota.trial.extended:
            node.trial_poller.ensure_running()
