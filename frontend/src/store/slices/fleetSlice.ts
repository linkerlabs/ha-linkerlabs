import type { StateCreator } from "zustand";
import type { RootStore, FleetSlice } from "./types";
import type { FleetNode, FleetResponse, FleetWebSocketEvent } from "@/features/fleet";
import { normalizeTelemetry } from "@/core/telemetry/telemetryNormalizer";
import { callRpc } from "../utils/callRpc";

// Authoritative node enricher: canonicalizes telemetry payload upon store ingestion
function enrichNode(node: FleetNode): FleetNode {
  return {
    ...node,
    telemetry: normalizeTelemetry(node.advanced_telemetry),
  };
}

// Reconciles default selected brands and versions for newly discovered/ingested nodes
function reconcileSelectedDefaults(
  nodes: FleetNode[],
  selectedBrands: Record<string, string>,
  selectedVersions: Record<string, string>
) {
  const brands = { ...selectedBrands };
  const versions = { ...selectedVersions };
  for (const node of nodes) {
    if (brands[node.node_id] === undefined && node.brand) {
      brands[node.node_id] = node.brand;
    }
    const targetVer = node.latest_version || node.installed_version;
    if (versions[node.node_id] === undefined && targetVer) {
      versions[node.node_id] = targetVer;
    }
  }
  return { brands, versions };
}

// Module-level in-flight request tracker to coalesce concurrent fetches across component mounts
const inFlightFetches = new Map<string, Promise<Record<string, any> | null>>();

export const createFleetSlice: StateCreator<RootStore, [], [], FleetSlice> = (set, get) => ({
  fleetNodes: [],
  unmanagedCandidates: [],
  fleetSummary: null,
  isLoading: true,
  isRefreshing: false,
  telemetryTimestamps: {},
  isFetchingTelemetry: {},
  isTogglingVerboseDebug: {},

  subscribeFleet: async () => {
    const { hass, fetchFleet } = get();
    if (!hass?.connection) return () => {};

    set({ isLoading: true });

    try {
      const unsub = await hass.connection.subscribeMessage<FleetWebSocketEvent>(
        (event) => {
          if (!event || !event.event) return;

          switch (event.event) {
            case "snapshot":
            case "fleet_updated": {
              const snapshotData = event.data;
              const rawNodes =
                snapshotData?.managed_nodes || event.managed_nodes || [];
              const nodes = rawNodes.map(enrichNode);
              const candidates =
                snapshotData?.unmanaged_candidates ||
                event.unmanaged_candidates ||
                [];
              const summary = snapshotData?.summary || null;

              // Populate default brands/versions if missing
              set((state) => {
                const { brands, versions } = reconcileSelectedDefaults(
                  nodes,
                  state.selectedBrands,
                  state.selectedVersions
                );
                return {
                  fleetNodes: nodes,
                  unmanagedCandidates: candidates,
                  fleetSummary: summary,
                  isLoading: false,
                  selectedBrands: brands,
                  selectedVersions: versions,
                };
              });
              break;
            }

            case "ota_progress": {
              const { node_id, entry_id, in_progress, progress, status, state: ota_state, flash_status } = event.data;
              const isFinished = in_progress === false || ota_state === "completed" || ota_state === "failed";
              set((state) => ({
                fleetNodes: state.fleetNodes.map((n) => {
                  const match =
                    n.node_id === node_id ||
                    (entry_id && n.entry_id === entry_id) ||
                    (n.clean_mac && node_id && node_id.includes(n.clean_mac));
                  if (!match) return n;
                  return {
                    ...n,
                    ota_in_progress: !isFinished && Boolean(in_progress),
                    ota_state: ota_state || n.ota_state,
                    ota_progress: progress,
                    status_message: status,
                    // flash_status is STRICTLY event-driven from backend — never inferred on the frontend.
                    // Only update if the backend explicitly sends a value in this ota_progress payload.
                    flash_status: (flash_status as any) ?? n.flash_status,
                  };
                }),
              }));
              break;
            }

            case "action_progress": {
              const { node_id, entry_id, in_progress, progress, status, state: action_state } = event.data;
              const isFinished = in_progress === false || action_state === "completed" || action_state === "failed";
              set((state) => ({
                fleetNodes: state.fleetNodes.map((n) => {
                  const match =
                    n.node_id === node_id ||
                    (entry_id && n.entry_id === entry_id) ||
                    (n.clean_mac && node_id && node_id.includes(n.clean_mac));
                  if (!match) return n;
                  return {
                    ...n,
                    action_in_progress: !isFinished && Boolean(in_progress),
                    action_state: action_state || n.action_state,
                    action_progress: typeof progress === "number" ? progress : n.action_progress,
                    status_message: status,
                  };
                }),
              }));
              break;
            }

            case "node_status": {
              const { node_id, entry_id, is_online } = event.data;
              set((state) => ({
                fleetNodes: state.fleetNodes.map((n) => {
                  const match =
                    n.node_id === node_id ||
                    (entry_id && n.entry_id === entry_id) ||
                    (n.clean_mac && node_id && node_id.includes(n.clean_mac));
                  return match ? { ...n, is_online } : n;
                }),
              }));
              break;
            }

            case "node_registered":
            case "node_updated": {
              const updatedNode = enrichNode(event.data.node);
              set((state) => {
                const exists = state.fleetNodes.some(
                  (n) => n.node_id === updatedNode.node_id
                );
                return {
                  fleetNodes: exists
                    ? state.fleetNodes.map((n) =>
                        n.node_id === updatedNode.node_id ? updatedNode : n
                      )
                    : [...state.fleetNodes, updatedNode],
                };
              });
              break;
            }

            case "node_unregistered": {
              const { node_id } = event.data;
              set((state) => ({
                fleetNodes: state.fleetNodes.filter((n) => n.node_id !== node_id),
              }));
              break;
            }

            case "candidates_updated": {
              set({ unmanagedCandidates: event.data.candidates || [] });
              break;
            }

            case "telemetry_updated": {
              const { node_id, advanced_telemetry } = event.data;
              set((state) => ({
                fleetNodes: state.fleetNodes.map((n) =>
                  n.node_id === node_id || n.entry_id === node_id
                    ? enrichNode({ ...n, advanced_telemetry })
                    : n
                ),
              }));
              break;
            }
          }
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
      return unsub;
    } catch (err: any) {
      if (err?.code === "unknown_command") {
        console.debug("LinkerLabs fleet subscription endpoint not registered; backend integration not yet active.");
        set({ isLoading: false });
        return () => {};
      }
      console.warn("WebSocket subscription fallback to polling:", err);
      await fetchFleet();
      return () => {};
    }
  },

  fetchFleet: async (silent: boolean = false) => {
    const { hass } = get();
    if (!hass) return;

    if (!silent) set({ isLoading: true });

    const resp = await callRpc<FleetResponse>(hass, {
      type: "linkerlabs/fleet/get_devices",
    });

    if (resp) {
      const rawNodes = resp.managed_nodes || [];
      const nodes = rawNodes.map(enrichNode);
      const candidates = resp.unmanaged_candidates || [];
      const summary = resp.summary || null;

      set((state) => {
        const { brands, versions } = reconcileSelectedDefaults(
          nodes,
          state.selectedBrands,
          state.selectedVersions
        );
        return {
          fleetNodes: nodes,
          unmanagedCandidates: candidates,
          fleetSummary: summary,
          isLoading: false,
          selectedBrands: brands,
          selectedVersions: versions,
        };
      });
    } else {
      set({ isLoading: false });
    }
  },

  refreshFleet: async () => {
    const { hass, fetchFleet } = get();
    if (!hass) return;

    set({ isRefreshing: true });
    try {
      await callRpc(hass, { type: "linkerlabs/fleet/refresh" });
      await callRpc(hass, { type: "linkerlabs/fleet/probe_node" });
      await fetchFleet(true);
    } catch (err) {
      console.error("Fleet refresh failed:", err);
    } finally {
      set({ isRefreshing: false });
    }
  },

  probeNode: async (entryId?: string) => {
    const { hass, fetchFleet } = get();
    if (!hass) return;

    const msg: Record<string, unknown> = {
      type: "linkerlabs/fleet/probe_node",
    };
    if (entryId) msg.entry_id = entryId;

    await callRpc(hass, msg);
    await fetchFleet(true);
  },

  restartNode: async (nodeIdOrEntryId: string) => {
    const { hass } = get();
    if (!hass) return false;
    const resp = await callRpc<{ success: boolean }>(hass, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: nodeIdOrEntryId,
    });
    return resp?.success ?? false;
  },

  adoptCandidate: async (candidateId: string) => {
    const { hass, unmanagedCandidates, fetchFleet } = get();
    const candidate = unmanagedCandidates.find(
      (c) => c.entry_id === candidateId || c.mac === candidateId
    );
    if (!candidate || !hass) return false;

    const res = await callRpc<{ success: boolean }>(hass, {
      type: "linkerlabs/fleet/adopt_node",
      candidate_id: candidate.entry_id,
      entry_id: candidate.entry_id,
      mac: candidate.mac,
      host: candidate.host,
    });

    if (res && res.success !== false) {
      await fetchFleet(true);
      return true;
    }
    return false;
  },

  requestDiagnostics: async (
    entryId: string,
    options?: { minIntervalMs?: number; timeout?: number; subpath?: string }
  ) => {
    const { minIntervalMs = 0, timeout = 4.0, subpath = "live" } = options || {};
    const state = get();
    const existingNode = state.fleetNodes.find(
      (n) => n.entry_id === entryId || n.node_id === entryId
    );
    const nodeId = existingNode?.node_id || entryId;
    const resolvedEntryId = existingNode?.entry_id || entryId;

    // 1. Stale-While-Revalidate TTL gate: If cached and fresh, return immediately without network
    const lastFetch = state.telemetryTimestamps[resolvedEntryId] || state.telemetryTimestamps[nodeId] || 0;
    if (minIntervalMs > 0 && Date.now() - lastFetch < minIntervalMs) {
      if (existingNode?.advanced_telemetry && Object.keys(existingNode.advanced_telemetry).length > 0) {
        return existingNode.advanced_telemetry;
      }
    }

    // 2. Coalesce in-flight requests: Share pending promise across concurrent mounts
    const activePromise = inFlightFetches.get(resolvedEntryId) || inFlightFetches.get(nodeId);
    if (activePromise) {
      return activePromise;
    }

    // 3. Mark fetching in store for this node (indexed under both keys for seamless UI access)
    set((s) => ({
      isFetchingTelemetry: {
        ...s.isFetchingTelemetry,
        [resolvedEntryId]: true,
        [nodeId]: true,
      },
    }));

    const fetchPromise = (async () => {
      try {
        const { hass } = get();
        // Fallback safety timeout (timeout + 2.0s) so the promise is GUARANTEED never to hang
        const timeoutPromise = new Promise<null>((_, reject) => {
          setTimeout(() => reject(new Error("Telemetry request timeout")), (timeout + 2.0) * 1000);
        });

        const rpcPromise = callRpc<{ diagnostics: Record<string, any>; subpath?: string }>(hass, {
          type: "linkerlabs/node/request_diagnostics",
          entry_id: resolvedEntryId,
          timeout,
          subpath,
        });

        const res = await Promise.race([rpcPromise, timeoutPromise]);
        if (res?.diagnostics) {
          const now = Date.now();
          set((s) => ({
            telemetryTimestamps: {
              ...s.telemetryTimestamps,
              [resolvedEntryId]: now,
              [nodeId]: now,
            },
            fleetNodes: s.fleetNodes.map((n) =>
              n.entry_id === resolvedEntryId || n.node_id === nodeId
                ? enrichNode({ ...n, advanced_telemetry: { ...(n.advanced_telemetry || {}), ...res.diagnostics } })
                : n
            ),
          }));
          return res.diagnostics;
        }
        return null;
      } catch (err) {
        return null;
      } finally {
        inFlightFetches.delete(resolvedEntryId);
        inFlightFetches.delete(nodeId);
        set((s) => ({
          isFetchingTelemetry: {
            ...s.isFetchingTelemetry,
            [resolvedEntryId]: false,
            [nodeId]: false,
          },
        }));
      }
    })();

    inFlightFetches.set(resolvedEntryId, fetchPromise);
    inFlightFetches.set(nodeId, fetchPromise);
    return fetchPromise;
  },

  setVerboseDebug: async (entryId: string, enabled: boolean) => {
    const { hass, fleetNodes } = get();
    const existingNode = fleetNodes.find(
      (n) => n.entry_id === entryId || n.node_id === entryId
    );
    const nodeId = existingNode?.node_id || entryId;
    const resolvedEntryId = existingNode?.entry_id || entryId;

    // Track in-flight state and perform optimistic store update under both keys
    set((state) => ({
      isTogglingVerboseDebug: {
        ...state.isTogglingVerboseDebug,
        [resolvedEntryId]: true,
        [nodeId]: true,
      },
      fleetNodes: state.fleetNodes.map((n) =>
        n.entry_id === resolvedEntryId || n.node_id === nodeId
          ? { ...n, is_verbose_debug: enabled }
          : n
      ),
    }));

    try {
      const res = await callRpc<{ success: boolean; is_verbose_debug: boolean }>(hass, {
        type: "linkerlabs/node/set_verbose_debug",
        entry_id: resolvedEntryId,
        enabled,
      });

      if (res && res.success !== undefined) {
        set((state) => ({
          fleetNodes: state.fleetNodes.map((n) =>
            n.entry_id === resolvedEntryId || n.node_id === nodeId
              ? { ...n, is_verbose_debug: res.is_verbose_debug }
              : n
          ),
        }));
        return res.success;
      }
      return false;
    } finally {
      set((state) => ({
        isTogglingVerboseDebug: {
          ...state.isTogglingVerboseDebug,
          [resolvedEntryId]: false,
          [nodeId]: false,
        },
      }));
    }
  },

  focusNode: async (nodeId: string | null) => {
    const { hass } = get();
    if (!hass) return;
    try {
      await callRpc(hass, {
        type: "linkerlabs/fleet/focus_node",
        node_id: nodeId,
      });
    } catch {
      // Non-fatal fleet cadence optimization
    }
  },

  saveNodeMetadata: async (entryId, metadata) => {
    const { hass } = get();
    const res = await callRpc<{ success: boolean; metadata: Record<string, any> }>(hass, {
      type: "linkerlabs/node/save_metadata",
      entry_id: entryId,
      ...metadata,
    });
    if (res?.success) {
      set((state) => ({
        fleetNodes: state.fleetNodes.map((n) =>
          n.entry_id === entryId || n.node_id === entryId
            ? { ...n, ...metadata }
            : n
        ),
      }));
      return true;
    }
    return false;
  },
});
