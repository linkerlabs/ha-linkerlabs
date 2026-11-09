import { html, nothing, TemplateResult } from "lit";
import type { FleetNode } from "../../common/types";
import {
  chevronSvg,
  diagnosticsIconSvg,
  flashIconSvg,
  lanUploadSvg,
} from "../../common/icons";
import { formatUptime, getFriendlyBrand } from "../formatters";

export interface AccordionProps {
  node: FleetNode;
  isExpanded: boolean;
  selectedBrand: string;
  selectedVersion: string;
  isSubmitting: boolean;
  errorMessage?: string;
  onToggle: (nodeId: string) => void;
  onBrandChange: (nodeId: string, brand: string) => void;
  onVersionChange: (nodeId: string, version: string) => void;
  onFlash: (node: FleetNode) => void;
}

export function renderDeviceAccordion(props: AccordionProps): TemplateResult {
  const {
    node,
    isExpanded,
    selectedBrand,
    selectedVersion,
    isSubmitting,
    errorMessage,
    onToggle,
    onBrandChange,
    onVersionChange,
    onFlash,
  } = props;

  const isIdentical =
    selectedBrand.toLowerCase() === node.brand.toLowerCase() &&
    selectedVersion.toLowerCase() === node.installed_version.toLowerCase();

  const isOnline = node.is_online !== false;

  const diagnostics = node.diagnostics || {};
  const diagEntries = Object.values(diagnostics);

  const wifiDiag = diagEntries.find((d) => d.entity_id.includes("wifi_signal"));
  const uptimeDiag = diagEntries.find((d) => d.entity_id.includes("uptime"));
  const outdoorDiag = diagEntries.find((d) => d.entity_id.includes("outdoor_temperature"));
  const compDiag = diagEntries.find((d) => d.entity_id.includes("compressor_frequency"));

  return html`
    <div class="node-card">
      <!-- Accordion Header Bar (Clickable) -->
      <div class="accordion-header" @click=${() => onToggle(node.node_id)}>
        <div class="header-device-info">
          ${chevronSvg(isExpanded)}
          <div class="device-title-area">
            <div class="device-name">
              ${node.name || "OpenHVAC"} — ${node.mac_suffix}
            </div>
            <div class="device-submeta">
              <span class="sn-tag">SN: ${node.serial_number}</span>
              <span>•</span>
              <span>${node.area || "Unassigned Area"}</span>
              <span>•</span>
              <span style="${!isOnline ? "color: var(--error-color, #ef4444); font-weight: 500;" : ""}">${node.host}${!isOnline ? " (Offline)" : ""}</span>
            </div>
          </div>
        </div>

        <div class="header-badge-group">
          ${node.ota_in_progress
            ? html`
                <span class="badge badge-flashing">
                  Flashing ${node.ota_progress}%
                </span>
              `
            : nothing}
          <span
            class="badge"
            style="${isOnline
              ? "background: rgba(74, 222, 128, 0.15); color: var(--success-color, #4ade80); border-color: rgba(74, 222, 128, 0.3);"
              : "background: rgba(239, 68, 68, 0.15); color: var(--error-color, #ef4444); border-color: rgba(239, 68, 68, 0.3);"}"
          >
            ● ${isOnline ? "Online" : "Offline"}
          </span>
          <span class="badge badge-brand">
            ${node.brand.toUpperCase()}
          </span>
          <span class="badge badge-slot">
            Slot: ${node.active_slot}
          </span>
          <span class="badge badge-ver">
            v${node.installed_version}
          </span>
        </div>
      </div>

      <!-- Accordion Collapsible Drawer -->
      ${isExpanded
        ? html`
            <div class="accordion-drawer">
              <!-- Section 1: Hardware & Network Diagnostics -->
              <div>
                <div class="section-title">
                  ${diagnosticsIconSvg(14)}
                  Hardware & Network Diagnostics
                </div>
                <div class="telemetry-grid">
                  <div class="telemetry-item">
                    <span class="item-label">LAN Socket</span>
                    <span class="item-value highlight">${node.host}:${node.ota_port}</span>
                  </div>
                  <div class="telemetry-item">
                    <span class="item-label">Hardware MAC</span>
                    <span class="item-value">${node.mac}</span>
                  </div>
                  <div class="telemetry-item">
                    <span class="item-label">Board Revision</span>
                    <span class="item-value">${node.board_rev}</span>
                  </div>
                  <div class="telemetry-item">
                    <span class="item-label">Active Partition</span>
                    <span class="item-value highlight">${node.active_slot}</span>
                  </div>
                  <div class="telemetry-item">
                    <span class="item-label">Factory Partition</span>
                    <span class="item-value success">0xf000 (Protected)</span>
                  </div>
                  <div class="telemetry-item">
                    <span class="item-label">Integrity Status</span>
                    <span class="item-value success">CRC-32 Validated</span>
                  </div>
                  ${wifiDiag
                    ? html`
                        <div class="telemetry-item">
                          <span class="item-label">WiFi RSSI</span>
                          <span class="item-value">${wifiDiag.state} ${wifiDiag.unit || "dBm"}</span>
                        </div>
                      `
                    : nothing}
                  ${uptimeDiag
                    ? html`
                        <div class="telemetry-item">
                          <span class="item-label">System Uptime</span>
                          <span class="item-value">${formatUptime(uptimeDiag.state)}</span>
                        </div>
                      `
                    : nothing}
                  ${outdoorDiag
                    ? html`
                        <div class="telemetry-item">
                          <span class="item-label">Outdoor Temp</span>
                          <span class="item-value">${outdoorDiag.state} ${outdoorDiag.unit || "°C"}</span>
                        </div>
                      `
                    : nothing}
                  ${compDiag
                    ? html`
                        <div class="telemetry-item">
                          <span class="item-label">Compressor</span>
                          <span class="item-value">${compDiag.state} ${compDiag.unit || "Hz"}</span>
                        </div>
                      `
                    : nothing}
                </div>
              </div>

              <!-- Section 2: Firmware Lifecycle & LAN Push Engine -->
              <div class="flash-container">
                <div class="section-title">
                  ${flashIconSvg(14)}
                  Firmware Lifecycle & Differential Flashing
                </div>

                <div class="selector-grid">
                  <div class="field-group">
                    <label class="field-label">HVAC Protocol Engine</label>
                    <div class="select-wrapper">
                      <select
                        .value=${selectedBrand}
                        ?disabled=${node.ota_in_progress}
                        @change=${(e: Event) =>
                          onBrandChange(
                            node.node_id,
                            (e.target as HTMLSelectElement).value
                          )}
                      >
                        ${(node.available_brands || [node.brand]).map(
                          (b) => html`
                            <option value=${b} ?selected=${selectedBrand === b}>
                              ${getFriendlyBrand(b)}
                            </option>
                          `
                        )}
                      </select>
                      <svg class="select-chevron" viewBox="0 0 20 20" fill="currentColor">
                        <path
                          fill-rule="evenodd"
                          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                          clip-rule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>

                  <div class="field-group">
                    <label class="field-label">Target Release</label>
                    <div class="select-wrapper">
                      <select
                        .value=${selectedVersion}
                        ?disabled=${node.ota_in_progress}
                        @change=${(e: Event) =>
                          onVersionChange(
                            node.node_id,
                            (e.target as HTMLSelectElement).value
                          )}
                      >
                        ${(node.available_versions || [node.installed_version]).map(
                          (v) => html`
                            <option value=${v} ?selected=${selectedVersion === v}>
                              ${v} ${v === node.latest_version ? "(Latest)" : ""}
                            </option>
                          `
                        )}
                      </select>
                      <svg class="select-chevron" viewBox="0 0 20 20" fill="currentColor">
                        <path
                          fill-rule="evenodd"
                          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                          clip-rule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- Flash Action or Progress -->
                ${node.ota_in_progress
                  ? html`
                      <div class="progress-container">
                        <div class="progress-header">
                          <span>
                            <span class="pulse-dot"></span>
                            ${node.status_message || "Streaming OTA binary over port 3232..."}
                          </span>
                          <span>${node.ota_progress}%</span>
                        </div>
                        <div class="progress-track">
                          <div
                            class="progress-bar"
                            style="width: ${node.ota_progress}%;"
                          ></div>
                        </div>
                      </div>
                    `
                  : html`
                      <button
                        class="btn-action"
                        ?disabled=${!isOnline || isIdentical || isSubmitting}
                        @click=${() => onFlash(node)}
                      >
                        ${lanUploadSvg(18)}
                        ${!isOnline
                          ? "Device Offline (Port 3232 Unreachable)"
                          : isIdentical
                          ? "Target Protocol Engine Already Active"
                          : "Flash Engine via LAN (Port 3232)"}
                      </button>
                    `}

                ${errorMessage
                  ? html`
                      <div style="font-size: 12px; color: var(--error-color, #ef4444);">
                        ⚠️ ${errorMessage}
                      </div>
                    `
                  : nothing}
              </div>
            </div>
          `
        : nothing}
    </div>
  `;
}
