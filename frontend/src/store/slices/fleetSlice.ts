import type { StateCreator } from "zustand";
import type { RootStore, FleetSlice } from "./types";
import type { ActivityEntry, RestartHistory, AdoptOutcome, FleetResponse, FleetWebSocketEvent } from "@/features/fleet";
import { errorCode } from "@/core/utils";
import { applyFleetEvent } from "../fleetEvents";
import { callRpc } from "../utils/callRpc";
import { sendNodeCommand } from "../utils/nodeCommand";

// Module-level in-flight request tracker to coalesce concurrent fetches across component mounts
const inFlightFetches = new Map<string, Promise<Record<string, unknown> | null>>();

export const createFleetSlice: StateCreator<RootStore, [], [], FleetSlice> = (set, get) => ({
  fleetNodes: [],
  unmanagedCandidates: [],
  fleetSummary: null,
  catalog: null,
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

          set((state) => applyFleetEvent(state, event));
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
      return unsub;
    } catch (err) {
      if (errorCode(err) === "unknown_command") {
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
      const nodes = resp.managed_nodes || [];
      const candidates = resp.unmanaged_candidates || [];
      const summary = resp.summary || null;

      set((state) => ({
        fleetNodes: nodes,
        unmanagedCandidates: candidates,
        fleetSummary: summary,
        catalog: resp.catalog ?? state.catalog,
        isLoading: false,
      }));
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

  dismissFailure: async (node, process) => {
    const { hass } = get();
    if (!hass) return false;
    set((state) => ({
      fleetNodes: state.fleetNodes.map((n) => {
        if (n.entry_id !== node.entry_id) return n;
        const { [process]: _dismissed, ...rest } = n.failures;
        return { ...n, failures: rest };
      }),
    }));
    const res = await callRpc<{ success: boolean }>(hass, {
      type: "linkerlabs/fleet/dismiss_failure",
      entry_id: node.entry_id,
      process,
    });
    return res?.success ?? false;
  },

  adoptCandidate: async (candidateId: string, areaId?: string) => {
    const { hass, fetchFleet } = get();
    if (!hass) return "failed";
    const res = await callRpc<{ outcome: AdoptOutcome }>(hass, {
      type: "linkerlabs/fleet/adopt_node",
      candidate_id: candidateId,
      ...(areaId ? { area_id: areaId } : {}),
    });
    await fetchFleet(true);
    return res?.outcome ?? "failed";
  },

  removeNode: (node) => sendNodeCommand(get, { type: "linkerlabs/fleet/remove_node", entry_id: node.entry_id }),

  renameNode: (node, name) =>
    sendNodeCommand(get, { type: "linkerlabs/fleet/rename_node", entry_id: node.entry_id, name }),

  fetchActivity: async (entryId, options) => {
    const { hass } = get();
    if (!hass) return [];
    const res = await callRpc<{ entries: ActivityEntry[] }>(hass, {
      type: "linkerlabs/fleet/get_activity",
      entry_id: entryId,
      limit: options?.limit ?? 150,
      ...(options?.source ? { source: options.source } : {}),
    });
    return res?.entries ?? [];
  },

  fetchRestarts: async (entryId) => {
    const { hass } = get();
    if (!hass) return null;
    return (await callRpc<RestartHistory>(hass, { type: "linkerlabs/node/get_restarts", entry_id: entryId })) ?? null;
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
                ? // The reply is the node's complete telemetry state: replace, never merge over keys it left out.
                  { ...n, advanced_telemetry: { ...res.diagnostics } }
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
