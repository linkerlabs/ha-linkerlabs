import { beforeEach, describe, expect, it, vi } from "vitest";
import { createStore } from "zustand/vanilla";
import { createSupportSlice } from "@/store/slices/supportSlice";
import type { RootStore } from "@/store/slices/types";
import type { SupportJob } from "@/features/fleet";
import { makeNode } from "./node.fixture";

const job = (over: Partial<SupportJob> = {}): SupportJob => ({
  job_id: "j1",
  entry_id: "e1",
  phase: "capturing",
  duration_s: 30,
  restart_first: true,
  slices_done: 0,
  slices_total: 0,
  capture_started_at: null,
  capture_ends_at: null,
  files: [],
  size_bytes: 0,
  filename: null,
  expires_at: null,
  error: null,
  issue_url: "https://example.invalid/issues/new",
  ...over,
});

interface Sub {
  msg: Record<string, unknown>;
  options: { resubscribe?: boolean } | undefined;
  push: (data: SupportJob | null) => void;
  unsubscribed: boolean;
}

function setup() {
  const subs: Sub[] = [];
  const listeners: Record<string, () => void> = {};
  const connection = {
    sendMessagePromise: vi.fn(async () => ({})),
    subscribeMessage: vi.fn(async (cb: (d: SupportJob | null) => void, msg: Record<string, unknown>, options?: Sub["options"]) => {
      const sub: Sub = { msg, options, push: cb, unsubscribed: false };
      subs.push(sub);
      return () => {
        sub.unsubscribed = true;
      };
    }),
    addEventListener: vi.fn((event: string, cb: () => void) => {
      listeners[event] = cb;
    }),
  };
  const store = createStore<RootStore>()(
    (set, get, api) => ({ hass: { connection }, ...createSupportSlice(set, get, api) }) as unknown as RootStore
  );
  return { store, subs, listeners, connection };
}

const node = makeNode({ entry_id: "e1" });
const flush = () => new Promise((r) => setTimeout(r, 0));

describe("support subscriptions", () => {
  let ctx = setup();
  beforeEach(() => {
    ctx = setup();
  });

  it("starts a collection without the library's automatic resubscribe", async () => {
    expect(await ctx.store.getState().startSupport(node, 30, "# report", true)).toBeNull();
    const [sub] = ctx.subs;
    expect(sub.msg).toMatchObject({ type: "linkerlabs/support/collect", entry_id: "e1", duration_s: 30, restart_first: true });
    // Otherwise the page would start a new collection (and restart the adapter) by itself after every Home Assistant restart.
    expect(sub.options).toEqual({ resubscribe: false });
  });

  it("follows the job and lets go of the subscription when it is over", async () => {
    await ctx.store.getState().startSupport(node, 30, "", false);
    const [sub] = ctx.subs;
    sub.push(job({ phase: "reading" }));
    expect(ctx.store.getState().supportJobs.e1.phase).toBe("reading");
    sub.push(job({ phase: "ready" }));
    expect(sub.unsubscribed).toBe(false); // ready: still followed, the file may expire
    sub.push(job({ phase: "expired" }));
    expect(sub.unsubscribed).toBe(true);
  });

  it("after a reconnect it only watches, and clears a job the server no longer has", async () => {
    await ctx.store.getState().startSupport(node, 30, "", true);
    const [collect] = ctx.subs;
    collect.push(job({ phase: "capturing" }));

    ctx.listeners.ready(); // Home Assistant restarted and the page reconnected
    await flush();

    expect(collect.unsubscribed).toBe(true);
    const watch = ctx.subs[1];
    expect(watch.msg).toEqual({ type: "linkerlabs/support/watch", entry_id: "e1" }); // read-only: nothing is started
    expect(watch.options).toEqual({ resubscribe: false });
    expect(ctx.subs.filter((s) => s.msg.type === "linkerlabs/support/collect")).toHaveLength(1);

    watch.push(null); // the server has no job for the adapter any more
    expect(ctx.store.getState().supportJobs.e1).toBeUndefined();
  });

  it("listens for the reconnect once per connection, however many adapters are followed", async () => {
    await ctx.store.getState().watchSupport(node);
    await ctx.store.getState().watchSupport(makeNode({ entry_id: "e2" }));
    expect(ctx.connection.addEventListener).toHaveBeenCalledTimes(1);
  });

  it("does not follow the same adapter twice", async () => {
    await ctx.store.getState().watchSupport(node);
    await ctx.store.getState().watchSupport(node);
    expect(ctx.subs).toHaveLength(1);
  });
});
