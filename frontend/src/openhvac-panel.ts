import { LitElement, html, css, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import type {
  FleetNode,
  FleetResponse,
  HomeAssistant,
  UnmanagedCandidate,
} from "./types";

export class OpenHVACPanel extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @property({ type: Boolean }) public narrow: boolean = false;
  @property({ type: Object }) public panel: any;

  @state() private _fleetNodes: FleetNode[] = [];
  @state() private _unmanagedCandidates: UnmanagedCandidate[] = [];
  @state() private _isLoading: boolean = true;
  @state() private _isRefreshing: boolean = false;
  @state() private _expandedNodes: Set<string> = new Set();
  @state() private _selectedBrands: Record<string, string> = {};
  @state() private _selectedVersions: Record<string, string> = {};
  @state() private _submitting: Record<string, boolean> = {};
  @state() private _errors: Record<string, string> = {};

  private _pollTimer?: any;

  static override styles = css`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      background-color: var(--primary-background-color);
      color: var(--primary-text-color);
      overflow-y: auto;
      box-sizing: border-box;
      font-family: var(--ha-font-family, var(--paper-font-body1_-_font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif));
    }

    /* Panel App Header */
    .panel-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 24px;
      background-color: var(--app-header-background-color, var(--primary-background-color));
      border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.15));
      position: sticky;
      top: 0;
      z-index: 20;
    }
    .header-left {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .header-logo {
      width: 32px;
      height: 32px;
      flex-shrink: 0;
      color: var(--primary-text-color);
    }
    .header-titles {
      display: flex;
      flex-direction: column;
    }
    .panel-title {
      font-size: 18px;
      font-weight: 700;
      margin: 0;
      color: var(--primary-text-color);
      letter-spacing: -0.02em;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .panel-subtitle {
      font-size: 12px;
      color: var(--secondary-text-color);
      text-transform: uppercase;
      letter-spacing: 0.06em;
      font-weight: 600;
    }
    .btn-refresh {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
      border: 1px solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, 0.2)));
      border-radius: 8px;
      padding: 8px 14px;
      font-size: 13px;
      font-weight: 500;
      color: var(--primary-text-color);
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .btn-refresh:hover:not(:disabled) {
      background: var(--table-row-alternative-background-color, rgba(127, 127, 127, 0.15));
      border-color: var(--primary-color, #0ea5e9);
    }
    .btn-refresh:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    .btn-refresh svg.spinning {
      animation: spin 1s linear infinite;
    }
    @keyframes spin {
      100% { transform: rotate(360deg); }
    }

    /* Main Container */
    .panel-content {
      max-width: 960px;
      width: 100%;
      margin: 28px auto;
      padding: 0 20px 48px;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    /* KPI Summary Strip */
    .kpi-strip {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 14px;
    }
    .kpi-tile {
      background: var(--ha-card-background, var(--card-background-color, var(--secondary-background-color)));
      border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, 0.15)));
      border-radius: var(--ha-card-border-radius, 12px);
      padding: 14px 18px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      box-shadow: var(--ha-card-box-shadow, 0 2px 8px rgba(0, 0, 0, 0.08));
    }
    .kpi-label {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--secondary-text-color);
    }
    .kpi-value {
      font-size: 18px;
      font-weight: 700;
      color: var(--primary-text-color);
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: var(--success-color, #22c55e);
      box-shadow: 0 0 8px var(--success-color, #22c55e);
    }

    /* Unmanaged Alert Banner */
    .unmanaged-banner {
      background: rgba(var(--rgb-warning-color, 245, 158, 11), 0.12);
      border: 1px solid rgba(var(--rgb-warning-color, 245, 158, 11), 0.35);
      border-radius: 12px;
      padding: 16px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      color: var(--primary-text-color);
    }
    .unmanaged-title {
      font-size: 14px;
      font-weight: 600;
      color: var(--warning-color, #f59e0b);
      margin-bottom: 2px;
    }
    .unmanaged-sub {
      font-size: 12px;
      color: var(--secondary-text-color);
    }

    /* Accordion Node Card */
    .node-card {
      background: var(--ha-card-background, var(--card-background-color, var(--primary-background-color)));
      border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, 0.15)));
      border-radius: var(--ha-card-border-radius, 14px);
      overflow: hidden;
      box-shadow: var(--ha-card-box-shadow, 0 2px 10px rgba(0, 0, 0, 0.1));
      transition: border-color 0.2s ease;
    }
    .node-card:hover {
      border-color: var(--primary-color, rgba(127, 127, 127, 0.3));
    }

    /* Accordion Trigger Header */
    .accordion-header {
      padding: 18px 22px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
      user-select: none;
      background: transparent;
      transition: background-color 0.15s ease;
      gap: 16px;
    }
    .accordion-header:hover {
      background: var(--table-row-alternative-background-color, rgba(127, 127, 127, 0.05));
    }
    .header-device-info {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .chevron-icon {
      width: 18px;
      height: 18px;
      color: var(--secondary-text-color);
      transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      flex-shrink: 0;
    }
    .chevron-icon.expanded {
      transform: rotate(90deg);
      color: var(--primary-color, #0ea5e9);
    }
    .device-title-area {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .device-name {
      font-size: 16px;
      font-weight: 700;
      color: var(--primary-text-color);
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .device-submeta {
      font-size: 12px;
      color: var(--secondary-text-color);
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .sn-tag {
      font-family: monospace;
      color: var(--primary-color, #0ea5e9);
      font-weight: 600;
    }
    .header-badge-group {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    /* Badges */
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 11px;
      font-weight: 600;
      padding: 4px 10px;
      border-radius: 9999px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .badge-brand {
      background: rgba(var(--rgb-primary-color, 14, 165, 233), 0.12);
      border: 1px solid rgba(var(--rgb-primary-color, 14, 165, 233), 0.3);
      color: var(--primary-color, #0ea5e9);
    }
    .badge-slot {
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.15));
      color: var(--secondary-text-color);
    }
    .badge-ver {
      background: rgba(var(--rgb-success-color, 34, 197, 94), 0.12);
      border: 1px solid rgba(var(--rgb-success-color, 34, 197, 94), 0.3);
      color: var(--success-color, #22c55e);
    }
    .badge-flashing {
      background: rgba(var(--rgb-warning-color, 245, 158, 11), 0.18);
      border: 1px solid rgba(var(--rgb-warning-color, 245, 158, 11), 0.4);
      color: var(--warning-color, #f59e0b);
      animation: pulse 1.5s infinite;
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.6; }
    }

    /* Accordion Drawer */
    .accordion-drawer {
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.12));
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.04));
      padding: 22px;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    /* Section Subtitle */
    .section-title {
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--secondary-text-color);
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    /* Diagnostics Telemetry Grid */
    .telemetry-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 12px;
    }
    .telemetry-item {
      background: var(--ha-card-background, var(--card-background-color, var(--primary-background-color)));
      border: 1px solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, 0.12)));
      border-radius: 10px;
      padding: 10px 14px;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .item-label {
      font-size: 11px;
      font-weight: 600;
      color: var(--secondary-text-color);
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .item-value {
      font-size: 13px;
      font-weight: 600;
      color: var(--primary-text-color);
      font-family: monospace;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .item-value.highlight {
      color: var(--primary-color, #0ea5e9);
    }
    .item-value.success {
      color: var(--success-color, #22c55e);
    }

    /* Flash Control Container */
    .flash-container {
      background: var(--ha-card-background, var(--card-background-color, var(--primary-background-color)));
      border: 1px solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, 0.15)));
      border-radius: 12px;
      padding: 18px 20px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .selector-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }
    @media (max-width: 600px) {
      .selector-grid {
        grid-template-columns: 1fr;
      }
    }
    .field-group {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .field-label {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--secondary-text-color);
    }
    .select-wrapper {
      position: relative;
    }
    select {
      width: 100%;
      background: var(--input-fill-color, var(--secondary-background-color, rgba(127, 127, 127, 0.06)));
      border: 1px solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, 0.2)));
      border-radius: 8px;
      color: var(--primary-text-color);
      padding: 10px 36px 10px 12px;
      font-size: 13px;
      font-weight: 500;
      outline: none;
      appearance: none;
      cursor: pointer;
      box-sizing: border-box;
      transition: border-color 0.2s;
    }
    select:focus {
      border-color: var(--primary-color, #0ea5e9);
    }
    select:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .select-chevron {
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      width: 16px;
      height: 16px;
      pointer-events: none;
      color: var(--secondary-text-color);
    }

    /* Action Button */
    .btn-action {
      background: var(--primary-color, #0ea5e9);
      color: var(--text-primary-color, #ffffff);
      border: none;
      border-radius: 10px;
      padding: 12px 20px;
      font-size: 14px;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      cursor: pointer;
      transition: all 0.2s ease;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    }
    .btn-action:hover:not(:disabled) {
      filter: brightness(1.1);
      transform: translateY(-1px);
    }
    .btn-action:disabled {
      background: var(--disabled-color, var(--secondary-background-color, rgba(127, 127, 127, 0.12)));
      color: var(--disabled-text-color, var(--secondary-text-color));
      cursor: not-allowed;
      box-shadow: none;
      transform: none;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.1));
    }

    /* Live Progress Bar */
    .progress-container {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .progress-header {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      font-weight: 600;
      color: var(--secondary-text-color);
    }
    .progress-track {
      width: 100%;
      height: 8px;
      background: var(--divider-color, rgba(127, 127, 127, 0.15));
      border-radius: 9999px;
      overflow: hidden;
    }
    .progress-bar {
      height: 100%;
      background: linear-gradient(90deg, var(--primary-color, #0ea5e9), var(--accent-color, #38bdf8));
      border-radius: 9999px;
      transition: width 0.3s ease;
    }
    .pulse-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--primary-color, #0ea5e9);
      display: inline-block;
      animation: pulse 1s infinite;
    }

    /* Loading skeleton & empty states */
    .empty-state {
      text-align: center;
      padding: 48px 20px;
      background: var(--ha-card-background, var(--card-background-color, var(--primary-background-color)));
      border-radius: var(--ha-card-border-radius, 14px);
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.15));
      color: var(--secondary-text-color);
    }
    .empty-icon {
      width: 48px;
      height: 48px;
      color: var(--secondary-text-color);
      margin-bottom: 12px;
    }
  `;

  override connectedCallback(): void {
    super.connectedCallback();
    this._fetchFleet();
    this._pollTimer = setInterval(() => this._fetchFleet(true), 4000);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this._pollTimer) {
      clearInterval(this._pollTimer);
    }
  }

  private async _fetchFleet(silent: boolean = false): Promise<void> {
    if (!silent) {
      this._isLoading = true;
    }
    try {
      if (!this.hass?.connection) return;

      const resp = await this.hass.connection.sendMessagePromise<FleetResponse>({
        type: "linkerlabs/fleet/get_devices",
      });

      this._fleetNodes = resp.managed_nodes || [];
      this._unmanagedCandidates = resp.unmanaged_candidates || [];

      // Expand all nodes by default if first load
      for (const node of this._fleetNodes) {
        if (!this._expandedNodes.has(node.node_id)) {
          this._expandedNodes.add(node.node_id);
        }
        if (!this._selectedBrands[node.node_id]) {
          this._selectedBrands[node.node_id] = node.brand;
        }
        if (!this._selectedVersions[node.node_id]) {
          this._selectedVersions[node.node_id] =
            node.latest_version || node.installed_version;
        }
      }
    } catch (err) {
      console.error("Failed to query LinkerLabs fleet:", err);
    } finally {
      this._isLoading = false;
      this.requestUpdate();
    }
  }

  private async _handleRefreshFleet(): Promise<void> {
    this._isRefreshing = true;
    try {
      await this.hass.connection.sendMessagePromise({
        type: "linkerlabs/fleet/refresh",
      });
      await this._fetchFleet(true);
    } catch (err) {
      console.error("Failed to refresh fleet releases:", err);
    } finally {
      this._isRefreshing = false;
    }
  }

  private async _handleFlashNode(node: FleetNode): Promise<void> {
    const targetBrand = this._selectedBrands[node.node_id] || node.brand;
    const targetVersion = this._selectedVersions[node.node_id] || node.latest_version;

    this._submitting[node.node_id] = true;
    this._errors[node.node_id] = "";
    this.requestUpdate();

    try {
      await this.hass.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: node.entry_id,
        target_brand: targetBrand,
        target_version: targetVersion,
      });
      await this._fetchFleet(true);
    } catch (err: any) {
      this._errors[node.node_id] = err?.message || String(err);
    } finally {
      this._submitting[node.node_id] = false;
      this.requestUpdate();
    }
  }

  private _toggleAccordion(nodeId: string): void {
    if (this._expandedNodes.has(nodeId)) {
      this._expandedNodes.delete(nodeId);
    } else {
      this._expandedNodes.add(nodeId);
    }
    this.requestUpdate();
  }

  private _getFriendlyBrand(brand: string): string {
    const map: Record<string, string> = {
      mitsubishi: "Mitsubishi Electric (CN105)",
      daikin: "Daikin (S21)",
      midea: "Midea / Carrier / Pioneer",
      panasonic: "Panasonic (CZ-TACG1)",
      hisense: "Hisense (UART)",
    };
    return map[brand.toLowerCase()] || brand.toUpperCase();
  }

  override render() {
    const updateAvailableCount = this._fleetNodes.filter(
      (n) => n.latest_version && n.latest_version !== n.installed_version
    ).length;

    return html`
      <!-- App Header -->
      <div class="panel-header">
        <div class="header-left">
          ${this.narrow
            ? html`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`
            : nothing}
          <svg class="header-logo" viewBox="0 0 512 512" fill="none">
            <path
              d="M 199,108 L 51,255 L 199,403 L 346,256 L 292,201 L 263,230 L 288,256 L 200,344 L 110,256 L 198,167 L 219,186 L 248,157 Z"
              fill="currentColor"
            />
            <path
              d="M 312,108 L 165,255 L 219,310 L 248,281 L 223,255 L 311,167 L 401,255 L 313,344 L 292,325 L 263,354 L 312,403 L 460,255 Z"
              fill="#0ea5e9"
            />
          </svg>
          <div class="header-titles">
            <h1 class="panel-title">
              LinkerLabs OpenHVAC
            </h1>
            <span class="panel-subtitle">Firmware Lifecycle Supervisor</span>
          </div>
        </div>

        <button
          class="btn-refresh"
          ?disabled=${this._isRefreshing}
          @click=${this._handleRefreshFleet}
        >
          <svg
            class="${this._isRefreshing ? "spinning" : ""}"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          ${this._isRefreshing ? "Checking Releases..." : "Refresh Releases"}
        </button>
      </div>

      <!-- Main Content Container -->
      <div class="panel-content">
        <!-- Option C: KPI Summary Strip -->
        <div class="kpi-strip">
          <div class="kpi-tile">
            <span class="kpi-label">Managed Nodes</span>
            <span class="kpi-value">
              <span class="status-dot"></span>
              ${this._fleetNodes.length} Online
            </span>
          </div>
          <div class="kpi-tile">
            <span class="kpi-label">Firmware Status</span>
            <span class="kpi-value" style="color: ${updateAvailableCount > 0 ? "#fbbf24" : "#4ade80"};">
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

        <!-- Unmanaged Discovery Banner -->
        ${this._unmanagedCandidates.length > 0
          ? html`
              <div class="unmanaged-banner">
                <div>
                  <div class="unmanaged-title">
                    ⚡ ${this._unmanagedCandidates.length} Unmanaged OpenHVAC Controller Detected on LAN
                  </div>
                  <div class="unmanaged-sub">
                    Adopt ${this._unmanagedCandidates[0].title} (${this._unmanagedCandidates[0].host}) into LinkerLabs supervisor for 1-click differential firmware updates.
                  </div>
                </div>
              </div>
            `
          : nothing}

        <!-- Stacked Accordion Device Cards -->
        ${this._fleetNodes.length === 0 && !this._isLoading
          ? html`
              <div class="empty-state">
                <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V5.25A2.25 2.25 0 0017.25 3H6.75A2.25 2.25 0 004.5 5.25v13.5A2.25 2.25 0 006.75 19.5z" />
                </svg>
                <div style="font-size: 16px; font-weight: 600; color: #f8fafc; margin-bottom: 6px;">
                  No OpenHVAC Controllers Found
                </div>
                <div style="font-size: 13px; color: #94a3b8;">
                  Ensure your OpenHVAC board is powered on and connected to the local network.
                </div>
              </div>
            `
          : this._fleetNodes.map((node) => this._renderNodeAccordion(node))}
      </div>
    `;
  }

  private _renderNodeAccordion(node: FleetNode) {
    const isExpanded = this._expandedNodes.has(node.node_id);
    const selectedBrand = this._selectedBrands[node.node_id] || node.brand;
    const selectedVersion =
      this._selectedVersions[node.node_id] ||
      node.latest_version ||
      node.installed_version;
    const isSubmitting = this._submitting[node.node_id] || false;
    const isIdentical =
      selectedBrand.toLowerCase() === node.brand.toLowerCase() &&
      selectedVersion.toLowerCase() === node.installed_version.toLowerCase();

    const diagnostics = node.diagnostics || {};
    const diagEntries = Object.values(diagnostics);

    // Look for common diagnostic values if present
    const wifiDiag = diagEntries.find((d) => d.entity_id.includes("wifi_signal"));
    const uptimeDiag = diagEntries.find((d) => d.entity_id.includes("uptime"));
    const outdoorDiag = diagEntries.find((d) => d.entity_id.includes("outdoor_temperature"));
    const compDiag = diagEntries.find((d) => d.entity_id.includes("compressor_frequency"));

    return html`
      <div class="node-card">
        <!-- Accordion Header Bar (Clickable) -->
        <div class="accordion-header" @click=${() => this._toggleAccordion(node.node_id)}>
          <div class="header-device-info">
            <svg
              class="chevron-icon ${isExpanded ? "expanded" : ""}"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fill-rule="evenodd"
                d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                clip-rule="evenodd"
              />
            </svg>
            <div class="device-title-area">
              <div class="device-name">
                ${node.name || "OpenHVAC"} — ${node.mac_suffix}
              </div>
              <div class="device-submeta">
                <span class="sn-tag">SN: ${node.serial_number}</span>
                <span>•</span>
                <span>${node.area || "Unassigned Area"}</span>
                <span>•</span>
                <span>${node.host}</span>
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
                <!-- Section 1: Hardware & Diagnostic Telemetry -->
                <div>
                  <div class="section-title">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0H3" />
                    </svg>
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
                            <span class="item-value">${this._formatUptime(uptimeDiag.state)}</span>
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
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                    </svg>
                    Firmware Lifecycle & Differential Flashing
                  </div>

                  <div class="selector-grid">
                    <div class="field-group">
                      <label class="field-label">HVAC Protocol Engine</label>
                      <div class="select-wrapper">
                        <select
                          .value=${selectedBrand}
                          ?disabled=${node.ota_in_progress}
                          @change=${(e: Event) => {
                            this._selectedBrands[node.node_id] = (
                              e.target as HTMLSelectElement
                            ).value;
                            this.requestUpdate();
                          }}
                        >
                          ${(node.available_brands || [node.brand]).map(
                            (b) => html`
                              <option value=${b} ?selected=${selectedBrand === b}>
                                ${this._getFriendlyBrand(b)}
                              </option>
                            `
                          )}
                        </select>
                        <svg class="select-chevron" viewBox="0 0 20 20" fill="currentColor">
                          <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
                        </svg>
                      </div>
                    </div>

                    <div class="field-group">
                      <label class="field-label">Target Release</label>
                      <div class="select-wrapper">
                        <select
                          .value=${selectedVersion}
                          ?disabled=${node.ota_in_progress}
                          @change=${(e: Event) => {
                            this._selectedVersions[node.node_id] = (
                              e.target as HTMLSelectElement
                            ).value;
                            this.requestUpdate();
                          }}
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
                          <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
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
                          ?disabled=${isIdentical || isSubmitting}
                          @click=${() => this._handleFlashNode(node)}
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                          </svg>
                          ${isIdentical
                            ? "Target Protocol Engine Already Active"
                            : "Flash Engine via LAN (Port 3232)"}
                        </button>
                      `}

                  ${this._errors[node.node_id]
                    ? html`
                        <div style="font-size: 12px; color: #ef4444;">
                          ⚠️ ${this._errors[node.node_id]}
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

  private _formatUptime(secondsStr: string): string {
    const totalSecs = parseInt(secondsStr, 10);
    if (isNaN(totalSecs)) return secondsStr;
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    if (hrs > 24) {
      const days = Math.floor(hrs / 24);
      return `${days}d ${hrs % 24}h`;
    }
    return `${hrs}h ${mins}m`;
  }
}