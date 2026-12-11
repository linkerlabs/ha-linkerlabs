import { describe, expect, it } from "vitest";
import { presenceView } from "@/features/devices/components/status/presence";

const view = (health: string, presence_state = "online", is_online = true) =>
  presenceView({ health, presence_state, is_online } as never);

describe("presenceView", () => {
  it("healthy and online pulses slowly in green", () => {
    expect(view("ok")).toMatchObject({ tone: "ok", pulse: "slow" });
  });
  it("offline is grey and still", () => {
    expect(view("offline", "offline", false)).toMatchObject({ tone: "muted", pulse: "none" });
  });
  it("offline presence wins over a stale healthy state", () => {
    expect(view("ok", "offline", false).pulse).toBe("none");
  });
  it("work in progress pulses fast in blue", () => {
    for (const h of ["updating", "verifying", "maintenance"]) {
      expect(view(h)).toMatchObject({ tone: "info", pulse: "fast" });
    }
  });
  it("an unresponsive adapter is amber and fast", () => {
    expect(view("ok", "unresponsive")).toMatchObject({ tone: "warn", pulse: "fast" });
  });
  it("a pending update is still a healthy adapter", () => {
    expect(view("update_available").tone).toBe("ok");
  });
  it("faults are red", () => {
    expect(view("no_ac_response").tone).toBe("fault");
  });
});
