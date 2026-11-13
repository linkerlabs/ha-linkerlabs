"""LinkerLabs OpenHVAC Core Domain Models and Engine."""

from .helpers import (
    clean_mac,
    format_mac_address,
    infer_brand_from_text,
    mac_suffix,
)
from .models import LinkerLabsConfigData, OpenHVACDiscoveryCandidate
from .node import OpenHVACNodeController
from .node_actions import NodeActionsManager
from .node_ota import NodeOtaManager
from .node_presence import NodePresenceManager, PresenceSignal, PresenceState
from .node_rpc import NodeRpcCoordinator, SingleFlightGate
from .node_telemetry import NodeTelemetryManager, TelemetryState
from .hub import OpenHVACFleetHub

__all__ = [
    "LinkerLabsConfigData",
    "OpenHVACDiscoveryCandidate",
    "OpenHVACNodeController",
    "NodeActionsManager",
    "NodeOtaManager",
    "NodePresenceManager",
    "NodeRpcCoordinator",
    "SingleFlightGate",
    "NodeTelemetryManager",
    "PresenceSignal",
    "PresenceState",
    "TelemetryState",
    "OpenHVACFleetHub",
    "clean_mac",
    "format_mac_address",
    "mac_suffix",
    "infer_brand_from_text",
]
