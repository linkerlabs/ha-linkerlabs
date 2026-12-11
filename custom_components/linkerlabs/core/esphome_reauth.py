"""Whether Home Assistant's ESPHome integration is asking the user about this adapter's security key.

ESPHome owns the key and the prompt (its reauth flow). This integration never answers or aborts it: it only reports that
it is pending, so the panel can say why the adapter is unreachable and send the user to ESPHome
(`docs/lost_key_handoff.md`).

There is no signal for a flow that starts or ends, so the watcher looks now and then (an in-memory lookup).
"""

from __future__ import annotations

from collections.abc import Callable
from datetime import timedelta
from typing import TYPE_CHECKING, Any, Final

from homeassistant.core import callback
from homeassistant.helpers.event import async_track_time_interval

from ..const import ESPHOME_DOMAIN
from .esphome_bridge import esphome_entry
from .node_health import HealthReasonCode

if TYPE_CHECKING:
    from homeassistant.core import HomeAssistant

SCAN_INTERVAL: Final = timedelta(seconds=5)
_SOURCE_REAUTH: Final = "reauth"
# The step the ESPHome flow shows says what happened (`esphome/config_flow.py`, Home Assistant 2026.11.0).
_STEP_REASONS: Final[dict[str, HealthReasonCode]] = {
    "reauth_encryption_removed_confirm": HealthReasonCode.KEY_REMOVED,  # the board connects without a key
    "reauth_confirm": HealthReasonCode.KEY_NEEDED,  # no key Home Assistant holds works
}


def esphome_key_problem(hass: HomeAssistant, mac: str) -> HealthReasonCode | None:
    """What ESPHome's pending reauth for this adapter is about; None while it is asking nothing."""
    entry = esphome_entry(hass, mac)
    if entry is None:
        return None
    flows = hass.config_entries.flow.async_progress_by_handler(
        ESPHOME_DOMAIN, match_context={"entry_id": entry.entry_id, "source": _SOURCE_REAUTH}
    )
    # A flow without a step is still finding out (it may repair a stored key by itself): nothing to ask yet.
    steps = [str(flow["step_id"]) for flow in flows if flow.get("step_id")]
    if not steps:
        return None
    return _STEP_REASONS.get(steps[0], HealthReasonCode.KEY_PROMPT)


def async_watch_esphome_reauth(hass: HomeAssistant, mac: str, on_change: Callable[[], None]) -> Callable[[], None]:
    """Run `on_change` whenever the pending prompt appears, changes or goes away. Returns the unsubscribe."""
    seen = esphome_key_problem(hass, mac)

    @callback
    def _look(_now: Any) -> None:
        nonlocal seen
        now = esphome_key_problem(hass, mac)
        if now != seen:
            seen = now
            on_change()

    return async_track_time_interval(hass, _look, SCAN_INTERVAL)
