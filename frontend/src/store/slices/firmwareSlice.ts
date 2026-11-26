import type { StateCreator } from "zustand";
import type { RootStore, FirmwareSlice } from "./types";
import type { FleetNode, ReleaseChannel } from "@/features/fleet";
import { callRpc } from "../utils/callRpc";
import { selectUpdatableNodes } from "../selectors";

export const createFirmwareSlice: StateCreator<RootStore, [], [], FirmwareSlice> = (set, get) => ({
  submitting: {},
  errors: {},
  changelogCache: {},

  flashNode: async (node: FleetNode, targetBrand: string, targetVersion: string) => {
    const { hass, fetchFleet } = get();
    if (!hass?.connection) return false;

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
      return true;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      set((state) => ({ errors: { ...state.errors, [node.node_id]: msg } }));
      return false;
    } finally {
      set((state) => ({ submitting: { ...state.submitting, [node.node_id]: false } }));
    }
  },

  updateNode: async (node: FleetNode) => {
    const { flashNode } = get();
    if (!node.brand || !node.update?.available || !node.update.to_version) return false;
    return flashNode(node, node.brand, node.update.to_version);
  },

  setNodeChannel: async (node: FleetNode, channel: ReleaseChannel | null) => {
    const { hass, fetchFleet } = get();
    const res = await callRpc<{ success: boolean }>(hass, {
      type: "linkerlabs/fleet/set_node_channel",
      entry_id: node.entry_id,
      channel,
    });
    await fetchFleet(true);
    return Boolean(res?.success);
  },

  rollbackNode: async (nodeIdOrEntryId: string) => {
    const { hass, fleetNodes, fetchFleet } = get();
    const node = fleetNodes.find(
      (n) => n.node_id === nodeIdOrEntryId || n.entry_id === nodeIdOrEntryId
    );
    if (!node || !hass) return false;

    const res = await callRpc<{ success: boolean }>(hass, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: node.entry_id,
      node_id: node.node_id,
    });

    if (res && res.success !== false) {
      await fetchFleet(true);
      return true;
    }
    return false;
  },

  dismissRollbackAlert: async (nodeIdOrEntryId: string) => {
    const { hass, fleetNodes, fetchFleet } = get();
    const node = fleetNodes.find(
      (n) => n.node_id === nodeIdOrEntryId || n.entry_id === nodeIdOrEntryId
    );
    if (!node || !hass) return false;

    // Optimistically clear active rollback alert in local store
    set((state) => ({
      fleetNodes: state.fleetNodes.map((n) =>
        n.node_id === node.node_id
          ? {
              ...n,
              rollback_alert: {
                ...(n.rollback_alert || { active: false }),
                active: false,
                dismissed_at: new Date().toISOString(),
              },
            }
          : n
      ),
    }));

    const res = await callRpc<{ success: boolean }>(hass, {
      type: "linkerlabs/fleet/dismiss_rollback_alert",
      entry_id: node.entry_id,
      node_id: node.node_id,
    });

    if (res && res.success !== false) {
      await fetchFleet(true);
      return true;
    }
    return false;
  },

  cancelFlash: async (nodeIdOrEntryId: string) => {
    const { hass, fleetNodes, fetchFleet } = get();
    const node = fleetNodes.find(
      (n) => n.node_id === nodeIdOrEntryId || n.entry_id === nodeIdOrEntryId
    );
    if (!node || !hass) return false;

    const res = await callRpc<{ success: boolean }>(hass, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: node.entry_id,
      node_id: node.node_id,
    });

    if (res && res.success !== false) {
      await fetchFleet(true);
      return true;
    }
    return false;
  },

  updateAll: async () => {
    const { hass, fleetNodes, fetchFleet } = get();
    // The backend owns "what is updatable" (node.update); send exactly that list.
    const targets = selectUpdatableNodes(fleetNodes);
    const nodeIds = targets.map((n) => n.node_id);
    if (!hass || nodeIds.length === 0) return;

    set((state) => {
      const submitting = { ...state.submitting };
      for (const n of targets) submitting[n.node_id] = true;
      return { submitting };
    });

    try {
      await callRpc(hass, { type: "linkerlabs/fleet/batch_flash", node_ids: nodeIds });
    } finally {
      set((state) => {
        const submitting = { ...state.submitting };
        for (const n of targets) submitting[n.node_id] = false;
        return { submitting };
      });
      await fetchFleet(true);
    }
  },

  getReleaseNotes: async (version?: string, brand?: string) => {
    const { hass, changelogCache } = get();
    const ver = version || "latest";
    const cacheKey = brand ? `${brand}/${ver}` : ver;

    if (changelogCache[cacheKey]) {
      return changelogCache[cacheKey];
    }

    const res = await callRpc<{ release_notes: string }>(hass, {
      type: "linkerlabs/fleet/get_release_notes",
      version: ver,
      brand: brand || undefined,
    });

    if (res && res.release_notes) {
      set((state) => ({
        changelogCache: {
          ...state.changelogCache,
          [cacheKey]: res.release_notes,
        },
      }));
      return res.release_notes;
    }
    return null;
  },

  applyRecipe: async (node, target) => {
    const msg: Record<string, unknown> = { type: "linkerlabs/node/apply_recipe", entry_id: node.entry_id };
    if ("recipeId" in target) msg.recipe_id = target.recipeId;
    else msg.custom = target.custom;
    return sendRecipeCommand(get, msg);
  },

  revertRecipe: async (node) =>
    sendRecipeCommand(get, { type: "linkerlabs/node/revert_recipe", entry_id: node.entry_id }),

  useDefaultRecipe: async (node) =>
    sendRecipeCommand(get, { type: "linkerlabs/node/use_default_recipe", entry_id: node.entry_id }),
});

/** Recipe commands return at once; progress arrives via node_updated. Resolves to an error or null. */
async function sendRecipeCommand(get: () => RootStore, msg: Record<string, unknown>): Promise<string | null> {
  const { hass, fetchFleet } = get();
  if (!hass?.connection) return "Not connected to Home Assistant";
  try {
    await hass.connection.sendMessagePromise(msg);
    await fetchFleet(true);
    return null;
  } catch (err: unknown) {
    const e = err as { message?: string };
    return e?.message || String(err);
  }
}
