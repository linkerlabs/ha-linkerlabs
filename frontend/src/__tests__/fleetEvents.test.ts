import { describe, expect, it } from "vitest";
import { applyFleetEvent, matchesNode, type FleetData } from "@/store/fleetEvents";
import type { FleetWebSocketEvent } from "@/features/fleet";
import { makeNode } from "./node.fixture";

const base = (over: Partial<FleetData> = {}): FleetData => ({
  fleetNodes: [makeNode()],
  unmanagedCandidates: [],
  fleetSummary: null,
  catalog: null,
  isLoading: true,
  ...over,
});

// The wire shapes are narrower than the test needs to spell out.
const ev = (e: unknown) => e as FleetWebSocketEvent;

describe("matchesNode", () => {
  const n = makeNode();
  it("matches by node id, entry id, or an id embedding the MAC", () => {
    expect(matchesNode(n, "openhvac-aabbcc")).toBe(true);
    expect(matchesNode(n, "other", "e1")).toBe(true);
    expect(matchesNode(n, "openhvac-AABBCCDDEEFF")).toBe(true);
  });
  it("rejects unrelated ids", () => {
    expect(matchesNode(n, "nope", "e9")).toBe(false);
  });
});

describe("applyFleetEvent", () => {
  it("replaces the fleet on a snapshot and stops loading", () => {
    const out = applyFleetEvent(base(), ev({ event: "snapshot", data: { managed_nodes: [], unmanaged_candidates: [] } }));
    expect(out.fleetNodes).toEqual([]);
    expect(out.isLoading).toBe(false);
  });

  it("applies ota_progress only to the matching node", () => {
    const state = base({ fleetNodes: [makeNode(), makeNode({ entry_id: "e2", node_id: "openhvac-112233", clean_mac: "112233445566" })] });
    const out = applyFleetEvent(
      state,
      ev({ event: "ota_progress", data: { node_id: "x", entry_id: "e2", in_progress: true, progress: 40, status: "Flashing", state: "flashing" } })
    );
    expect(out.fleetNodes![0]).toBe(state.fleetNodes[0]);
    expect(out.fleetNodes![1]).toMatchObject({ ota_in_progress: true, ota_state: "flashing", ota_progress: 40 });
  });

  it("clears ota_in_progress when the update finishes, and never invents flash_status", () => {
    const state = base({ fleetNodes: [makeNode({ ota_in_progress: true, flash_status: "verifying" })] });
    const out = applyFleetEvent(
      state,
      ev({ event: "ota_progress", data: { node_id: "openhvac-aabbcc", in_progress: false, progress: 100, status: "Done", state: "completed" } })
    );
    expect(out.fleetNodes![0]).toMatchObject({ ota_in_progress: false, flash_status: "verifying" });
  });

  it("keeps maintenance actions out of ota_in_progress", () => {
    const out = applyFleetEvent(
      base(),
      ev({ event: "action_progress", data: { node_id: "openhvac-aabbcc", in_progress: true, progress: 10, status: "Restarting", state: "restarting" } })
    );
    expect(out.fleetNodes![0]).toMatchObject({ action_in_progress: true, ota_in_progress: false });
  });

  it("adds a new node, replaces a known one, and removes an unregistered one", () => {
    const added = applyFleetEvent(base(), ev({ event: "node_registered", data: { node: makeNode({ node_id: "n2" }) } }));
    expect(added.fleetNodes).toHaveLength(2);
    const replaced = applyFleetEvent(base(), ev({ event: "node_updated", data: { node: makeNode({ name: "Renamed" }) } }));
    expect(replaced.fleetNodes).toHaveLength(1);
    expect(replaced.fleetNodes![0].name).toBe("Renamed");
    const removed = applyFleetEvent(base(), ev({ event: "node_unregistered", data: { node_id: "openhvac-aabbcc" } }));
    expect(removed.fleetNodes).toEqual([]);
  });

  it("updates presence and telemetry", () => {
    const status = applyFleetEvent(base(), ev({ event: "node_status", data: { node_id: "openhvac-aabbcc", is_online: false } }));
    expect(status.fleetNodes![0].is_online).toBe(false);
    const tele = applyFleetEvent(base(), ev({ event: "telemetry_updated", data: { node_id: "e1", advanced_telemetry: { wifi_rssi: -60 } } }));
    expect(tele.fleetNodes![0].advanced_telemetry).toEqual({ wifi_rssi: -60 });
  });

  it("ignores events it does not know", () => {
    expect(applyFleetEvent(base(), ev({ event: "something_new", data: {} }))).toEqual({});
  });
});
