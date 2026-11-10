import { create } from "zustand";
import type {
  HomeAssistant,
  FleetNode,
  UnmanagedCandidate,
  FleetResponse,
  FleetSummary,
  FleetWebSocketEvent,
  TerminalLine,
} from "@/common/types";

export type FilterStatus = "all" | "outdated" | "online" | "offline";
export type ModalType = "restart" | "rollback" | "changelog" | "terminal" | null;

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
  subscribeTerminal: (
    entryId: string,
    onLine: (line: TerminalLine) => void,
    onHistory?: (lines: TerminalLine[]) => void,
    onState?: (state: string, detail?: string) => void
  ) => Promise<() => void>;
  sendTerminalData: (entryId: string, data: string) => Promise<boolean>;
}

/**
 * Generic typed WebSocket RPC helper.
 * Manages connection validation and unified error logging.
 */
async function callRpc<T = any>(
  hass: HomeAssistant | null,
  msg: Record<string, unknown>
): Promise<T | null> {
  if (!hass?.connection) return null;
  try {
    return await hass.connection.sendMessagePromise<T>(msg);
  } catch (err) {
    console.error(`WebSocket RPC failed [${msg.type}]:`, err);
    return null;
  }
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
    if (!silent) set({ isLoading: true });

    const resp = await callRpc<FleetResponse>(hass, {
      type: "linkerlabs/fleet/get_devices",
    });

    if (!resp) {
      set({ isLoading: false });
      return;
    }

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
  },

  refreshFleet: async () => {
    set({ isRefreshing: true });
    await callRpc(get().hass, { type: "linkerlabs/fleet/refresh" });
    set({ isRefreshing: false });
  },

  probeNode: async (entryId?: string) => {
    const msg: Record<string, unknown> = { type: "linkerlabs/fleet/probe_node" };
    if (entryId) msg.entry_id = entryId;
    await callRpc(get().hass, msg);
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
    const resp = await callRpc<{ success: boolean }>(get().hass, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: nodeIdOrEntryId,
    });
    return resp?.success ?? false;
  },

  rollbackNode: async (nodeIdOrEntryId: string) => {
    const resp = await callRpc<{ success: boolean }>(get().hass, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: nodeIdOrEntryId,
    });
    return resp?.success ?? false;
  },

  cancelFlash: async (nodeIdOrEntryId: string) => {
    const resp = await callRpc<{ success: boolean }>(get().hass, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: nodeIdOrEntryId,
    });
    return resp?.success ?? false;
  },

  adoptCandidate: async (candidateId: string) => {
    const resp = await callRpc<{ success: boolean }>(get().hass, {
      type: "linkerlabs/fleet/adopt_node",
      candidate_id: candidateId,
    });
    return resp?.success ?? false;
  },

  batchFlash: async (targetVersion?: string, targetBrand?: string, nodeIds?: string[]) => {
    const msg: Record<string, unknown> = { type: "linkerlabs/fleet/batch_flash" };
    if (targetVersion) msg.target_version = targetVersion;
    if (targetBrand) msg.target_brand = targetBrand;
    if (nodeIds && nodeIds.length > 0) msg.node_ids = nodeIds;
    await callRpc(get().hass, msg);
  },

  getReleaseNotes: async (version?: string) => {
    const { hass, changelogCache } = get();
    const cacheKey = version || "latest";
    if (changelogCache[cacheKey]) {
      return changelogCache[cacheKey];
    }

    const msg: Record<string, unknown> = { type: "linkerlabs/fleet/get_release_notes" };
    if (version) msg.version = version;

    const resp = await callRpc<{ release_notes: string | null }>(hass, msg);
    if (resp?.release_notes) {
      set((state) => ({
        changelogCache: { ...state.changelogCache, [cacheKey]: resp.release_notes! },
      }));
    }
    return resp?.release_notes ?? null;
  },

  subscribeTerminal: async (
    entryId: string,
    onLine: (line: TerminalLine) => void,
    onHistory?: (lines: TerminalLine[]) => void,
    onState?: (state: string, detail?: string) => void
  ) => {
    const { hass } = get();
    if (!hass?.connection) return () => {};

    try {
      const unsub = await hass.connection.subscribeMessage<any>(
        (event) => {
          if (event?.type === "line" && event.line) {
            onLine(event.line);
          } else if (event?.type === "history" && Array.isArray(event.history)) {
            onHistory?.(event.history);
          } else if (event?.type === "state" && event.state) {
            onState?.(event.state, event.detail);
          }
        },
        {
          type: "linkerlabs/terminal/subscribe",
          entry_id: entryId,
        }
      );
      return unsub;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      onState?.("error", msg);
      return () => {};
    }
  },

  sendTerminalData: async (entryId: string, data: string) => {
    const resp = await callRpc<{ success: boolean }>(get().hass, {
      type: "linkerlabs/terminal/send",
      entry_id: entryId,
      data,
    });
    return resp?.success ?? false;
  },
}));
