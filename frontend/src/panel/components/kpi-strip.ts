import { html, TemplateResult } from "lit";
import { classMap } from "lit/directives/class-map.js";
import type { FleetNode } from "../../common/types";

export interface KpiTileData {
  label: string;
  value: string | TemplateResult;
  status?: "success" | "warning" | "error";
}

function renderTile(tile: KpiTileData): TemplateResult {
  const valueClasses = classMap({
    "kpi-value": true,
    [`status-${tile.status}`]: Boolean(tile.status),
  });

  return html`
    <div class="kpi-tile">
      <span class="kpi-label">${tile.label}</span>
      <span class=${valueClasses}>${tile.value}</span>
    </div>
  `;
}

export function renderKpiStrip(fleetNodes: FleetNode[]): TemplateResult {
  const onlineCount = fleetNodes.filter((n) => n.is_online !== false).length;
  const offlineCount = fleetNodes.length - onlineCount;
  const updateAvailableCount = fleetNodes.filter(
    (n) => n.latest_version && n.latest_version !== n.installed_version
  ).length;

  const nodeStatusType: "success" | "warning" | "error" =
    offlineCount === 0 ? "success" : onlineCount > 0 ? "warning" : "error";

  const nodeStatusText =
    fleetNodes.length === 0
      ? "0 Nodes"
      : offlineCount === 0
      ? `${onlineCount} Online`
      : onlineCount === 0
      ? `${offlineCount} Offline`
      : `${onlineCount} Online • ${offlineCount} Offline`;

  const tiles: KpiTileData[] = [
    {
      label: "Managed Nodes",
      value: html`
        <span class="status-dot dot-${nodeStatusType}"></span>
        ${nodeStatusText}
      `,
    },
    {
      label: "Firmware Status",
      value:
        updateAvailableCount > 0
          ? `${updateAvailableCount} Update Available`
          : "All Up to Date",
      status: updateAvailableCount > 0 ? "warning" : "success",
    },
    {
      label: "LAN Socket",
      value: "Port 3232 (Direct)",
    },
    {
      label: "Hardware Profile",
      value: "Rev 1.0 (ESP32)",
    },
  ];

  return html`
    <div class="kpi-strip">
      ${tiles.map(renderTile)}
    </div>
  `;
}
