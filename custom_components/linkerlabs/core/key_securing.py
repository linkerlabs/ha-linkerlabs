"""The short "securing" phase of an adapter: ESPHome just stored a new key and the adapter is reconnecting with it.

ESPHome sends the key by itself and we cannot watch that happen (the board does not report its key state either). What we
can see is its entry holding a new key, and the adapter going away and coming back. The phase ends when the adapter is
online again, and always after `TIMEOUT_SEC`, so the panel can never hang on it.
"""

from __future__ import annotations

import time
from collections.abc import Callable
from datetime import timedelta
from typing import TYPE_CHECKING, Any, Final

from homeassistant.core import callback
from homeassistant.helpers.event import async_track_time_interval

if TYPE_CHECKING:
    from homeassistant.core import HomeAssistant

TICK: Final = timedelta(seconds=1)
SETTLE_SEC: Final = 10.0  # still online after this long: the reconnect happened between two looks
TIMEOUT_SEC: Final = 60.0  # whatever the adapter is then (offline, key problem) is what gets shown


class KeySecuring:
    """One adapter's securing phase. `publish` sends the adapter to the panel when the phase starts or ends."""

    def __init__(
        self,
        hass: HomeAssistant,
        is_online: Callable[[], bool],
        publish: Callable[[], None],
        clock: Callable[[], float] = time.monotonic,
    ) -> None:
        self._hass = hass
        self._is_online = is_online
        self._publish = publish
        self._clock = clock
        self._since: float | None = None
        self._was_offline = False
        self._unsub: Callable[[], None] | None = None

    @property
    def active(self) -> bool:
        return self._since is not None

    @callback
    def key_changed(self, has_key: bool) -> None:
        """The ESPHome entry holds another key (start over), or none any more (nothing is being secured)."""
        if has_key:
            self._since = self._clock()
            self._was_offline = not self._is_online()
            if self._unsub is None:
                self._unsub = async_track_time_interval(self._hass, self.look, TICK)
        else:
            self.stop()
        self._publish()

    @callback
    def look(self, _now: Any = None) -> None:
        if self._since is None:
            return
        elapsed = self._clock() - self._since
        online = self._is_online()
        self._was_offline = self._was_offline or not online
        if elapsed >= TIMEOUT_SEC or (online and (self._was_offline or elapsed >= SETTLE_SEC)):
            self.stop()
            self._publish()

    @callback
    def stop(self) -> None:
        self._since = None
        if self._unsub is not None:
            self._unsub()
            self._unsub = None
