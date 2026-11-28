import { describe, expect, it } from "vitest";
import type { CatalogBrand, PreviousFirmware } from "@/features/fleet";
import { brandSwitchNotes } from "@/features/devices/copy";
import {
  changeKindLabel,
  previousFirmwareLabel,
  revertHint,
  revertWarning,
  slotStatusLabel,
} from "@/features/fleet";

const prev = (over: Partial<PreviousFirmware> = {}): PreviousFirmware => ({
  slot: "ota_1",
  status: "bootable",
  brand: "hisense",
  version: "v0.3.1",
  commit: "abc1234",
  sha: null,
  built: null,
  official: null,
  last_change: "brand_switch",
  changed_from_brand: null,
  changed_from_version: null,
  changed_from_commit: null,
  changed_from_sha: null,
  recipe_cleared: false,
  can_revert: true,
  revert_changes_brand: true,
  ...over,
});

describe("previous firmware", () => {
  it("labels brand, version and commit", () => {
    expect(previousFirmwareLabel(prev())).toBe("Hisense v0.3.1 (abc1234)");
  });

  it("is null when the other slot holds no OpenHVAC image or history is absent", () => {
    expect(previousFirmwareLabel(prev({ brand: null, version: null, commit: null }))).toBeNull();
    expect(previousFirmwareLabel(null)).toBeNull();
    expect(previousFirmwareLabel(undefined)).toBeNull();
  });

  it("never invents text for a missing status or kind", () => {
    expect(slotStatusLabel(null)).toBeNull();
    expect(slotStatusLabel("condemned")).toBe("Failed its trial");
    expect(changeKindLabel("none")).toBeNull();
    expect(changeKindLabel(null)).toBeNull();
    expect(changeKindLabel("brand_switch")).toBe("AC brand changed");
  });

  it("says what the revert goes to, or why it is unavailable", () => {
    expect(revertHint(prev())).toBe("Switch back to Hisense v0.3.1 (abc1234).");
    expect(revertHint(prev({ can_revert: false, status: "pending" }))).toContain("still checking");
    expect(revertHint(prev({ can_revert: false, status: "empty" }))).toContain("No previous firmware");
    expect(revertHint(prev({ can_revert: false, status: "condemned" }))).toContain("can be started");
    expect(revertHint(null)).toContain("not reported");
  });

  it("warns about the protocol only when the brand changes", () => {
    expect(revertWarning(prev())).toContain("AC protocol");
    expect(revertWarning(prev({ revert_changes_brand: false }))).toBeNull();
    expect(revertWarning(prev({ revert_changes_brand: null }))).toBeNull();
  });
});

describe("brand switch notes", () => {
  const to = { key: "mitsubishi", brand_name: "Mitsubishi Electric" } as CatalogBrand;
  const from = { key: "hisense", name: "Hisense" };

  it("is empty for first-time setup or the same brand", () => {
    expect(brandSwitchNotes({ key: null, name: null }, to, true)).toEqual([]);
    expect(brandSwitchNotes({ key: "mitsubishi", name: "Mitsubishi" }, to, true)).toEqual([]);
  });

  it("mentions the recipe reset only when a recipe is saved", () => {
    expect(brandSwitchNotes(from, to, true).join(" ")).toContain("saved for Hisense are reset");
    expect(brandSwitchNotes(from, to, false).join(" ")).not.toContain("reset");
  });

  it("tells the user the old firmware stays on the adapter", () => {
    expect(brandSwitchNotes(from, to, false).at(-1)).toContain("stays on the adapter");
  });
});
