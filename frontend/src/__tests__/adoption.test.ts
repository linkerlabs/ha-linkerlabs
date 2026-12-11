import { describe, expect, it } from "vitest";
import type { HomeAssistant } from "@/core/types";
import { areaOptions } from "@/features/devices/adoption";

const hass = (areas?: HomeAssistant["areas"]) => ({ areas }) as unknown as HomeAssistant;

describe("areaOptions", () => {
  it("lists Home Assistant's areas by name", () => {
    const options = areaOptions(
      hass({
        b: { area_id: "b", name: "Living room" },
        a: { area_id: "a", name: "Attic" },
      })
    );
    expect(options).toEqual([
      { id: "a", name: "Attic" },
      { id: "b", name: "Living room" },
    ]);
  });

  it("is empty, never invented, when the frontend exposes no areas", () => {
    expect(areaOptions(hass(undefined))).toEqual([]);
    expect(areaOptions(null)).toEqual([]);
  });
});
