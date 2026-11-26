import { describe, expect, it } from "vitest";
import { buildInfo } from "@/features/devices/buildInfo";
import { makeNode } from "./node.fixture";

const withTelemetry = (t: Record<string, unknown>) => makeNode({ advanced_telemetry: t });

describe("buildInfo", () => {
  it("reports official for a clean official build", () => {
    expect(buildInfo(withTelemetry({ commit: "3ec79f6", official_build: true }))).toEqual({
      kind: "official",
      commit: "3ec79f6",
      dirty: false,
    });
  });

  it("never reports official for a dirty tree, even when the flag says so", () => {
    const b = buildInfo(withTelemetry({ commit: "3ec79f6-dirty", official_build: true }));
    expect(b.kind).toBe("local");
    expect(b.dirty).toBe(true);
    expect(b.commit).toBe("3ec79f6");
  });

  it("reports community when the board says it is not official", () => {
    expect(buildInfo(withTelemetry({ commit: "3ec79f6", official_build: false })).kind).toBe("community");
  });

  it("stays null (not guessed) when nothing is reported", () => {
    expect(buildInfo(withTelemetry({}))).toEqual({ kind: null, commit: null, dirty: false });
  });

  it("strips git decorations from the commit", () => {
    expect(buildInfo(withTelemetry({ commit: "main@a256932-dirty" })).commit).toBe("a256932");
  });
});
