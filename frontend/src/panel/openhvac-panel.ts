import { LitElement, html, nothing, PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { panelStyles } from "./openhvac-panel.styles";
import { renderKpiStrip } from "./components/kpi-strip";
import { renderDeviceAccordion } from "./components/device-accordion";
import {
  brandLogoSvg,
  emptyHardwareSvg,
  refreshSpinnerSvg,
} from "../common/icons";
import type {
  FleetNode,
  FleetResponse,
  HomeAssistant,
  UnmanagedCandidate,
} from "../common/types";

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

  private _unsubFleet?: () => void;
  private _presenceInterval?: number;

  static override styles = panelStyles;

  override connectedCallback(): void {
    super.connectedCallback();
    this._subscribeFleet();
    // 1. Initial ground-truth probe immediately on connect
    this._probeAllNodes();
    // 2. Foreground presence verification while panel is active
    this._presenceInterval = window.setInterval(() => {
      this._probeAllNodes();
    }, 8000);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this._unsubFleet) {
      this._unsubFleet();
      this._unsubFleet = undefined;
    }
    if (this._presenceInterval) {
      window.clearInterval(this._presenceInterval);
      this._presenceInterval = undefined;
    }
  }

  override updated(changedProperties: PropertyValues): void {
    super.updated(changedProperties);
    // Sync hardware telemetry from hass.states without mutating @state arrays in render lifecycle
    if (changedProperties.has("hass") && this.hass?.states && this._fleetNodes.length > 0) {
      let anyStatusChanged = false;
      for (const node of this._fleetNodes) {
        if (!node.diagnostics) continue;
        let hasActiveTelemetry = false;
        for (const diag of Object.values(node.diagnostics)) {
          const liveEntity = this.hass.states[diag.entity_id];
          if (liveEntity) {
            if (liveEntity.state !== diag.state) {
              diag.state = liveEntity.state;
            }
            if (liveEntity.state !== "unavailable" && liveEntity.state !== "unknown") {
              hasActiveTelemetry = true;
            }
          }
        }
        if (hasActiveTelemetry && node.is_online === false) {
          node.is_online = true;
          anyStatusChanged = true;
        }
      }
      if (anyStatusChanged) {
        this.requestUpdate();
      }
    }
  }

  private async _probeAllNodes(): Promise<void> {
    if (!this.hass?.connection) return;
    try {
      await this.hass.connection.sendMessagePromise({
        type: "linkerlabs/fleet/probe_node",
      });
    } catch (err) {
      console.debug("Fleet presence probe:", err);
    }
  }

  private async _subscribeFleet(): Promise<void> {
    if (!this.hass?.connection) return;

    this._isLoading = true;
    try {
      this._unsubFleet = await this.hass.connection.subscribeMessage<FleetResponse>(
        (data) => {
          this._fleetNodes = data.managed_nodes || [];
          this._unmanagedCandidates = data.unmanaged_candidates || [];
          this._isLoading = false;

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
          this.requestUpdate();
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
    } catch (err) {
      console.warn("Real-time fleet subscription failed, falling back to one-time query:", err);
      await this._fetchFleet();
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
      await this.hass.connection.sendMessagePromise({
        type: "linkerlabs/fleet/probe_node",
      });
      await this._fetchFleet(true);
    } catch (err) {
      console.error("Failed to refresh fleet releases and node health:", err);
    } finally {
      this._isRefreshing = false;
      this.requestUpdate();
    }
  }

  private async _probeNode(entryId: string): Promise<void> {
    if (!this.hass?.connection) return;
    try {
      await this.hass.connection.sendMessagePromise({
        type: "linkerlabs/fleet/probe_node",
        entry_id: entryId,
      });
      await this._fetchFleet(true);
    } catch (err) {
      console.debug("On-demand node probe completed:", err);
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
      const targetNode = this._fleetNodes.find((n) => n.node_id === nodeId);
      if (targetNode) {
        this._probeNode(targetNode.entry_id);
      }
    }
    this.requestUpdate();
  }

  override render() {
    return html`
      <!-- App Header -->
      <div class="panel-header">
        <div class="header-left">
          ${this.narrow
            ? html`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`
            : nothing}
          ${brandLogoSvg(32, "header-logo")}
          <div class="header-titles">
            <h1 class="panel-title">LinkerLabs OpenHVAC</h1>
            <span class="panel-subtitle">Firmware Lifecycle Supervisor</span>
          </div>
        </div>

        <button
          class="btn-refresh"
          ?disabled=${this._isRefreshing}
          @click=${this._handleRefreshFleet}
        >
          ${refreshSpinnerSvg(this._isRefreshing)}
          ${this._isRefreshing ? "Checking Fleet & Health..." : "Refresh Fleet"}
        </button>
      </div>

      <!-- Main Content Container -->
      <div class="panel-content">
        <!-- KPI Summary Strip -->
        ${renderKpiStrip(this._fleetNodes)}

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
                ${emptyHardwareSvg(48)}
                <div style="font-size: 16px; font-weight: 600; color: var(--primary-text-color); margin-bottom: 6px;">
                  No OpenHVAC Controllers Found
                </div>
                <div style="font-size: 13px; color: var(--secondary-text-color);">
                  Ensure your OpenHVAC board is powered on and connected to the local network.
                </div>
              </div>
            `
          : this._fleetNodes.map((node) =>
              renderDeviceAccordion({
                node,
                isExpanded: this._expandedNodes.has(node.node_id),
                selectedBrand: this._selectedBrands[node.node_id] || node.brand,
                selectedVersion:
                  this._selectedVersions[node.node_id] ||
                  node.latest_version ||
                  node.installed_version,
                isSubmitting: this._submitting[node.node_id] || false,
                errorMessage: this._errors[node.node_id],
                onToggle: (id) => this._toggleAccordion(id),
                onBrandChange: (id, b) => {
                  this._selectedBrands[id] = b;
                  this.requestUpdate();
                },
                onVersionChange: (id, v) => {
                  this._selectedVersions[id] = v;
                  this.requestUpdate();
                },
                onFlash: (n) => this._handleFlashNode(n),
              })
            )}
      </div>
    `;
  }
}
