# OpenHVAC Frontend Architecture & Developer Guidelines

> **Update (2026-11-26):** The Lovelace card (`openhvac-card`) has been retired. The frontend is the
> sidebar panel only (`openhvac-panel`, bundle `dist/openhvac-panel.js`, loaded lazily by `panel_custom`).
> Devices render as a responsive grid of fixed-layout cards (`src/features/devices/`): 1 column with inline
> details, 2–3 columns (by panel width, see `useGridColumns`) with a details dialog. Health, release track and
> update availability come from the backend contract (`core/node_health.py` ↔ `features/fleet/types.ts`);
> wording lives in `features/devices/copy.ts`. Colours come only from HA theme variables via `index.css`
> (`ha-*`, `ok`, `warn`, `fault`, `info`), enforced by `scripts/check-palette.mjs`. Sections below that
> mention the card, `NodeAccordion`, `UnmanagedBanner` or `FirmwareFlashControl` are historical.


> **LinkerLabs Commercial IoT Standard**  
> *Modern Feature-Driven Architecture (Bulletproof React), Shadow DOM Isolation with Constructable Stylesheets, Modular Zustand Slices, and Zero Event Loop Blocking.*

---

## 1. Architecture Philosophy & Design Goals

The `ha-linkerlabs` frontend powers both the **Dedicated Fullscreen Management Panel** (`openhvac-panel`) in Home Assistant's sidebar and the **Lovelace Custom Card** (`openhvac-card`) embedded in user dashboards.

### Core Architectural Pillars
1. **Feature-Driven Modularity (Bulletproof React)**:
   - Code is structured strictly around **business domains** (`features/fleet`, `features/firmware`, `features/terminal`, `features/node-actions`), not flat technical folders.
   - Each feature encapsulates its own domain types, presentation components, business hooks, and index public exports.
2. **True Shadow DOM Isolation**:
   - Zero style leakage into Home Assistant and zero external CSS contamination into OpenHVAC.
   - Stylesheets are compiled as a single string and adopted via **W3C Constructable Stylesheets** (`shadowRoot.adoptedStyleSheets = [sheet]`).
   - Radix primitives portaled in-tree inside `#ha-portal-root` so dropdowns, popovers, and dialogs inherit the exact adopted stylesheet without unstyled flashes.
3. **Zustand Slices as Single Source of Truth**:
   - UI state (search, filters, expanded accordions) and hardware state (coordinators, live telemetry, WebSocket push events) live in modular slices composed into a root store.
   - Components subscribe via granular selectors (`useOpenHVACStore(s => s.fleetNodes)`) to eliminate redundant re-renders during high-frequency telemetry streaming.
4. **Target Decoupling (`apps/`)**:
   - `openhvac-panel` and `openhvac-card` are standalone compositions in `apps/`.
   - Bridges (`createHassElement`) are thin wrappers binding Home Assistant lifecycle (`hass` setter, card stub config) to the React tree.

---

## 2. Directory Layout & Boundaries

```
frontend/src/
├── core/                        # Framework primitives & foundation (Zero domain logic)
│   ├── boilerplate/             # Shadow DOM bridge factory & Radix portal context
│   │   ├── createHassElement.tsx        # Universal Custom Element Web Component bridge
│   │   ├── createAdoptedStylesheet.ts   # W3C Constructable Stylesheet cache & loader
│   │   ├── HassErrorBoundary.tsx       # Defensive crash boundary rendering inside Shadow DOM
│   │   ├── PortalContext.tsx            # Radix container router to in-tree #ha-portal-root
│   │   └── index.ts
│   ├── types/                   # Core Home Assistant interfaces
│   │   ├── homeassistant.ts             # HomeAssistant, HassEntity, OpenHVACAttributes, CardConfig
│   │   └── index.ts
│   └── utils/                   # Pure utility functions & formatters
│       ├── cn.ts                        # clsx + tailwind-merge helper
│       ├── formatters.ts                # Industrial formatters (RSSI dBm, Uptime, Rail Volts)
│       └── index.ts
│
├── features/                    # Self-contained business domain modules
│   ├── fleet/                   # Fleet supervisor, node discovery & telemetry
│   │   ├── components/                  # NodeAccordion, NodeDiagnosticsGrid, UnmanagedBanner, Badges
│   │   ├── hooks/                       # useNodeTelemetry (live entity registry binding)
│   │   ├── types.ts                     # FleetNode, DiagnosticEntry, UnmanagedCandidate
│   │   └── index.ts                     # Public feature exports
│   ├── firmware/                # Differential flashing & brand engine management
│   │   ├── components/                  # FirmwareFlashControl (shared card/panel dropdown engine)
│   │   ├── types.ts                     # FlashTargetParams
│   │   └── index.ts
│   ├── terminal/                # Live TCP diagnostic streaming & bus sniffer (Port 8888)
│   │   ├── components/                  # TerminalPane (log stream & command input; shown in the device detail Terminal tab)
│   │   ├── types.ts                     # TerminalLine, TerminalWebSocketEvent
│   │   └── index.ts
│   └── node-actions/            # Administrative actions & modals
│       ├── components/                  # ActionConfirmDialog, Restart/Rollback dialogs, NodeSettings
│       └── index.ts
│
├── store/                       # Zustand reactive state store
│   ├── slices/                  # Modular slice creators
│   │   ├── types.ts                     # RootStore contract & slice type definitions
│   │   ├── fleetSlice.ts                # Real-time WebSocket subscription & device adoption
│   │   ├── firmwareSlice.ts             # Dropdown selections, flash mutations & changelog cache
│   │   ├── terminalSlice.ts             # On-demand raw TCP stream subscriptions
│   │   └── uiSlice.ts                   # Search, status filters, expanded nodes & active modal
│   ├── utils/
│   │   └── callRpc.ts                   # Strongly-typed WebSocket sendMessagePromise helper
│   └── useOpenHVACStore.ts      # Composed RootStore instance & backward-compatible exports
│
├── apps/                        # Deployable Home Assistant entry points
│   ├── panel/                   # Fullscreen sidebar supervisor panel
│   │   ├── OpenHVACPanelApp.tsx         # Responsive fleet dashboard layout
│   │   ├── panel-bridge.tsx             # Custom Element bridge (`openhvac-panel`)
│   │   └── index.ts
│   └── card/                    # Lovelace dashboard card
│       ├── OpenHVACCardApp.tsx          # Compact Lovelace entity card layout
│       ├── card-bridge.tsx              # Custom Element bridge (`openhvac-card`)
│       └── index.ts
│
├── components/ui/               # shadcn / Radix accessible UI primitives
│   ├── accordion.tsx
│   ├── badge.tsx
│   ├── button.tsx
│   ├── card.tsx
│   ├── dialog.tsx
│   ├── progress.tsx
│   └── select.tsx
│
├── index.ts                     # Custom Element definitions & openhvac:logo iconset
├── index.css                    # Scoped Tailwind CSS & shadcn slate color variables
└── dev.tsx                      # Local browser dev testbed with mock Home Assistant state
```

---

## 3. State Management Patterns (Zustand Slices)

### 3.1 The Slice Pattern
Each domain feature implements a `StateCreator<RootStore, [], [], SliceType>`. Slices have read/write access to the entire root state through `get()` and `set()`, allowing cross-slice reactions (e.g. expanding an accordion automatically triggers a device probe in `fleetSlice`).

```typescript
// store/slices/fleetSlice.ts
export const createFleetSlice: StateCreator<RootStore, [], [], FleetSlice> = (set, get) => ({
  fleetNodes: [],
  isLoading: true,
  fetchFleet: async () => {
    const { hass } = get();
    const resp = await callRpc<FleetResponse>(hass, { type: "linkerlabs/fleet/get_devices" });
    if (resp) set({ fleetNodes: resp.managed_nodes, isLoading: false });
  },
});
```

### 3.2 Granular Selectors vs Root Subscriptions
**NEVER** destructure everything from `useOpenHVACStore()` at the top of a frequently rendered component:
```typescript
// ❌ ANTI-PATTERN: Re-renders when any entity or telemetry updates
const { fleetNodes, searchQuery } = useOpenHVACStore();

// ✅ RECOMMENDED: Subscribes only to exact state slice
const fleetNodes = useOpenHVACStore((s) => s.fleetNodes);
const searchQuery = useOpenHVACStore((s) => s.searchQuery);
```

### 3.3 Fast-Path `setHass` Updates
When Home Assistant updates entity states via `bridge.hass = hass`, the bridge calls `useOpenHVACStore.getState().setHass(hass)`. Because this is a pure reference update, only components using `useNodeTelemetry` or subscribing to `s.hass` will re-evaluate.

---

## 4. Shadow DOM & Constructable Stylesheets

### 4.1 The Isolation Problem in Home Assistant
Home Assistant loads custom cards inside custom elements. If styles are injected into `document.head` (as many bundlers do by default), styles **cannot pierce open Shadow DOM boundaries**.

### 4.2 The Constructable Stylesheet Solution
1. Vite imports CSS as raw text using native inline query:
   ```typescript
   import styles from "./index.css?inline";
   ```
2. The universal factory `createHassElement` checks for browser support:
   ```typescript
   const sheet = new CSSStyleSheet();
   sheet.replaceSync(styles);
   shadowRoot.adoptedStyleSheets = [sheet];
   ```
3. **In-Tree Radix Portals**: Radix primitives (`SelectContent`, `DialogContent`, `TooltipContent`) render via React portals. `createHassElement` provisions a container `<div id="ha-portal-root">` inside the Shadow Root and passes it via `PortalContext`. All portaled dropdowns and modals stay within the Shadow DOM and inherit the adopted stylesheet.

---

## 5. Guide: How to Add a New Feature

Follow this checklist when adding a new capability (e.g. `analytics` or `schedules`):

### Step 1: Feature Domain Directory
Create `frontend/src/features/<feature-name>/`:
- `types.ts`: Define TypeScript contracts, DTOs, and WebSocket event payloads.
- `components/`: UI components using `@/components/ui` primitives.
- `hooks/`: Feature-specific logic and selectors.
- `index.ts`: Public API export.

### Step 2: Store Slice (If Cross-Component State is Required)
1. Add slice interface to `frontend/src/store/slices/types.ts`:
   ```typescript
   export interface ScheduleSlice {
     schedules: ScheduleItem[];
     saveSchedule: (schedule: ScheduleItem) => Promise<boolean>;
   }
   ```
2. Implement slice creator in `frontend/src/store/slices/scheduleSlice.ts`.
3. Mount slice in `frontend/src/store/useOpenHVACStore.ts`:
   ```typescript
   export const useOpenHVACStore = create<RootStore>((set, get, store) => ({
     ...createFleetSlice(set, get, store),
     ...createScheduleSlice(set, get, store),
   }));
   ```

### Step 3: Wire into App
Import feature components into `apps/panel/OpenHVACPanelApp.tsx` or `apps/card/OpenHVACCardApp.tsx`.

### Step 4: Verification
1. Run local dev server: `npm run dev` in `frontend/`.
2. Compile production bundle: `npm run build` in `frontend/`.
3. Run backend tests: `pytest`.

---

## 6. Verification Checklist Before Submitting Code

- [ ] All feature components live under `frontend/src/features/<name>/`.
- [ ] No feature directly imports private internal files of another feature (use feature `index.ts`).
- [ ] UI components use scoped Tailwind styling and shadcn primitives.
- [ ] Select, Dialog, and Tooltip elements use `usePortalContainer()` to stay inside `#ha-portal-root`.
- [ ] Store state changes are non-blocking and pass through Zustand selectors.
- [ ] `npm run build` compiles into `custom_components/linkerlabs/dist/openhvac-card.js` with zero errors.
- [ ] `pytest` passes 100% of tests.
- [ ] **NO autonomous git commits or git pushes.**
