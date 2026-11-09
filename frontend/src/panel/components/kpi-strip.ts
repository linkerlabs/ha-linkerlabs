import { html, TemplateResult } from "lit";
import type { FleetNode } from "../../common/types";

export function renderKpiStrip(fleetNodes: FleetNode[]): TemplateResult {
  const updateAvailableCount = fleetNodes.filter(
    (n) => n.latest_version && n.latest_version !== n.installed_version
  ).length;

  return html`
    <div class="kpi-strip">
      <div class="kpi-tile">
        <span class="kpi-label">Managed Nodes</span>
        <span class="kpi-value">
          <span class="status-dot"></span>
          ${fleetNodes.length} Online
        </span>
      </div>
      <div class="kpi-tile">
        <span class="kpi-label">Firmware Status</span>
        <span
          class="kpi-value"
          style="color: ${updateAvailableCount > 0 ? "var(--warning-color, #fbbf24)" : "var(--success-color, #4ade80)"};"
        >
          ${updateAvailableCount > 0
            ? `${updateAvailableCount} Update Available`
            : "All Up to Date"}
        </span>
      </div>
      <div class="kpi-tile">
        <span class="kpi-label">LAN Socket</span>
        <span class="kpi-value">
          Port 3232 (Direct)
        </span>
      </div>
      <div class="kpi-tile">
        <span class="kpi-label">Hardware Profile</span>
        <span class="kpi-value">
          Rev 1.0 (ESP32)
        </span>
      </div>
    </div>
  `;
}
