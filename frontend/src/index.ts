import { OpenHVACCard } from "./card/openhvac-card";
import { OpenHVACPanel } from "./panel/openhvac-panel";
import type { CustomCardEntry } from "./common/types";

declare global {
  interface Window {
    customCards?: CustomCardEntry[];
    customIconsets?: Record<string, (name: string) => Promise<{ path: string; viewBox?: string }>>;
  }
}

// Register custom iconset for Home Assistant (openhvac:logo)
window.customIconsets = window.customIconsets || {};
window.customIconsets["openhvac"] = async () => ({
  path: "M9.33,5.06L2.39,11.95L9.33,18.89L16.22,12.0L13.69,9.42L12.33,10.78L13.5,12.0L9.38,16.12L5.16,12.0L9.28,7.83L10.27,8.72L11.62,7.36ZM14.62,5.06L7.73,11.95L10.27,14.53L11.62,13.17L10.45,11.95L14.58,7.83L18.8,11.95L14.67,16.12L13.69,15.23L12.33,16.59L14.62,18.89L21.56,11.95Z",
  viewBox: "0 0 24 24",
});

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
