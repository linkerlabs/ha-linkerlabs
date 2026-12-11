import { describe, expect, it } from "vitest";
import type { FleetNode } from "@/features/fleet";
import { buildDiagnostics } from "@/features/devices/diagnostics/diagnosticsModel";

const node = (t: Record<string, unknown> = {}): FleetNode =>
  ({
    is_online: true,
    host: "192.168.3.10",
    ota_port: 3232,
    mac: "88:f1:55:93:4f:c8",
    serial_number: "LL-OH10-34FC8",
    entry_id: "entry1",
    node_id: "openhvac_88f155934fc8",
    advanced_telemetry: t,
    setup: { state: "configured" },
  }) as unknown as FleetNode;

const keys = (n: FleetNode, audience: "panel" | "support") =>
  buildDiagnostics(n, undefined, audience).flatMap((s) => s.fields.map((f) => f.key));
const field = (n: FleetNode, key: string) =>
  buildDiagnostics(n, undefined, "panel").flatMap((s) => s.fields).find((f) => f.key === key);

describe("diagnostics curation", () => {
  it("keeps identifiers out of the panel but in the support report", () => {
    for (const k of ["entry", "node", "sku", "batch", "id_source", "divider"]) {
      expect(keys(node(), "panel")).not.toContain(k);
      expect(keys(node(), "support")).toContain(k);
    }
  });

  it("hides rows that only exist during a trial or a rollback while they are empty", () => {
    for (const k of ["wifi_aps", "wifi_own", "wifi_reason", "wifi_check", "trial", "sealed", "branch", "nvs"]) {
      expect(keys(node(), "panel")).not.toContain(k);
      expect(keys(node(), "support")).toContain(k);
    }
    expect(keys(node({ wifi_aps: 7, wifi_gate: "connected" }), "panel")).toContain("wifi_aps");
    expect(keys(node({ branch: "main" }), "panel")).toContain("branch");
  });

  it("reads zero counts as None, and a missing rollback count as None once the board answered", () => {
    expect(field(node({ brownouts: 0 }), "brownouts")?.value).toBe("None");
    expect(field(node({ unstable_boots: 0 }), "unstable")?.value).toBe("None");
    expect(field(node({ brownouts: 2 }), "brownouts")?.value).toBe("2");
    expect(field(node({ official_build: false }), "rollbacks")?.value).toBe("None");
    expect(field(node({ official_build: false, rollback_cnt: 2 }), "rollbacks")?.value).toBe("2");
    expect(field(node({}), "rollbacks")?.value).toBeNull();
  });

  it("names the generic protocol library instead of leaving it empty", () => {
    expect(field(node({ hvac_integration: "generic" }), "library")?.value).toBe("Built in");
    expect(field(node({}), "library")).toBeUndefined();
  });

  it("puts power status next to the supply voltage", () => {
    const power = buildDiagnostics(node(), undefined, "panel").find((s) => s.key === "power")!;
    expect(power.fields.map((f) => f.key).slice(0, 3)).toEqual(["supply", "power_status", "brownouts"]);
  });
});

import { ON_OPEN_SLICES } from "@/features/devices/diagnostics/diagnosticsModel";

describe("slices read when the tab opens", () => {
  it("covers the rows the live stream never fills", () => {
    expect([...ON_OPEN_SLICES]).toEqual(["static", "power", "system"]);
  });
});
