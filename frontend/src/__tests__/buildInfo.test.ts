import { describe, expect, it } from "vitest";
import { buildInfo, runningBuildLabel, versionChannel } from "@/features/devices/buildInfo";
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

describe("running build label (the image that runs, not the channel the adapter follows)", () => {
  const label = (version: string, t: Record<string, unknown>, track: "stable" | "prerelease" = "prerelease") =>
    runningBuildLabel(makeNode({ installed_version: version, track, advanced_telemetry: t }));

  it("names the channel an official build was published on", () => {
    expect(label("v0.1.0-alpha.6", { commit: "3ec79f6", official_build: true }, "stable")).toBe("Early access");
    expect(label("v1.0.0", { commit: "3ec79f6", official_build: true }, "prerelease")).toBe("Stable");
  });

  it("never names a channel for a local or community build, whatever the adapter follows", () => {
    expect(label("v0.1.0", { commit: "f54435f-dirty", official_build: true }, "prerelease")).toBe("Local build");
    expect(label("v0.1.0", { commit: "f54435f", official_build: false }, "prerelease")).toBe("Community");
  });

  it("says nothing when the build kind is not reported", () => {
    expect(label("v0.1.0", {})).toBeNull();
  });

  it("reads the channel from the version", () => {
    expect(versionChannel("0.1.0-rc.1")).toBe("prerelease");
    expect(versionChannel("v2.3.4")).toBe("stable");
    expect(versionChannel("unknown")).toBeNull();
    expect(versionChannel(null)).toBeNull();
  });
});
