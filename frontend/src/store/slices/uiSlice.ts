import type { StateCreator } from "zustand";
import type { RootStore, UISlice, ModalType } from "./types";
import type { FleetNode } from "@/features/fleet";

export const createUISlice: StateCreator<RootStore, [], [], UISlice> = (set, get) => ({
  expandedNodes: new Set<string>(),
  detailNodeId: null,
  searchQuery: "",
  activeModal: { type: null, node: null },

  setSearchQuery: (searchQuery: string) => set({ searchQuery }),

  toggleExpanded: (nodeId: string) => {
    const { expandedNodes, fleetNodes, probeNode } = get();
    const next = new Set(expandedNodes);
    if (next.has(nodeId)) {
      next.delete(nodeId);
    } else {
      next.add(nodeId);
      const node = fleetNodes.find((n) => n.node_id === nodeId);
      if (node?.is_online) probeNode(node.entry_id);
    }
    set({ expandedNodes: next });
  },

  openDetail: (nodeId: string | null) => {
    const { fleetNodes, probeNode } = get();
    if (nodeId) {
      const node = fleetNodes.find((n) => n.node_id === nodeId);
      if (node?.is_online) probeNode(node.entry_id);
    }
    set({ detailNodeId: nodeId });
  },

  setActiveModal: (type: ModalType, node: FleetNode | null = null, targetVersion?: string) => {
    set({ activeModal: { type, node: node ?? null, targetVersion } });
  },
});
