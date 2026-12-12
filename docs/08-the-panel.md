# 8. The panel

> **In one minute.** The sidebar panel is a Preact app compiled into **one file** and shown inside a Shadow DOM, so it cannot
> disturb Home Assistant and Home Assistant's styles cannot disturb it. Everything it shows comes from one backend view that it
> renders verbatim; it never works out health, versions or update availability itself. State is held in Zustand and pushed by
> the backend over a single WebSocket subscription, so there is no polling in the browser.

[← Identity and events](07-identity-and-events.md)

## What it is made of

| Piece | Choice | Why |
| :--- | :--- | :--- |
| Runtime | **Preact** (no React runtime; React-style imports resolve to Preact's compat layer) | Small bundle on small hosts such as a Raspberry Pi |
| Language and build | TypeScript, Vite library mode, one ES module `openhvac-panel.js` | One file to cache-bust and ship |
| State | **Zustand**, composed from slices | One source of truth, granular subscriptions |
| Styling | Tailwind with tokens that bridge Home Assistant's theme | Follows light and dark themes, restyled in one place |
| Isolation | Shadow DOM with a constructable stylesheet | No leakage either way |
| Icons | `@mdi/js`, Home Assistant's own icon set | No second icon pack |
| Tests | Vitest | See [chapter 10](10-developing-and-testing.md) |

The bundle is built into `custom_components/linkerlabs/dist/` and committed, so a Marketplace install needs no Node. It is registered
with `panel_custom` at `/openhvac` (admin only) and loaded **only** by that panel, with a content hash in the URL so every
release invalidates the browser cache at once. The old Lovelace card is retired, and stale resources from older releases are
removed at start-up.

## How a page gets its data

```mermaid
flowchart LR
    py["Node controllers<br/>(Python state machines)"] -->|"serialize_fleet_node"| ws["WebSocket<br/>linkerlabs/fleet/subscribe"]
    ws -->|"snapshot, fleet_updated,<br/>node_updated, ota_progress"| red["applyFleetEvent<br/>(pure reducer)"]
    red --> store["Zustand store"]
    store -->|"selectors"| ui["Components"]
    ui -->|"callRpc: flash, adopt, rename, ..."| ws2["WebSocket commands"]
    ws2 --> py
```

1. On load the panel subscribes once. The first message is a **snapshot** of the whole fleet; after that the backend pushes
   `node_updated` and friends the moment a state machine changes. No `setInterval`, no HTTP polling.
2. `store/fleetEvents.ts` is a **pure reducer**: current state and an event in, the changed fields out. Adding an event is one
   `case` there plus its type in `FleetWebSocketEvent`, and every event is unit-testable without a store.
3. Components read the store through **selectors** (`useOpenHVACStore((s) => s.fleetNodes)`). Never destructure the whole store
   in a component that renders often: it would re-render on every telemetry tick.
4. Actions go back through `callRpc` and the commands in [chapter 2](02-architecture.md#the-panel-and-its-api). The result of
   a long task is **not** in the command's reply: it arrives as state on the node (`ota_state`, `failures`, `setup`), which is
   why the panel can be reloaded or opened in a second tab mid-update and show the same thing.

The store is composed from six slices in `src/store/slices/`:

| Slice | Owns |
| :--- | :--- |
| `fleetSlice` | The subscription, devices, candidates, adoption |
| `firmwareSlice` | Install and revert mutations |
| `setupSlice` | The AC-brand wizard and the reset actions |
| `supportSlice` | The Collect diagnostics job |
| `terminalSlice` | The live terminal subscription |
| `uiSlice` | Search, filters, the active modal |

## The contract with the backend

* **Every state is a 1:1 enum.** Python `StrEnum` and TypeScript union (`features/fleet/types.ts`) match exactly, and
  `tests/test_frontend_contract.py` fails when they diverge. A backend state with no text in the panel is a bug.
* **The panel never derives.** Health, release track and update availability are resolved in `core/node_health.py` and
  rendered as received. Wording lives in **one file**, `features/devices/copy.ts`; failure and rollback reasons in
  `firmwareReasons.ts`. Change a sentence there and nowhere else.
* **No invented values.** A metric the board did not report renders as `—`. No fallback dictionaries, no default `3.30 V`, no
  made-up version. A fabricated fallback hides a firmware bug.
* **One device, one card.** The grid shows one card per adapter; at one column the details are inline, at two or three
  (`useGridColumns`) they open in a dialog.

## Styling rules

All colours live in **one place**, `src/index.css`, as tokens bridged to Home Assistant's theme variables. Components use only:

* surfaces `ha-*` (for example `bg-ha-primary`), and the four status colours `ok`, `warn`, `fault`, `info` (opacity modifiers
  work: `bg-warn/10`);
* the layout primitives in `src/components/layout/` (`OpenCard`, `OpenModal`, `SectionHeader`, `BannerBox`,
  `InspectorRow`, `SettingRow`, `TelemetrySlot`) instead of hand-built padded `div`s;
* plain text for anything that comes from the catalog (`ReleaseNotes`), never HTML.

`npm run build` runs `frontend/scripts/check-palette.mjs` first and **fails** on raw palette classes (`amber-400`, `slate-900`),
`text-white` or `text-black`, hex colours in a class, and text below 12 px. The live terminal is the one deliberate exemption
(it is console-styled). Never force a `dark` class: the panel follows Home Assistant's active theme.

## How the Shadow DOM bridge works

`core/boilerplate/createHassElement` turns a Preact component into a custom element. It attaches an open shadow root, adopts
the compiled stylesheet once (`shadowRoot.adoptedStyleSheets`), and forwards Home Assistant's `hass` object into the store on
every update. Because that is a plain reference update, only components that read `hass` re-render.

Radix-style portals (selects, dialogs, tooltips) must render **inside** the shadow root, not into `document.body`, or they would
lose the adopted stylesheet. They use `usePortalContainer()`, which points at `#ha-portal-root` inside the shadow tree. A
`HassErrorBoundary` keeps a crashing component from taking the rest of the page with it.

## Adding a feature

1. **Backend first.** Add the state to the node's serializer (and its enum if it is a process), a WebSocket command if the user
   can act, and tests. Decide the wording keys you will need.
2. **Types.** Mirror the new fields and enum in `features/fleet/types.ts`.
3. **Feature folder.** `src/features/<name>/` with `components/`, `hooks/` (and `types.ts` if it has its own), and an `index.ts`
   as its public surface. Put its words in `copy.ts` (or a `copy` next to it), not in the JSX.
4. **Store.** Only if state is shared across components, add a slice in `src/store/slices/` and compose it in
   `useOpenHVACStore.ts`. Otherwise keep it local.
5. **Wire it in** from `apps/panel/OpenHVACPanelApp.tsx` (or from an existing dialog).
6. **Verify.** `npm test`, then `npm run build` (palette check, `tsc`, bundle), then look at it in the browser
   ([chapter 10](10-developing-and-testing.md)).

Two cautions specific to Preact: read input values from the native event (`(e.target as HTMLInputElement).value`), and do not put
ARIA roles on elements that do not allow them (for example a heading). If a library or pattern you want leans on React internals,
stop and raise it rather than reinstalling React.

## The reactive pattern, in short

The same three-layer pattern is reusable for any integration with a rich panel: a Python state machine calls its listeners when
it changes, the listener serializes **one** view and pushes it over a WebSocket subscription, and the browser reduces events into
a store. The honest benefit is that the browser holds no timers and no private beliefs about the hardware. Everything specific to
this project is in the sections above.

---

**Next:** [9. Diagnostics and support](09-diagnostics-and-support.md)  ·  [Map of all documents](README.md)
