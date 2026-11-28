import { describe, expect, it } from "vitest";
import { TRIAL_HINT, nodeBusy } from "@/features/devices/busy";
import { REASON_COPY } from "@/features/devices/copy";
import { rollbackReasonLabel, sealReasonLabel, wifiGateView } from "@/features/devices/firmwareReasons";
import { buildDiagnostics } from "@/features/devices/diagnostics/diagnosticsModel";
import { makeNode } from "./node.fixture";

describe("nodeBusy: the one definition of 'something is changing the adapter'", () => {
  it("is false for a settled adapter", () => {
    expect(nodeBusy(makeNode())).toBe(false);
  });

  it.each([
    ["an install", { ota_in_progress: true }],
    ["a maintenance action", { action_in_progress: true }],
    ["a firmware trial", { trial_active: true }],
  ])("is true during %s", (_label, over) => {
    expect(nodeBusy(makeNode(over))).toBe(true);
  });

  it("is true while a connection recipe is applying or waiting for the AC", () => {
    const recipe = (state: string) => makeNode({ recipe: { state } as never });
    expect(nodeBusy(recipe("applying"))).toBe(true);
    expect(nodeBusy(recipe("awaiting_ac"))).toBe(true);
    expect(nodeBusy(recipe("idle"))).toBe(false);
  });

  it("explains the wait", () => {
    expect(TRIAL_HINT).toContain("verified");
  });
});

describe("rollback reasons", () => {
  it("words the reasons the firmware names", () => {
    expect(rollbackReasonLabel("reset_during_trial")).toContain("power cut");
    expect(rollbackReasonLabel("dram_fragmentation")).toBe("Health check failed (memory fragmented)");
  });

  it("shows a reason it does not know as the board sent it, and nothing for no reason", () => {
    expect(rollbackReasonLabel("brand_new_reason")).toBe("brand_new_reason");
    expect(rollbackReasonLabel("none")).toBeNull();
    expect(rollbackReasonLabel(undefined)).toBeNull();
  });

  it("puts the reason in the rolled-back explanation", () => {
    const text = REASON_COPY.rolled_back.fix({
      port: null,
      params: { attempted_version: "v2.0.0", reason: "wifi_cannot_associate" },
    });
    expect(text).toContain("v2.0.0");
    expect(text).toContain("Could not join your Wi-Fi");
    expect(REASON_COPY.rolled_back.fix({ port: null, params: {} })).not.toContain("Reason:");
  });
});

describe("Wi-Fi verdict and seal reason", () => {
  it("words each verdict, flags the ones needing attention, and passes unknown ones through", () => {
    expect(wifiGateView("connected")).toMatchObject({ label: "Connected", ok: true });
    expect(wifiGateView("credentials_changed")).toMatchObject({ tone: "warn" });
    expect(wifiGateView("wifi_cannot_associate")).toMatchObject({ tone: "fault" });
    expect(wifiGateView("something_new")).toEqual({ label: "something_new" });
    expect(wifiGateView(undefined)).toBeNull();
  });

  it("words how the image was sealed, and says nothing when it was not", () => {
    expect(sealReasonLabel("probation_passed")).toBe("Passed its trial");
    expect(sealReasonLabel("router_absent")).toContain("router not visible");
    expect(sealReasonLabel(undefined)).toBeNull();
  });
});

describe("diagnostics", () => {
  const hass = {} as never;
  const field = (node: ReturnType<typeof makeNode>, key: string) =>
    buildDiagnostics(node, hass)
      .flatMap((s) => s.fields)
      .find((f) => f.key === key);

  it("takes the running partition from the node, never from a stale telemetry slice", () => {
    const node = makeNode({ active_slot: "ota_1", advanced_telemetry: { running_slot: "ota_0" } });
    expect(field(node, "slot")?.value).toBe("ota_1");
  });

  it("shows the Wi-Fi verdict with its tone, and the trial while it runs", () => {
    const node = makeNode({
      trial_active: true,
      trial_remaining_s: 12,
      advanced_telemetry: { wifi_gate: "router_absent", seal_reason: "probation_passed" },
    });
    expect(field(node, "wifi_check")).toMatchObject({ label: "Wi‑Fi check", value: "Router not visible", tone: "warn" });
    expect(field(node, "trial")?.value).toContain("12 s left");
    expect(field(node, "sealed")?.value).toBe("Passed its trial");
  });

  it("leaves the trial and Wi-Fi rows empty when the board reported nothing", () => {
    const node = makeNode();
    expect(field(node, "wifi_check")?.value).toBeNull();
    expect(field(node, "trial")?.value).toBeNull();
  });
});
