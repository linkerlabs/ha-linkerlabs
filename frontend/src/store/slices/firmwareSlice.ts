import type { StateCreator } from "zustand";
import type { RootStore, FirmwareSlice } from "./types";
import type { FleetNode } from "@/features/fleet";
import { callRpc } from "../utils/callRpc";

export const createFirmwareSlice: StateCreator<RootStore, [], [], FirmwareSlice> = (set, get) => ({
  selectedBrands: {},
  selectedVersions: {},
  submitting: {},
  errors: {},
  changelogCache: {},

  setSelectedBrand: (key: string, brand: string) => {
    set((state) => {
      const selectedBrands = { ...state.selectedBrands, [key]: brand };
      const updates: Partial<RootStore> = { selectedBrands };

      const node = state.fleetNodes.find(
        (n) => n.node_id === key || n.clean_mac === key || n.entry_id === key
      );
      if (node) {
        const brandKey = brand.toLowerCase();
        const brandVersions = node.brand_available_versions?.[brandKey];
        const versions =
          brandVersions && brandVersions.length > 0
            ? brandVersions
            : brandKey === (node.brand ? node.brand.toLowerCase() : "")
            ? node.available_versions
            : [];
        if (versions.length > 0) {
          updates.selectedVersions = {
            ...state.selectedVersions,
            [key]: versions[0],
          };
        }
      }

      return updates as any;
    });
  },

  setSelectedVersion: (key: string, version: string) => {
    set((state) => ({
      selectedVersions: { ...state.selectedVersions, [key]: version },
    }));
  },

  flashNode: async (node: FleetNode) => {
    const { hass, selectedBrands, selectedVersions, fetchFleet } = get();
    if (!hass?.connection) return;

    const targetBrand = selectedBrands[node.node_id] || node.brand;
    const targetVersion = selectedVersions[node.node_id] || node.latest_version;

    set((state) => ({
      submitting: {
        ...state.submitting,
        [node.node_id]: true,
        [node.entry_id]: true,
      },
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
        submitting: {
          ...state.submitting,
          [node.node_id]: false,
          [node.entry_id]: false,
        },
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

  batchFlash: async (targetVersion?: string, targetBrand?: string, nodeIds?: string[]) => {
    const { hass, fleetNodes, fetchFleet } = get();
    if (!hass) return;

    const targetNodes = nodeIds
      ? fleetNodes.filter((n) => nodeIds.includes(n.node_id))
      : fleetNodes.filter((n) => n.is_online !== false);

    if (targetNodes.length === 0) return;

    const targetNodeIds = targetNodes.map((n) => n.node_id);

    set((state) => {
      const updatedSubmitting = { ...state.submitting };
      for (const node of targetNodes) {
        updatedSubmitting[node.node_id] = true;
        updatedSubmitting[node.entry_id] = true;
      }
      return { submitting: updatedSubmitting };
    });

    try {
      await callRpc<{ success: boolean; queued: number; target_nodes: string[] }>(hass, {
        type: "linkerlabs/fleet/batch_flash",
        node_ids: targetNodeIds,
        target_version: targetVersion,
        target_brand: targetBrand,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      set((state) => {
        const updatedErrors = { ...state.errors };
        for (const node of targetNodes) {
          updatedErrors[node.node_id] = msg;
        }
        return { errors: updatedErrors };
      });
    } finally {
      set((state) => {
        const updatedSubmitting = { ...state.submitting };
        for (const node of targetNodes) {
          updatedSubmitting[node.node_id] = false;
          updatedSubmitting[node.entry_id] = false;
        }
        return { submitting: updatedSubmitting };
      });
    }

    await fetchFleet(true);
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
});
