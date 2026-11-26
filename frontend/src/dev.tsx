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
  CatalogRelease,
  FirmwareCatalog,
  FleetNode,
  OtaState,
  UnmanagedCandidate,
} from "@/features/fleet";
import { normalizeTelemetry } from "@/core/telemetry/telemetryNormalizer";

const rel = (version: string, channel: string, published_at: string): CatalogRelease => ({
  version,
  channel,
  published_at,
  size_bytes: 1_020_000,
});

const MIDEA_STABLE = rel("1.0.0", "stable", "2026-11-01T10:00:00Z");
const MIDEA_BETA = rel("1.1.0-beta.1", "prerelease", "2026-11-18T10:00:00Z");
const MITSU_A6 = rel("0.1.0-alpha.6", "prerelease", "2026-11-20T16:42:10Z");
const MITSU_A5 = rel("0.1.0-alpha.5", "prerelease", "2026-11-20T08:09:09Z");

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
    },
    {
      key: "mitsubishi",
      brand_name: "Mitsubishi Electric",
      protocol_port: "CN105",
      stable: null,
      prerelease: MITSU_A6,
      history: [MITSU_A6, MITSU_A5],
      targets: { stable: null, prerelease: MITSU_A6 },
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
    is_online: true,
    presence_state: "online",
    ota_in_progress: false,
    ota_state: "idle",
    ota_progress: 0,
    status_message: "Idle",
    advanced_telemetry: { bus_status: "synced", wifi_rssi: -58, supply_voltage: 3.31, uptime_s: 86400 },
    health: "ok",
    health_reasons: [],
    track: "prerelease",
    track_override: "prerelease",
    track_state: "available",
    update: { available: false, from_version: "0.1.0-alpha.6", to_version: "0.1.0-alpha.6", channel: "prerelease" },
    ac_response: null,
    ...partial,
  };
}

const INITIAL_NODES: FleetNode[] = [
  makeNode({
    name: "Living Room AC",
    area: "Living Room",
    installed_version: "0.1.0-alpha.5",
    health: "update_available",
    update: { available: true, from_version: "0.1.0-alpha.5", to_version: "0.1.0-alpha.6", channel: "prerelease" },
  }),
  makeNode({
    name: "Bedroom AC",
    area: "Bedroom",
    brand: "midea",
    installed_version: "1.0.0",
    track: "stable",
    track_override: null,
    update: { available: false, from_version: "1.0.0", to_version: "1.0.0", channel: "stable" },
  }),
  makeNode({
    name: "Office AC",
    area: "Office",
    track: "stable",
    track_override: null,
    track_state: "early_access_only",
    update: { available: false, from_version: "0.1.0-alpha.6", to_version: null, channel: "stable" },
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
  { entry_id: "esphome_new", title: "openhvac-9f12ab", host: "192.168.1.150", mac: "E8:6B:EA:9F:12:AB", brand: "" },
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
      update: { available: false, from_version: version, to_version: version, channel: track },
    });
  }, 900);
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
      case "linkerlabs/fleet/adopt_node":
        store.setState({ unmanagedCandidates: [] });
        return { success: true };
      case "linkerlabs/fleet/get_devices":
        return null;
      case "linkerlabs/fleet/get_release_notes":
        return { release_notes: `## ${msg.version}\n\n* Improved reliability\n* Faster reconnect after Wi-Fi drops` };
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
 *   ?modal=change_ac:entry_5 | version_history:entry_1 | update_all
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
      fleetNodes: INITIAL_NODES.map((n) => ({ ...n, telemetry: normalizeTelemetry(n.advanced_telemetry) })),
      unmanagedCandidates: INITIAL_UNMANAGED,
      catalog: CATALOG,
      isLoading: false,
    });
    const byEntry = (id: string | null) => store.getState().fleetNodes.find((n) => n.entry_id === id);
    const expand = byEntry(params.get("expand"));
    if (expand) store.getState().toggleExpanded(expand.node_id);
    const detail = byEntry(params.get("detail"));
    if (detail) store.getState().openDetail(detail.node_id);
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
