/**
 * Standalone browser workbench (`npm run dev:server`). Not part of the HA bundle.
 * Mocks the backend contract (health, track, catalog, OTA FSM incl. the AC check)
 * and lets you flip between Home Assistant's default light and dark themes.
 */
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { OpenHVACPanelApp } from "@/apps/panel";
import type { HomeAssistant } from "@/core/types";
import type {
  ActiveRecipe,
  CatalogRecipe,
  CatalogRelease,
  FirmwareCatalog,
  FleetNode,
  NodeRecipe,
  OtaState,
  UartProfile,
  UnmanagedCandidate,
} from "@/features/fleet";

const rel = (version: string, channel: string, published_at: string, notes = ""): CatalogRelease => ({
  version,
  notes,
  channel,
  published_at,
  size_bytes: 1_020_000,
});

const MIDEA_STABLE = rel("1.0.0", "stable", "2026-11-01T10:00:00Z");
const MIDEA_BETA = rel("1.1.0-beta.1", "prerelease", "2026-11-18T10:00:00Z");
const MITSU_A6 = rel(
  "0.1.0-alpha.6",
  "prerelease",
  "2026-11-20T16:42:10Z",
  "Reconnects faster after a Wi-Fi drop\nFixes the room temperature freezing after a restart\nShows clearer reasons when an update is reverted"
);
const MITSU_A5 = rel("0.1.0-alpha.5", "prerelease", "2026-11-20T08:09:09Z", "Adds factory reset and run setup again");

const HISENSE_STABLE = rel("1.0.0", "stable", "2026-11-15T10:00:00Z");
const HISENSE_RECIPES: CatalogRecipe[] = [
  {
    id: "AS-12UW4RYDTV02",
    name: "Hisense AS-12UW4RYDTV02",
    models: ["AS-12UW4RYDTV02", "AS-09UW4RYDTV02"],
    uart: { inv_rx: true, inv_tx: true },
    notes: "Units with the AEH-W4 module",
    verified: true,
    requires_format_support: false,
  },
  {
    id: "AS-18UW4RXATG00",
    name: "Hisense AS-18UW4RXATG00",
    models: ["AS-18UW4RXATG00"],
    uart: { inv_rx: true },
    notes: "",
    verified: false,
    requires_format_support: false,
  },
  {
    id: "TOP-INV-120A",
    name: "Hisense Tornado TOP-INV",
    models: ["TOP-INV-120A", "TOP-INV-140A"],
    uart: { baud: 19200 },
    notes: "",
    verified: true,
    requires_format_support: true,
  },
];

/** Recipe block as the backend serializes it for a LAYERED board (caps decide `blocked`). */
function recipeBlock(brandKey: string, opts: Partial<NodeRecipe> & { layered?: boolean; format?: boolean } = {}): NodeRecipe {
  const { layered = true, format = false, ...rest } = opts;
  const b = CATALOG.brands.find((x) => x.key === brandKey);
  return {
    supported: layered,
    format_supported: format,
    active: layered
      ? { id: null, source: "compiled", overrides: [], uart: { ...(b?.uart ?? {}) } }
      : null,
    recipes: (b?.recipes ?? []).map((r) => ({
      ...r,
      blocked: !layered ? "needs_firmware" : r.requires_format_support && !format ? "needs_format_support" : null,
    })),
    suggested: [],
    state: "idle",
    target_id: null,
    ac_response: null,
    can_revert: false,
    ...rest,
  };
}

const CATALOG: FirmwareCatalog = {
  generated_at: "2026-11-20T16:42:10+00:00",
  brands: [
    {
      key: "midea",
      brand_name: "Midea",
      protocol_port: "UART SmartPort",
      stable: MIDEA_STABLE,
      prerelease: MIDEA_BETA,
      history: [MIDEA_BETA, MIDEA_STABLE],
      targets: { stable: MIDEA_STABLE, prerelease: MIDEA_BETA },
      uart: { baud: 9600, parity: "none", stop_bits: 1, inv_rx: false, inv_tx: false },
      recipes: [],
    },
    {
      key: "hisense",
      brand_name: "Hisense",
      protocol_port: "CN3",
      stable: HISENSE_STABLE,
      prerelease: null,
      history: [HISENSE_STABLE],
      targets: { stable: HISENSE_STABLE, prerelease: null },
      uart: { baud: 9600, parity: "none", stop_bits: 1, inv_rx: false, inv_tx: false },
      recipes: HISENSE_RECIPES,
    },
    {
      key: "mitsubishi",
      brand_name: "Mitsubishi Electric",
      protocol_port: "CN105",
      stable: null,
      prerelease: MITSU_A6,
      history: [MITSU_A6, MITSU_A5],
      targets: { stable: null, prerelease: MITSU_A6 },
      uart: { baud: 2400, parity: "even", stop_bits: 1, inv_rx: false, inv_tx: false },
      recipes: [],
    },
  ],
};

let seq = 0;
function makeNode(partial: Partial<FleetNode>): FleetNode {
  seq += 1;
  const suffix = `a${seq}b${seq}c${seq}`;
  return {
    entry_id: `entry_${seq}`,
    node_id: `openhvac_${suffix}`,
    name: `Adapter ${seq}`,
    area: null,
    mac: `E8:6B:EA:0${seq}:4B:30`,
    clean_mac: `e86bea0${seq}4b30`,
    mac_suffix: suffix,
    serial_number: `OHVAC-2026-${suffix.toUpperCase()}`,
    host: `192.168.1.${100 + seq}`,
    ota_port: 3232,
    model: "OPENHVAC",
    board_rev: "Rev 1.0",
    brand: "mitsubishi",
    target_brand: null,
    installed_version: "0.1.0-alpha.6",
    latest_version: null,
    active_slot: "ota_0",
    available_brands: [],
    available_versions: [],
    has_security_key: true,
    is_online: true,
    presence_state: "online",
    ota_in_progress: false,
    ota_state: "idle",
    ota_progress: 0,
    status_message: "Idle",
    // Keys mirror openhvac_core telemetry_dispatcher.h (static / ota / live slices)
    advanced_telemetry: {
      bus_status: "synced", wifi_rssi: -56, supply_voltage: 3.28, uptime_s: 2672, power_fault: false,
      brownouts: 0, v_cold_mv: 3290, v_post_rf_mv: 3260, voltage_dip_mv: 28, adc_divider: 2,
      latency_ms: 42, framing_errors: 0, parity_errors: 0, fifo_overflows: 0, break_detects: 0, baud: 2400,
      driver: "cn105", hvac_integration: "echavet/MitsubishiCN105ESPHome", hvac_lib_version: "2026.11.0",
      firmware_version: "0.1.0-alpha.6", commit: "331e966-dirty", branch: "main", build_time: 1795654800,
      official_build: false, running_slot: "ota_1", rollback_cnt: 0, board_name: "OpenHVAC", board_rev: "1.0",
      hw_sku: 1, identity_status: "bench_prototype", identity_source: 2, mfg_batch: "2026-W48",
      reset_reason: "Software reset", boot_count: 14, unstable_boots: 0, free_heap_kb: 182, min_heap_kb: 145,
      free_block_kb: 110, heap_frag_pct: 12, internal_temp_c: 41.5,
    },
    health: "ok",
    health_reasons: [],
    track: "prerelease",
    track_override: "prerelease",
    track_state: "available",
    update: { available: false, from_version: "0.1.0-alpha.6", to_version: "0.1.0-alpha.6", channel: "prerelease", changes: [] },
    ac_response: null,
    failures: {},
    trial_active: false,
    recipe: null,
    setup: { supported: true, state: "configured", needs_onboarding: false, phase: "idle", can_reset_full: true },
    previous_firmware: {
      slot: "ota_1", status: "bootable", brand: "hisense", version: "v0.3.1", commit: "abc1234",
      sha: null, built: null, official: null, last_change: "brand_switch",
      changed_from_brand: "hisense", changed_from_version: "v0.3.1", changed_from_commit: "abc1234",
      changed_from_sha: null, recipe_cleared: false, can_revert: true, revert_changes_brand: true,
    },
    ...partial,
  };
}

const INITIAL_NODES: FleetNode[] = [
  makeNode({
    name: "New adapter",
    area: null,
    installed_version: "0.1.0-alpha.5",
    setup: { supported: true, state: "virgin", needs_onboarding: true, phase: "idle", can_reset_full: true },
  }),
  makeNode({
    name: "Living Room AC",
    area: "Living Room",
    installed_version: "0.1.0-alpha.5",
    health: "update_available",
    update: {
      available: true,
      from_version: "0.1.0-alpha.5",
      to_version: "0.1.0-alpha.6",
      channel: "prerelease",
      changes: [{ version: "0.1.0-alpha.6", notes: MITSU_A6.notes }],
    },
    recipe: recipeBlock("mitsubishi"),
  }),
  makeNode({
    name: "Bedroom AC",
    area: "Bedroom",
    brand: "midea",
    installed_version: "1.0.0",
    track: "stable",
    track_override: null,
    update: { available: false, from_version: "1.0.0", to_version: "1.0.0", channel: "stable", changes: [] },
    // Older firmware: no recipe telemetry, so the panel can't change connection settings.
    recipe: recipeBlock("midea", { layered: false }),
  }),
  makeNode({
    name: "Kitchen AC",
    area: "Kitchen",
    brand: "hisense",
    installed_version: "1.0.0",
    track: "stable",
    track_override: null,
    indoor_model: "AS-12UW4RYDTV02",
    update: { available: false, from_version: "1.0.0", to_version: "1.0.0", channel: "stable", changes: [] },
    health: "fault",
    health_reasons: [{ code: "polarity_reversed", severity: "fault", params: {} }],
    recipe: recipeBlock("hisense", { suggested: ["AS-12UW4RYDTV02"] }),
  }),
  makeNode({
    name: "Office AC",
    area: "Office",
    track: "stable",
    track_override: null,
    track_state: "early_access_only",
    update: { available: false, from_version: "0.1.0-alpha.6", to_version: null, channel: "stable", changes: [] },
    health: "no_ac_response",
    health_reasons: [{ code: "cable_disconnected", severity: "fault", params: {} }],
    advanced_telemetry: { bus_status: "cable_disconnected", cable_disconnected: true, wifi_rssi: -74 },
  }),
  makeNode({
    name: "Garage AC",
    area: "Garage",
    is_online: false,
    presence_state: "offline",
    health: "offline",
    last_seen: new Date(Date.now() - 3 * 3600_000).toISOString(),
  }),
  makeNode({
    name: "OpenHVAC a5b5",
    brand: null,
    installed_version: null,
    health: "not_configured",
    track: "stable",
    track_override: null,
    track_state: "no_releases",
    update: null,
  }),
];

const INITIAL_UNMANAGED: UnmanagedCandidate[] = [
  { entry_id: "esphome_new", title: "openhvac-9f12ab", host: "192.168.1.150", mac: "E8:6B:EA:9F:12:AB", brand: "", stage: "ready" },
  { entry_id: "flow_new", title: "openhvac-4c8d01", host: "", mac: "E8:6B:EA:4C:8D:01", brand: "", stage: "esphome_pending" },
];

const store = useOpenHVACStore;
const patchNode = (entryId: string, patch: Partial<FleetNode>) =>
  store.setState((s) => ({
    fleetNodes: s.fleetNodes.map((n) => (n.entry_id === entryId ? { ...n, ...patch } : n)),
  }));

/** Walks the OTA FSM. The Office adapter on Midea simulates "installed, but the AC is silent". */
function simulateInstall(entryId: string, brand: string, version: string) {
  const steps: [OtaState, number][] = [
    ["downloading", 0],
    ["flashing", 20],
    ["flashing", 60],
    ["flashing", 100],
    ["rebooting", 100],
    ["verifying_slot", 100],
    ["awaiting_ac", 100],
  ];
  let i = 0;
  const timer = setInterval(() => {
    if (i < steps.length) {
      const [state, progress] = steps[i++];
      const checking = state === "verifying_slot" || state === "awaiting_ac";
      patchNode(entryId, {
        ota_in_progress: true,
        ota_state: state,
        ota_progress: progress,
        health: checking ? "verifying" : "updating",
      });
      return;
    }
    clearInterval(timer);
    const acOk = !(brand === "midea" && entryId === "entry_3");
    const track = store.getState().fleetNodes.find((n) => n.entry_id === entryId)?.track ?? "stable";
    patchNode(entryId, {
      ota_in_progress: false,
      ota_state: "completed",
      ota_progress: 100,
      brand,
      installed_version: version,
      ac_response: acOk ? "ok" : "none",
      health: acOk ? "ok" : "no_ac_response",
      health_reasons: acOk ? [] : [{ code: "bus_silent", severity: "fault", params: {} }],
      track_state: "available",
      update: { available: false, from_version: version, to_version: version, channel: track, changes: [] },
    });
  }, 900);
}

/** Walks the RecipeState FSM. Custom settings with TX-only inversion simulate "the AC stopped answering". */
function simulateRecipe(msg: Record<string, any>) {
  const node = store.getState().fleetNodes.find((n) => n.entry_id === msg.entry_id);
  if (!node?.recipe) return;
  const r = node.recipe;
  const previous = r.active;
  const published = r.recipes.find((x) => x.id === msg.recipe_id);
  const base = CATALOG.brands.find((b) => b.key === node.brand)?.uart ?? {};
  let active: ActiveRecipe;
  if (msg.type === "linkerlabs/node/apply_recipe") {
    const overlay: UartProfile = published ? published.uart : msg.custom;
    active = {
      id: published ? published.id : "custom",
      source: "nvs",
      overrides: Object.keys(overlay) as ActiveRecipe["overrides"],
      uart: { ...base, ...overlay },
    };
  } else {
    active = { id: null, source: "compiled", overrides: [], uart: { ...base } };
  }
  const silent = msg.custom && msg.custom.inv_tx && !msg.custom.inv_rx;
  const setRecipe = (patch: Partial<NodeRecipe>) =>
    patchNode(msg.entry_id, { recipe: { ...store.getState().fleetNodes.find((n) => n.entry_id === msg.entry_id)!.recipe!, ...patch } });
  setRecipe({ state: "applying", target_id: active.id, ac_response: null });
  setTimeout(() => setRecipe({ state: "awaiting_ac", active }), 900);
  setTimeout(() => {
    setRecipe({ state: "completed", ac_response: silent ? "none" : "ok", can_revert: msg.type !== "linkerlabs/node/revert_recipe" && previous !== null });
    patchNode(msg.entry_id, silent ? { health: "no_ac_response", health_reasons: [{ code: "bus_silent", severity: "fault", params: {} }] } : { health: "ok", health_reasons: [] });
  }, 3200);
}

/** Offers a made-up update, two versions ahead, to every healthy online adapter. */
function mockUpdates() {
  for (const n of store.getState().fleetNodes) {
    if (!n.brand || n.is_online === false || (n.health !== "ok" && !n.update?.available) || !n.installed_version) continue;
    patchNode(n.entry_id, {
      ota_state: "idle",
      update: {
        available: true,
        from_version: n.installed_version,
        to_version: "9.0.1",
        channel: n.track,
        changes: [
          { version: "9.0.1", notes: "Fixes the fan speed jumping back to auto\nQuieter reconnect after a router restart" },
          { version: "9.0.0", notes: "Adds vertical and horizontal swing control" },
        ],
      },
    });
  }
}

function createMockHass(dark: boolean): HomeAssistant {
  const sendMessagePromise = async (msg: Record<string, any>): Promise<any> => {
    switch (msg.type) {
      case "linkerlabs/fleet/flash_node":
        simulateInstall(msg.entry_id, msg.target_brand, msg.target_version);
        return { success: true };
      case "linkerlabs/fleet/batch_flash":
        for (const id of msg.node_ids as string[]) {
          const n = store.getState().fleetNodes.find((x) => x.node_id === id);
          if (n?.brand && n.update?.to_version) simulateInstall(n.entry_id, n.brand, n.update.to_version);
        }
        return { success: true, queued: msg.node_ids.length };
      case "linkerlabs/fleet/set_node_channel": {
        const channel: "stable" | "prerelease" = msg.channel ?? "stable";
        const n = store.getState().fleetNodes.find((x) => x.entry_id === msg.entry_id);
        const b = CATALOG.brands.find((x) => x.key === n?.brand);
        patchNode(msg.entry_id, {
          track: channel,
          track_override: msg.channel,
          track_state: !b ? "no_releases" : b.targets[channel] ? "available" : "early_access_only",
        });
        return { success: true };
      }
      case "linkerlabs/node/apply_recipe":
      case "linkerlabs/node/revert_recipe":
      case "linkerlabs/node/use_default_recipe":
        simulateRecipe(msg);
        return { started: true };
      case "linkerlabs/fleet/adopt_node":
        store.setState({ unmanagedCandidates: [] });
        return { outcome: "added" };
      case "linkerlabs/fleet/rename_node": {
        const custom = String(msg.name ?? "").trim() || null;
        store.setState((s) => ({
          fleetNodes: s.fleetNodes.map((n) =>
            n.entry_id === msg.entry_id ? { ...n, custom_name: custom, name: custom ?? `OpenHVAC ${n.mac_suffix}` } : n
          ),
        }));
        return { renamed: true };
      }
      case "linkerlabs/fleet/remove_node":
        store.setState((s) => ({ fleetNodes: s.fleetNodes.filter((n) => n.entry_id !== msg.entry_id) }));
        return { removed: true };
      case "linkerlabs/fleet/get_devices":
        return null;
      default:
        return { success: true };
    }
  };

  return {
    language: "en",
    themes: { darkMode: dark },
    states: {},
    callService: async () => ({}),
    connection: {
      sendMessagePromise,
      subscribeMessage: async () => () => undefined,
    },
  } as unknown as HomeAssistant;
}

/** A subset of Home Assistant's default dark theme variables. */
const DARK_THEME: Record<string, string> = {
  "--primary-background-color": "#111111",
  "--card-background-color": "#1c1c1c",
  "--secondary-background-color": "#282828",
  "--primary-text-color": "#e1e1e1",
  "--secondary-text-color": "#9b9b9b",
  "--divider-color": "rgba(225, 225, 225, 0.12)",
  "--app-header-background-color": "#101e24",
  "--app-header-text-color": "#e1e1e1",
};

/**
 * URL params for quick visual checks:
 *   ?dark            HA dark theme
 *   ?w=390           constrain the panel width (simulates a phone / narrow panel)
 *   ?expand=entry_3  expand a card inline (1-column layout)
 *   ?detail=entry_3  open a card's detail dialog (2-3 column layout)
 *   ?modal=change_ac:entry_5 | version_history:entry_1 | update:entry_2 | update_all
 *   ?click=Diagnostics  click buttons by label after load ("A|B" = in turn, prefix match allowed)
 */
const params = new URLSearchParams(window.location.search);

const DevWorkbench: React.FC = () => {
  const [dark, setDark] = useState(() => params.has("dark"));
  const width = params.get("w");

  useEffect(() => {
    store.getState().setHass(createMockHass(dark));
  }, [dark]);

  useEffect(() => {
    store.setState({
      fleetNodes: INITIAL_NODES,
      unmanagedCandidates: INITIAL_UNMANAGED,
      catalog: CATALOG,
      isLoading: false,
    });
    const byEntry = (id: string | null) => store.getState().fleetNodes.find((n) => n.entry_id === id);
    const expand = byEntry(params.get("expand"));
    if (expand) store.getState().toggleExpanded(expand.node_id);
    const detail = byEntry(params.get("detail"));
    if (detail) store.getState().openDetail(detail.node_id);
    const click = params.get("click");
    if (click) {
      // "A|B|C": click each label in turn (exact match first, then prefix), 700 ms apart.
      click.split("|").forEach((label, i) =>
        setTimeout(() => {
          const buttons = Array.from(document.querySelectorAll<HTMLElement>("button, label"));
          const btn =
            buttons.find((b) => b.textContent?.trim() === label) ??
            buttons.find((b) => b.textContent?.trim().startsWith(label));
          btn?.click();
        }, 300 + i * 700)
      );
    }
    const modal = params.get("modal");
    if (modal) {
      const [type, entry] = modal.split(":");
      store.getState().setActiveModal(type as any, byEntry(entry ?? null) ?? null);
    }
  }, []);

  return (
    <div className="openhvac-scope h-screen flex flex-col" style={dark ? (DARK_THEME as any) : undefined}>
      <div className="flex items-center gap-3 px-3 py-1.5 text-xs border-b border-ha-border bg-ha-card text-ha-muted">
        <span>Dev workbench</span>
        <button type="button" className="underline" onClick={mockUpdates}>
          Mock update
        </button>
        <button type="button" className="underline" onClick={() => setDark((d) => !d)}>
          {dark ? "Switch to light theme" : "Switch to dark theme"}
        </button>
      </div>
      <div className="flex-1 min-h-0" style={width ? { width: `${width}px`, borderRight: "1px dashed gray" } : undefined}>
        <OpenHVACPanelApp narrow={Boolean(width)} />
      </div>
    </div>
  );
};

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(<DevWorkbench />);
}
