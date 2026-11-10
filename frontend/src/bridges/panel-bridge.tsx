import { createRoot, Root } from "react-dom/client";
import React from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { OpenHVACPanelApp } from "@/panel/OpenHVACPanelApp";
import type { HomeAssistant } from "@/common/types";

export class OpenHVACPanelBridge extends HTMLElement {
  private _root?: Root;
  private _container?: HTMLDivElement;

  connectedCallback() {
    if (!this._root) {
      this._container = document.createElement("div");
      this._container.className = "openhvac-scope";
      this.appendChild(this._container);

      this._root = createRoot(this._container);
      this._root.render(<OpenHVACPanelApp />);
    }
  }

  set hass(hass: HomeAssistant) {
    useOpenHVACStore.getState().setHass(hass);
  }

  set narrow(_narrow: boolean) {
    // Narrow state can be inspected from hass or responsive CSS
  }

  set panel(_panel: any) {
    // Optional panel config if provided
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
}
