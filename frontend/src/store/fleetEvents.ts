import type {
  FirmwareCatalog,
  FleetNode,
  FleetSummary,
  FleetWebSocketEvent,
  UnmanagedCandidate,
} from "@/features/fleet";

/** The slice of store state that backend fleet events can change. */
export interface FleetData {
  fleetNodes: FleetNode[];
  unmanagedCandidates: UnmanagedCandidate[];
  fleetSummary: FleetSummary | null;
  catalog: FirmwareCatalog | null;
  isLoading: boolean;
}

/**
 * Does a backend event refer to this node? Events carry the node id, the config entry id, or an id
 * that embeds the MAC; any of the three identifies it.
 */
export function matchesNode(n: FleetNode, nodeId: string, entryId?: string): boolean {
  return (
    n.node_id === nodeId ||
    Boolean(entryId && n.entry_id === entryId) ||
    Boolean(n.clean_mac && nodeId && nodeId.includes(n.clean_mac))
  );
}

/**
 * Pure reducer for `linkerlabs/fleet/subscribe` events: current fleet state in, the changed fields
 * out (an empty object when the event changes nothing). Keeping it free of the store makes every
 * event testable, and adding an event is one `case` plus its type in `FleetWebSocketEvent`.
 */
export function applyFleetEvent(state: FleetData, event: FleetWebSocketEvent): Partial<FleetData> {
  switch (event.event) {
    case "snapshot":
    case "fleet_updated": {
      const data = event.data;
      return {
        fleetNodes: data?.managed_nodes || event.managed_nodes || [],
        unmanagedCandidates: data?.unmanaged_candidates || event.unmanaged_candidates || [],
        fleetSummary: data?.summary || null,
        catalog: data?.catalog ?? state.catalog,
        isLoading: false,
      };
    }

    case "ota_progress": {
      const { node_id, entry_id, in_progress, progress, status, state: ota_state, flash_status, ac_response } =
        event.data;
      const isFinished = in_progress === false || ota_state === "completed" || ota_state === "failed";
      return {
        fleetNodes: state.fleetNodes.map((n) =>
          !matchesNode(n, node_id, entry_id)
            ? n
            : {
                ...n,
                ota_in_progress: !isFinished && Boolean(in_progress),
                ota_state: ota_state || n.ota_state,
                ota_progress: progress,
                status_message: status,
                // flash_status is STRICTLY event-driven from the backend, never inferred here.
                flash_status: flash_status ?? n.flash_status,
                ac_response: ac_response !== undefined ? ac_response : n.ac_response,
              }
        ),
      };
    }

    case "action_progress": {
      const { node_id, entry_id, in_progress, progress, status, state: action_state } = event.data;
      const isFinished = in_progress === false || action_state === "completed" || action_state === "failed";
      return {
        fleetNodes: state.fleetNodes.map((n) =>
          !matchesNode(n, node_id, entry_id)
            ? n
            : {
                ...n,
                action_in_progress: !isFinished && Boolean(in_progress),
                action_state: action_state || n.action_state,
                action_progress: typeof progress === "number" ? progress : n.action_progress,
                status_message: status,
              }
        ),
      };
    }

    case "node_status": {
      const { node_id, entry_id, is_online } = event.data;
      return {
        fleetNodes: state.fleetNodes.map((n) => (matchesNode(n, node_id, entry_id) ? { ...n, is_online } : n)),
      };
    }

    case "node_registered":
    case "node_updated": {
      const updated = event.data.node;
      const exists = state.fleetNodes.some((n) => n.node_id === updated.node_id);
      return {
        fleetNodes: exists
          ? state.fleetNodes.map((n) => (n.node_id === updated.node_id ? updated : n))
          : [...state.fleetNodes, updated],
      };
    }

    case "node_unregistered":
      return { fleetNodes: state.fleetNodes.filter((n) => n.node_id !== event.data.node_id) };

    case "candidates_updated":
      return { unmanagedCandidates: event.data.candidates || [] };

    case "telemetry_updated": {
      const { node_id, advanced_telemetry } = event.data;
      return {
        fleetNodes: state.fleetNodes.map((n) =>
          n.node_id === node_id || n.entry_id === node_id ? { ...n, advanced_telemetry } : n
        ),
      };
    }

    default:
      return {};
  }
}
