import type { StateCreator } from "zustand";
import type { RootStore, UISlice, FilterStatus, ModalType } from "./types";
import type { FleetNode } from "@/features/fleet";

export const createUISlice: StateCreator<RootStore, [], [], UISlice> = (set, get) => ({
  expandedNodes: new Set<string>(),
  searchQuery: "",
  filterStatus: "all",
  activeModal: { type: null, node: null },
  mockAllUpdatesAvailable: false,

  setSearchQuery: (searchQuery: string) => set({ searchQuery }),

  setFilterStatus: (filterStatus: FilterStatus) => set({ filterStatus }),

  toggleMockAllUpdates: () =>
    set((state) => ({ mockAllUpdatesAvailable: !state.mockAllUpdatesAvailable })),

  toggleAccordion: (nodeId: string) => {
    const { expandedNodes, fleetNodes, probeNode, focusNode } = get();
    const next = new Set(expandedNodes);
    let focusedId: string | null = null;
    if (next.has(nodeId)) {
      next.delete(nodeId);
      focusedId = next.size > 0 ? Array.from(next)[next.size - 1] : null;
    } else {
      next.add(nodeId);
      focusedId = nodeId;
      const targetNode = fleetNodes.find((n) => n.node_id === nodeId);
      if (targetNode) {
        probeNode(targetNode.entry_id);
      }
    }
    set({ expandedNodes: next });
    focusNode(focusedId);
  },

  expandAll: () => {
    const { fleetNodes, focusNode } = get();
    set({ expandedNodes: new Set(fleetNodes.map((n) => n.node_id)) });
    focusNode(null);
  },

  collapseAll: () => {
    const { focusNode } = get();
    set({ expandedNodes: new Set<string>() });
    focusNode(null);
  },

  setActiveModal: (type: ModalType, node: FleetNode | null = null, targetVersion?: string) => {
    set({ activeModal: { type, node: node ?? null, targetVersion } });
  },
});
