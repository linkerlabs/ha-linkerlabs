# LinkerLabs Reactive Architecture Boilerplate
*A reusable enterprise blueprint for real-time Home Assistant integrations with custom frontends (Panels + Cards).*

---

## 1. High-Level Blueprint: The Reactivity Triad

Traditional integrations rely on HTTP polling or frontend `setInterval` timers, causing latency lag, jumpy progress bars, and event loop load. 

This boilerplate implements **Push-Driven Reactivity** across three coordinated layers:

```
┌─────────────────────────────────┐
│ 1. Hardware / Socket Layer      │ (TCP Port 3232 / 6053 / Local LAN)
└──────────────┬──────────────────┘
               │ Chunks streamed or sensors change
┌──────────────▼──────────────────┐
│ 2. Python Coordinator           │ (Home Assistant Core Async Event Loop)
│    calls async_update_listeners │
└──────────────┬──────────────────┘
               │ Immediate Callback (< 1ms)
┌──────────────▼────────────────────────────────────────┐
│ 3. WebSocket API: DOMAIN/fleet/subscribe              │
│    connection.send_event(msg_id, payload)             │
└──────────────┬────────────────────────────────────────┘
               │ WebSocket Push (< 5ms)
┌──────────────▼──────────────────┐
│ 4. Lit Frontend Component       │
│    conn.subscribeMessage()      │ ──> Smooth 60fps streaming & zero polling
└─────────────────────────────────┘
```

---

## 2. Backend Boilerplate: WebSocket Push Subscription

Location: `custom_components/<domain>/websocket/commands.py`

```python
"""WebSocket command handlers for real-time fleet management."""

from __future__ import annotations
from typing import Any
import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from ..const import DOMAIN
from ..coordinator import MyDeviceCoordinator

WS_TYPE_SUBSCRIBE_FLEET = f"{DOMAIN}/fleet/subscribe"
WS_TYPE_GET_FLEET = f"{DOMAIN}/fleet/get_devices"


def serialize_fleet_payload(hass: HomeAssistant) -> dict[str, Any]:
    """Serialize all active coordinators into a clean JSON DTO."""
    coordinators: dict[str, Any] = hass.data.get(DOMAIN, {})
    managed_nodes = [
        coord.to_fleet_node_dict()
        for coord in coordinators.values()
        if isinstance(coord, MyDeviceCoordinator)
    ]
    return {
        "fleet_count": len(managed_nodes),
        "managed_nodes": managed_nodes,
    }


@callback
@websocket_api.websocket_command({
    vol.Required("type"): WS_TYPE_SUBSCRIBE_FLEET,
})
def ws_subscribe_fleet(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Subscribe to real-time status and live streaming updates."""
    msg_id = msg["id"]

    @callback
    def _send_fleet_update() -> None:
        """Push real-time payload down to this specific WebSocket connection."""
        connection.send_event(msg_id, serialize_fleet_payload(hass))

    # 1. Attach listener callbacks to all active coordinators
    coordinators: dict[str, Any] = hass.data.get(DOMAIN, {})
    unsubs = [
        coord.async_add_listener(_send_fleet_update)
        for coord in coordinators.values()
        if isinstance(coord, MyDeviceCoordinator) and hasattr(coord, "async_add_listener")
    ]

    # 2. Register guaranteed cleanup when client disconnects or unmounts
    @callback
    def _unsubscribe() -> None:
        for unsub in unsubs:
            unsub()

    connection.subscriptions[msg_id] = _unsubscribe

    # 3. Acknowledge subscription success
    connection.send_result(msg_id)

    # 4. Immediately dispatch initial state snapshot (zero wait)
    connection.send_event(msg_id, serialize_fleet_payload(hass))
```

### Registration Hook
In `async_setup`:
```python
websocket_api.async_register_command(hass, ws_subscribe_fleet)
```

---

## 3. Frontend Boilerplate: Real-Time Panel Controller

Location: `frontend/src/panel/<name>-panel.ts`

```typescript
import { LitElement, html, PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { panelStyles } from "./openhvac-panel.styles";
import type { HomeAssistant, FleetNode, FleetResponse } from "../common/types";

export class MyPanelComponent extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;

  @state() private _fleetNodes: FleetNode[] = [];
  @state() private _isLoading: boolean = true;

  // Unsubscribe handle for clean memory management
  private _unsubFleet?: () => void;

  static override styles = panelStyles;

  // 1. Subscribe immediately on mount
  override connectedCallback(): void {
    super.connectedCallback();
    this._subscribeFleet();
  }

  // 2. Unsubscribe on DOM detach (prevent memory leaks)
  override disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this._unsubFleet) {
      this._unsubFleet();
      this._unsubFleet = undefined;
    }
  }

  // 3. React on-the-fly to entity state changes from HA state machine
  override updated(changedProperties: PropertyValues): void {
    super.updated(changedProperties);
    if (changedProperties.has("hass") && this.hass?.states && this._fleetNodes.length > 0) {
      let changed = false;
      for (const node of this._fleetNodes) {
        if (!node.diagnostics) continue;
        for (const diag of Object.values(node.diagnostics)) {
          const liveEntity = this.hass.states[diag.entity_id];
          if (liveEntity && liveEntity.state !== diag.state) {
            diag.state = liveEntity.state;
            changed = true;
          }
        }
      }
      if (changed) {
        this.requestUpdate();
      }
    }
  }

  // 4. WebSocket Push Subscription implementation
  private async _subscribeFleet(): Promise<void> {
    if (!this.hass?.connection) return;

    this._isLoading = true;
    try {
      this._unsubFleet = await this.hass.connection.subscribeMessage<FleetResponse>(
        (data) => {
          this._fleetNodes = data.managed_nodes || [];
          this._isLoading = false;
          this.requestUpdate();
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
    } catch (err) {
      console.warn("Real-time subscription failed; falling back to one-time query:", err);
      const resp = await this.hass.connection.sendMessagePromise<FleetResponse>({
        type: "linkerlabs/fleet/get_devices",
      });
      this._fleetNodes = resp.managed_nodes || [];
      this._isLoading = false;
      this.requestUpdate();
    }
  }

  override render() {
    // Declarative template composed from isolated subcomponents
    return html`...`;
  }
}
```

---

## 4. Frontend Directory Structure Boilerplate

```
frontend/src/
├── card/                          # Standalone Lovelace Dashboard Card
│   ├── openhvac-card.ts           # Card component (~120 lines)
│   ├── openhvac-card.css          # Card-specific styles (HA CSS variables)
│   └── openhvac-card.styles.ts    # Inline Lit CSS binding
│
├── panel/                         # Fullscreen Sidebar Supervisor Panel
│   ├── openhvac-panel.ts          # Controller (~140 lines: WebSocket + State)
│   ├── openhvac-panel.css         # Panel stylesheet (Zero JS mixing)
│   ├── openhvac-panel.styles.ts   # Inline Lit CSS binding
│   ├── formatters.ts              # Pure unit-tested formatting utilities
│   └── components/                # Independent UI sub-views
│       ├── kpi-strip.ts           # Top fleet summary tiles
│       └── device-accordion.ts    # Single device accordion card
│
├── common/                        # Shared assets & types
│   ├── icons.ts                   # Vector brand logo, chevrons, spinners, SVGs
│   └── types.ts                   # Strict TypeScript interfaces
│
├── index.ts                       # Single bundle entrypoint (zero breaking changes)
└── vite-env.d.ts
```

---

## 5. CSS Theming Standards (Never Hardcode Backgrounds)

To ensure 100% compatibility across Light, Dark, and Custom themes:

```css
/* Surfaces: Always inherit from HA design tokens */
:host {
  background-color: var(--primary-background-color);
  color: var(--primary-text-color);
}

.card-container {
  background: var(--ha-card-background, var(--card-background-color, var(--primary-background-color)));
  border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, 0.15)));
  border-radius: var(--ha-card-border-radius, 14px);
  box-shadow: var(--ha-card-box-shadow, 0 2px 8px rgba(0, 0, 0, 0.1));
}

/* Inputs & Selects */
select {
  background: var(--input-fill-color, var(--secondary-background-color, rgba(127, 127, 127, 0.08)));
  color: var(--primary-text-color);
  border: 1px solid var(--ha-card-border-color, var(--divider-color, rgba(127, 127, 127, 0.2)));
}

/* Action Buttons */
.btn-action {
  background: var(--primary-color, #0ea5e9);
  color: var(--text-primary-color, #ffffff);
}
```

---

## 6. Verification & Quality Checklist

Before shipping any new integration using this boilerplate:
- [ ] Backend command uses `@callback` and registers cleanup in `connection.subscriptions[msg_id]`.
- [ ] No `setInterval` or polling loops in frontend components.
- [ ] Frontend calls `_unsub()` in `disconnectedCallback()`.
- [ ] All surfaces use `--ha-card-background`, `--primary-background-color`, or `--secondary-background-color`.
- [ ] Zero synchronous network calls in the Python event loop.
- [ ] All unit tests pass cleanly with mocked WebSocket and coordinator listeners.
