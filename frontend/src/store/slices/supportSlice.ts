import type { StateCreator } from "zustand";
import type { RootStore, SupportSlice } from "./types";
import type { SupportJob } from "@/features/fleet";

const FINAL = new Set<SupportJob["phase"]>(["failed", "cancelled", "expired"]);

function message(err: unknown): string {
  const e = err as { message?: string };
  return e?.message || String(err);
}

export const createSupportSlice: StateCreator<RootStore, [], [], SupportSlice> = (set, get) => {
  /** One live subscription per adapter, kept until the job is over: closing the dialog never stops following it. */
  const subscriptions = new Map<string, () => void>();
  /** Connections that already have the reconnect listener (one per connection, not per subscription). */
  const listening = new WeakSet<object>();

  const release = (entryId: string) => {
    subscriptions.get(entryId)?.();
    subscriptions.delete(entryId);
  };

  const forget = (entryId: string) => {
    release(entryId);
    set((s) => {
      const { [entryId]: _gone, ...rest } = s.supportJobs;
      return { supportJobs: rest };
    });
  };

  const onJob = (entryId: string) => (job: SupportJob | null) => {
    // `null`: the server has no job for this adapter (Home Assistant restarted while one was shown as running).
    if (job === null) return forget(entryId);
    set((s) => ({ supportJobs: { ...s.supportJobs, [job.entry_id]: job } }));
    if (FINAL.has(job.phase)) release(job.entry_id);
  };

  /**
   * Subscribe, WITHOUT the library's automatic resubscribe. The websocket library re-sends a subscription's message when
   * the connection comes back; for `support/collect` that message STARTS a collection (and may restart the adapter), so a
   * page left open across a Home Assistant restart would start one by itself. After a reconnect we only WATCH (read-only).
   */
  const follow = async (entryId: string, msg: Record<string, unknown>): Promise<string | null> => {
    const { hass } = get();
    if (!hass?.connection) return "Not connected to Home Assistant";
    release(entryId);
    try {
      const unsubscribe = await hass.connection.subscribeMessage<SupportJob | null>(onJob(entryId), msg, {
        resubscribe: false,
      });
      subscriptions.set(entryId, unsubscribe);
      listenForReconnect();
      return null;
    } catch (err) {
      return message(err);
    }
  };

  const watchEntry = async (entryId: string) => {
    if (subscriptions.has(entryId)) return; // already following
    await follow(entryId, { type: "linkerlabs/support/watch", entry_id: entryId });
  };

  const listenForReconnect = () => {
    const connection = get().hass?.connection;
    if (!connection?.addEventListener || listening.has(connection)) return;
    listening.add(connection);
    connection.addEventListener("ready", () => {
      // The server forgot every job when it restarted: look again at what it really has for the adapters we showed.
      for (const entryId of [...subscriptions.keys()]) {
        release(entryId);
        void watchEntry(entryId);
      }
    });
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

    watchSupport: (node) => watchEntry(node.entry_id),

    cancelSupport: async (node) => {
      const { hass } = get();
      if (!hass?.connection) return;
      try {
        await hass.connection.sendMessagePromise({ type: "linkerlabs/support/cancel", entry_id: node.entry_id });
      } catch {
        /* the job's own events say what happened */
      }
    },

    forgetSupport: (node) => forget(node.entry_id),
  };
};
