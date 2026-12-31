import { describe, expect, it } from "vitest";
import { brandMismatch } from "@/features/firmware/manual/brandMismatch";

const node = {
  brand: "mitsubishi",
  available_brand_descriptors: [{ key: "mitsubishi", label: "Mitsubishi Electric" }],
};

describe("brandMismatch", () => {
  it("names both brands when the file is for another AC", () => {
    expect(brandMismatch("hisense", node)).toEqual({ file: "Hisense", adapter: "Mitsubishi Electric" });
  });

  it("is silent when the brands match, whatever the case", () => {
    expect(brandMismatch("Mitsubishi", node)).toBeNull();
  });

  it("is silent when the file or the adapter has no known brand", () => {
    expect(brandMismatch("universal", node)).toBeNull();
    expect(brandMismatch("unknown", node)).toBeNull();
    expect(brandMismatch("hisense", { brand: null })).toBeNull();
    expect(brandMismatch("hisense", { brand: "unknown" })).toBeNull();
  });
});
