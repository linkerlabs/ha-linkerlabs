import { describe, expect, it } from "vitest";
import type { RestartEntry } from "@/features/fleet";
import { duration, restartDetails, restartTitle, unexpectedCount } from "@/features/devices/diagnostics/restartModel";

const entry = (over: Partial<RestartEntry> = {}): RestartEntry => ({
  at: "2026-12-03T12:00:00+00:00",
  last_at: "2026-12-03T12:00:00+00:00",
  count: 1,
  reason: "Task Watchdog",
  cause: null,
  change: null,
  unexpected: true,
  version: "0.1.0",
  boot_count: 12,
  missed: 0,
  ran_for_s: 273600,
  min_heap_kb: 120,
  wifi_rssi: -60,
  ...over,
});

describe("restart history words", () => {
  it("names the board's reason for an unexpected restart and HA's request otherwise", () => {
    expect(restartTitle(entry({ count: 3 }))).toBe("Task Watchdog ×3");
    expect(restartTitle(entry({ cause: "update", unexpected: false }))).toBe("Update from Home Assistant");
    expect(restartTitle(entry({ change: "rollback" }))).toBe("Rolled back to the previous firmware");
    expect(restartDetails(entry({ cause: "restart", unexpected: false, reason: "Software Reboot" }))).toContain(
      "Software Reboot"
    );
  });

  it("says how long it ran and how many were not seen", () => {
    expect(duration(273600)).toBe("3 d 4 h");
    expect(restartDetails(entry({ missed: 2 }))).toContain("2 more not seen");
    expect(restartDetails(entry({ ran_for_s: null }))).not.toContain("ran at least");
  });

  it("counts every unexpected restart, folded and unseen ones included", () => {
    expect(unexpectedCount([entry({ count: 3, missed: 2 }), entry({ unexpected: false })])).toBe(5);
  });
});
