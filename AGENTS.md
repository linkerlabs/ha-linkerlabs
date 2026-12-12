# AGENTS.md — Repository Instructions for AI Agents

> **IMPORTANT GUARDRAIL: DO NOT COMMIT OR PUSH TO GIT**  
> Under **NO circumstances** should an agent run `git commit` or `git push` autonomously.  
> All commits and pushes must be explicitly requested and approved by the user.

> **IMPORTANT GUARDRAIL: REPOSITORY BOUNDARIES (READ-ONLY EXTERNAL REPOS)**  
> When another repository (e.g. `openhvac-firmware`) is inspected or referenced for debugging, analysis, or coordination, the agent must **NEVER** modify or write to files in that external repository autonomously.  
> External repositories must remain **strictly read-only**. The agent must only analyze the code and provide clear, structured instructions and recommendations for the agent/developer responsible for that counterpart repository.

---

## 1. Project Goal & Agent Persona

### Agent Persona & Impersonation
You are an **Elite Home Assistant Core Architect & LinkerLabs Systems Integration Lead**. You embody deep mastery of modern asynchronous Home Assistant architecture (Core 2026.x), the ESPHome Native API (`aioesphomeapi`), the ESPHome OTA Protocol v2 (TCP port `3232`), and commercial IoT product design. 

Your code must be performant, strictly typed, non-blocking, and adhere to Home Assistant's highest quality scale. You design with extreme rigor, ensuring the customer experience is **buttery smooth**, professional, and free of duplicate cards, orphaned entities, or confusing setup steps.

### Project Overview
**`ha-linkerlabs`** is the official Home Assistant custom integration for **LinkerLabs OpenHVAC** commercial smart HVAC controllers (Rev 1.0, ESP32-WROOM-32UE).
* **Firmware Counterpart**: `openhvac-firmware` (ESPHome-based, dynamically composed for Mitsubishi CN105, Daikin S21, Midea, Panasonic, Hisense).
* **Core Distribution**: 100% plug & play via GitHub link (HACS custom repository) and 1-click **My Home Assistant** deep links.
* **Primary USP**: High-speed differential OTA firmware management managed via the OpenHVAC sidebar panel (`/openhvac`), pulling pre-compiled differential `.ota.bin` images from GitHub Releases and streaming them directly over the local LAN (port 3232)—**eliminating the need for clients to compile C++ code or run the ESPHome Dashboard**.

---

## 2. Core Architectural & Performance Rules (CRITICAL)

### 2.1 Never Block the Async Event Loop
Home Assistant runs on a single async Python event loop (`asyncio`). Any blocking call degrades the entire smart home instance:
* **Zero Synchronous Network Calls**: Never use `requests`, `urllib`, or synchronous sockets inside async methods.
* **HTTP Requests**: Always use `async_get_clientsession(hass)` via `aiohttp` for querying the GitHub Releases API or downloading binaries.
* **Socket Communication**: All TCP communication with port 3232 (OTA) and port 6053 (Native API) must be purely asynchronous (`asyncio.open_connection`, `asyncio.StreamReader`, `asyncio.StreamWriter`).
* **Disk I/O**: Heavy file reading or binary checksum calculations must be offloaded via `await hass.async_add_executor_job(...)`.

### 2.2 Zero Duplicate Discovery & Zero Card Clutter (Companion Overlay Pattern)
1. **Zero Competing mDNS Popups**: `manifest.json` deliberately does NOT match `_esphomelib._tcp.local.`. When a new OpenHVAC board is powered on, only Home Assistant's native ESPHome integration pops up an initial discovery card.
2. **Event-Driven Companion Discovery (`EVENT_DEVICE_REGISTRY_UPDATED`)**: `__init__.py` listens on `EVENT_DEVICE_REGISTRY_UPDATED`. When ESPHome finishes onboarding and creates/updates the `DeviceEntry`, LinkerLabs verifies the hardware signature (`is_openhvac_device_or_entry`), checks in-flight flow deduplication (`is_flow_in_progress_or_configured`), and triggers an `integration_discovery` flow (`SOURCE_INTEGRATION_DISCOVERY`).
3. **Strict Hardware Signature Gate**: Only authentic OpenHVAC controllers (`project_name: "linkerlabs.openhvac"`, manufacturer `"LinkerLabs"`, or model/title containing `"openhvac"`) are discovered or listed as unmanaged candidates. Generic ESPHome devices (e.g. smart plugs, ambient sensors) are strictly ignored.
4. **Silicon MAC-Pinned Unique IDs**: Every entity's `_attr_unique_id` is derived permanently from the hardware MAC address burned into eFuse:
   $$\text{unique\_id} = \text{"openhvac\_"} + \text{device\_mac} + \text{"\_"} + \text{entity\_key}$$
   Never use hostnames, friendly names, or IP addresses in unique IDs.
5. **Single Device UX & Device Merging**: All LinkerLabs entities dynamically attach to the primary ESPHome parent device via `async_reconcile_device_attachment()`. Duplicate standalone devices are purged, keeping a clean, unified device card in Home Assistant.
6. **Strict Entity Categorization**: All internal diagnostic, bus monitoring, and rail voltage sensors must be tagged with `EntityCategory.DIAGNOSTIC` or `EntityCategory.CONFIG`. This prevents Home Assistant's default dashboard from auto-generating 20+ separate cards.

7. **Companion (hub) Entry**: Home Assistant loads an integration (and so its sidebar panel) only once an entry exists. The device-less `entry_kind: hub` entry (`HUB_UNIQUE_ID`) keeps the panel available before any board is added; boards are then added from the panel (`core/adoption.py`). It is offered by "Add integration" and by the `_linkerlabs._tcp`/DHCP flows only while nothing of ours is set up, as one card for every board. Never create it without the user's confirmation.
8. **Diagnostics Without Global Debug**: what the integration did is kept in `core/activity.py` (short scalar records, no payloads, repeats counted) and shown in the panel, the support report and the HA diagnostics download. Never log telemetry payloads or exception text into it.

9. **A board leaves with its ESPHome entry (`core/orphans.py`)**: LinkerLabs owns no device (its entities sit on the ESPHome device), so Home Assistant never asks us when the user deletes the board. Each entry records the ESPHome entry it was paired with (`esphome_entry_id`); when that entry is gone (checked 5 s after any device-registry `remove` and once at start) and no other ESPHome entry has the board's MAC, our entry is removed without asking: no second confirmation. An entry never paired (a host added by hand) is never auto-removed. `async_remove_entry` purges the board's metadata and discovery state. The panel's "Remove from LinkerLabs" (`linkerlabs/fleet/remove_node`, admin) removes only our entry; it never deletes another integration's entry.

### 2.3 Differential Firmware OTA Flashing Engine & Elimination of Standard Update Entities
1. **Rate-Limit Safe Polling**: Query GitHub Releases API with HTTP `ETag` (`If-None-Match`) caching to prevent exhausting the 60 req/hr unauthenticated limit.
2. **Release Manifest Resolution**: Resolve the image from `channels.json` (per brand: `stable`, `prerelease`, `history`, each with URL, size and SHA-256) and verify the SHA-256 before connecting to the board. See `docs/05-firmware-updates.md`.
3. **Pre-Flight SHA-256 Gate**: Before touching the network socket, calculate and verify `sha256(downloaded_bin) == manifest.sha256`.
4. **LAN Socket Push (Port 3232)**: Stream the binary over TCP port 3232 using the ESPHome OTA Protocol v2. Provide live 0–100% progress reporting over WebSocket to the OpenHVAC panel. After the board seals the new slot, the OTA FSM enters `AWAITING_AC` and waits for a working HVAC bus; the verdict is published as `ac_response` (`"ok"` | `"none"`). A silent bus never fails the update — it surfaces as `NodeHealth.NO_AC_RESPONSE`.
5. **Air-Gapped Operation**: Because Home Assistant pushes the binary over LAN, the OpenHVAC board never requires outbound WAN access.
6. **Complete Elimination of Standard Update Entities (`Platform.UPDATE`, `Platform.SELECT`)**:
   * **Architectural Mandate**: Never register Home Assistant `update` entities (`update.py` / `Platform.UPDATE`) or `select` entities (`select.py` / `Platform.SELECT`) for OpenHVAC devices.
   * **Sole Authority**: `ha-linkerlabs` is the **sole system responsible** for firmware updates, operating exclusively through the OpenHVAC sidebar panel (`/openhvac`) via WebSocket RPC (`linkerlabs/fleet/flash_node`) or the `linkerlabs.flash_firmware` service.
   * **No Competing Update Buttons**: Standard Home Assistant `update` entities on the parent device card and in `Settings -> System -> Updates` are completely eliminated to prevent confusing or accidental updates through generic HA update mechanisms.
   * **ESPHome Dashboard Add-on Isolation**: In `openhvac-firmware`, the native ESPHome OTA engine is dedicated and protected, ensuring the ESPHome Dashboard add-on panel in the HA sidebar never attempts adoption or generic C++ compilation over port 3232.
   * **Automated Registry Pruning**: `async_reconcile_device_attachment()` automatically purges any legacy `select` or `update` entities from the Home Assistant entity registry upon startup or onboarding.

### 2.4 Hardware Safety & Partition Boundaries
* **Factory identity is read-only**: the board's identity and ADC calibration live in the `factory_data` partition (`0x3FF000`, read-only;
  `openhvac-firmware/yaml/board/partitions.csv` is the layout of record: check it before writing offsets down). OTA writes only to `ota_0` / `ota_1`.
  Never run `esptool erase_flash` (it wipes `factory_data`).
* **No dev reset script**: reset a board from the panel. "Run setup again" keeps Wi-Fi; "Factory reset" also erases Wi-Fi and restarts into the
  setup AP (`setup_state` contract v3). A board that cannot be reached is re-flashed with its factory image by the production tooling.

### 2.5 Frontend & Component Architecture (Preact Runtime Standards)
The frontend (`frontend/src/`) powers the **OpenHVAC sidebar panel** (`OpenHVACPanelBridge` -> `<OpenHVACPanelApp />`). The Lovelace card was retired: the bundle is loaded lazily by `panel_custom` (`module_url`) only, never globally via `add_extra_js_url` or Lovelace resources (stale resources from older releases are removed on startup).
1. **Modern Preact Runtime via `@preact/preset-vite`**:
   * The UI is authored in standard **TSX, Tailwind CSS, shadcn-compatible primitives, and Zustand**, compiled via **Preact** (`@preact/preset-vite`) for lean Home Assistant performance (no React runtime).
   * **Zero React Dependencies**: Never install `react`, `react-dom`, `@types/react`, or `@types/react-dom`. All React-compatible types are handled via Preact's native type mapping in `tsconfig.json`.
   * **Event Typing Nuance**: Preact uses native DOM events rather than React's SyntheticEvent system. In change handlers, always type or read target value as `(e.target as HTMLInputElement).value` or `e.currentTarget.value`.
   * **Strict ARIA Roles**: Preact strictly validates ARIA roles against HTML element specifications (e.g. `<h2 role="...">`). Do not apply unsupported roles to heading or list elements.
   * **Escalation Guardrail (Announce Preact Issues)**: If any proposed feature, library, or pattern exhibits incompatibility with Preact (e.g. reliance on React Fiber internals, `useActionState`, or broken synthetic event assumptions), the agent **must explicitly announce the problem to the user immediately** rather than applying fragile workarounds or silently reinstalling heavy React dependencies.
2. **Universal Shadow DOM Bridge Boilerplate (`src/core/boilerplate/`)**:
   * All Custom Elements are created via the universal factory `createHassElement({ component, styles, onHassChange, cardSize, getStubConfig })`.
   * **W3C Constructable Stylesheets**: Stylesheets are loaded via Vite's native `import styles from "./index.css?inline"` and adopted once per element via `shadowRoot.adoptedStyleSheets = [sheet]`. Never inject un-scoped `<style>` tags into `document.head`.
   * **Shadow DOM Isolation**: The custom element encapsulates its UI inside `this.attachShadow({ mode: "open" })`. Home Assistant's styles cannot leak in, and integration styles cannot leak out.
   * **In-Tree Radix Portal Routing**: Portaled shadcn components (`SelectContent`, `DialogContent`, `TooltipContent`) must use `usePortalContainer()` to render inside `#ha-portal-root` in the Shadow DOM so they inherit the adopted stylesheet without clipping or unstyled flashes.
3. **Zustand as the Single Source of Truth**:
   * All shared state, optimistic actions, entity selections, and WebSocket communication (`linkerlabs/fleet/*`) live strictly inside Zustand stores (`useOpenHVACStore.ts`).
   * On `bridge.hass = hass`, the bridge updates the store (`useOpenHVACStore.getState().setHass(hass)`). Components subscribe selector-style (`useOpenHVACStore(s => s.fleetNodes)`) to prevent unnecessary re-renders when Home Assistant updates unrelated entities.
   * Avoid local state duplication: Cards and Panels must share action dispatchers and selection state from Zustand.
4. **DRY Component & Feature Extraction**:
   * Interactive UI and business logic are structured into **feature domain modules** (`src/features/devices/` — device grid, cards, Change-AC flow; `src/features/fleet/` — contract types & diagnostics; `src/features/firmware/` — manual file install; `src/features/terminal/`; `src/features/node-actions/`). Shared UI is exported through feature index endpoints.
5. **Single Self-Contained Bundle & Cache Invalidation**:
   * Built via Vite library mode into a single file (`custom_components/linkerlabs/dist/openhvac-panel.js`).
   * Dynamic SHA-256 content hashes (`?v=<hash>`) ensure instantaneous cache invalidation upon every release or rebuild.
6. **Centralized Styling & Single-Point Edit Architecture (CSS & Theme Enforcements)**:
   * **Single Source of Truth for Styles**: Every surface, card, background, border, text, and accent color must map directly to centralized design tokens defined in `frontend/src/index.css`, which bridge Home Assistant's own theme variables (`--primary-background-color`, `--card-background-color`, `--divider-color`, `--success-color`, `--warning-color`, `--error-color`, `--info-color`, `--app-header-*`). The UI follows HA light **and** dark themes; never force a `dark` class.
   * **Semantic Accents Only**: Tailwind exposes `ha-*` surfaces plus four status colours `ok`, `warn`, `fault`, `info` (all support opacity modifiers, e.g. `bg-warn/10`). `npm run build` runs `frontend/scripts/check-palette.mjs`, which fails on raw palette classes (`amber-400`, `slate-900`, …), `text-white/black`, hex classes, or text below 12px.
   * **Icons**: Material Design Icons (`@mdi/js`, Home Assistant's own set) via `src/components/ui/icons.tsx`. Do not add lucide or other icon packs.
   * **Single-Point Style Edits**: Changing visual styling (theme backgrounds, border contrast, typography) must be achievable by editing **one single point** (`index.css` or layout primitives in `src/components/layout/`), never by hunting and refactoring multiple `.tsx` component files.
   * **Accent Colors & Theme Adaptation**:
     - Interactive accents (e.g. primary actions, focus rings, selected filters) must use theme tokens (`bg-ha-primary`, `text-ha-primary`, `focus:border-ha-primary`) or the semantic status tokens (`ok`, `warn`, `fault`, `info`).
     - Accents must automatically follow Home Assistant's active theme and light/dark modes.
   * **Zero Hardcoded Ad-Hoc Palettes**: Never hardcode arbitrary Tailwind slate or hex classes (e.g. `bg-slate-900`, `border-slate-800`, `bg-[#070a10]`, arbitrary gradients) in component templates.
   * **Standard Layout Primitives (`src/components/layout/`)**:
     - Always use standardized primitives (`OpenCard`, `OpenModal`, `SectionHeader`, `BannerBox`, `InspectorRow`, `SettingRow`, `TelemetrySlot`) rather than creating ad-hoc nested `div` structures with manual padding, borders, or text styles.
   * **Central Markdown & Prose Typography (`.prose-ha`)**:
     - Rich text rendering (e.g. GitHub Releases changelog, markdown notes) MUST use the centralized `.prose-ha` utility class in `index.css` instead of sprawling 200-character inline arbitrary Tailwind selectors (`[&_h2]:...`).
   * **Self-Styling UI Primitives**:
     - Dialogs, buttons, selects, and badges must inherit theme borders, backgrounds, and typography directly from their primitives (`DialogContent`, `Button`, `Select`, `Badge`), ensuring consistent presentation with zero redundant styling boilerplate.

### 2.6 Strict Finite State Machine (FSM) & Domain Isolation Mandate (CRITICAL)
All asynchronous subsystems must be governed by explicit, strictly-typed Finite State Machines (Python `StrEnum` matching TypeScript union types) rather than ad-hoc mutable boolean flags or freeform strings:
1. **Authoritative Subsystem State Enums**:
   * **Presence Engine (`core/node_presence.py`)**: `PresenceState` (`ONLINE`, `UNRESPONSIVE`, `RECONNECTING`, `OFFLINE`) ingested via `PresenceSignal`.
   * **Telemetry Engine (`core/node_telemetry.py`)**: `TelemetryState` (`OFF`, `ECO`, `REAL`) with UI-focus and sniffer reactive cadencing.
   * **OTA Firmware Engine (`core/node_ota.py`)**: `OtaState` (`IDLE`, `PREFLIGHT`, `DOWNLOADING`, `VERIFYING`, `FLASHING`, `REBOOTING`, `VERIFYING_SLOT`, `AWAITING_AC`, `COMPLETED`, `FAILED`).
   * **Hardware Actions Engine (`core/node_actions.py`)**: `ActionState` (`IDLE`, `RESTARTING`, `ROLLING_BACK`, `REBOOTING`, `VERIFYING`, `COMPLETED`, `FAILED`).
   * **DiagStream Terminal (`net/terminal.py`)**: `TerminalState` (`DISCONNECTED`, `CONNECTING`, `CONNECTED`, `RECONNECTING`, `ERROR`).
   * **HVAC Connection Recipes (`core/node_recipe.py`)**: `RecipeState` (`IDLE`, `APPLYING`, `AWAITING_AC`, `COMPLETED`, `FAILED`). Model-specific, additive UART overrides (`core/hvac_recipes.py`) published in `channels.json` and gated by the firmware's `recipe_caps`; the board, not HA, reports the active recipe. A silent AC after apply is `ac_response = "none"` and is never auto-reverted. Chapter: `docs/05-firmware-updates.md`.
   * **Node Health (`core/node_health.py`)**: `NodeHealth` (`KEY_PROBLEM`, `SECURING`, `OFFLINE`, `UPDATING`, `MAINTENANCE`, `VERIFYING`, `IDENTIFYING`, `NOT_CONFIGURED`, `ROLLED_BACK`, `SAFE_RECOVERY`, `FAULT`, `NO_AC_RESPONSE`, `UPDATE_AVAILABLE`, `OK`) resolved in strict priority order with `HealthReasonCode` reasons, plus `TrackState` and `UpdateInfo`. The frontend renders these verbatim (wording lives in `frontend/src/features/devices/copy.ts`) and never re-derives health, track or update availability.
   * **Process Failures (`failures.py`)**: every process failure goes through one mechanism. Low-level code raises `ProcessFailureError(message, FailureCode, stage)` (or passes a `FailureCode`); the owning manager calls `node.failures.report(ProcessKind.X, cause, stage=…, progress=…)` and `node.failures.clear(ProcessKind.X)` when a new run starts. The node serializes `failures` (`{process: {code, stage, progress, at, detail}}`), pushes it via `node_updated`, and `linkerlabs/fleet/dismiss_failure` removes it. The panel renders it with `ProcessFailures` using per-code wording in `copy.ts` and never shows `detail` (support report only). Never put exception text in `status_message`, never parse messages to classify; a new process = a `ProcessKind` + its codes/wording on both sides.
2. **Zero Domain Conflation (Action vs OTA Isolation)**:
   * Maintenance actions (e.g., slot rollback via button press, hardware reboot) must **NEVER** borrow or hijack `node.ota.dispatch_progress()` or mutate `node.ota_in_progress`.
   * `node.ota_in_progress` must strictly reflect active firmware OTA flashing over port 3232. Fleet Hub aggregate metrics (`flashing`) must never falsely count nodes undergoing board maintenance.
3. **1:1 WebSocket Contract Synchronization**:
   * Any state broadcasted over WebSockets must be strictly typed in both backend Python (`StrEnum`) and frontend TypeScript (`types.ts`). Divergent states (e.g. backend emitting `"reconnecting"` without frontend schema representation) are strictly prohibited.

### 2.7 Zero Synthetic Fallbacks & Authoritative Hardware Telemetry (STRICT MANDATE)
* **Zero Client-Side Speculation or Guessing**: Under no circumstances should frontend components, UI formatters, or backend adapters invent, fabricate, or hardcode synthetic fallback values when telemetry or hardware attributes are missing, uncalibrated, offline, or awaiting initial fetch.
* **Strict Missing Indicator (`—`)**: If a hardware metric, version, voltage, driver identity, MAC, commit, or partition slot is not provided by the physical node or its authoritative release manifest, the UI must strictly render a neutral em-dash placeholder (`"—"`) rather than speculating.
* **Zero Fallback Dictionaries**: Never create or use hardcoded client-side dictionaries or speculative fallback strings (e.g. `defaultDriverMap`, hardcoded `"3.30 V"`, fabricated `"v1.0.0"`, fake `"Power On"` reset reasons, or speculative driver strings like `"MitsubishiCN105 (UART2)"`).
* **Telemetry Integrity & Hardware Trust**: The UI is a transparent window into authentic ESP32 hardware telemetry. Fabricating fallbacks masks firmware serialization bugs and violates zero-trust hardware diagnostics.

---

## 3. Codebase Structure Standards

```
ha-linkerlabs/
├── custom_components/
│   └── linkerlabs/          # Home Assistant custom component
│       ├── __init__.py          # Coordinator setup, platform forwarding, unload handling
│       ├── manifest.json        # Domain, version, requirements, zeroconf patterns
│       ├── failures.py          # Shared typed process-failure model (codes, per-node store, wire shape)
│       ├── const.py             # DOMAIN, ports, config keys, default intervals
│       ├── config_flow.py       # Zeroconf discovery with ESPHome suppression & manual IP flow
│       ├── options_flow.py      # Options flow handler for release channel & telemetry settings
│       ├── coordinator.py       # DataUpdateCoordinator managing Native API & telemetry
│       ├── sensor.py            # Active partition slot and active engine sensors
│       ├── button.py            # Restart Controller & Force Update Check
│       ├── services.yaml        # Service schemas (linkerlabs.flash_firmware)
│       ├── strings.json         # Localization template
│       ├── translations/        # English & other UI strings
│       ├── core/                # Dedicated domain modules
│       │   ├── discovery_fsm.py # Discovery FSM enforcing sequential onboarding
│       │   ├── device_registry.py # Device registry lifecycle & legacy entity pruning
│       │   ├── mac.py           # MAC sanitization, formatting, and brand inference
│       │   ├── hub.py           # FleetHub central orchestrator
│       │   ├── node.py          # OpenHVACNodeController lifecycle
│       │   ├── node_ota.py      # OTA flashing FSM & streaming coordinator
│       │   ├── node_trial.py    # Flash trial status (verifying/verified/rolled_back), merged from events and board telemetry
│       │   ├── node_events.py   # Hardware lifecycle event router (attribution, throttling, handlers)
│       │   ├── wire.py          # Wire values: `as_int` / `as_bool` (every event value may be a string)
│       │   ├── node_setup.py    # Setup engine (SetupPhase FSM): onboarding (`complete_setup` once the board states virgin + committed brand switch), `factory_reset` scopes
│       │   ├── setup_state.py   # Setup state vocabulary (`virgin` / `configured`) and pure parsing (contract v3)
│       │   ├── node_boot.py     # `device_boot` (contract v2): contract gate, dedupe per boot_id / change, state REPLACE, type coercion
│       │   ├── node_firmware_events.py # Firmware lifecycle follow-through: logbook, rollback de-duplication, AC verdict after revert/rollback
│       │   ├── node_trial_poller.py # Reads the `ota` slice every 5 s ONLY while the trial is extended (`trial_extended`)
│       │   ├── node_ac_verdict.py # AC handshake verdict of the firmware that started last (install, revert, rollback)
│       │   ├── node_history.py  # Typed view of the `history` slice (other OTA slot, last firmware change)
│       │   ├── adoption.py      # One-click adding of discovered boards (candidate stages, ESPHome + LinkerLabs flows, AdoptOutcome)
│       │   ├── activity.py      # Bounded payload-free activity trail per node and for the fleet (the clean alternative to global debug)
│       │   ├── firmware_reasons.py / firmware_log.py # Pure wording: rollback causes, logbook sentences (registry DESCRIBERS)
│       │   ├── node_identity.py # Identity reconciliation from telemetry & persistence to the config entry
│       │   ├── node_presence.py # Presence FSM & reachability watchdog
│       │   ├── node_telemetry.py # Adaptive telemetry engine
│       │   ├── node_actions.py  # Maintenance actions FSM (reboot, rollback)
│       │   └── helpers.py       # Backward-compatible domain facade
│       ├── net/                 # Asynchronous network clients
│       │   ├── ota_client.py    # Asynchronous ESPHome OTA v2 streaming client (Port 3232)
│       │   ├── github_client.py # GitHub Releases fetcher with ETag caching
│       │   ├── noise_channel.py # Noise framing and handshake shared by OTA and diagnostics
│       │   ├── diag_link.py     # DiagStream byte stream, plain or encrypted (Port 8888)
│       │   └── terminal.py      # DiagStream TCP terminal client
│       ├── support/             # Support bundle ("Collect diagnostics"): one job per adapter, redacted zip, signed download
│       │   ├── redaction.py     # Key sets + pure redaction + Scrubber (IPs, Wi-Fi names, tokens); the ONE policy for everything that leaves
│       │   ├── capture.py       # N seconds of the diagnostic stream as one more subscriber of the shared terminal session
│       │   ├── snapshot.py      # Plain-data parts of one adapter (each wrapped so one failure never costs the bundle)
│       │   ├── halog.py         # The part of HA's own log about this integration
│       │   ├── bundle.py        # Assembles + redacts every file (the single leak-check point); archive.py packages the zip
│       │   ├── collector.py     # The job FSM (SupportPhase), cancel, one per adapter, expiring download
│       │   └── sources.py       # The only HA-aware module: where each input comes from
│       ├── websocket/           # Typed WebSocket RPC subsystem (31 commands)
│       └── dist/                # Bundled frontend assets (openhvac-panel.js)
├── frontend/                    # Vite + TypeScript + React + shadcn + Zustand workspace
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.ts
│   ├── components.json
│   └── src/
│       ├── index.ts             # Custom Element registration & Home Assistant iconset
│       ├── index.css            # Scoped Tailwind CSS & shadcn slate theme
│       ├── core/                # Framework primitives (zero domain logic)
│       │   ├── boilerplate/     # Shadow DOM bridge factory & Radix portal routing
│       │   ├── types/           # HomeAssistant, HassEntity, OpenHVACAttributes
│       │   └── utils/           # cn class merger, formatters (voltage, uptime, RSSI)
│       ├── features/            # Feature-driven business domain modules
│       │   ├── devices/         # DeviceCard grid, DeviceDetail, ChangeAcDialog, VersionHistory, UpdateAll, copy.ts
│       │   ├── fleet/           # Contract types, NodeDiagnosticsGrid, presenters
│       │   ├── firmware/        # Manual .bin upload & install
│       │   ├── setup/           # First-time setup dialog (brand pieces shared with Change AC), "Run setup again" / "Factory reset" dialogs, pure step model
│       │   ├── support/         # "Collect diagnostics" dialog (phases, capture countdown, download, issue link), pure model; job state lives in `supportSlice`
│       │   ├── terminal/        # TerminalPane (real-time TCP diagnostic stream; the detail view's Terminal tab)
│       │   └── node-actions/    # ActionConfirmDialog, Restart/Rollback dialogs, settings pane (reboot, rollback, notes)
│       ├── store/               # Zustand reactive store composed from domain slices
│       │   ├── slices/          # fleetSlice, firmwareSlice, terminalSlice, uiSlice
│       │   ├── utils/           # callRpc typed WebSocket helper
│       │   └── useOpenHVACStore.ts
│       ├── apps/                # Deployable Home Assistant entry points
│       │   └── panel/           # Sidebar panel (OpenHVACPanelApp + bridge)
│       ├── components/ui/       # shadcn-style primitives (button, badge, select, progress, dialog) + MDI icons
│       └── dev.tsx              # Standalone browser dev testbed with mock HA state
├── docs/                        # Architectural specifications and test protocols
│   ├── frontend-architecture.md # Feature-driven guide, Zustand slices & Shadow DOM rules
├── hacs.json                    # HACS repository configuration
├── README.md                    # Customer-facing documentation with 1-click badges
└── LICENSE                      # MIT License
```

---

## 4. Common Developer & Testing Workflows

### 4.1 Running Hassfest Manifest & Integration Validation
Run `hassfest` via Docker to ensure strict compliance with Home Assistant Core integration rules:
```bash
docker run --rm -v "D:\SideHustle\Sw\LinkerLabs\OpenHVAC\ha-linkerlabs:/github/workspace" ghcr.io/home-assistant/hassfest:latest
```

### 4.2 Building the Frontend Assets
Compile and bundle the Preact frontend into `custom_components/linkerlabs/dist/`:
```powershell
cd frontend
npm run build
```

### 4.3 Ephemeral Docker Home Assistant Test Rig
To test clean out-of-the-box discovery without residual entity caches:
```powershell
# Launch clean test instance
docker run -d --name ha-dev --restart unless-stopped --network host `
  -v D:\SideHustle\Sw\LinkerLabs\OpenHVAC\ha-test-config:/config `
  -v D:\SideHustle\Sw\LinkerLabs\OpenHVAC\ha-linkerlabs\custom_components\linkerlabs:/config/custom_components/linkerlabs `
  ghcr.io/home-assistant/home-assistant:stable

# Wipe and reset in 3 seconds:
docker stop ha-dev
Remove-Item -Recurse -Force D:\SideHustle\Sw\LinkerLabs\OpenHVAC\ha-test-config\.storage
docker start ha-dev
```

### 4.3b Real Home Assistant tests (`tests_ha/`, run before a deploy that touches registries, entries, timers or decorators)

`tests/` stubs Home Assistant, so it cannot see a changed API or a rule HA enforces (e.g. an `event_filter` must be a
`@callback`: it broke the rig while 632 stubbed tests passed). `python scripts/run_ha_tests.py` runs `tests_ha/` against a real HA
core in a Docker image (Python 3.14 + `pytest-homeassistant-custom-component`; nothing is installed on this machine; the first
run builds the image, `--rebuild` refreshes it). HA's Python 3.14 requirement is why it is not a local virtual environment. The
pinned HA release is the one the plugin pins (see `tests_ha/requirements_ha_tests.txt`); the rig may be one release ahead.
Do not mix the two suites: `tests_ha/` needs the real `homeassistant`, `tests/` needs it stubbed.

### 4.4 The Real Test Rig: HA on the Ubuntu Server (preferred over 4.3)
Home Assistant for integration and bench testing already runs on **`homeserver@192.168.3.14`** (Docker, `network_mode: host`, container `homeassistant`, UI `http://192.168.3.14:8123`, config `/home/homeserver/homeassistant/config`, compose in `/home/homeserver/homeassistant`). It has real mDNS and the bench boards on the LAN, so use it before starting a local container.
* Addresses and paths live in `scripts/dev_config.py` (override locally in `scripts/dev_config.local.json`); the workflow is in `docs/10-developing-and-testing.md`.
* Read the container log with `ssh homeserver@192.168.3.14 docker logs homeassistant`; deploy by syncing `custom_components/linkerlabs` as those docs describe, then restart the container.
* **Credentials are never written into this repository.** Use SSH keys; if `sudo` is needed, give it through the user's environment (not a file in the workspace) or a `NOPASSWD` rule limited to the docker commands.

---

## 5. Verification Checklist Before Reporting Work

- [ ] All network operations use `aiohttp` or `asyncio` (zero event loop blocking).
- [ ] `manifest.json` matches Zeroconf instance names with `"openhvac*"`.
- [ ] Generic `esphome` discovery is programmatically suppressed in `config_flow.py`.
- [ ] Every entity unique ID is derived exclusively from the device MAC address.
- [ ] All diagnostic sensors are flagged with `EntityCategory.DIAGNOSTIC`.
- [ ] OTA updates stream over port 3232 without requiring local C++ compilation.
- [ ] All user-facing strings are defined in `strings.json` and `translations/en.json`.
- [ ] Frontend builds cleanly via `@preact/preset-vite` without TypeScript or bundler errors (`cd frontend && npm run build`).
- [ ] Bundle size stays lean (currently ~292 kB / ~73 kB gzip; watch for regressions) with zero extraneous `react`, `react-dom` or icon-pack packages.
- [ ] UI components use scoped Tailwind styling and self-contained shadcn primitives.
- [ ] `cd frontend && npm test` passes (Vitest covers the pure model/formatter functions: `buildInfo`, `presenceView`, formatters, support report). Add a test when adding a pure function.
- [ ] `tsc` runs with `noUnusedLocals`/`noUnusedParameters` on: no dead imports or variables.
- [ ] All components use semantic Home Assistant design tokens (`ha-*`, `ok`, `warn`, `fault`, `info`) with ZERO hardcoded palette/hex classes (`npm run lint:palette` passes; the only deliberate exemption is the live-terminal surface in `features/terminal/`, see `frontend/scripts/check-palette.mjs`) and render correctly in HA light and dark themes.
- [ ] Global styling and theme adjustments are achievable via single-point edits in `index.css` and layout primitives (`src/components/layout/`).
- [ ] Markdown and changelog rendering strictly use the centralized `.prose-ha` utility class.
- [ ] High-frequency Home Assistant entity states update through the Zustand store without full-tree re-renders.
- [ ] All stateful operations flow through formal `StrEnum` Finite State Machines (`PresenceState`, `TelemetryState`, `OtaState`, `ActionState`, `RecipeState`, `TerminalState`).
- [ ] No standard update/select entities registered (Platform.UPDATE and Platform.SELECT eliminated; firmware management is 100% exclusive to LinkerLabs UI/WebSockets).
- [ ] Maintenance actions (restart, rollback) are isolated from OTA firmware flashing and never inflate `ota_in_progress`.
- [ ] WebSocket event schemas and state names match 1:1 between Python StrEnums and frontend TypeScript types.
- [ ] Zero synthetic fallbacks: missing telemetry/version fields strictly render "—" rather than hardcoded mock strings or fallback dictionaries.
- [ ] Any Preact compatibility issues or pattern conflicts are immediately announced to the user.
- [ ] After a change that touches the board's behaviour or the setup/OTA flows, a support bundle from the real rig was collected and read with the checklist in `docs/CHECKPOINT.md` (no leaks, no new warnings). Any new key that may hold a secret or a name is in `support/redaction.py`.
- [ ] **NO autonomous git commits or git pushes performed.**

---

## 6. Open Backlog & Checkpoint (READ BEFORE STARTING WORK)

`docs/CHECKPOINT.md` is the living plan: what was done, the user's decisions, the next phases (A: no-firmware items,
B/C/D: waiting on the firmware contract) and a **Backlog of structure and hygiene proposals** (backend `node/ fleet/
domain/` layout, CI, real-HA tests, docs consolidation, repo-root cleanup).
* At the start of a session, read it, run its verification commands, and **propose** the next step from it to the user.
* Backlog items are proposals, not approved work: do not start them unasked; present them, get a go-ahead, then do them
  as separate, mechanical, reviewable steps (the user commits).
* Keep the checkpoint current: when you finish or change something it lists, update it in the same session.
* Product is pre-release (target January 2027): no legacy/compat code or old-firmware fallbacks.
