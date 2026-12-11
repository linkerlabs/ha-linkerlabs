"""On-demand diagnostic streaming terminal for LinkerLabs OpenHVAC controllers.

Connects to TCP port 8888 (DiagStream) on-demand to monitor live HVAC bus packets
and silicon health diagnostics. Enforces single-client connection limits,
manages keep-alive watchdogs, and immediately closes TCP connections upon unmount.

A keyed adapter encrypts the stream with its ESPHome API key (`diag_link.py`). The key is read fresh for every connect and
only its fingerprint is remembered, to notice that the ESPHome entry now holds another one.
"""

from __future__ import annotations

import asyncio
import logging
from collections import deque
from collections.abc import Callable
from datetime import UTC, datetime
from enum import StrEnum
from typing import Any, Final

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er

from ..const import (
    DEFAULT_DIAG_PORT,
    DIAG_BUFFER_MAX_LINES,
    DIAG_CONNECT_TIMEOUT_SEC,
    DIAG_HEARTBEAT_INTERVAL_SEC,
    DOMAIN,
)
from ..core.esphome_bridge import esphome_noise_psk
from ..core.esphome_key import key_fingerprint
from ..core.helpers import async_get_parent_device
from ..core.mac import clean_mac
from .diag_link import DiagLink, DiagLinkError, open_diag_link

_LOGGER = logging.getLogger(__name__)

# A line without an end is cut here, so a garbled stream cannot grow the buffer without limit.
MAX_LINE_BYTES: Final = 8192
# After a key change the board drops its sessions and needs a moment before it serves the new state.
RECONNECT_DELAYS_SEC: Final = (0.5, 2.0, 5.0)


def classify_diagnostic_line(text: str) -> str:
    """Classify log line level for syntax highlighting."""
    upper = text.upper()
    if "[RX]" in text or upper.startswith("RX:") or "RECV" in upper or "RX " in upper:
        return "rx"
    if "[TX]" in text or upper.startswith("TX:") or "SEND" in upper or "TX " in upper:
        return "tx"
    if "[E]" in text or "ERROR" in upper or "FAIL" in upper or "PANIC" in upper:
        return "error"
    if "[W]" in text or "WARN" in upper:
        return "warn"
    if "HEAP" in upper or "RESET REASON" in upper or "CALIBRATION" in upper or "BOOT" in upper:
        return "system"
    return "info"


class TerminalState(StrEnum):
    """Discrete connection states of the DiagStream terminal session."""

    DISCONNECTED = "disconnected"
    CONNECTING = "connecting"
    CONNECTED = "connected"
    RECONNECTING = "reconnecting"
    ERROR = "error"


class OpenHVACTerminalSession:
    """Represents an active or standby on-demand diagnostic TCP session to an ESP32 node."""

    def __init__(
        self,
        hass: HomeAssistant,
        entry_id: str,
        host: str,
        port: int = DEFAULT_DIAG_PORT,
        mac: str | None = None,
    ) -> None:
        """Initialize diagnostic terminal session."""
        self.hass = hass
        self.entry_id = entry_id
        self.host = host
        self.port = port
        self.mac = mac
        self._link: DiagLink | None = None
        # Of the key the running (or last attempted) connection used; None: no key
        self._key_fingerprint: bytes | None = None
        self._reconnect_task: asyncio.Task[None] | None = None
        self._retired = False  # the manager dropped this session: it must not open again
        self._verbose_requested = False
        self._read_task: asyncio.Task[None] | None = None
        self._heartbeat_task: asyncio.Task[None] | None = None
        self._subscribers: set[Callable[[dict[str, Any]], None]] = set()
        self._buffer: deque[dict[str, str]] = deque(maxlen=DIAG_BUFFER_MAX_LINES)
        self._state: TerminalState = TerminalState.DISCONNECTED
        self._is_connected: bool = False
        self._connect_lock = asyncio.Lock()

    @property
    def state(self) -> TerminalState:
        """Return the discrete connection state."""
        return self._state

    @property
    def is_connected(self) -> bool:
        """Return True if the TCP connection is established and active."""
        return self._state == TerminalState.CONNECTED

    @property
    def subscriber_count(self) -> int:
        """Return the number of active subscribers watching this terminal."""
        return len(self._subscribers)

    def get_history(self) -> list[dict[str, str]]:
        """Return a snapshot of the buffered lines."""
        return list(self._buffer)

    def _format_line(self, raw_text: str) -> dict[str, str]:
        """Format raw stream line with UTC timestamp and semantic level."""
        now_str = datetime.now(UTC).strftime("%H:%M:%S.%f")[:-3]
        level = classify_diagnostic_line(raw_text)
        return {
            "timestamp": now_str,
            "text": raw_text,
            "level": level,
        }

    def _broadcast_event(self, event_data: dict[str, Any]) -> None:
        """Broadcast an event to all registered UI subscribers."""
        for listener in list(self._subscribers):
            try:
                listener(event_data)
            except Exception as err:
                _LOGGER.debug(
                    "Error notifying terminal subscriber for %s: %s",
                    self.entry_id,
                    err,
                )

    def _notify_state(self, state: TerminalState | str, detail: str | None = None, code: str | None = None) -> None:
        """Broadcast connection state change event."""
        if isinstance(state, TerminalState):
            self._state = state
        else:
            try:
                self._state = TerminalState(state)
            except ValueError:
                self._state = TerminalState.ERROR

        self._is_connected = (self._state == TerminalState.CONNECTED)
        payload: dict[str, Any] = {"type": "state", "state": self._state.value}
        if detail:
            payload["detail"] = detail
        if code:
            payload["code"] = code
        self._broadcast_event(payload)

    def _read_key(self) -> str | None:
        """The adapter's ESPHome key, read now (it appears, disappears and changes while Home Assistant runs)."""
        return esphome_noise_psk(self.hass, self.mac) if self.mac else None

    async def async_connect(self) -> None:
        """Open the TCP session to port 8888 and launch ingestion tasks; raises `DiagLinkError`."""
        async with self._connect_lock:
            if self.is_connected or self._retired:
                return

            _LOGGER.info(
                "Establishing on-demand diagnostic TCP session to %s:%s for node %s",
                self.host,
                self.port,
                self.entry_id,
            )
            self._notify_state(TerminalState.CONNECTING)

            try:
                noise_psk = self._read_key()
                self._key_fingerprint = key_fingerprint(noise_psk)
                link = await open_diag_link(
                    self.host, self.port, noise_psk=noise_psk, connect_timeout=DIAG_CONNECT_TIMEOUT_SEC
                )
            except Exception as err:
                code = err.code.value if isinstance(err, DiagLinkError) else None
                _LOGGER.warning(
                    "Failed to open diagnostic connection to %s:%s: %s",
                    self.host,
                    self.port,
                    err,
                )
                self._set_verbose_debug(False)
                self._notify_state(TerminalState.ERROR, str(err), code)
                raise

            if self._retired:
                await link.close()
                return

            self._link = link
            self._state = TerminalState.CONNECTED
            self._is_connected = True
            self._read_task = self.hass.async_create_task(self._async_read_loop(link))
            self._heartbeat_task = self.hass.async_create_task(
                self._async_heartbeat_loop(link)
            )
            self._notify_state(TerminalState.CONNECTED)
            self._set_verbose_debug(True)
            _LOGGER.info(
                "Diagnostic session connected to %s:%s for %s (%s)",
                self.host,
                self.port,
                self.entry_id,
                "encrypted" if link.encrypted else "unencrypted",
            )

    def _add_line(self, raw_line: bytes) -> None:
        line_str = raw_line.decode("utf-8", errors="replace").rstrip("\r\n")
        if not line_str:
            return
        line_data = self._format_line(line_str)
        self._buffer.append(line_data)
        self._broadcast_event({"type": "line", "line": line_data})

    async def _async_read_loop(self, link: DiagLink) -> None:
        """Join the stream's pieces and split them into lines (a piece may hold part of a line, or many)."""
        pending = bytearray()
        try:
            while self._is_connected:
                chunk = await link.read()
                if not chunk:
                    _LOGGER.info(
                        "Diagnostic TCP socket closed by remote host %s:%s",
                        self.host,
                        self.port,
                    )
                    break
                pending.extend(chunk)
                *lines, rest = pending.split(b"\n")
                for line in lines:
                    self._add_line(bytes(line))
                pending = bytearray(rest)
                if len(pending) > MAX_LINE_BYTES:
                    self._add_line(bytes(pending))
                    pending.clear()
            if pending:
                self._add_line(bytes(pending))
        except asyncio.CancelledError:
            pass
        except Exception as err:
            _LOGGER.debug(
                "Diagnostic read loop terminated on %s: %s",
                self.host,
                err,
            )
        finally:
            if self._is_connected and self._link is link:
                self.hass.async_create_task(self._async_dropped(link))

    async def _async_heartbeat_loop(self, link: DiagLink) -> None:
        """Send periodic keep-alive byte to prevent ESP32 10-second watchdog timeout."""
        try:
            while self._is_connected:
                await asyncio.sleep(DIAG_HEARTBEAT_INTERVAL_SEC)
                if self._is_connected:
                    await link.send(b"\n")
        except asyncio.CancelledError:
            pass
        except Exception as err:
            _LOGGER.debug(
                "Diagnostic heartbeat loop terminated on %s: %s",
                self.host,
                err,
            )

    async def async_send(self, data: str) -> None:
        """Send command or test bytes to the diagnostic console."""
        if not self._is_connected or self._link is None:
            raise ConnectionError(
                f"Diagnostic terminal is not connected to {self.entry_id}"
            )

        await self._link.send(data.strip().encode("utf-8") + b"\n")

    async def _async_close_link(self) -> None:
        """Stop the loops and close the socket, without telling anyone."""
        self._is_connected = False

        if self._heartbeat_task and not self._heartbeat_task.done():
            self._heartbeat_task.cancel()
        self._heartbeat_task = None

        if self._read_task and not self._read_task.done():
            self._read_task.cancel()
        self._read_task = None

        link, self._link = self._link, None
        if link is not None:
            await link.close()

    async def async_disconnect(self) -> None:
        """Immediately shut down read/heartbeat loops and cleanly close TCP connection."""
        await self._async_close_link()
        self._notify_state(TerminalState.DISCONNECTED)
        self._set_verbose_debug(False)
        _LOGGER.info(
            "Diagnostic session cleanly disconnected from %s for %s",
            self.host,
            self.entry_id,
        )

    async def _async_dropped(self, link: DiagLink) -> None:
        """The board closed `link`; a session opened since then is left alone."""
        if self._link is link:
            await self.async_disconnect()

    async def async_retire(self) -> None:
        """Close for good: the last subscriber left, or the integration is unloading."""
        self._retired = True
        if self._reconnect_task and not self._reconnect_task.done():
            self._reconnect_task.cancel()
        self._reconnect_task = None
        await self.async_disconnect()

    @callback
    def key_changed(self) -> None:
        """The ESPHome entry holds another key: open the session again with what it holds now.

        Only a change of key does this. A session the board closes for another reason stays closed, so we never fight
        another client for the port.
        """
        if self._retired or not self._subscribers:
            return
        if self.is_connected and key_fingerprint(self._read_key()) == self._key_fingerprint:
            return
        if self._reconnect_task and not self._reconnect_task.done():
            self._reconnect_task.cancel()
        self._reconnect_task = self.hass.async_create_task(self._async_reconnect())

    async def _async_reconnect(self) -> None:
        async with self._connect_lock:  # a connect that is still running used the earlier key: close its session too
            await self._async_close_link()
        for delay in RECONNECT_DELAYS_SEC:
            self._notify_state(TerminalState.RECONNECTING)
            await asyncio.sleep(delay)
            if self._retired or not self._subscribers:
                return
            try:
                await self.async_connect()
                return
            except Exception as err:  # noqa: BLE001 - already reported to the subscribers by async_connect
                _LOGGER.debug("Reconnect to %s after a key change failed: %s", self.entry_id, err)

    def _set_verbose_debug(self, enable: bool) -> None:
        """Ask for verbose debug while a session is open; switch it off only if this session asked for it."""
        if not enable and not self._verbose_requested:
            return
        self._verbose_requested = enable
        self.hass.async_create_task(self._async_set_verbose_debug(enable))

    async def _async_set_verbose_debug(self, enable: bool) -> None:
        """Inform the board via Home Assistant to enable/disable verbose HVAC library debug."""
        try:
            parent = None
            if self.mac:
                parent = async_get_parent_device(self.hass, self.mac)
            if not parent:
                hub = self.hass.data.get(DOMAIN)
                node = hub.get_node(self.entry_id) if hub else None
                if node and node.mac:
                    parent = async_get_parent_device(self.hass, node.mac)

            if parent:
                ent_reg = er.async_get(self.hass)
                entries = er.async_entries_for_device(ent_reg, parent.id)
                switch_entry = next(
                    (
                        e for e in entries
                        if e.domain == "switch"
                        and ("verbose" in e.entity_id or "verbose" in (e.original_name or "").lower())
                    ),
                    None,
                )
                if switch_entry:
                    service = "turn_on" if enable else "turn_off"
                    await self.hass.services.async_call(
                        "switch",
                        service,
                        {"entity_id": switch_entry.entity_id},
                        blocking=False,
                    )
        except Exception as err:
            _LOGGER.debug("Could not toggle verbose debug switch for %s: %s", self.entry_id, err)

    def add_listener(
        self, listener: Callable[[dict[str, Any]], None]
    ) -> None:
        """Register a subscriber listener."""
        self._subscribers.add(listener)

    def remove_listener(
        self, listener: Callable[[dict[str, Any]], None]
    ) -> None:
        """Unregister a subscriber listener."""
        self._subscribers.discard(listener)


class OpenHVACTerminalManager:
    """Manages on-demand diagnostic terminal sessions across all fleet nodes."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize the manager."""
        self.hass = hass
        self._sessions: dict[str, OpenHVACTerminalSession] = {}
        self._lock = asyncio.Lock()

    def get_session(self, entry_id: str) -> OpenHVACTerminalSession | None:
        """Retrieve existing session for node if active."""
        return self._sessions.get(entry_id)

    async def async_subscribe(
        self,
        entry_id: str,
        host: str,
        listener: Callable[[dict[str, Any]], None],
        port: int = DEFAULT_DIAG_PORT,
        mac: str | None = None,
    ) -> tuple[Callable[[], None], list[dict[str, str]]]:
        """Subscribe to a node's diagnostic stream on demand.

        If this is the first subscriber or if the host IP has changed,
        the TCP connection is cleanly opened or reconnected.
        Returns (unsubscribe_callback, initial_history_buffer).
        """
        async with self._lock:
            session = self._sessions.get(entry_id)
            if session is None:
                session = OpenHVACTerminalSession(
                    self.hass, entry_id=entry_id, host=host, port=port, mac=mac
                )
                self._sessions[entry_id] = session
            elif session.host != host or session.port != port:
                _LOGGER.info(
                    "Node %s diagnostic target updated from %s:%s to %s:%s; reconnecting session",
                    entry_id,
                    session.host,
                    session.port,
                    host,
                    port,
                )
                await session.async_disconnect()
                session.host = host
                session.port = port
                if mac:
                    session.mac = mac

            session.add_listener(listener)

            if not session.is_connected:
                try:
                    await session.async_connect()
                except Exception:
                    # A subscription that failed must leave nothing behind, or the socket would never close again
                    session.remove_listener(listener)
                    if session.subscriber_count == 0:
                        self._sessions.pop(entry_id, None)
                        await session.async_retire()
                    raise

            history = session.get_history()

        @callback
        def _unsubscribe() -> None:
            """Unsubscribe client and auto-teardown TCP socket if 0 subscribers remain."""
            self.hass.async_create_task(
                self._async_handle_unsubscribe(entry_id, listener)
            )

        return _unsubscribe, history

    async def _async_handle_unsubscribe(
        self,
        entry_id: str,
        listener: Callable[[dict[str, Any]], None],
    ) -> None:
        """Remove listener and teardown session if no subscribers remain."""
        async with self._lock:
            session = self._sessions.get(entry_id)
            if not session:
                return

            session.remove_listener(listener)
            if session.subscriber_count == 0:
                _LOGGER.info(
                    "All subscribers detached from %s; terminating TCP socket on-demand",
                    entry_id,
                )
                self._sessions.pop(entry_id, None)
                await session.async_retire()

    @callback
    def async_key_changed(self, mac: str) -> None:
        """The ESPHome key of the adapter with this MAC changed."""
        wanted = clean_mac(mac)
        for session in list(self._sessions.values()):
            if session.mac and clean_mac(session.mac) == wanted:
                session.key_changed()

    async def async_send(self, entry_id: str, data: str) -> None:
        """Send command data to a connected node terminal session."""
        session = self._sessions.get(entry_id)
        if not session or not session.is_connected:
            raise ConnectionError(
                f"No active diagnostic terminal session for node {entry_id}"
            )
        await session.async_send(data)

    async def async_teardown_all(self) -> None:
        """Cleanly disconnect all active terminal sockets during integration unload."""
        async with self._lock:
            for entry_id, session in list(self._sessions.items()):
                try:
                    await session.async_retire()
                except Exception as err:
                    _LOGGER.debug(
                        "Error during terminal teardown for %s: %s", entry_id, err
                    )
            self._sessions.clear()
