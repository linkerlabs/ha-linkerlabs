import { describe, expect, it } from "vitest";
import { nodeBusy } from "@/features/devices/busy";
import { needsRs485, planFor } from "@/features/devices/brandPlan";
import { effectiveStep, finishView, initialStep } from "@/features/setup/model";
import type { CatalogBrand, NodeSetup } from "@/features/fleet";
import { makeNode } from "./node.fixture";

const setup = (over: Partial<NodeSetup>): { setup: NodeSetup } => ({
  setup: { supported: true, state: "virgin", needs_onboarding: true, phase: "idle", can_reset_full: true, ...over },
});

describe("setup dialog: where it starts and what it shows", () => {
  it("starts at the brand choice on a settled virgin adapter", () => {
    expect(initialStep(makeNode(setup({})))).toBe("pick");
  });

  it("picks an install up again when reopened mid-install or during the trial", () => {
    expect(initialStep(makeNode({ ...setup({}), ota_in_progress: true }))).toBe("installing");
    expect(initialStep(makeNode({ ...setup({}), trial_active: true }))).toBe("installing");
  });

  it("goes straight to the last step while the board is being told", () => {
    expect(initialStep(makeNode(setup({ phase: "completing" })))).toBe("finishing");
  });

  it("is done as soon as the board states configured, whatever step the dialog was on", () => {
    const done = makeNode(setup({ state: "configured", needs_onboarding: false }));
    for (const step of ["pick", "confirm", "installing", "finishing", "install_failed"] as const) {
      expect(effectiveStep(done, step)).toBe("done");
    }
    expect(effectiveStep(makeNode(setup({})), "confirm")).toBe("confirm");
  });

  it("finishing: verifying on probation, working, failed, or ready for the one-click finish", () => {
    expect(finishView(makeNode({ ...setup({}), trial_active: true }))).toBe("verifying");
    expect(finishView(makeNode(setup({ phase: "completing" })))).toBe("completing");
    expect(finishView(makeNode(setup({ phase: "failed" })))).toBe("failed");
    expect(finishView(makeNode(setup({})))).toBe("ready");
  });
});

describe("nodeBusy and the setup", () => {
  it("is busy while the board is being told or reset, not while a failed attempt waits for a retry", () => {
    expect(nodeBusy(makeNode(setup({ phase: "completing" })))).toBe(true);
    expect(nodeBusy(makeNode(setup({ phase: "resetting" })))).toBe(true);
    expect(nodeBusy(makeNode(setup({ phase: "failed" })))).toBe(false);
  });
});

describe("brand plan (shared by Change AC and the setup)", () => {
  const release = { version: "1.0.0" } as never;
  const brand = (targets: Record<string, unknown>) => ({ key: "daikin", targets }) as unknown as CatalogBrand;

  it("uses the track's target, or the early access one when the track has none", () => {
    expect(planFor(brand({ stable: release, prerelease: null }), { track: "stable" })).toMatchObject({
      channel: "stable",
      needsEarlyAccess: false,
    });
    expect(planFor(brand({ stable: null, prerelease: release }), { track: "stable" })).toMatchObject({
      channel: "prerelease",
      needsEarlyAccess: true,
    });
    expect(planFor(brand({ stable: null, prerelease: null }), { track: "stable" })).toBeNull();
  });

  it("marks Hisense only as experimental (RS485)", () => {
    expect(needsRs485({ key: "hisense" })).toBe(true);
    for (const key of ["mitsubishi", "daikin", "midea", "panasonic"]) expect(needsRs485({ key })).toBe(false);
  });
});
