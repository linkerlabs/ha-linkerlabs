import { createRoot, Root } from "react-dom/client";
import React from "react";
import { OpenHVACCardApp } from "@/card/OpenHVACCardApp";
import type { HomeAssistant, OpenHVACCardConfig } from "@/common/types";

export class OpenHVACCardBridge extends HTMLElement {
  private _root?: Root;
  private _container?: HTMLDivElement;
  private _hass?: HomeAssistant;
  private _config?: OpenHVACCardConfig;

  public setConfig(config?: OpenHVACCardConfig): void {
    this._config = (config || {}) as OpenHVACCardConfig;
    this._render();
  }

  public set hass(hass: HomeAssistant) {
    this._hass = hass;
    this._render();
  }

  public getCardSize(): number {
    return 4;
  }

  public static getStubConfig(
    _hass?: unknown,
    entities?: string[]
  ): Record<string, string> {
    if (entities && entities.length > 0) {
      const match = entities.find(
        (id) => id.includes("firmware") || id.startsWith("update.")
      );
      if (match) return { entity: match };
    }
    return { entity: "update.linkerlabs_openhvac_974b30_firmware" };
  }

  connectedCallback() {
    if (!this._container) {
      this._container = document.createElement("div");
      this._container.className = "openhvac-scope";
      this.appendChild(this._container);
      this._root = createRoot(this._container);
    }
    this._render();
  }

  disconnectedCallback() {
    if (this._root) {
      this._root.unmount();
      this._root = undefined;
    }
    if (this._container) {
      this._container.remove();
      this._container = undefined;
    }
  }

  private _render() {
    if (this._root && this._hass && this._config) {
      this._root.render(
        <OpenHVACCardApp hass={this._hass} config={this._config} />
      );
    }
  }
}
