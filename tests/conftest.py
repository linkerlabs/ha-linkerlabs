"""Shared test fixtures and mock ESPHome OTA server for ha-linkerlabs."""

from __future__ import annotations

import asyncio
import sys
from collections.abc import AsyncGenerator
from pathlib import Path
from typing import Any
from unittest.mock import MagicMock

import pytest
from aiohttp import web

_REPO_ROOT = Path(__file__).parents[1]
if str(_REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(_REPO_ROOT))

# Register homeassistant test stubs if not installed in the host test environment
if "homeassistant" not in sys.modules:
    ha_mock = MagicMock()
    sys.modules["homeassistant"] = ha_mock
    sys.modules["homeassistant.components"] = ha_mock.components
    sys.modules["homeassistant.components.http"] = ha_mock.components.http
    sys.modules["homeassistant.components.update"] = ha_mock.components.update
    sys.modules["homeassistant.components.button"] = ha_mock.components.button
    sys.modules["homeassistant.components.diagnostics"] = ha_mock.components.diagnostics
    sys.modules["homeassistant.components.select"] = ha_mock.components.select
    sys.modules["homeassistant.components.sensor"] = ha_mock.components.sensor
    sys.modules["homeassistant.components.websocket_api"] = ha_mock.components.websocket_api
    ha_mock.components.websocket_api.websocket_command = lambda schema: lambda func: func
    ha_mock.components.websocket_api.async_response = lambda func: func
    ha_mock.components.websocket_api.require_admin = lambda func: func
    ha_mock.core.callback = lambda func: func
    ha_mock.config_entries.SOURCE_INTEGRATION_DISCOVERY = "integration_discovery"
    ha_mock.config_entries.SOURCE_USER = "user"
    ha_mock.config_entries.SOURCE_ZEROCONF = "zeroconf"
    ha_mock.config_entries.SOURCE_DHCP = "dhcp"
    ha_mock.config_entries.SOURCE_IGNORE = "ignore"
    sys.modules["homeassistant.config_entries"] = ha_mock.config_entries
    sys.modules["homeassistant.data_entry_flow"] = ha_mock.data_entry_flow
    sys.modules["homeassistant.const"] = ha_mock.const
    sys.modules["homeassistant.core"] = ha_mock.core
    sys.modules["homeassistant.exceptions"] = ha_mock.exceptions
    sys.modules["homeassistant.helpers"] = ha_mock.helpers
    sys.modules["homeassistant.helpers.service_info"] = ha_mock.helpers.service_info
    sys.modules["homeassistant.helpers.service_info.dhcp"] = ha_mock.helpers.service_info.dhcp
    sys.modules["homeassistant.helpers.service_info.zeroconf"] = ha_mock.helpers.service_info.zeroconf
    sys.modules["homeassistant.helpers.aiohttp_client"] = ha_mock.helpers.aiohttp_client
    sys.modules["homeassistant.helpers.area_registry"] = ha_mock.helpers.area_registry
    sys.modules["homeassistant.helpers.config_validation"] = ha_mock.helpers.config_validation
    ha_mock.helpers.device_registry.async_get = MagicMock()
    ha_mock.helpers.entity_registry.async_get = MagicMock()
    ha_mock.helpers.area_registry.async_get = MagicMock()
    sys.modules["homeassistant.helpers.device_registry"] = ha_mock.helpers.device_registry
    sys.modules["homeassistant.helpers.dispatcher"] = ha_mock.helpers.dispatcher
    sys.modules["homeassistant.helpers.entity_platform"] = ha_mock.helpers.entity_platform
    sys.modules["homeassistant.helpers.entity_registry"] = ha_mock.helpers.entity_registry
    sys.modules["homeassistant.helpers.event"] = ha_mock.helpers.event
    sys.modules["homeassistant.helpers.issue_registry"] = ha_mock.helpers.issue_registry
    ha_mock.helpers.event.async_track_state_change_event = lambda hass, entity_ids, action: lambda: None
    sys.modules["homeassistant.helpers.storage"] = ha_mock.helpers.storage
    sys.modules["homeassistant.helpers.update_coordinator"] = ha_mock.helpers.update_coordinator
    sys.modules["homeassistant.util"] = ha_mock.util
    sys.modules["homeassistant.util.dt"] = ha_mock.util.dt

    class MockStore:
        def __init__(self, hass: Any, version: int, key: str) -> None:
            self.data: Any = None

        async def async_load(self) -> Any:
            return self.data

        async def async_save(self, data: Any) -> None:
            self.data = data

        def async_delay_save(self, data_func: Any, delay: float = 0) -> None:
            self.data = data_func()

        def __class_getitem__(cls, item: Any) -> Any:
            return cls

    ha_mock.helpers.storage.Store = MockStore

    class MockConfigFlow:
        def __init_subclass__(cls, domain: str = "", **kwargs: Any) -> None:
            super().__init_subclass__(**kwargs)
            cls.DOMAIN = domain

        def __init__(self) -> None:
            self.context: dict[str, Any] = {}
            self.hass: Any = None

        async def async_set_unique_id(self, unique_id: str, raise_on_progress: bool = True) -> Any:
            pass

        def _abort_if_unique_id_configured(self, updates: dict[str, Any] | None = None, reload_on_update: bool = True) -> None:
            pass

        def _async_current_entries(self, include_ignore: bool | None = None) -> list[Any]:
            return list(self.hass.config_entries.async_entries(self.DOMAIN))

        def async_show_form(self, **kwargs: Any) -> dict[str, Any]:
            return {"type": "form", **kwargs}

        def async_show_menu(self, **kwargs: Any) -> dict[str, Any]:
            return {"type": "menu", **kwargs}

        def async_abort(self, reason: str = "") -> dict[str, Any]:
            return {"type": "abort", "reason": reason}

        def async_create_entry(self, title: str, data: dict[str, Any]) -> dict[str, Any]:
            return {"type": "create_entry", "title": title, "data": data}

    ha_mock.config_entries.ConfigFlow = MockConfigFlow

    class MockOptionsFlow:
        def __init__(self, config_entry: Any = None) -> None:
            self.config_entry = config_entry
            self.hass: Any = None

        def async_show_form(self, **kwargs: Any) -> dict[str, Any]:
            return {"type": "form", **kwargs}

        def async_create_entry(self, title: str = "", data: dict[str, Any] | None = None) -> dict[str, Any]:
            return {"type": "create_entry", "title": title, "data": data or {}}

        def async_abort(self, reason: str = "") -> dict[str, Any]:
            return {"type": "abort", "reason": reason}

    class MockOptionsFlowWithReload(MockOptionsFlow):
        pass

    ha_mock.config_entries.OptionsFlow = MockOptionsFlow
    ha_mock.config_entries.OptionsFlowWithReload = MockOptionsFlowWithReload

    from dataclasses import dataclass

    @dataclass
    class MockDhcpServiceInfo:
        ip: str = ""
        hostname: str = ""
        macaddress: str = ""

    ha_mock.helpers.service_info.dhcp.DhcpServiceInfo = MockDhcpServiceInfo

    @dataclass(frozen=True, kw_only=True)
    class MockSelectEntityDescription:
        key: str = ""
        name: str = ""
        entity_category: Any = None

    class MockSelectEntity:
        pass

    ha_mock.components.select.SelectEntityDescription = MockSelectEntityDescription
    ha_mock.components.select.SelectEntity = MockSelectEntity

    class MockDataUpdateCoordinator:
        def __init__(self, hass: Any, logger: Any, name: str = "", update_interval: Any = None) -> None:
            self.hass = hass
            self.logger = logger
            self.name = name
            self.update_interval = update_interval
            self.data: Any = {}
            self._listeners: list[Any] = []

        def async_add_listener(self, update_callback: Any) -> Any:
            self._listeners.append(update_callback)
            return lambda: self._listeners.remove(update_callback) if update_callback in self._listeners else None

        def async_update_listeners(self) -> None:
            for listener in list(self._listeners):
                listener()

        def __class_getitem__(cls, item: Any) -> Any:
            return cls

    ha_mock.helpers.update_coordinator.DataUpdateCoordinator = MockDataUpdateCoordinator

    class MockUpdateFailed(Exception):
        """Mock UpdateFailed exception."""
        pass

    ha_mock.helpers.update_coordinator.UpdateFailed = MockUpdateFailed

    class MockCoordinatorEntity:
        def __init__(self, coordinator: Any) -> None:
            self.coordinator = coordinator

        @property
        def available(self) -> bool:
            return getattr(self.coordinator, "last_update_success", True) and (
                getattr(self.coordinator, "data", None) is not None
            )

        async def async_added_to_hass(self) -> None:
            pass

        def __class_getitem__(cls, item: Any) -> Any:
            return cls

    ha_mock.helpers.update_coordinator.CoordinatorEntity = MockCoordinatorEntity
    ha_mock.const.CONF_HOST = "host"
    ha_mock.const.EVENT_HOMEASSISTANT_STARTED = "homeassistant_started"
    ha_mock.const.STATE_UNAVAILABLE = "unavailable"
    ha_mock.const.STATE_UNKNOWN = "unknown"
    ha_mock.helpers.device_registry.EVENT_DEVICE_REGISTRY_UPDATED = "device_registry_updated"
    ha_mock.helpers.device_registry.CONNECTION_NETWORK_MAC = "mac"
    ha_mock.helpers.device_registry.async_get = MagicMock(return_value=MagicMock())

# Real ESPHome OTA Protocol Constants
MAGIC_BYTES = bytes([0x6C, 0x26, 0xF7, 0x5C, 0x45])
OTA_VERSION_2_0 = 2

OTA_RESPONSE_OK = 0x00
OTA_RESPONSE_HEADER_OK = 0x40
OTA_RESPONSE_AUTH_OK = 0x41
OTA_RESPONSE_UPDATE_PREPARE_OK = 0x42
OTA_RESPONSE_BIN_MD5_OK = 0x43
OTA_RESPONSE_RECEIVE_OK = 0x44
OTA_RESPONSE_UPDATE_END_OK = 0x45
OTA_RESPONSE_CHUNK_OK = 0x47
OTA_RESPONSE_FEATURE_FLAGS = 0x48


class MockESPHomeOTAServer:
    """Mock TCP server accurately simulating ESPHome OTA Protocol v2 on port 3232."""

    def __init__(self) -> None:
        """Initialize mock server."""
        self.server: asyncio.Server | None = None
        self.port: int = 0
        self.received_bytes = bytearray()
        self.received_md5: str | None = None
        self.received_size: int = 0
        self.reject_prepare: bool = False
        self.reject_md5: bool = False
        self.send_extended_flags: bool = False
        # What the board answers where AUTH_OK is expected: 0x82 or a password request, as a board with a password does.
        self.auth_response: int = OTA_RESPONSE_AUTH_OK
        # Mid-stream faults, counted in 8 KiB chunks: stop acking, hang up, or answer with an error byte.
        self.stall_after_chunks: int | None = None
        self.drop_after_chunks: int | None = None
        self.error_after_chunks: tuple[int, int] | None = None

    async def start(self) -> None:
        """Start listening on an ephemeral loopback port."""
        self.server = await asyncio.start_server(
            self._handle_client, "127.0.0.1", 0
        )
        self.port = self.server.sockets[0].getsockname()[1]

    async def stop(self) -> None:
        """Stop server and close all sockets."""
        if self.server:
            self.server.close()
            await self.server.wait_closed()

    async def _handle_client(
        self, reader: asyncio.StreamReader, writer: asyncio.StreamWriter
    ) -> None:
        """Handle incoming OTA update connection."""
        try:
            # 1. Read magic bytes (5 bytes)
            magic = await reader.readexactly(len(MAGIC_BYTES))
            if magic != MAGIC_BYTES:
                writer.close()
                return

            # 2. Respond OK + OTA v2 (2 bytes)
            writer.write(bytes([OTA_RESPONSE_OK, OTA_VERSION_2_0]))
            await writer.drain()

            # 3. Read client features (1 byte)
            await reader.readexactly(1)

            # 4. Acknowledge features
            if self.send_extended_flags:
                writer.write(bytes([OTA_RESPONSE_FEATURE_FLAGS, 0x00]))
            else:
                writer.write(bytes([OTA_RESPONSE_HEADER_OK]))
            await writer.drain()

            # 5. Send Auth OK (1 byte)
            writer.write(bytes([self.auth_response]))
            await writer.drain()

            # 6. Read Image size (4 bytes MSB first)
            size_bytes = await reader.readexactly(4)
            self.received_size = int.from_bytes(size_bytes, byteorder="big")

            if self.reject_prepare:
                writer.write(bytes([0x81]))  # Reject prepare (0x81)
                await writer.drain()
                writer.close()
                return

            # Acknowledge prepare OK
            writer.write(bytes([OTA_RESPONSE_UPDATE_PREPARE_OK]))
            await writer.drain()

            # 7. Read MD5 hex (32 bytes ASCII)
            md5_raw = await reader.readexactly(32)
            self.received_md5 = md5_raw.decode("ascii")

            if self.reject_md5:
                writer.write(bytes([0x8B]))  # Reject MD5 (0x8B)
                await writer.drain()
                writer.close()
                return

            writer.write(bytes([OTA_RESPONSE_BIN_MD5_OK]))
            await writer.drain()

            # 8. Read binary chunks (8192 bytes per chunk)
            total_read = 0
            while total_read < self.received_size:
                to_read = min(8192, self.received_size - total_read)
                chunk = await reader.readexactly(to_read)
                self.received_bytes.extend(chunk)
                total_read += len(chunk)
                chunks_done = total_read // 8192 + (1 if total_read % 8192 else 0)
                if self.stall_after_chunks is not None and chunks_done > self.stall_after_chunks:
                    await reader.read()  # the board went silent: no ack until the client hangs up
                    return
                if self.drop_after_chunks is not None and chunks_done > self.drop_after_chunks:
                    writer.close()
                    return
                if self.error_after_chunks is not None and chunks_done > self.error_after_chunks[0]:
                    writer.write(bytes([self.error_after_chunks[1]]))
                    await writer.drain()
                    writer.close()
                    return
                # Send chunk ack
                writer.write(bytes([OTA_RESPONSE_CHUNK_OK]))
                await writer.drain()

            # 9. End of update responses
            writer.write(bytes([OTA_RESPONSE_RECEIVE_OK]))
            writer.write(bytes([OTA_RESPONSE_UPDATE_END_OK]))
            await writer.drain()

            # 10. Read end ack
            await reader.readexactly(1)

        finally:
            writer.close()
            await writer.wait_closed()


class MockHTTPServer:
    """Mock HTTP server simulating ESPHome Web Server /update endpoint."""

    def __init__(self) -> None:
        self.app = web.Application()
        self.app.router.add_post("/update", self._handle_update)
        self.runner: web.AppRunner | None = None
        self.site: web.TCPSite | None = None
        self.port: int = 0
        self.received_payload = bytearray()
        self.should_fail: bool = False

    async def _handle_update(self, request: web.Request) -> web.Response:
        if self.should_fail:
            return web.Response(status=500, text="Internal Flash Error")

        reader = await request.multipart()
        field = await reader.next()
        assert field.name == "file"
        while True:
            chunk = await field.read_chunk()
            if not chunk:
                break
            self.received_payload.extend(chunk)
        return web.Response(status=200, text="Update OK")

    async def start(self) -> None:
        self.runner = web.AppRunner(self.app)
        await self.runner.setup()
        self.site = web.TCPSite(self.runner, "127.0.0.1", 0)
        await self.site.start()
        # Find port from server socket
        for s in self.site._server.sockets:
            self.port = s.getsockname()[1]
            break

    async def stop(self) -> None:
        if self.runner:
            await self.runner.cleanup()


@pytest.fixture
async def mock_ota_server() -> AsyncGenerator[MockESPHomeOTAServer, None]:
    """Provide a running mock ESPHome OTA server."""
    server = MockESPHomeOTAServer()
    await server.start()
    yield server
    await server.stop()


@pytest.fixture
async def mock_http_server() -> AsyncGenerator[MockHTTPServer, None]:
    """Provide a running mock ESPHome web server for HTTP OTA."""
    server = MockHTTPServer()
    await server.start()
    yield server
    await server.stop()
