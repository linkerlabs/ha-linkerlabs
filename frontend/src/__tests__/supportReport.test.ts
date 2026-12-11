import { describe, expect, it } from "vitest";
import { buildSupportReport } from "@/features/devices/diagnostics/supportReport";
import { makeNode } from "./node.fixture";

describe("buildSupportReport", () => {
  const node = makeNode({
    name: "Living Room",
    area: "Secret Area",
    custom_notes: "private note",
    location_tag: "attic",
    health: "no_ac_response",
    health_reasons: [{ code: "cable_disconnected", severity: "fault", params: {} }],
    advanced_telemetry: { commit: "3ec79f6-dirty", official_build: true, wifi_rssi: -62, uptime_s: 90 },
  });
  const report = buildSupportReport(node, null);

  it("leads with the facts support asks for first", () => {
    expect(report).toMatch(/^# OpenHVAC support report/);
    expect(report).toContain("## Health");
    expect(report).toContain("cable_disconnected [fault]");
    expect(report).toContain("- Build: Local build");
    expect(report).toContain("3ec79f6 (uncommitted changes)");
  });

  it("includes every diagnostics section and the raw telemetry", () => {
    expect(report).toContain("## Connection");
    expect(report).toContain("## Raw telemetry");
    expect(report).toContain('"wifi_rssi": -62');
  });

  it("leaves personal fields out", () => {
    expect(report).not.toContain("Living Room");
    expect(report).not.toContain("Secret Area");
    expect(report).not.toContain("private note");
    expect(report).not.toContain("attic");
  });

  it("prints a dash for missing values instead of inventing them", () => {
    expect(report).toContain("- Model: —");
  });

  it("reports the setup state and the settings storage when the board states them", () => {
    const stated = buildSupportReport(
      makeNode({
        setup: { supported: true, state: "virgin", needs_onboarding: true, phase: "idle", can_reset_full: true },
        advanced_telemetry: { nvs_used: 41, nvs_total: 504, nvs_ns: 6 },
      }),
      null
    );
    expect(stated).toContain("- Setup: Not done yet");
    expect(stated).toContain("- Settings storage: 41 of 504 entries used · 6 groups");
  });

  it("prints a dash for the storage the board could not read", () => {
    expect(report).toContain("- Settings storage: —");
    expect(report).toContain("- Setup: Done");
  });
});
