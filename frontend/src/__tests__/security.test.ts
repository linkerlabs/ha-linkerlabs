import { describe, expect, it } from "vitest";
import { HEALTH_COPY, securityView } from "@/features/devices/copy";
import { presenceView } from "@/features/devices/components/status/presence";

describe("securityView", () => {
  it("says whether Home Assistant holds a key", () => {
    expect(securityView(true)?.secured).toBe(true);
    expect(securityView(false)?.secured).toBe(false);
  });

  it("never shows a closed lock while ESPHome asks about the key", () => {
    expect(securityView(true, "key_problem")).toMatchObject({ secured: false, tone: "warn" });
  });

  it("explains an offline adapter by its key problem", () => {
    const view = presenceView({ health: "key_problem", presence_state: "offline", is_online: false });
    expect(view).toMatchObject({ tone: "warn", label: HEALTH_COPY.key_problem.label });
  });

  it("shows nothing before the backend has said", () => {
    expect(securityView(undefined)).toBeNull();
  });
});
