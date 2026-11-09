import { OpenHVACCard } from "./openhvac-card";
import type { CustomCardEntry } from "./types";

declare global {
  interface Window {
    customCards?: CustomCardEntry[];
  }
}

// Register custom element
if (!customElements.get("openhvac-card")) {
  customElements.define("openhvac-card", OpenHVACCard);
}

// Register with Home Assistant Lovelace Card Picker
window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === "openhvac-card")) {
  window.customCards.push({
    type: "openhvac-card",
    name: "OpenHVAC Lifecycle Card",
    description:
      "LinkerLabs supervisor interface for HVAC protocol engine swaps and LAN differential OTA updates.",
    preview: true,
    documentationURL: "https://github.com/LinkerLabs/ha-openhvac",
  });
}

console.info(
  "%c OPENHVAC-CARD %c v1.0.0 ",
  "color: white; background: #0284c7; font-weight: 700; border-radius: 3px 0 0 3px;",
  "color: #0284c7; background: #18181b; font-weight: 700; border-radius: 0 3px 3px 0;"
);

export { OpenHVACCard };
