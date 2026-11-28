"""Does the AC answer on the firmware that is running now? ("ok" | "none" | not yet known).

One verdict for every way a new firmware can start running: an install driven by HA, a revert, a
rollback, a brand switch made elsewhere. The board decides (its reported bus link); this class only
waits for that link to settle and records the result, so the panel never shows a verdict that belongs
to an earlier firmware. A silent bus is a result, not a failure: nothing is reverted automatically.
"""

from __future__ import annotations

import asyncio
from collections.abc import Callable
from typing import TYPE_CHECKING, Literal

from ..const import AC_RESPONSE_TIMEOUT_SEC
from .node_health import BusLink, resolve_bus_link
from .telemetry_pipeline import TelemetrySubpath

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

AcResponse = Literal["ok", "none"]

# A positively reported dead bus is given this long to come alive before the verdict is "none".
SILENT_GRACE_SEC = 10


class AcVerdict:
    """Verdict of the last firmware start, reset whenever a new one begins."""

    def __init__(self, node: OpenHVACNodeController) -> None:
        self.node = node
        self.response: AcResponse | None = None

    def pending(self) -> None:
        """A new start is being checked: the old verdict no longer applies."""
        self.response = None

    def reset(self) -> None:
        """Forget the verdict and the bus link it was based on, so neither can satisfy a new start."""
        self.pending()
        self.node.telemetry.reset_bus_link()

    async def async_confirm(
        self,
        on_wait: Callable[[int, int], None] | None = None,
        *,
        refresh: bool = False,
    ) -> bool:
        """Wait for the bus link to settle and record the verdict.

        `refresh` first reads the `bus` slice, for a board that restarted before this was called
        (the link held in memory belongs to the previous boot). `on_wait(seconds_left, total)` lets
        the caller show progress in its own state machine.
        """
        node = self.node
        if refresh:
            self.pending()
            await node.telemetry.async_request_advanced_telemetry(subpath=TelemetrySubpath.BUS, force=True)
        node.telemetry.trigger_wake()

        total = int(AC_RESPONSE_TIMEOUT_SEC)
        ok = False
        for elapsed in range(total):
            link = resolve_bus_link(node.effective_telemetry)
            if link == BusLink.OK:
                ok = True
                break
            if link == BusLink.SILENT and elapsed >= SILENT_GRACE_SEC:
                break  # the board has said the bus is dead for a while: stop waiting
            if on_wait:
                on_wait(total - elapsed, total)
            await asyncio.sleep(1.0)
        else:
            ok = resolve_bus_link(node.effective_telemetry) == BusLink.OK

        self.response = "ok" if ok else "none"
        return ok
