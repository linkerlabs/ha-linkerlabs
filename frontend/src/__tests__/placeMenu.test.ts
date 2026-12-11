import { describe, expect, it } from "vitest";
import { placeMenu } from "@/features/devices/components/OverflowMenu";

const bounds = { top: 56, bottom: 800 };

describe("placeMenu", () => {
  it("opens downward when the card is near the top (the clipped case)", () => {
    const p = placeMenu({ top: 120, bottom: 160 }, bounds);
    expect(p.up).toBe(false);
    expect(p.maxHeight).toBe(800 - 160 - 12);
  });

  it("opens upward when there is more room above", () => {
    const p = placeMenu({ top: 700, bottom: 740 }, bounds);
    expect(p.up).toBe(true);
    expect(p.maxHeight).toBe(700 - 56 - 12);
  });

  it("keeps a usable height in a tiny viewport", () => {
    expect(placeMenu({ top: 70, bottom: 110 }, { top: 56, bottom: 130 }).maxHeight).toBe(120);
  });
});
