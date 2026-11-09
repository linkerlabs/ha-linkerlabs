import { OpenHVACCard } from "./openhvac-card";
import { OpenHVACPanel } from "./openhvac-panel";
import type { CustomCardEntry } from "./types";

declare global {
  interface Window {
    customCards?: CustomCardEntry[];
  }
}

// Register custom elements for both Lovelace Card and Dedicated Sidebar Panel
try {
  if (!customElements.get("openhvac-card")) {
    customElements.define("openhvac-card", OpenHVACCard);
  }
} catch {
  // Guard against redundant definition across multiple module loads
}

try {
  if (!customElements.get("openhvac-panel")) {
    customElements.define("openhvac-panel", OpenHVACPanel);
  }
} catch {
  // Guard against redundant definition across multiple module loads
}

// Register with Home Assistant Lovelace Card Picker
window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === "openhvac-card")) {
  window.customCards.push({
    type: "openhvac-card",
    name: "LinkerLabs OpenHVAC Card",
    description:
      "LinkerLabs supervisor interface for HVAC protocol engine swaps and LAN differential OTA updates.",
    preview: true,
    documentationURL: "https://github.com/LinkerLabs/ha-openhvac",
  });
}

console.info(
  "%c OPENHVAC-SUPERVISOR %c v1.0.0 ",
  "color: white; background: #0284c7; font-weight: 700; border-radius: 3px 0 0 3px;",
  "color: #0284c7; background: #18181b; font-weight: 700; border-radius: 0 3px 3px 0;"
);

export { OpenHVACCard, OpenHVACPanel };
