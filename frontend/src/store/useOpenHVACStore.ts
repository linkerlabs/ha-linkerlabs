import { create } from "zustand";
import type {
  HomeAssistant,
  FleetNode,
  UnmanagedCandidate,
  FleetResponse,
  FleetSummary,
  FleetWebSocketEvent,
} from "@/common/types";

export type FilterStatus = "all" | "outdated" | "online" | "offline";
export type ModalType = "restart" | "rollback" | "changelog" | null;

interface ActiveModalState {
  type: ModalType;
  node: FleetNode | null;
}

interface OpenHVACStore {
  hass: HomeAssistant | null;
  fleetNodes: FleetNode[];
  unmanagedCandidates: UnmanagedCandidate[];
  fleetSummary: FleetSummary | null;
  isLoading: boolean;
  isRefreshing: boolean;
  
  // UI & Viewport State (Pure client state, never clobbered by backend updates)
  expandedNodes: Set<string>;
  searchQuery: string;
  filterStatus: FilterStatus;
  activeModal: ActiveModalState;
  changelogCache: Record<string, string>;

  // Form selections & mutation status
  selectedBrands: Record<string, string>;
  selectedVersions: Record<string, string>;
  submitting: Record<string, boolean>;
  errors: Record<string, string>;

  // UI Actions
  setHass: (hass: HomeAssistant) => void;
  setSearchQuery: (query: string) => void;
  setFilterStatus: (filter: FilterStatus) => void;
  toggleAccordion: (nodeId: string) => void;
  expandAll: () => void;
  collapseAll: () => void;
  setActiveModal: (type: ModalType, node?: FleetNode | null) => void;
  setSelectedBrand: (key: string, brand: string) => void;
  setSelectedVersion: (key: string, version: string) => void;

  // Backend Async Actions
  subscribeFleet: () => Promise<() => void>;
  fetchFleet: (silent?: boolean) => Promise<void>;
  refreshFleet: () => Promise<void>;
  probeNode: (entryId?: string) => Promise<void>;
  flashNode: (node: FleetNode) => Promise<void>;
  flashEntity: (entityId: string, targetBrand: string, targetVersion: string) => Promise<void>;
  restartNode: (nodeIdOrEntryId: string) => Promise<boolean>;
  rollbackNode: (nodeIdOrEntryId: string) => Promise<boolean>;
  cancelFlash: (nodeIdOrEntryId: string) => Promise<boolean>;
  adoptCandidate: (candidateId: string) => Promise<boolean>;
  batchFlash: (targetVersion?: string, targetBrand?: string, nodeIds?: string[]) => Promise<void>;
  getReleaseNotes: (version?: string) => Promise<string | null>;
}

/**
 * Pure helper function to populate default brand and version selections
 * without mutating or resetting the user's collapsible accordion UI state.
 */
function normalizeFleetDefaults(
  nodes: FleetNode[],
  currentBrands: Record<string, string>,
  currentVersions: Record<string, string>
) {
  const brands = { ...currentBrands };
  const versions = { ...currentVersions };

  for (const node of nodes) {
    if (!brands[node.node_id]) {
      brands[node.node_id] = node.brand;
    }
    if (!versions[node.node_id]) {
      versions[node.node_id] = node.latest_version || node.installed_version;
    }
  }

  return { brands, versions };
}

export const useOpenHVACStore = create<OpenHVACStore>((set, get) => ({
  hass: null,
  fleetNodes: [],
  unmanagedCandidates: [],
  fleetSummary: null,
  isLoading: true,
  isRefreshing: false,

  // UI state initialized cleanly
  expandedNodes: new Set<string>(),
  searchQuery: "",
  filterStatus: "all",
  activeModal: { type: null, node: null },
  changelogCache: {},

  selectedBrands: {},
  selectedVersions: {},
  submitting: {},
  errors: {},

  setHass: (hass: HomeAssistant) => {
    // Pure, non-blocking reference update adhering to selector subscriptions
    set({ hass });
  },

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

  setActiveModal: (type: ModalType, node: FleetNode | null = null) => {
    set({ activeModal: { type, node } });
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
      const unsub = await hass.connection.subscribeMessage<FleetWebSocketEvent | FleetResponse>(
        (msg: any) => {
          // 1. Handle granular delta events from FleetHub
          if (msg && typeof msg === "object" && "event" in msg) {
            const eventType = msg.event;
            const eventData = msg.data;

            if (eventType === "snapshot") {
              const nodes = eventData?.managed_nodes || msg.managed_nodes || [];
              const candidates = eventData?.unmanaged_candidates || msg.unmanaged_candidates || [];
              const summary = eventData?.summary || msg.summary || null;

              set((state) => {
                const { brands, versions } = normalizeFleetDefaults(
                  nodes,
                  state.selectedBrands,
                  state.selectedVersions
                );

                return {
                  fleetNodes: nodes,
                  unmanagedCandidates: candidates,
                  fleetSummary: summary || state.fleetSummary,
                  isLoading: false,
                  selectedBrands: brands,
                  selectedVersions: versions,
                };
              });
              return;
            }

            if (eventType === "ota_progress" && eventData) {
              set((state) => ({
                fleetNodes: state.fleetNodes.map((n) =>
                  n.node_id === eventData.node_id || n.entry_id === eventData.entry_id
                    ? {
                        ...n,
                        ota_in_progress: eventData.in_progress,
                        ota_progress: eventData.progress,
                        status_message: eventData.status,
                      }
                    : n
                ),
              }));
              return;
            }

            if (eventType === "node_status" && eventData) {
              set((state) => ({
                fleetNodes: state.fleetNodes.map((n) =>
                  n.node_id === eventData.node_id || n.entry_id === eventData.entry_id
                    ? {
                        ...n,
                        is_online: eventData.is_online,
                        latency_ms: eventData.latency_ms ?? (n as any).latency_ms,
                      }
                    : n
                ),
              }));
              return;
            }

            if (eventType === "node_registered" && eventData?.node) {
              const newNode: FleetNode = eventData.node;
              set((state) => {
                const exists = state.fleetNodes.some((n) => n.node_id === newNode.node_id);
                const updated = exists
                  ? state.fleetNodes.map((n) => (n.node_id === newNode.node_id ? newNode : n))
                  : [...state.fleetNodes, newNode];
                const { brands, versions } = normalizeFleetDefaults(
                  updated,
                  state.selectedBrands,
                  state.selectedVersions
                );
                return {
                  fleetNodes: updated,
                  selectedBrands: brands,
                  selectedVersions: versions,
                };
              });
              return;
            }

            if (eventType === "node_unregistered" && eventData) {
              set((state) => ({
                fleetNodes: state.fleetNodes.filter(
                  (n) => n.node_id !== eventData.node_id && n.entry_id !== eventData.entry_id
                ),
              }));
              return;
            }

            if (eventType === "node_updated" && eventData?.node) {
              const updatedNode: FleetNode = eventData.node;
              set((state) => ({
                fleetNodes: state.fleetNodes.map((n) =>
                  n.node_id === updatedNode.node_id ? updatedNode : n
                ),
              }));
              return;
            }

            if (eventType === "candidates_updated" && eventData) {
              set({ unmanagedCandidates: eventData.candidates || [] });
              return;
            }
          }

          // 2. Fallback to legacy full FleetResponse payload
          const nodes = (msg as any)?.managed_nodes || [];
          const candidates = (msg as any)?.unmanaged_candidates || [];
          const summary = (msg as any)?.summary || null;

          set((state) => {
            const { brands, versions } = normalizeFleetDefaults(
              nodes,
              state.selectedBrands,
              state.selectedVersions
            );

            return {
              fleetNodes: nodes,
              unmanagedCandidates: candidates,
              fleetSummary: summary || state.fleetSummary,
              isLoading: false,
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
      const summary = resp.summary || null;

      set((state) => {
        const { brands, versions } = normalizeFleetDefaults(
          nodes,
          state.selectedBrands,
          state.selectedVersions
        );

        return {
          fleetNodes: nodes,
          unmanagedCandidates: candidates,
          fleetSummary: summary || state.fleetSummary,
          isLoading: false,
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
    const { hass } = get();
    if (!hass?.connection) return;

    set({ isRefreshing: true });
    try {
      await hass.connection.sendMessagePromise({
        type: "linkerlabs/fleet/refresh",
      });
    } catch (err) {
      console.error("Fleet refresh failed:", err);
    } finally {
      set({ isRefreshing: false });
    }
  },

  probeNode: async (entryId?: string) => {
    const { hass } = get();
    if (!hass?.connection) return;

    try {
      const msg: Record<string, unknown> = {
        type: "linkerlabs/fleet/probe_node",
      };
      if (entryId) msg.entry_id = entryId;
      await hass.connection.sendMessagePromise(msg);
    } catch (err) {
      console.debug("On-demand node probe completed:", err);
    }
  },

  flashNode: async (node: FleetNode) => {
    const { hass, selectedBrands, selectedVersions } = get();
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

  restartNode: async (nodeIdOrEntryId: string) => {
    const { hass } = get();
    if (!hass?.connection) return false;
    try {
      const resp = await hass.connection.sendMessagePromise<{ success: boolean }>({
        type: "linkerlabs/fleet/restart_node",
        entry_id: nodeIdOrEntryId,
      });
      return resp.success;
    } catch (err) {
      console.error("Failed to restart node:", err);
      return false;
    }
  },

  rollbackNode: async (nodeIdOrEntryId: string) => {
    const { hass } = get();
    if (!hass?.connection) return false;
    try {
      const resp = await hass.connection.sendMessagePromise<{ success: boolean }>({
        type: "linkerlabs/fleet/rollback_node",
        entry_id: nodeIdOrEntryId,
      });
      return resp.success;
    } catch (err) {
      console.error("Failed to rollback node:", err);
      return false;
    }
  },

  cancelFlash: async (nodeIdOrEntryId: string) => {
    const { hass } = get();
    if (!hass?.connection) return false;
    try {
      const resp = await hass.connection.sendMessagePromise<{ success: boolean }>({
        type: "linkerlabs/fleet/cancel_flash",
        entry_id: nodeIdOrEntryId,
      });
      return resp.success;
    } catch (err) {
      console.error("Failed to cancel flash:", err);
      return false;
    }
  },

  adoptCandidate: async (candidateId: string) => {
    const { hass } = get();
    if (!hass?.connection) return false;
    try {
      const resp = await hass.connection.sendMessagePromise<{ success: boolean }>({
        type: "linkerlabs/fleet/adopt_node",
        candidate_id: candidateId,
      });
      return resp.success;
    } catch (err) {
      console.error("Failed to adopt candidate:", err);
      return false;
    }
  },

  batchFlash: async (targetVersion?: string, targetBrand?: string, nodeIds?: string[]) => {
    const { hass } = get();
    if (!hass?.connection) return;
    try {
      const msg: Record<string, unknown> = {
        type: "linkerlabs/fleet/batch_flash",
      };
      if (targetVersion) msg.target_version = targetVersion;
      if (targetBrand) msg.target_brand = targetBrand;
      if (nodeIds && nodeIds.length > 0) msg.node_ids = nodeIds;
      await hass.connection.sendMessagePromise(msg);
    } catch (err) {
      console.error("Failed to trigger batch flash:", err);
    }
  },

  getReleaseNotes: async (version?: string) => {
    const { hass, changelogCache } = get();
    if (!hass?.connection) return null;
    const cacheKey = version || "latest";
    if (changelogCache[cacheKey]) {
      return changelogCache[cacheKey];
    }
    try {
      const msg: Record<string, unknown> = {
        type: "linkerlabs/fleet/get_release_notes",
      };
      if (version) msg.version = version;
      const resp = await hass.connection.sendMessagePromise<{ release_notes: string | null }>(msg);
      if (resp.release_notes) {
        set((state) => ({
          changelogCache: { ...state.changelogCache, [cacheKey]: resp.release_notes! },
        }));
      }
      return resp.release_notes;
    } catch (err) {
      console.error("Failed to get release notes:", err);
      return null;
    }
  },
}));
