import type { FleetNode } from "@/features/fleet";
import { HEALTH_COPY, type Tone } from "../../copy";

export type Pulse = "none" | "slow" | "fast";

export interface PresenceView {
  tone: Tone;
  pulse: Pulse;
  /** Screen-reader / tooltip wording. */
  label: string;
}

/**
 * The one place that decides what the heartbeat dot shows.
 * Pure: derives only from backend-resolved `health` + `presence_state`.
 */
export function presenceView(node: Pick<FleetNode, "health" | "presence_state" | "is_online">): PresenceView {
  const { health, presence_state: presence } = node;

  if (health === "key_problem") {
    return { tone: "warn", pulse: "none", label: HEALTH_COPY[health].label };
  }
  if (health === "securing") {
    return { tone: "info", pulse: "fast", label: HEALTH_COPY[health].label };
  }
  if (health === "offline" || presence === "offline" || node.is_online === false) {
    return { tone: "muted", pulse: "none", label: "Offline" };
  }
  if (health === "updating" || health === "verifying" || health === "maintenance") {
    return { tone: "info", pulse: "fast", label: HEALTH_COPY[health].label };
  }
  if (presence === "unresponsive" || presence === "reconnecting") {
    return {
      tone: "warn",
      pulse: "fast",
      label: presence === "reconnecting" ? "Reconnecting" : "Not responding",
    };
  }
  const { tone, label } = HEALTH_COPY[health] ?? HEALTH_COPY.offline;
  // update_available is informational; the adapter itself is healthy.
  return { tone: health === "update_available" ? "ok" : tone, pulse: "slow", label };
}
