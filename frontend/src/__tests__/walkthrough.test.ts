import { describe, expect, it } from "vitest";
import type { FleetNode, UnmanagedCandidate } from "@/features/fleet";
import {
  HELP_AFTER_MS,
  HELP_ITEMS,
  acSetupPending,
  findAdded,
  macKey,
  phaseFor,
  showHelp,
  stepIndex,
} from "@/features/devices/addAdapter/walkthrough";

const candidate = (mac = "88:f1:55:92:c2:d4"): UnmanagedCandidate =>
  ({ entry_id: "c1", title: "openhvac-92c2d4", host: "", mac, brand: "", stage: "esphome_pending" }) as UnmanagedCandidate;
const node = (over: Partial<FleetNode> = {}): FleetNode =>
  ({ mac: "88:F1:55:92:C2:D4", health: "ok", setup: { needs_onboarding: false }, ...over }) as unknown as FleetNode;

describe("macKey / findAdded", () => {
  it("compares MACs in any notation", () => {
    expect(macKey("88:F1:55:92:C2:D4")).toBe("88f15592c2d4");
    expect(findAdded([node()], "88f15592c2d4")?.mac).toBe("88:F1:55:92:C2:D4");
    expect(findAdded([node()], "aa:bb:cc:dd:ee:ff")).toBeNull();
    expect(findAdded([node()], null)).toBeNull();
    expect(findAdded([node()], "")).toBeNull();
  });
});

describe("phaseFor", () => {
  const base = { candidates: [] as UnmanagedCandidate[], nodes: [] as FleetNode[], addedMac: null, named: false };

  it("waits for the adapter while nothing has been found", () => {
    expect(phaseFor(base)).toBe("find");
  });

  it("offers a found adapter to add, whatever it was before", () => {
    expect(phaseFor({ ...base, candidates: [candidate()] })).toBe("add");
  });

  it("stays on add right after Add until the card arrives", () => {
    expect(phaseFor({ ...base, addedMac: "88:f1:55:92:c2:d4" })).toBe("add");
  });

  it("asks for a name once the adapter is a node, then for the AC brand, then it is done", () => {
    const added = { ...base, addedMac: "88:f1:55:92:c2:d4" };
    const pending = node({ health: "not_configured" });
    expect(phaseFor({ ...added, nodes: [pending] })).toBe("name");
    expect(phaseFor({ ...added, nodes: [pending], named: true })).toBe("setup");
    expect(phaseFor({ ...added, nodes: [node()], named: true })).toBe("done");
  });
});

describe("acSetupPending", () => {
  it("follows the card's own rule", () => {
    expect(acSetupPending(node({ health: "not_configured" }))).toBe(true);
    expect(acSetupPending(node({ setup: { needs_onboarding: true } as FleetNode["setup"] }))).toBe(true);
    expect(acSetupPending(node())).toBe(false);
  });
});

describe("steps and help", () => {
  it("numbers the steps and puts done after the last", () => {
    expect([stepIndex("find"), stepIndex("add"), stepIndex("name"), stepIndex("setup"), stepIndex("done")]).toEqual([0, 1, 2, 3, 4]);
  });

  it("offers the checklist only after the wait", () => {
    expect(showHelp(HELP_AFTER_MS - 1)).toBe(false);
    expect(showHelp(HELP_AFTER_MS)).toBe(true);
  });

  it("ends the checklist with the way in by address", () => {
    expect(HELP_ITEMS.at(-1)?.link?.href).toContain("add?domain=linkerlabs");
  });
});

import { ADD_DEEP_LINK, wantsAddDialog, withoutAddParam } from "@/features/devices/addAdapter/walkthrough";

describe("deep link", () => {
  it("opens the dialog only for add=1", () => {
    expect(wantsAddDialog("?add=1")).toBe(true);
    expect(wantsAddDialog("?x=2&add=1")).toBe(true);
    expect(wantsAddDialog("?add=0")).toBe(false);
    expect(wantsAddDialog("")).toBe(false);
    expect(ADD_DEEP_LINK).toBe("/openhvac?add=1");
  });

  it("drops add and keeps the rest", () => {
    expect(withoutAddParam("?add=1")).toBe("");
    expect(withoutAddParam("?x=2&add=1")).toBe("?x=2");
  });
});

import { acAnswering } from "@/features/setup/model";

describe("acAnswering", () => {
  it("does not warn when the verdict is simply unknown", () => {
    expect(acAnswering(node({ ac_response: null } as Partial<FleetNode>))).toBe(true);
    expect(acAnswering(node({ ac_response: "ok" } as Partial<FleetNode>))).toBe(true);
  });
  it("warns on a recorded silence or a dead bus", () => {
    expect(acAnswering(node({ ac_response: "none" } as Partial<FleetNode>))).toBe(false);
    expect(acAnswering(node({ ac_response: null, health: "no_ac_response" } as Partial<FleetNode>))).toBe(false);
  });
});
