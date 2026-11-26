import React from "react";
import { createRoot } from "react-dom/client";
import { PortalProvider } from "./PortalContext";

type Root = ReturnType<typeof createRoot>;
import { HassErrorBoundary } from "./HassErrorBoundary";
import { createAdoptedStylesheet, adoptStylesheet } from "./createAdoptedStylesheet";
import type { HomeAssistant } from "@/core/types";

export interface HassBridgeOptions<TProps = any, TConfig = any> {
  /** React Component to render inside the Shadow DOM */
  component: React.ComponentType<TProps>;
  /** Raw compiled CSS string (from `import styles from "./index.css?inline"`) */
  styles: string;
  /** Optional callback fired when Home Assistant passes or updates `hass` */
  onHassChange?: (hass: HomeAssistant) => void;
  /** Optional default card size for Lovelace layout (default: 4) */
  cardSize?: number | ((config: TConfig) => number);
  /** Optional stub config for Lovelace card picker preview */
  getStubConfig?: (hass?: unknown, entities?: string[]) => Record<string, string>;
}

/**
 * Universal Factory that returns a standard Custom Element (Web Component)
 * embedding a Preact application inside an isolated Shadow DOM.
 *
 * Used for the Home Assistant custom panel (`panel_custom.async_register_panel`).
 */
export function createHassElement<TProps = any, TConfig = any>(
  options: HassBridgeOptions<TProps, TConfig>
): CustomElementConstructor {
  const { component: Component, styles, onHassChange, cardSize = 4, getStubConfig } = options;

  // Compile stylesheet once per component definition
  const sheet = createAdoptedStylesheet(styles);

  class HassReactBridgeElement extends HTMLElement {
    private _root?: Root;
    private _shadowRoot: ShadowRoot;
    private _appContainer: HTMLDivElement;
    private _portalContainer: HTMLDivElement;
    private _hass?: HomeAssistant;
    private _config?: TConfig;
    private _narrow?: boolean;
    private _panel?: any;

    constructor() {
      super();
      // 1. Establish airtight style boundary
      this._shadowRoot = this.attachShadow({ mode: "open" });
      adoptStylesheet(this._shadowRoot, sheet, styles);

      // 2. Create React mount target & Radix portal anchor
      this._appContainer = document.createElement("div");
      this._appContainer.className = "ha-react-app-root w-full min-h-full";

      this._portalContainer = document.createElement("div");
      this._portalContainer.className = "ha-react-portal-root";

      this._shadowRoot.appendChild(this._appContainer);
      this._shadowRoot.appendChild(this._portalContainer);
    }

    // --- Home Assistant Card Lifecycle ---
    public setConfig(config: TConfig): void {
      this._config = config;
      this._render();
    }

    public getCardSize(): number {
      if (typeof cardSize === "function" && this._config) {
        return cardSize(this._config);
      }
      return typeof cardSize === "number" ? cardSize : 4;
    }

    public static getStubConfig(hass?: unknown, entities?: string[]): Record<string, string> {
      if (getStubConfig) {
        return getStubConfig(hass, entities);
      }
      return {};
    }

    // --- Home Assistant Panel & Card State Sync ---
    public set hass(hass: HomeAssistant) {
      this._hass = hass;
      this._syncTheme();
      if (onHassChange) {
        onHassChange(hass);
      } else {
        this._render();
      }
    }

    public set narrow(narrow: boolean) {
      this._narrow = narrow;
      this._render();
    }

    public set panel(panel: any) {
      this._panel = panel;
      this._render();
    }

    // --- Web Component Mount / Unmount ---
    connectedCallback(): void {
      if (!this._root) {
        this._root = createRoot(this._appContainer);
      }
      this._syncTheme();
      this._render();
    }

    disconnectedCallback(): void {
      if (this._root) {
        this._root.unmount();
        this._root = undefined;
      }
    }

    private _syncTheme(): void {
      // Follow Home Assistant's active theme; colours themselves come from HA CSS variables.
      const isDark = this._hass?.themes?.darkMode === true;
      if (isDark) {
        this._appContainer.classList.add("dark");
        this._portalContainer.classList.add("dark");
        this._appContainer.classList.remove("light");
        this._portalContainer.classList.remove("light");
      } else {
        this._appContainer.classList.remove("dark");
        this._portalContainer.classList.remove("dark");
        this._appContainer.classList.add("light");
        this._portalContainer.classList.add("light");
      }
    }

    private _render(): void {
      if (!this._root) return;

      const props: any = {
        hass: this._hass,
        config: this._config,
        narrow: this._narrow,
        panel: this._panel,
      };

      const componentName =
        (Component as any).displayName || Component.name || "OpenHVAC";

      this._root.render(
        <HassErrorBoundary name={componentName}>
          <PortalProvider container={this._portalContainer}>
            <Component {...props} />
          </PortalProvider>
        </HassErrorBoundary>
      );
    }
  }

  return HassReactBridgeElement as unknown as CustomElementConstructor;
}
