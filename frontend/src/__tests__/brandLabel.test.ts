import { describe, expect, it } from "vitest";
import { brandLabel } from "@/features/devices/components/brand/BrandChip";

describe("brandLabel", () => {
  it("uses the catalog's own label once it has loaded", () => {
    const node = { brand: "mitsubishi", available_brand_descriptors: [{ key: "mitsubishi", label: "Mitsubishi Electric" }] };
    expect(brandLabel(node)).toBe("Mitsubishi Electric");
  });

  it("shows the brand only, never the protocol the catalog adds to its label", () => {
    const node = { brand: "hisense", available_brand_descriptors: [{ key: "hisense", label: "Hisense (UART (Druidblack))" }] };
    expect(brandLabel(node)).toBe("Hisense");
  });

  it("falls back to the key with a capital before the catalog loads", () => {
    expect(brandLabel({ brand: "hisense" })).toBe("Hisense");
    expect(brandLabel({ brand: "daikin", available_brand_descriptors: [] })).toBe("Daikin");
  });

  it("shows nothing for a board whose brand is not known yet", () => {
    expect(brandLabel({ brand: null })).toBeNull();
  });
});
