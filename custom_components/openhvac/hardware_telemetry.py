"""Domain-scoped hardware telemetry manager for LinkerLabs OpenHVAC."""

from __future__ import annotations

import logging
from typing import Any, Callable

import aioesphomeapi
from homeassistant.core import HomeAssistant

_LOGGER = logging.getLogger(__name__)


class OpenHVACHardwareTelemetry:
    """Manages live hardware telemetry from ESPHome Native API with persistent caching."""

    def __init__(self, hass: HomeAssistant, on_update: Callable[[], None] | None = None) -> None:
        """Initialize telemetry store."""
        self.hass = hass
        self._on_update = on_update
        self._key_to_slug: dict[int, str] = {}
        self._data: dict[str, Any] = {}
        self._subscribed: bool = False

    @property
    def data(self) -> dict[str, Any]:
        """Return the current telemetry data dictionary."""
        return self._data

    def get(self, slug: str, default: Any = None) -> Any:
        """Get telemetry value by canonical slug."""
        return self._data.get(slug, default)

    @property
    def hardware_identity(self) -> str | None:
        """Return physical PCB identity and revision (e.g. 'OH-ESP32-R10 (Rev 1.0)')."""
        return self._data.get("hardware_identity")

    @property
    def firmware_version(self) -> str | None:
        """Return active firmware version reported by hardware (e.g. '1.0.0')."""
        return self._data.get("firmware_version")

    @property
    def firmware_hvac(self) -> str | None:
        """Return active HVAC brand reported by firmware (e.g. 'Mitsubishi Electric', 'Hisense')."""
        return self._data.get("firmware_hvac")

    @property
    def hvac_library(self) -> str | None:
        """Return active C++ HVAC integration library and version."""
        return self._data.get("hvac_library")

    @property
    def hvac_protocol_port(self) -> str | None:
        """Return physical communication connector port (e.g. 'CN105', 'AEH-W4 (RS-485)')."""
        return self._data.get("hvac_protocol_port")

    @property
    def supply_voltage(self) -> float | None:
        """Return onboard power rail supply voltage in Volts."""
        return self._data.get("supply_voltage")

    @property
    def boot_count(self) -> int | None:
        """Return hardware boot counter."""
        val = self._data.get("boot_count")
        return int(val) if val is not None else None

    @property
    def brownout_count(self) -> int | None:
        """Return hardware brownout counter."""
        val = self._data.get("brownout_count")
        return int(val) if val is not None else None

    @property
    def last_reset_reason(self) -> str | None:
        """Return hardware last reset reason."""
        return self._data.get("last_reset_reason")

    @property
    def power_health(self) -> str | None:
        """Return power health summary string."""
        return self._data.get("power_health")

    def on_disconnect(self) -> None:
        """Handle Native API disconnection and reset subscription state."""
        self._subscribed = False

    async def async_attach_client(self, client: aioesphomeapi.APIClient) -> bool:
        """Enquire device entities, map keys, and subscribe to live protobuf states."""
        if not client.is_connected:
            self._subscribed = False
            return False

        try:
            # 1. Discover all entities compiled into core.yaml
            entities, _ = await client.list_entities_services()
            self._key_to_slug.clear()

            for entity in entities:
                raw_name = getattr(entity, "object_id", None) or getattr(entity, "name", "")
                slug = self._normalize_slug(raw_name)
                self._key_to_slug[entity.key] = slug
                _LOGGER.debug("Mapped telemetry entity key %s -> '%s' (%s)", entity.key, slug, entity.name)

            # 2. Subscribe to live entity state stream (invokes callback immediately with initial states)
            client.subscribe_states(self._handle_state_update)
            self._subscribed = True

            _LOGGER.info("Successfully subscribed to OpenHVAC hardware telemetry (%d entities mapped)", len(self._key_to_slug))
            return True

        except Exception as err:
            self._subscribed = False
            _LOGGER.debug("Failed to enquire telemetry entities: %s", err)
            return False

    def _handle_state_update(self, state: aioesphomeapi.EntityState) -> None:
        """Handle incoming protobuf state from ESPHome Native API."""
        key = getattr(state, "key", None)
        if key not in self._key_to_slug:
            return

        slug = self._key_to_slug[key]

        # Ignore invalid/missing states
        if getattr(state, "missing_state", False):
            return

        val = getattr(state, "state", None)
        if val is None:
            return

        # Round numeric voltages
        if slug == "supply_voltage" and isinstance(val, (int, float)):
            val = round(float(val), 2)

        self._data[slug] = val
        _LOGGER.debug("Telemetry update: %s = %s", slug, val)

        if self._on_update:
            self._on_update()

    @staticmethod
    def _normalize_slug(raw: str) -> str:
        """Convert entity name or object ID to clean lowercase snake_case slug."""
        s = raw.lower().strip()
        for prefix in ("openhvac_", "openhvac "):
            if s.startswith(prefix):
                s = s[len(prefix):]
        return s.replace(" ", "_").replace("-", "_")
