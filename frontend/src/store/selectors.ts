import type { FleetNode } from "@/features/fleet";
import { nodeBusy } from "@/features/devices/busy";
import { useOpenHVACStore } from "./useOpenHVACStore";

/**
 * Nodes the backend reports as updatable on their own brand + track.
 * Pure read of `node.update` — the frontend never compares versions itself.
 */
export function selectUpdatableNodes(nodes: FleetNode[]): FleetNode[] {
  return nodes.filter(
    (n) => n.update?.available === true && n.is_online !== false && !nodeBusy(n)
  );
}

/** Per-node subscription so one device's progress never re-renders its siblings. */
export function useNode(nodeId: string): FleetNode | undefined {
  return useOpenHVACStore((s) => s.fleetNodes.find((n) => n.node_id === nodeId));
}
