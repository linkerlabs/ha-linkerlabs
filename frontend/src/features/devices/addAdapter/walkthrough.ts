/**
 * The "Add an adapter" walkthrough: what step the user is on and what to tell them when nothing shows up.
 * Pure on purpose. The step always comes from facts (a discovered adapter, a node with the same MAC, its setup state),
 * never from a counter in the dialog, so reopening the dialog or a second browser tab shows the same step.
 */
import type { FleetNode, UnmanagedCandidate } from "@/features/fleet";

/** How long to wait for the adapter to show up before offering the checklist. */
export const HELP_AFTER_MS = 90_000;

export type Phase = "find" | "add" | "name" | "setup" | "done";

export const STEPS: { phase: Phase; label: string }[] = [
  { phase: "find", label: "Connect" },
  { phase: "add", label: "Add" },
  { phase: "name", label: "Name" },
  { phase: "setup", label: "Set up the AC" },
];

/** Index of the step to highlight; every step before it is done. "done" is past the last step. */
export function stepIndex(phase: Phase): number {
  return phase === "done" ? STEPS.length : STEPS.findIndex((s) => s.phase === phase);
}

export function macKey(mac: string | null | undefined): string {
  return (mac ?? "").toLowerCase().replace(/[^0-9a-f]/g, "");
}

/** The managed node that was a candidate with this MAC (it appears a moment after "Add"). */
export function findAdded(nodes: FleetNode[], mac: string | null): FleetNode | null {
  const key = macKey(mac);
  return key ? (nodes.find((n) => macKey(n.mac) === key) ?? null) : null;
}

/** Same rule as the card's "Set up" button: the adapter still needs its AC brand chosen. */
export function acSetupPending(node: FleetNode): boolean {
  return node.health === "not_configured" || Boolean(node.setup?.needs_onboarding);
}

export function phaseFor(input: {
  candidates: UnmanagedCandidate[];
  nodes: FleetNode[];
  /** MAC of the adapter added in this dialog, once "Add" worked. */
  addedMac: string | null;
  named: boolean;
}): Phase {
  const { candidates, nodes, addedMac, named } = input;
  if (addedMac) {
    const node = findAdded(nodes, addedMac);
    if (!node) return "add"; // added, the card has not arrived yet
    if (!named) return "name";
    return acSetupPending(node) ? "setup" : "done";
  }
  return candidates.length > 0 ? "add" : "find";
}

export function showHelp(elapsedMs: number): boolean {
  return elapsedMs >= HELP_AFTER_MS;
}

/** Home Assistant's own "add integration" screen for this integration: the way in by IP address. */
export const ADD_BY_IP_PATH = "/config/integrations/dashboard/add?domain=linkerlabs";

export interface HelpItem {
  title: string;
  text: string;
  link?: { label: string; href: string };
}

export const HELP_ITEMS: HelpItem[] = [
  { title: "The adapter has power", text: "Check that it is plugged in and powered." },
  {
    title: "It is on your home Wi-Fi",
    text: "On your phone, join the network called OpenHVAC … Setup and choose your home Wi-Fi in the page that opens. Pick the same network Home Assistant is on.",
  },
  {
    title: "Home Assistant can reach it",
    text: "Home Assistant and the adapter must be on the same network. Some routers keep guest networks apart or do not pass discovery between networks.",
  },
  {
    title: "ESPHome is installed in Home Assistant",
    text: "Adapters are added through Home Assistant's ESPHome integration. If you removed it, add it again in Settings, Devices & services.",
  },
  {
    title: "Add it by its address",
    text: "If you know the adapter's IP address (look in your router), add it by hand.",
    link: { label: "Add by IP address", href: ADD_BY_IP_PATH },
  },
];

/** The panel's address that opens this walkthrough: `/openhvac?add=1` (from the integration's Configure menu). */
export const ADD_DEEP_LINK = "/openhvac?add=1";

export function wantsAddDialog(search: string): boolean {
  return new URLSearchParams(search).get("add") === "1";
}

/** The same address without `add`, so a reload does not open the dialog again. */
export function withoutAddParam(search: string): string {
  const params = new URLSearchParams(search);
  params.delete("add");
  const rest = params.toString();
  return rest ? `?${rest}` : "";
}
