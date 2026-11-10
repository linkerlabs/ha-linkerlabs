import { create } from "zustand";
import type {
  HomeAssistant,
  FleetNode,
  UnmanagedCandidate,
  FleetResponse,
} from "@/common/types";

interface OpenHVACStore {
  hass: HomeAssistant | null;
  fleetNodes: FleetNode[];
  unmanagedCandidates: UnmanagedCandidate[];
  isLoading: boolean;
  isRefreshing: boolean;
  expandedNodes: Set<string>;
  selectedBrands: Record<string, string>;
  selectedVersions: Record<string, string>;
  submitting: Record<string, boolean>;
  errors: Record<string, string>;

  // Lifecycle & Actions
  setHass: (hass: HomeAssistant) => void;
  toggleAccordion: (nodeId: string) => void;
  setSelectedBrand: (key: string, brand: string) => void;
  setSelectedVersion: (key: string, version: string) => void;
  subscribeFleet: () => Promise<() => void>;
  fetchFleet: (silent?: boolean) => Promise<void>;
  refreshFleet: () => Promise<void>;
  probeNode: (entryId?: string) => Promise<void>;
  flashNode: (node: FleetNode) => Promise<void>;
  flashEntity: (entityId: string, targetBrand: string, targetVersion: string) => Promise<void>;
}

/**
 * Pure helper function to populate default brand, version, and expansion state
 * for incoming fleet nodes without mutating or duplicating state logic.
 */
function normalizeFleetState(
  nodes: FleetNode[],
  currentExpanded: Set<string>,
  currentBrands: Record<string, string>,
  currentVersions: Record<string, string>
) {
  const expanded = new Set(currentExpanded);
  const brands = { ...currentBrands };
  const versions = { ...currentVersions };

  for (const node of nodes) {
    if (!expanded.has(node.node_id)) {
      expanded.add(node.node_id);
    }
    if (!brands[node.node_id]) {
      brands[node.node_id] = node.brand;
    }
    if (!versions[node.node_id]) {
      versions[node.node_id] = node.latest_version || node.installed_version;
    }
  }

  return { expanded, brands, versions };
}

export const useOpenHVACStore = create<OpenHVACStore>((set, get) => ({
  hass: null,
  fleetNodes: [],
  unmanagedCandidates: [],
  isLoading: true,
  isRefreshing: false,
  expandedNodes: new Set<string>(),
  selectedBrands: {},
  selectedVersions: {},
  submitting: {},
  errors: {},

  setHass: (hass: HomeAssistant) => {
    const prev = get();
    // Fast path: sync live hardware telemetry from hass.states without roundtrip
    if (hass.states && prev.fleetNodes.length > 0) {
      let anyStatusChanged = false;
      const updatedNodes = prev.fleetNodes.map((node) => {
        if (!node.diagnostics) return node;
        let hasActiveTelemetry = false;
        let modified = false;
        const newDiagnostics = { ...node.diagnostics };

        for (const [key, diag] of Object.entries(node.diagnostics)) {
          const liveEntity = hass.states[diag.entity_id];
          if (liveEntity) {
            if (liveEntity.state !== diag.state) {
              newDiagnostics[key] = { ...diag, state: liveEntity.state };
              modified = true;
            }
            if (liveEntity.state !== "unavailable" && liveEntity.state !== "unknown") {
              hasActiveTelemetry = true;
            }
          }
        }

        const isOnline = hasActiveTelemetry ? true : node.is_online;
        if (isOnline !== node.is_online) {
          anyStatusChanged = true;
          modified = true;
        }

        return modified
          ? { ...node, diagnostics: newDiagnostics, is_online: isOnline }
          : node;
      });

      if (anyStatusChanged) {
        set({ hass, fleetNodes: updatedNodes });
        return;
      }
    }
    set({ hass });
  },

  toggleAccordion: (nodeId: string) => {
    const { expandedNodes, fleetNodes, probeNode } = get();
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId);
    } else {
      newExpanded.add(nodeId);
      const targetNode = fleetNodes.find((n) => n.node_id === nodeId);
      if (targetNode) {
        probeNode(targetNode.entry_id);
      }
    }
    set({ expandedNodes: newExpanded });
  },

  setSelectedBrand: (key: string, brand: string) => {
    set((state) => ({
      selectedBrands: { ...state.selectedBrands, [key]: brand },
    }));
  },

  setSelectedVersion: (key: string, version: string) => {
    set((state) => ({
      selectedVersions: { ...state.selectedVersions, [key]: version },
    }));
  },

  subscribeFleet: async () => {
    const { hass, fetchFleet } = get();
    if (!hass?.connection) return () => {};

    set({ isLoading: true });

    try {
      const unsub = await hass.connection.subscribeMessage<FleetResponse>(
        (data) => {
          const nodes = data.managed_nodes || [];
          const candidates = data.unmanaged_candidates || [];

          set((state) => {
            const { expanded, brands, versions } = normalizeFleetState(
              nodes,
              state.expandedNodes,
              state.selectedBrands,
              state.selectedVersions
            );

            return {
              fleetNodes: nodes,
              unmanagedCandidates: candidates,
              isLoading: false,
              expandedNodes: expanded,
              selectedBrands: brands,
              selectedVersions: versions,
            };
          });
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
      return unsub;
    } catch (err) {
      console.warn("WebSocket subscription fallback to polling:", err);
      await fetchFleet();
      return () => {};
    }
  },

  fetchFleet: async (silent: boolean = false) => {
    const { hass } = get();
    if (!hass?.connection) return;

    if (!silent) set({ isLoading: true });

    try {
      const resp = await hass.connection.sendMessagePromise<FleetResponse>({
        type: "linkerlabs/fleet/get_devices",
      });

      const nodes = resp.managed_nodes || [];
      const candidates = resp.unmanaged_candidates || [];

      set((state) => {
        const { expanded, brands, versions } = normalizeFleetState(
          nodes,
          state.expandedNodes,
          state.selectedBrands,
          state.selectedVersions
        );

        return {
          fleetNodes: nodes,
          unmanagedCandidates: candidates,
          isLoading: false,
          expandedNodes: expanded,
          selectedBrands: brands,
          selectedVersions: versions,
        };
      });
    } catch (err) {
      console.error("Failed to query LinkerLabs fleet:", err);
      set({ isLoading: false });
    }
  },

  refreshFleet: async () => {
    const { hass, fetchFleet } = get();
    if (!hass?.connection) return;

    set({ isRefreshing: true });
    try {
      await hass.connection.sendMessagePromise({
        type: "linkerlabs/fleet/refresh",
      });
      await hass.connection.sendMessagePromise({
        type: "linkerlabs/fleet/probe_node",
      });
      await fetchFleet(true);
    } catch (err) {
      console.error("Fleet refresh failed:", err);
    } finally {
      set({ isRefreshing: false });
    }
  },

  probeNode: async (entryId?: string) => {
    const { hass, fetchFleet } = get();
    if (!hass?.connection) return;

    try {
      const msg: Record<string, unknown> = {
        type: "linkerlabs/fleet/probe_node",
      };
      if (entryId) msg.entry_id = entryId;
      await hass.connection.sendMessagePromise(msg);
      await fetchFleet(true);
    } catch (err) {
      console.debug("On-demand node probe completed:", err);
    }
  },

  flashNode: async (node: FleetNode) => {
    const { hass, selectedBrands, selectedVersions, fetchFleet } = get();
    if (!hass?.connection) return;

    const targetBrand = selectedBrands[node.node_id] || node.brand;
    const targetVersion = selectedVersions[node.node_id] || node.latest_version;

    set((state) => ({
      submitting: { ...state.submitting, [node.node_id]: true },
      errors: { ...state.errors, [node.node_id]: "" },
    }));

    try {
      await hass.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: node.entry_id,
        target_brand: targetBrand,
        target_version: targetVersion,
      });
      await fetchFleet(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      set((state) => ({
        errors: { ...state.errors, [node.node_id]: msg },
      }));
    } finally {
      set((state) => ({
        submitting: { ...state.submitting, [node.node_id]: false },
      }));
    }
  },

  flashEntity: async (entityId: string, targetBrand: string, targetVersion: string) => {
    const { hass } = get();
    if (!hass) return;

    set((state) => ({
      submitting: { ...state.submitting, [entityId]: true },
      errors: { ...state.errors, [entityId]: "" },
    }));

    try {
      await hass.callService("linkerlabs", "flash_firmware", {
        entity_id: entityId,
        target_brand: targetBrand,
        target_version: targetVersion,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      set((state) => ({
        errors: { ...state.errors, [entityId]: msg },
      }));
    } finally {
      set((state) => ({
        submitting: { ...state.submitting, [entityId]: false },
      }));
    }
  },
}));
