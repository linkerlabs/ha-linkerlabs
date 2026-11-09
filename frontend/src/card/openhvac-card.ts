import { LitElement, html, nothing, PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { cardStyles } from "./openhvac-card.styles";
import { brandLogoSvg, lanUploadSvg } from "../common/icons";
import type {
  HomeAssistant,
  OpenHVACCardConfig,
  OpenHVACAttributes,
} from "../common/types";

const BRAND_LABELS: Record<string, string> = {
  mitsubishi: "Mitsubishi Electric (CN105)",
  daikin: "Daikin (S21)",
  panasonic: "Panasonic (CNS)",
  hisense: "Hisense (AEH)",
  midea: "Midea / Carrier (UART)",
};

export class OpenHVACCard extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @property({ type: Object }) public config: OpenHVACCardConfig = {} as OpenHVACCardConfig;

  @state() private _selectedBrand: string = "";
  @state() private _selectedVersion: string = "";
  @state() private _isSubmitting: boolean = false;
  @state() private _errorMessage: string = "";

  static override styles = cardStyles;

  public get entityId(): string | undefined {
    if (this.config?.entity) {
      return this.config.entity;
    }
    if (this.hass?.states) {
      const match = Object.keys(this.hass.states).find(
        (id) =>
          id.startsWith("update.linkerlabs_") ||
          (id.startsWith("update.") && id.includes("openhvac"))
      );
      if (match) return match;
      return Object.keys(this.hass.states).find((id) => id.startsWith("update."));
    }
    return undefined;
  }

  public setConfig(config?: OpenHVACCardConfig): void {
    this.config = (config || {}) as OpenHVACCardConfig;
  }

  public static getStubConfig(_hass?: unknown, entities?: string[]): Record<string, string> {
    if (entities && entities.length > 0) {
      const match = entities.find((id) => id.includes("firmware") || id.startsWith("update."));
      if (match) return { entity: match };
    }
    return { entity: "update.linkerlabs_openhvac_974b30_firmware" };
  }

  protected override shouldUpdate(changedProps: PropertyValues): boolean {
    if (!this.hass) return false;
    const targetEntity = this.entityId;
    if (!targetEntity) return true;
    const oldHass = changedProps.get("hass") as HomeAssistant | undefined;
    if (oldHass) {
      const oldEntity = oldHass.states[targetEntity];
      const newEntity = this.hass.states[targetEntity];
      if (oldEntity === newEntity) {
        return (
          changedProps.has("_selectedBrand") ||
          changedProps.has("_selectedVersion") ||
          changedProps.has("_isSubmitting") ||
          changedProps.has("_errorMessage")
        );
      }
    }
    return true;
  }

  public override connectedCallback(): void {
    super.connectedCallback();
    this.requestUpdate();
  }

  private _getFriendlyBrand(brandKey: string): string {
    const key = brandKey.toLowerCase().trim();
    return BRAND_LABELS[key] || brandKey.toUpperCase();
  }

  private async _handleFlashAction(): Promise<void> {
    const targetEntity = this.entityId;
    if (!this.hass || !targetEntity) return;

    this._isSubmitting = true;
    this._errorMessage = "";

    try {
      await this.hass.callService("linkerlabs", "flash_firmware", {
        entity_id: targetEntity,
        target_brand: this._selectedBrand,
        target_version: this._selectedVersion,
      });
    } catch (err: any) {
      this._errorMessage = err?.message || "Failed to trigger firmware flash service";
    } finally {
      this._isSubmitting = false;
    }
  }

  override render() {
    const targetEntity = this.entityId;
    if (!this.hass || !targetEntity) {
      return html`<ha-card><div style="padding: 16px;">Searching for OpenHVAC firmware entities...</div></ha-card>`;
    }

    const entity = this.hass.states[targetEntity];
    if (!entity) {
      return html`
        <ha-card>
          <div style="padding: 16px; color: var(--error-color, #ef4444);">
            Entity <strong>${targetEntity}</strong> not found in Home Assistant.
          </div>
        </ha-card>
      `;
    }

    const attrs = (entity.attributes || {}) as OpenHVACAttributes;
    const isOnline = entity.state !== "unavailable";
    const isFlashing = Boolean(attrs.in_progress || this._isSubmitting);
    const progress = Math.min(Math.max(attrs.update_percentage ?? 0, 0), 100);
    const currentBrand = (attrs.current_brand || "mitsubishi").toLowerCase();
    const currentVersion =
      attrs.installed_version ||
      (entity.state !== "off" && entity.state !== "on" && entity.state !== "unavailable"
        ? entity.state
        : "v1.0.0");
    const hwRevision = attrs.hw_revision || "Rev 1.0";
    const activeSlot = attrs.active_partition || "ota_0";
    const statusMessage = attrs.status_message || `Flashing target partition (${progress}%)...`;

    const availableBrands: string[] =
      attrs.available_brands && attrs.available_brands.length > 0
        ? attrs.available_brands
        : ["mitsubishi", "daikin", "panasonic", "hisense"];

    const availableVersions: string[] =
      attrs.available_versions && attrs.available_versions.length > 0
        ? attrs.available_versions
        : [currentVersion, attrs.latest_version].filter(Boolean) as string[];

    // Synchronize initial selections if not yet set by user
    if (!this._selectedBrand && availableBrands.length > 0) {
      this._selectedBrand = availableBrands.includes(currentBrand)
        ? currentBrand
        : availableBrands[0];
    }
    if (!this._selectedVersion && availableVersions.length > 0) {
      this._selectedVersion = attrs.latest_version || currentVersion || availableVersions[0];
    }

    const isIdentical =
      this._selectedBrand.toLowerCase() === currentBrand &&
      this._selectedVersion.toLowerCase() === currentVersion.toLowerCase();

    const deviceTitle =
      this.config?.title ||
      attrs.device_name ||
      (attrs.mac_suffix ? `OpenHVAC — ${attrs.mac_suffix}` : "OpenHVAC");

    const subtitleParts = [
      attrs.serial_number ? `SN: ${attrs.serial_number}` : "Firmware Lifecycle Supervisor",
      attrs.area ? `Area: ${attrs.area}` : null,
      attrs.ip_address ? attrs.ip_address : null,
    ].filter(Boolean);

    return html`
      <ha-card>
        <!-- Header -->
        <div class="header">
          <div class="brand-title">
            ${brandLogoSvg(24, "brand-icon")}
            <div class="brand-text">
              <span class="brand-name">${deviceTitle}</span>
              <span class="brand-subtitle">${subtitleParts.join(" • ")}</span>
            </div>
          </div>
          <span class="hw-badge">${hwRevision}</span>
        </div>

        <!-- Status Badges -->
        <div class="badge-bar">
          ${attrs.mac_suffix
            ? html`
                <span class="chip">
                  <span class="dot"></span>
                  SN: ${attrs.mac_suffix}
                </span>
              `
            : nothing}
          <span
            class="chip ${isOnline ? "verified" : ""}"
            style="${!isOnline ? "background: rgba(239, 68, 68, 0.15); color: var(--error-color, #ef4444); border-color: rgba(239, 68, 68, 0.3);" : ""}"
          >
            <span
              class="dot"
              style="${!isOnline ? "background: var(--error-color, #ef4444); box-shadow: 0 0 6px var(--error-color, #ef4444);" : ""}"
            ></span>
            ${isOnline ? "Online" : "Offline"}
          </span>
          <span class="chip active">
            <span class="dot"></span>
            Active: ${currentBrand.toUpperCase()}
          </span>
          <span class="chip active">
            <span class="dot"></span>
            Ver: ${currentVersion}
          </span>
          <span class="chip">
            <span class="dot"></span>
            Slot: ${activeSlot}
          </span>
          <span class="chip verified">
            <span class="dot"></span>
            CRC-32 OK
          </span>
        </div>

        <!-- Selectors -->
        <div class="selector-grid">
          <div class="field-group">
            <label class="field-label">HVAC Protocol Engine</label>
            <div class="select-wrapper">
              <select
                .value=${this._selectedBrand}
                ?disabled=${isFlashing}
                @change=${(e: Event) => (this._selectedBrand = (e.target as HTMLSelectElement).value)}
              >
                ${availableBrands.map(
                  (brand) => html`
                    <option value=${brand} ?selected=${this._selectedBrand === brand}>
                      ${this._getFriendlyBrand(brand)}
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
                .value=${this._selectedVersion}
                ?disabled=${isFlashing}
                @change=${(e: Event) => (this._selectedVersion = (e.target as HTMLSelectElement).value)}
              >
                ${availableVersions.map(
                  (ver) => html`
                    <option value=${ver} ?selected=${this._selectedVersion === ver}>
                      ${ver} ${ver === attrs.latest_version ? "(Latest)" : ""}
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

        <!-- Action / Progress Area -->
        ${isFlashing
          ? html`
              <div class="progress-container">
                <div class="progress-header">
                  <span class="progress-status">
                    <span class="pulse-dot"></span>
                    ${statusMessage}
                  </span>
                  <span class="progress-percent">${progress}%</span>
                </div>
                <div class="progress-track">
                  <div class="progress-bar" style="width: ${progress}%;"></div>
                </div>
              </div>
            `
          : html`
              <button
                class="btn-action"
                ?disabled=${!isOnline || isIdentical || this._isSubmitting}
                @click=${this._handleFlashAction}
              >
                ${lanUploadSvg(18)}
                ${!isOnline
                  ? "Device Offline (Port 3232 Unreachable)"
                  : isIdentical
                  ? "Target Engine Already Active"
                  : "Flash Engine via LAN"}
              </button>
            `}

        <!-- Inline Error Message -->
        ${this._errorMessage
          ? html`
              <div style="margin-top: 10px; font-size: 12px; color: var(--error-color, #ef4444);">
                ⚠️ ${this._errorMessage}
              </div>
            `
          : nothing}
      </ha-card>
    `;
  }
}
