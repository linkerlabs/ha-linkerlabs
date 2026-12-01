import type { StateCreator } from "zustand";
import type { RootStore, SupportSlice } from "./types";
import type { SupportJob } from "@/features/fleet";

/** One live subscription per adapter, kept until the job is over: closing the dialog never stops following it. */
const subscriptions = new Map<string, () => void>();

const FINAL = new Set<SupportJob["phase"]>(["failed", "cancelled", "expired"]);

function message(err: unknown): string {
  const e = err as { message?: string };
  return e?.message || String(err);
}

export const createSupportSlice: StateCreator<RootStore, [], [], SupportSlice> = (set, get) => {
  const release = (entryId: string) => {
    subscriptions.get(entryId)?.();
    subscriptions.delete(entryId);
  };

  const onJob = (job: SupportJob) => {
    set((s) => ({ supportJobs: { ...s.supportJobs, [job.entry_id]: job } }));
    if (FINAL.has(job.phase)) release(job.entry_id);
  };

  const follow = async (entryId: string, msg: Record<string, unknown>): Promise<string | null> => {
    const { hass } = get();
    if (!hass?.connection) return "Not connected to Home Assistant";
    release(entryId);
    try {
      const unsubscribe = await hass.connection.subscribeMessage<SupportJob>(onJob, msg);
      subscriptions.set(entryId, unsubscribe);
      return null;
    } catch (err) {
      return message(err);
    }
  };

  return {
    supportJobs: {},

    startSupport: (node, durationS, report, restartFirst) =>
      follow(node.entry_id, {
        type: "linkerlabs/support/collect",
        entry_id: node.entry_id,
        duration_s: durationS,
        restart_first: restartFirst,
        report,
        client: { user_agent: typeof navigator === "undefined" ? null : navigator.userAgent },
      }),

    watchSupport: async (node) => {
      if (subscriptions.has(node.entry_id)) return; // already following
      await follow(node.entry_id, { type: "linkerlabs/support/watch", entry_id: node.entry_id });
    },

    cancelSupport: async (node) => {
      const { hass } = get();
      if (!hass?.connection) return;
      try {
        await hass.connection.sendMessagePromise({ type: "linkerlabs/support/cancel", entry_id: node.entry_id });
      } catch {
        /* the job's own events say what happened */
      }
    },

    forgetSupport: (node) => {
      release(node.entry_id);
      set((s) => {
        const { [node.entry_id]: _gone, ...rest } = s.supportJobs;
        return { supportJobs: rest };
      });
    },
  };
};
