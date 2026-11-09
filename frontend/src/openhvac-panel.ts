import { LitElement, html, css } from "lit";
import { property } from "lit/decorators.js";
import type { HomeAssistant } from "./types";

export class OpenHVACPanel extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @property({ type: Boolean }) public narrow: boolean = false;
  @property({ type: Object }) public panel: any;

  static override styles = css`
    :host {
      display: flex;
      flex-direction: column;
      height: 100vh;
      background-color: var(--primary-background-color, #0f172a);
      color: var(--primary-text-color, #f8fafc);
      overflow-y: auto;
      box-sizing: border-box;
    }
    .panel-header {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 16px 24px;
      background-color: var(--app-header-background-color, #1e293b);
      border-bottom: 1px solid var(--divider-color, rgba(255, 255, 255, 0.08));
    }
    .panel-title {
      font-size: 20px;
      font-weight: 700;
      margin: 0;
      color: var(--primary-text-color, #f8fafc);
      letter-spacing: -0.025em;
    }
    .panel-subtitle {
      font-size: 13px;
      color: var(--secondary-text-color, #94a3b8);
      margin-left: 8px;
    }
    .panel-content {
      max-width: 720px;
      width: 100%;
      margin: 32px auto;
      padding: 0 16px;
      box-sizing: border-box;
    }
  `;

  override render() {
    return html`
      <div class="panel-header">
        ${this.narrow
          ? html`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`
          : null}
        <svg viewBox="0 0 512 512" fill="none" style="width: 28px; height: 28px; flex-shrink: 0; margin-right: 8px;">
          <path d="M 199,108 L 51,255 L 199,403 L 346,256 L 292,201 L 263,230 L 288,256 L 200,344 L 110,256 L 198,167 L 219,186 L 248,157 Z" fill="currentColor" />
          <path d="M 312,108 L 165,255 L 219,310 L 248,281 L 223,255 L 311,167 L 401,255 L 313,344 L 292,325 L 263,354 L 312,403 L 460,255 Z" fill="#0ea5e9" />
        </svg>
        <h1 class="panel-title">LinkerLabs OpenHVAC</h1>
        <span class="panel-subtitle">Firmware Lifecycle Supervisor</span>
      </div>
      <div class="panel-content">
        <openhvac-card .hass=${this.hass}></openhvac-card>
      </div>
    `;
  }
}
