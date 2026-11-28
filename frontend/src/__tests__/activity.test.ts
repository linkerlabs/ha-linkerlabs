import { describe, expect, it } from "vitest";
import type { ActivityEntry } from "@/features/fleet";
import { activityLine, activityText } from "@/features/devices/diagnostics/activityModel";
import { buildSupportReport } from "@/features/devices/diagnostics/supportReport";
import { makeNode } from "./node.fixture";

const entry = (over: Partial<ActivityEntry> = {}): ActivityEntry => ({
  first_at: "2026-11-28T12:00:00+00:00",
  at: "2026-11-28T12:05:00+00:00",
  count: 1,
  source: "telemetry",
  event: "slice",
  fields: { name: "live", keys: 25 },
  ...over,
});

describe("activity trail", () => {
  it("reads as one technical line", () => {
    expect(activityText(entry())).toBe("slice name=live keys=25");
  });

  it("shows how many times a record repeated", () => {
    expect(activityText(entry({ count: 142 }))).toBe("slice name=live keys=25 \u00d7142");
  });

  it("leaves out empty fields instead of printing blanks", () => {
    expect(activityText(entry({ event: "failed", fields: { process: "ota", code: "timeout", stage: "" } }))).toBe(
      "failed process=ota code=timeout"
    );
  });

  it("puts the source in the support line", () => {
    expect(activityLine(entry())).toMatch(/\s{2}telemetry\s{2}slice name=live keys=25$/);
  });

  it("is part of the support report only when there is something to say", () => {
    const node = makeNode({});
    expect(buildSupportReport(node, null)).not.toContain("## Recent activity");
    const report = buildSupportReport(node, null, [entry({ count: 3 })]);
    expect(report).toContain("## Recent activity");
    expect(report).toContain("slice name=live keys=25 \u00d73");
  });
});
