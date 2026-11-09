import { html, TemplateResult } from "lit";
import type { FleetNode } from "../../common/types";

export function renderKpiStrip(fleetNodes: FleetNode[]): TemplateResult {
  const onlineCount = fleetNodes.filter((n) => n.is_online !== false).length;
  const offlineCount = fleetNodes.length - onlineCount;
  const updateAvailableCount = fleetNodes.filter(
    (n) => n.latest_version && n.latest_version !== n.installed_version
  ).length;

  const dotColor =
    offlineCount === 0
      ? "var(--success-color, #4ade80)"
      : onlineCount > 0
      ? "var(--warning-color, #fbbf24)"
      : "var(--error-color, #ef4444)";

  const nodeStatusText =
    fleetNodes.length === 0
      ? "0 Nodes"
      : offlineCount === 0
      ? `${onlineCount} Online`
      : onlineCount === 0
      ? `${offlineCount} Offline`
      : `${onlineCount} Online • ${offlineCount} Offline`;

  return html`
    <div class="kpi-strip">
      <div class="kpi-tile">
        <span class="kpi-label">Managed Nodes</span>
        <span class="kpi-value">
          <span class="status-dot" style="background: ${dotColor}; box-shadow: 0 0 6px ${dotColor};"></span>
          ${nodeStatusText}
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
