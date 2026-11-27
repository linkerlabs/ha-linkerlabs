"""Sensor platform for LinkerLabs OpenHVAC diagnostic sensors."""

from __future__ import annotations

import logging
from collections.abc import Callable
from dataclasses import dataclass
from typing import TYPE_CHECKING, Any

from homeassistant.components.sensor import SensorEntity, SensorEntityDescription
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .coordinator import OpenHVACCoordinator
from .core.helpers import async_get_entry_coordinator
from .entity import OpenHVACEntity

if TYPE_CHECKING:
    from . import OpenHVACConfigEntry
    from .core.node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)

# Entities are pushed by the coordinator; no per-platform update throttling needed.
PARALLEL_UPDATES = 0


def resolve_bus_status_display(raw_status: str | None) -> str:
    """Map raw firmware bus_status enum to user-friendly HA display state."""
    status_map = {
        "boot_grace": "Initializing (Grace Period)",
        "synced": "Connected",
        "cable_disconnected": "Disconnected",
        "polarity_inverted": "Polarity Reversed",
        "noisy": "Signal Noise / Baud Fault",
        "parity_error": "Parity / Data Corruption",
        "protocol_mismatch": "Protocol Mismatch",
    }
    if not raw_status:
        return "Unknown"
    return status_map.get(raw_status, raw_status.replace("_", " ").title())


def resolve_bus_status_extra_attrs(
    advanced_telemetry: dict[str, Any] | None,
) -> dict[str, Any]:
    """Provide diagnostic message and actionable recommendation for bus status."""
    telem = advanced_telemetry or {}
    raw = str(telem.get("bus_status") or "").lower()
    framing = telem.get("framing_errors", 0)
    parity = telem.get("parity_errors", 0)
    latency = telem.get("latency_ms")

    diagnosis_map = {
        "boot_grace": (
            "Waiting for initial HVAC bus handshake…",
            "Allow up to 10 seconds for initial baud sync.",
        ),
        "synced": (
            f"HVAC bus synchronized and active.{f' (Latency: {latency} ms)' if latency is not None else ''}",
            "Bus communication is healthy.",
        ),
        "cable_disconnected": (
            "No response from HVAC unit.",
            "Check that the cable is plugged in and the AC unit is powered on.",
        ),
        "polarity_inverted": (
            "Signal polarity is inverted.",
            "Swap the A/B (or +/-) wires on the HVAC terminal block.",
        ),
        "noisy": (
            f"High framing errors detected ({framing}).",
            "Check for loose wiring, EMI near power lines, or baud rate mismatch.",
        ),
        "parity_error": (
            f"Parity errors detected ({parity}).",
            "Verify serial parity settings or check cable shielding/grounding.",
        ),
        "protocol_mismatch": (
            "Bus traffic detected, but protocol does not match the selected HVAC brand.",
            "Verify that the installed HVAC brand matches the physical indoor unit.",
        ),
    }
    diagnosis, recommendation = diagnosis_map.get(
        raw,
        ("Unknown bus state.", "Inspect DiagStream terminal logs for details."),
    )

    attrs: dict[str, Any] = {
        "bus_status": raw or "unknown",
        "diagnosis": diagnosis,
        "recommendation": recommendation,
    }
    if "framing_errors" in telem:
        attrs["framing_errors"] = telem["framing_errors"]
    if "parity_errors" in telem:
        attrs["parity_errors"] = telem["parity_errors"]
    if "fifo_overflows" in telem:
        attrs["fifo_overflows"] = telem["fifo_overflows"]
    if latency is not None:
        attrs["latency_ms"] = latency
    return attrs


@dataclass(frozen=True, kw_only=True)
class OpenHVACSensorEntityDescription(SensorEntityDescription):
    """Describes OpenHVAC sensor entity."""

    value_fn: Callable[[OpenHVACNodeController], Any]
    extra_attrs_fn: Callable[[OpenHVACNodeController], dict[str, Any]] | None = None


SENSOR_DESCRIPTIONS: tuple[OpenHVACSensorEntityDescription, ...] = (
    OpenHVACSensorEntityDescription(
        key="active_partition",
        translation_key="active_partition",
        entity_category=EntityCategory.DIAGNOSTIC,
        value_fn=lambda node: node.active_slot,
        extra_attrs_fn=lambda node: {
            "factory_partition": "0xf000 (factory_cal protected)",
            "alternate_partition": "ota_1" if node.active_slot == "ota_0" else "ota_0",
        },
    ),
    OpenHVACSensorEntityDescription(
        key="firmware_brand",
        translation_key="firmware_brand",
        entity_category=EntityCategory.DIAGNOSTIC,
        value_fn=lambda node: node.brand.title() if node.brand else None,
    ),
    OpenHVACSensorEntityDescription(
        key="bus_status",
        translation_key="bus_status",
        entity_category=EntityCategory.DIAGNOSTIC,
        value_fn=lambda node: resolve_bus_status_display(
            node.effective_telemetry.get("bus_status")
        ),
        extra_attrs_fn=lambda node: resolve_bus_status_extra_attrs(
            node.effective_telemetry
        ),
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: OpenHVACConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up OpenHVAC Sensor entities via entity descriptions."""
    coordinator: OpenHVACCoordinator | None = async_get_entry_coordinator(hass, entry)
    if not coordinator:
        return

    async_add_entities(
        OpenHVACSensorEntity(coordinator, description)
        for description in SENSOR_DESCRIPTIONS
    )


class OpenHVACSensorEntity(OpenHVACEntity, SensorEntity):
    """OpenHVAC diagnostic sensor driven by EntityDescription."""

    entity_description: OpenHVACSensorEntityDescription

    def __init__(
        self,
        coordinator: OpenHVACCoordinator,
        description: OpenHVACSensorEntityDescription,
    ) -> None:
        """Initialize sensor with descriptor."""
        super().__init__(coordinator, description.key)
        self.entity_description = description

    @property
    def native_value(self) -> Any:
        """Return native sensor value via descriptor."""
        return self.entity_description.value_fn(self.node)

    @property
    def extra_state_attributes(self) -> dict[str, Any] | None:
        """Return extra state attributes if configured."""
        if self.entity_description.extra_attrs_fn:
            return self.entity_description.extra_attrs_fn(self.node)
        return None
