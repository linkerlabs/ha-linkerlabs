import { beforeEach, describe, expect, it } from "vitest";
import { createStore } from "zustand/vanilla";
import { createUISlice } from "@/store/slices/uiSlice";
import type { RootStore } from "@/store/slices/types";

// The real store pulls in zustand's React bindings; the UI slice only needs `fleetNodes` and `probeNode`.
const makeStore = () =>
  createStore<RootStore>()(
    (set, get, api) =>
      ({
        fleetNodes: [],
        probeNode: async () => {},
        ...createUISlice(set, get, api),
      }) as unknown as RootStore
  );

let store = makeStore();
const useOpenHVACStore = { getState: () => store.getState() };
const reset = () => {
  store = makeStore();
};

describe("detail tab requests (card terminal button)", () => {
  beforeEach(reset);

  it("opens the dialog on the requested tab", () => {
    useOpenHVACStore.getState().openDetail("n1", "terminal");
    expect(useOpenHVACStore.getState().detailNodeId).toBe("n1");
    expect(useOpenHVACStore.getState().requestedTab).toEqual({ nodeId: "n1", tab: "terminal" });
  });

  it("a plain open requests nothing, and closing clears any pending request", () => {
    useOpenHVACStore.getState().openDetail("n1");
    expect(useOpenHVACStore.getState().requestedTab).toBeNull();
    useOpenHVACStore.getState().openDetail("n1", "terminal");
    useOpenHVACStore.getState().openDetail(null);
    expect(useOpenHVACStore.getState().requestedTab).toBeNull();
  });

  it("expands the card inline on the requested tab, and keeps it expanded", () => {
    useOpenHVACStore.getState().showDetailTab("n1", "terminal");
    expect(useOpenHVACStore.getState().expandedNodes.has("n1")).toBe(true);
    expect(useOpenHVACStore.getState().requestedTab).toEqual({ nodeId: "n1", tab: "terminal" });

    useOpenHVACStore.getState().takeRequestedTab("n1");
    useOpenHVACStore.getState().showDetailTab("n1", "terminal");
    expect(useOpenHVACStore.getState().expandedNodes.has("n1")).toBe(true); // never toggled closed
  });

  it("a request is one-shot and only for the node it names", () => {
    useOpenHVACStore.getState().showDetailTab("n1", "terminal");
    expect(useOpenHVACStore.getState().takeRequestedTab("n2")).toBeNull();
    expect(useOpenHVACStore.getState().requestedTab).not.toBeNull();
    expect(useOpenHVACStore.getState().takeRequestedTab("n1")).toBe("terminal");
    expect(useOpenHVACStore.getState().takeRequestedTab("n1")).toBeNull();
  });
});
