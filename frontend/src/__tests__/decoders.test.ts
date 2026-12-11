import { describe, expect, it } from "vitest";
import { decodeHwSku, decodeIdentitySource } from "@/features/devices/diagnostics/decoders";

describe("decodeIdentitySource", () => {
  it("names the firmware enum", () => {
    expect(decodeIdentitySource(1)).toBe("eFuse (locked)");
    expect(decodeIdentitySource(2)).toBe("Factory data");
    expect(decodeIdentitySource("3")).toBe("Unprovisioned");
  });
  it("leaves unreported or unnamed values undefined", () => {
    for (const v of [null, undefined, "", "unknown", "—", 9]) expect(decodeIdentitySource(v)).toBeUndefined();
  });
});

describe("decodeHwSku", () => {
  it("shows only a SKU the board reports", () => {
    expect(decodeHwSku("OH-ESP32-R10")).toBe("OH-ESP32-R10");
  });
  it("never invents a SKU from a numeric code", () => {
    expect(decodeHwSku(1)).toBeUndefined();
    expect(decodeHwSku("1")).toBeUndefined();
  });
  it("leaves unreported values undefined", () => {
    for (const v of [null, undefined, "", "unknown", "—"]) expect(decodeHwSku(v)).toBeUndefined();
  });
});
