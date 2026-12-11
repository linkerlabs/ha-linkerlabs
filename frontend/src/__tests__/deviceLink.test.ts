import { describe, expect, it } from "vitest";
import { haDevicePath } from "@/features/devices/copy";

describe("haDevicePath", () => {
  it("points at the device page of Home Assistant", () => {
    expect(haDevicePath("abc123")).toBe("/config/devices/device/abc123");
  });
});
