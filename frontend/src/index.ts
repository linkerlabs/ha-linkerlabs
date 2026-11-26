import { OpenHVACPanelBridge } from "./apps/panel/panel-bridge";

export * from "./core/boilerplate";

// Register the sidebar panel element. The bundle is loaded lazily by Home Assistant
// (panel_custom module_url) only when the OpenHVAC panel is opened.
try {
  if (!customElements.get("openhvac-panel")) {
    customElements.define("openhvac-panel", OpenHVACPanelBridge);
  }
} catch {
  // Guard against redundant definition across multiple module loads
}

export { OpenHVACPanelBridge as OpenHVACPanel };
