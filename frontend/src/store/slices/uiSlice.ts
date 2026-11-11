import type { StateCreator } from "zustand";
import type { RootStore, UISlice, FilterStatus, ModalType } from "./types";
import type { FleetNode } from "@/features/fleet";

export const createUISlice: StateCreator<RootStore, [], [], UISlice> = (set, get) => ({
  expandedNodes: new Set<string>(),
  searchQuery: "",
  filterStatus: "all",
  activeModal: { type: null, node: null },

  setSearchQuery: (searchQuery: string) => set({ searchQuery }),

  setFilterStatus: (filterStatus: FilterStatus) => set({ filterStatus }),

  toggleAccordion: (nodeId: string) => {
    const { expandedNodes, fleetNodes, probeNode } = get();
    const next = new Set(expandedNodes);
    if (next.has(nodeId)) {
      next.delete(nodeId);
    } else {
      next.add(nodeId);
      const targetNode = fleetNodes.find((n) => n.node_id === nodeId);
      if (targetNode) {
        probeNode(targetNode.entry_id);
      }
    }
    set({ expandedNodes: next });
  },

  expandAll: () => {
    const { fleetNodes } = get();
    set({ expandedNodes: new Set(fleetNodes.map((n) => n.node_id)) });
  },

  collapseAll: () => {
    set({ expandedNodes: new Set<string>() });
  },

  setActiveModal: (type: ModalType, node: FleetNode | null = null, targetVersion?: string) => {
    set({ activeModal: { type, node: node ?? null, targetVersion } });
  },
});
