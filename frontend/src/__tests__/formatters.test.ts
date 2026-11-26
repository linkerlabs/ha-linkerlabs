import { describe, expect, it } from "vitest";
import { formatUptimeShort, formatWifiSignal } from "@/core/utils/formatters";

describe("formatUptimeShort", () => {
  it("shows seconds only under a minute", () => {
    expect(formatUptimeShort(42)).toBe("42s");
  });
  it("drops seconds and keeps the two largest units", () => {
    expect(formatUptimeShort(3 * 86400 + 4 * 3600 + 12 * 60 + 30)).toBe("3d 4h");
    expect(formatUptimeShort(2 * 3600 + 15 * 60 + 10)).toBe("2h 15m");
    expect(formatUptimeShort(42 * 60 + 10)).toBe("42m");
  });
  it("returns null, never a placeholder, when not reported", () => {
    for (const v of [null, undefined, "", "unknown", "unavailable", "abc", -5]) {
      expect(formatUptimeShort(v as never)).toBeNull();
    }
  });
});

describe("formatWifiSignal", () => {
  it("maps dBm to bars", () => {
    expect(formatWifiSignal(-55).bars).toBe(4);
    expect(formatWifiSignal(-65).bars).toBe(3);
    expect(formatWifiSignal(-75).bars).toBe(2);
    expect(formatWifiSignal(-90).bars).toBe(1);
  });
  it("reports zero bars when missing", () => {
    expect(formatWifiSignal(null).bars).toBe(0);
    expect(formatWifiSignal("unknown").raw).toBeNull();
  });
});
