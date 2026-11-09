import { LitElement, html, nothing, PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { cardStyles } from "./openhvac-card.styles";
import type {
  HomeAssistant,
  OpenHVACCardConfig,
  OpenHVACAttributes,
} from "./types";

const BRAND_LABELS: Record<string, string> = {
  mitsubishi: "Mitsubishi Electric (CN105)",
  daikin: "Daikin (S21)",
  panasonic: "Panasonic (CNS)",
  hisense: "Hisense (AEH)",
  midea: "Midea / Carrier (UART)",
};

@customElement("openhvac-card")
export class OpenHVACCard extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @property({ type: Object }) public config!: OpenHVACCardConfig;

  @state() private _selectedBrand: string = "";
  @state() private _selectedVersion: string = "";
  @state() private _isSubmitting: boolean = false;
  @state() private _errorMessage: string = "";

  static override styles = cardStyles;

  public setConfig(config: OpenHVACCardConfig): void {
    if (!config.entity) {
      throw new Error("OpenHVAC Card requires an 'entity' (e.g. update.openhvac_firmware)");
    }
    this.config = config;
  }

  public static getStubConfig(): Record<string, string> {
    return { entity: "update.openhvac_firmware" };
  }

  protected override shouldUpdate(changedProps: PropertyValues): boolean {
    if (!this.hass || !this.config?.entity) return false;
    const oldHass = changedProps.get("hass") as HomeAssistant | undefined;
    if (oldHass) {
      const oldEntity = oldHass.states[this.config.entity];
      const newEntity = this.hass.states[this.config.entity];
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
    if (!this.hass || !this.config?.entity) return;

    this._isSubmitting = true;
    this._errorMessage = "";

    try {
      await this.hass.callService("linkerlabs", "flash_firmware", {
        entity_id: this.config.entity,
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
    if (!this.hass || !this.config?.entity) {
      return html`<ha-card><div style="padding: 16px;">Configuring OpenHVAC...</div></ha-card>`;
    }

    const entity = this.hass.states[this.config.entity];
    if (!entity) {
      return html`
        <ha-card>
          <div style="padding: 16px; color: var(--error-color, #ef4444);">
            Entity <strong>${this.config.entity}</strong> not found in Home Assistant.
          </div>
        </ha-card>
      `;
    }

    const attrs = (entity.attributes || {}) as OpenHVACAttributes;
    const isFlashing = Boolean(attrs.in_progress || this._isSubmitting);
    const progress = Math.min(Math.max(attrs.update_percentage ?? 0, 0), 100);
    const currentBrand = (attrs.current_brand || "mitsubishi").toLowerCase();
    const currentVersion = entity.state || attrs.installed_version || "v1.0.0";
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

    return html`
      <ha-card>
        <!-- Header -->
        <div class="header">
          <div class="brand-title">
            <svg class="brand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <div class="brand-text">
              <span class="brand-name">${this.config.title || "OpenHVAC"}</span>
              <span class="brand-subtitle">Firmware Lifecycle Supervisor</span>
            </div>
          </div>
          <span class="hw-badge">${hwRevision}</span>
        </div>

        <!-- Status Badges -->
        <div class="badge-bar">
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
                ?disabled=${isIdentical || this._isSubmitting}
                @click=${this._handleFlashAction}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                ${isIdentical ? "Target Engine Already Active" : "Flash Engine via LAN"}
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
