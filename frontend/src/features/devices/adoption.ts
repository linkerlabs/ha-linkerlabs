/**
 * Wording for adding a discovered adapter. The backend decides how far a board got (`CandidateStage`) and
 * what an add attempt achieved (`AdoptOutcome`, core/adoption.py); this only decides how it reads.
 */
import type { HomeAssistant } from "@/core/types";
import type { AdoptOutcome, CandidateStage } from "@/features/fleet";

export const CANDIDATE_TITLE: Record<CandidateStage, string> = {
  esphome_pending: "New OpenHVAC adapter found",
  ready: "OpenHVAC adapter ready to add",
};

export const CANDIDATE_HINT: Record<CandidateStage, string> = {
  esphome_pending: "Sets it up in Home Assistant and adds it here.",
  ready: "Already connected to Home Assistant.",
};

export const ADOPT_ACTION: Record<CandidateStage, string> = {
  esphome_pending: "Set up adapter",
  ready: "Add adapter",
};

export interface AdoptNote {
  tone: "info" | "warn" | "fault";
  text: string;
  /** Offer the way into Home Assistant's own setup screen. */
  openHomeAssistant?: boolean;
}

/** What to tell the user after an attempt; `added` needs no note, the card simply leaves the list. */
export const ADOPT_NOTE: Record<Exclude<AdoptOutcome, "added">, AdoptNote> = {
  waiting: {
    tone: "info",
    text: "Home Assistant is still connecting to it. It will move on by itself.",
  },
  needs_input: {
    tone: "warn",
    text: "Home Assistant needs something from you first, such as the device's encryption key.",
    openHomeAssistant: true,
  },
  not_found: { tone: "warn", text: "This adapter is no longer in the list." },
  failed: {
    tone: "fault",
    text: "Couldn't add it. Try again, or add it from Settings, Devices & services.",
    openHomeAssistant: true,
  },
};

/** Where Home Assistant lists discovered devices waiting for a user. */
export const HA_INTEGRATIONS_PATH = "/config/integrations/dashboard";

export interface AreaOption {
  id: string;
  name: string;
}

/** Home Assistant's areas by name; empty when the frontend does not expose them (the picker is then hidden). */
export function areaOptions(hass: HomeAssistant | null | undefined): AreaOption[] {
  return Object.values(hass?.areas ?? {})
    .map((a) => ({ id: a.area_id, name: a.name }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
