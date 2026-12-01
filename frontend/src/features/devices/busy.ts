import type { FleetNode } from "@/features/fleet";
import { TEST_BYPASS_GUARDS } from "./testBypass";

/** Shown wherever a control is held back because the new firmware is still on probation. */
export const TRIAL_HINT = "The firmware is still being verified. Give it a minute.";

/**
 * Something is changing the adapter or its firmware, so installs, reverts, restarts and brand changes
 * must wait: an install, a maintenance action, a connection-recipe change, or a firmware trial
 * (a restart or an update during the trial would cut it short and can trigger a rollback).
 * The single definition; every control that blocks while "busy" asks here.
 */
export function nodeBusy(node: FleetNode): boolean {
  if (TEST_BYPASS_GUARDS) return false; // hardware test build: only being offline holds a control back
  return (
    node.ota_in_progress ||
    Boolean(node.action_in_progress) ||
    node.recipe?.state === "applying" ||
    node.recipe?.state === "awaiting_ac" ||
    node.setup?.phase === "completing" ||
    node.setup?.phase === "resetting" ||
    node.trial_active
  );
}
