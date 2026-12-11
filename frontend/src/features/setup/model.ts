import type { FleetNode } from "@/features/fleet";

/** Steps of the first-time setup dialog. */
export type SetupStep = "pick" | "confirm" | "installing" | "finishing" | "install_failed" | "done";

/**
 * Where the dialog starts. Reopened mid-install or while the new image is still on probation (the page was
 * reloaded, or the dialog closed), it picks the work up instead of offering the brand choice again.
 */
export function initialStep(node: FleetNode): SetupStep {
  if (node.ota_in_progress || node.trial_active) return "installing";
  if (node.setup.phase === "completing") return "finishing";
  return "pick";
}

/** The board is the truth: once it states `configured` the setup is done, whatever step the dialog was on. */
export function effectiveStep(node: FleetNode, step: SetupStep): SetupStep {
  return node.setup.state === "configured" ? "done" : step;
}

/**
 * Whether the AC answers, for the last screen. The integration's verdict (`ac_response`) only exists after a firmware
 * install or switch, so "unknown" is the normal case when the brand was kept; it is no reason to warn. Only a recorded
 * silence, or the board itself reporting a dead bus, is.
 */
export function acAnswering(node: FleetNode): boolean {
  return node.ac_response !== "none" && node.health !== "no_ac_response";
}

export type FinishView = "verifying" | "completing" | "failed" | "ready";

/**
 * What the last step shows. A committed brand switch completes the setup by itself, so "ready" (the board is
 * still `virgin`, nothing running) only appears when that did not happen: the user finishes it with one click.
 */
export function finishView(node: FleetNode): FinishView {
  if (node.trial_active) return "verifying";
  if (node.setup.phase === "completing") return "completing";
  if (node.setup.phase === "failed") return "failed";
  return "ready";
}
