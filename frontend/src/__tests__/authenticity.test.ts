import { describe, expect, it } from "vitest";
import { authenticityText, authenticityView } from "@/features/devices/copy";

describe("authenticity on the card", () => {
  it("marks only a verified board as genuine", () => {
    expect(authenticityView({ status: "verified" })).toMatchObject({ genuine: true, tone: "ok" });
  });
  it("warns on a failed signature or an unknown key", () => {
    expect(authenticityView({ status: "invalid" })).toMatchObject({ genuine: false, tone: "warn" });
    expect(authenticityView({ status: "unknown_key" })?.tone).toBe("warn");
  });
  it("says nothing for community boards or before the board is read", () => {
    expect(authenticityView({ status: "unsigned" })).toBeNull();
    expect(authenticityView({ status: "unknown" })).toBeNull();
    expect(authenticityView(undefined)).toBeNull();
  });
  it("diagnostics always names the result once read", () => {
    expect(authenticityText({ status: "unsigned", label: "Community / DIY hardware" })).toEqual({ text: "Community / DIY hardware", genuine: false });
    expect(authenticityText({ status: "unknown", label: "Not read yet" })).toBeNull();
  });
});
