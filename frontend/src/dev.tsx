import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { OpenHVACPanelApp } from "@/apps/panel";
import { OpenHVACCardApp } from "@/apps/card";
import type { HomeAssistant } from "@/core/types";
import type { FleetNode, UnmanagedCandidate } from "@/features/fleet";
import { normalizeTelemetry } from "@/core/telemetry/telemetryNormalizer";
import { LayoutDashboard, CreditCard, RotateCcw } from "lucide-react";

const INITIAL_NODES: FleetNode[] = [
  {
    entry_id: "entry_1",
    node_id: "node_974b30",
    name: "Living Room HVAC",
    area: "Living Room",
    mac: "E8:6B:EA:97:4B:30",
    clean_mac: "e86bea974b30",
    mac_suffix: "974b30",
    serial_number: "OHVAC-2026-974B30",
    host: "192.168.1.101",
    ota_port: 3232,
    diag_port: 8888,
    api_port: 6053,
    model: "OpenHVAC Rev 1.0",
    board_rev: "rev1_0",
    brand: "mitsubishi",
    target_brand: null,
    installed_version: "1.0.0",
    latest_version: "1.0.1",
    latest_stable_version: "1.0.1",
    active_slot: "ota_0",
    available_brands: ["mitsubishi", "daikin", "panasonic", "hisense", "midea"],
    available_versions: ["1.0.0", "1.0.1", "1.0.2-beta"],
    is_online: true,
    presence_state: "online",
    telemetry_state: "eco",
    effective_interval_s: 5.0,
    ota_in_progress: false,
    ota_progress: 0,
    status_message: "Idle",
    advanced_telemetry: {
      identity_source: "factory_cal (0xf000)",
      hw_sku: "OHVAC-REV1-ESP32",
      mfg_batch: "2026-Q1-BATCH4",
      identity_crc: "0x8F4A12B0",
      cal_vref_mv: 1100,
      adc_divider: 2,
      board_rev: "rev1_0",
      flash_size_mb: 4,
      commit: "7e9b14c38d",
      running_slot: "ota_0",
      supply_voltage: 3.32,
      cold_voltage: 3.28,
      voltage_dip_mv: 42,
      power_fault: false,
      brownouts: 0,
      internal_temp_c: 38.4,
      free_heap_kb: 182,
      min_heap_kb: 145,
      cable_disconnected: false,
      polarity_reversed: false,
      framing_errors: 0,
      parity_errors: 0,
      profile_mismatch: false,
      hvac_lib_version: "1.2.8",
      hvac_driver: "MitsubishiCN105",
      outdoor_temp_c: 21.5,
      compressor_frequency: 42,
      wifi_rssi: -58,
      uptime_s: 259200,
      boot_count: 3,
      reset_reason: "Software Reset",
    },
    diagnostics: {
      wifi: {
        entity_id: "sensor.living_room_wifi_signal",
        name: "WiFi RSSI",
        state: "-58",
        unit: "dBm",
        domain: "sensor",
      },
      uptime: {
        entity_id: "sensor.living_room_uptime",
        name: "Uptime",
        state: "259200",
        unit: "s",
        domain: "sensor",
      },
      outdoor: {
        entity_id: "sensor.living_room_outdoor_temperature",
        name: "Outdoor Temp",
        state: "21.5",
        unit: "°C",
        domain: "sensor",
      },
      compressor: {
        entity_id: "sensor.living_room_compressor_frequency",
        name: "Compressor",
        state: "42",
        unit: "Hz",
        domain: "sensor",
      },
    },
  },
  {
    entry_id: "entry_2",
    node_id: "node_48e21a",
    name: "Master Bedroom HVAC",
    area: "Master Bedroom",
    mac: "E8:6B:EA:48:E2:1A",
    clean_mac: "e86bea48e21a",
    mac_suffix: "48e21a",
    serial_number: "OHVAC-2026-48E21A",
    host: "192.168.1.102",
    ota_port: 3232,
    diag_port: 8888,
    api_port: 6053,
    model: "OpenHVAC Rev 1.0",
    board_rev: "rev1_0",
    brand: "daikin",
    target_brand: null,
    installed_version: "1.0.1",
    latest_version: "1.0.1",
    latest_stable_version: "1.0.1",
    active_slot: "ota_1",
    available_brands: ["mitsubishi", "daikin", "panasonic"],
    available_versions: ["1.0.0", "1.0.1"],
    is_online: true,
    presence_state: "online",
    telemetry_state: "eco",
    effective_interval_s: 5.0,
    ota_in_progress: false,
    ota_progress: 0,
    status_message: "Idle",
    advanced_telemetry: {
      supply_voltage: 3.31,
      v_cold_mv: 3290,
      voltage_dip_mv: 35,
      power_fault: false,
      brownouts: 0,
      free_heap_kb: 195,
      min_heap_kb: 160,
      internal_temp_c: 36.2,
      cable_disconnected: false,
      polarity_reversed: false,
      hvac_lib_version: "1.2.8",
      hvac_driver: "DaikinS21",
      wifi_rssi: -64,
      uptime_s: 86400,
      boot_count: 1,
      reset_reason: "Power On",
    },
  },
  {
    entry_id: "entry_3",
    node_id: "node_c239f1",
    name: "Office HVAC (Offline)",
    area: "Office",
    mac: "E8:6B:EA:C2:39:F1",
    clean_mac: "e86beac239f1",
    mac_suffix: "c239f1",
    serial_number: "OHVAC-2026-C239F1",
    host: "192.168.1.103",
    ota_port: 3232,
    diag_port: 8888,
    api_port: 6053,
    model: "OpenHVAC Rev 1.0",
    board_rev: "rev1_0",
    brand: "panasonic",
    target_brand: null,
    installed_version: "1.0.0",
    latest_version: "1.0.1",
    latest_stable_version: "1.0.1",
    active_slot: "ota_0",
    available_brands: ["panasonic", "mitsubishi"],
    available_versions: ["1.0.0", "1.0.1"],
    is_online: false,
    presence_state: "offline",
    telemetry_state: "off",
    ota_in_progress: false,
    ota_progress: 0,
    status_message: "Unresponsive",
  },
  {
    // Authoritative Zero-Fallback Test: Fresh uncalibrated hardware node
    entry_id: "entry_4",
    node_id: "node_fresh_board",
    name: "Fresh Onboarded Node",
    area: null,
    mac: "E8:6B:EA:00:11:22",
    clean_mac: "e86bea001122",
    mac_suffix: "001122",
    serial_number: "OHVAC-2026-001122",
    host: "192.168.1.104",
    ota_port: 3232,
    diag_port: 8888,
    api_port: 6053,
    model: null,
    board_rev: null,
    brand: null,
    target_brand: null,
    installed_version: null,
    latest_version: "1.0.1",
    latest_stable_version: "1.0.1",
    active_slot: null,
    available_brands: [],
    available_versions: ["1.0.0", "1.0.1"],
    is_online: true,
    presence_state: "online",
    telemetry_state: "eco",
    effective_interval_s: 5.0,
    ota_in_progress: false,
    ota_progress: 0,
    status_message: "Awaiting initial factory calibration & telemetry",
    advanced_telemetry: {},
  },
];

const INITIAL_UNMANAGED: UnmanagedCandidate[] = [
  {
    entry_id: "unmanaged_1",
    title: "openhvac-72a19b",
    host: "192.168.1.145",
    mac: "E8:6B:EA:72:A1:9B",
    brand: "midea",
    hw_rev: "rev1_0",
  },
];

function createMockHass(): HomeAssistant {
  return {
    connection: {
      sendMessagePromise: async <T = any>(msg: Record<string, unknown>): Promise<T> => {
        console.log("Mock WebSocket call:", msg);

        if (msg.type === "linkerlabs/fleet/get_devices") {
          return {
            product: "openhvac",
            fleet_count: INITIAL_NODES.length,
            managed_nodes: INITIAL_NODES,
            unmanaged_candidates: INITIAL_UNMANAGED,
          } as unknown as T;
        }

        if (msg.type === "linkerlabs/fleet/flash_node") {
          simulateOtaFlash(msg.entry_id as string);
          return { success: true } as unknown as T;
        }

        if (msg.type === "linkerlabs/node/request_diagnostics") {
          const entryId = msg.entry_id as string;
          const node = useOpenHVACStore
            .getState()
            .fleetNodes.find((n) => n.entry_id === entryId || n.node_id === entryId);
          return {
            subpath: msg.subpath || "live",
            diagnostics: node?.advanced_telemetry || {
              supply_voltage: 3.30,
              cold_voltage: 3.28,
              voltage_dip_mv: 40,
              free_heap_kb: 180,
              min_heap_kb: 140,
              internal_temp_c: 37.5,
              cable_disconnected: false,
              polarity_reversed: false,
            },
          } as unknown as T;
        }

        if (msg.type === "linkerlabs/node/set_verbose_debug") {
          const entryId = msg.entry_id as string;
          const enabled = Boolean(msg.enabled);
          useOpenHVACStore.setState((s) => ({
            fleetNodes: s.fleetNodes.map((n) =>
              n.entry_id === entryId || n.node_id === entryId
                ? { ...n, is_verbose_debug: enabled }
                : n
            ),
          }));
          return { success: true, is_verbose_debug: enabled } as unknown as T;
        }

        if (msg.type === "linkerlabs/fleet/adopt_node") {
          const candidateId = msg.candidate_id as string;
          const candidate = INITIAL_UNMANAGED.find((c) => c.entry_id === candidateId);
          if (candidate) {
            const newNode: FleetNode = {
              entry_id: candidate.entry_id,
              node_id: `node_${candidate.mac.replace(/[:-]/g, "").slice(-6).toLowerCase()}`,
              name: `HVAC (${candidate.brand.toUpperCase()})`,
              area: null,
              mac: candidate.mac,
              clean_mac: candidate.mac.replace(/[:-]/g, "").toLowerCase(),
              mac_suffix: candidate.mac.replace(/[:-]/g, "").slice(-6).toLowerCase(),
              serial_number: `OHVAC-2026-${candidate.mac.replace(/[:-]/g, "").slice(-6).toUpperCase()}`,
              host: candidate.host,
              ota_port: 3232,
              diag_port: 8888,
              api_port: 6053,
              model: "OpenHVAC Rev 1.0",
              board_rev: candidate.hw_rev || null,
              brand: candidate.brand,
              target_brand: null,
              installed_version: null,
              latest_version: "1.0.1",
              latest_stable_version: "1.0.1",
              active_slot: null,
              available_brands: [candidate.brand],
              available_versions: ["1.0.0", "1.0.1"],
              is_online: true,
              presence_state: "online",
              telemetry_state: "eco",
              ota_in_progress: false,
              ota_progress: 0,
              status_message: "Adopted",
              advanced_telemetry: {},
            };
            useOpenHVACStore.setState((s) => ({
              fleetNodes: [...s.fleetNodes, { ...newNode, telemetry: normalizeTelemetry(newNode.advanced_telemetry) }],
              unmanagedCandidates: s.unmanagedCandidates.filter((c) => c.entry_id !== candidateId),
            }));
          }
          return { success: true } as unknown as T;
        }

        if (msg.type === "linkerlabs/node/save_metadata") {
          const { entry_id, ...metadata } = msg;
          useOpenHVACStore.setState((s) => ({
            fleetNodes: s.fleetNodes.map((n) =>
              n.entry_id === entry_id || n.node_id === entry_id ? { ...n, ...metadata } : n
            ),
          }));
          return { success: true, metadata } as unknown as T;
        }

        if (msg.type === "linkerlabs/firmware/set_hvac_polarity") {
          return { success: true } as unknown as T;
        }

        if (msg.type === "linkerlabs/fleet/restart_node") {
          return { success: true } as unknown as T;
        }

        if (msg.type === "linkerlabs/fleet/probe_node") {
          return { success: true } as unknown as T;
        }

        return { success: true } as unknown as T;
      },

      subscribeMessage: async <T = any>(
        callback: (data: T) => void,
        msg: Record<string, unknown>
      ): Promise<() => void> => {
        console.log("Mock subscription:", msg);
        callback({
          event: "snapshot",
          data: {
            product: "openhvac",
            fleet_count: INITIAL_NODES.length,
            managed_nodes: INITIAL_NODES,
            unmanaged_candidates: INITIAL_UNMANAGED,
            summary: {
              total_nodes: INITIAL_NODES.length,
              online_nodes: INITIAL_NODES.filter((n) => n.is_online !== false).length,
              offline_nodes: 1,
              flashing_nodes: 0,
              outdated_nodes: 2,
              has_stable_release: true,
              latest_stable_version: "1.0.1",
              latest_version: "v1.0.1",
              available_versions: ["v1.0.1", "v1.0.0"],
              brands: { mitsubishi: 1, daikin: 1, panasonic: 1 },
            },
          },
        } as unknown as T);
        return () => console.log("Unsubscribed mock");
      },
    },

    states: {
      "sensor.openhvac_e86bea974b30_status": {
        entity_id: "sensor.openhvac_e86bea974b30_status",
        state: "online",
        last_changed: new Date().toISOString(),
        last_updated: new Date().toISOString(),
        attributes: {
          title: "Living Room HVAC",
          device_name: "Living Room HVAC",
          installed_version: "1.0.0",
          latest_version: "1.0.1",
          current_brand: "mitsubishi",
          target_brand: "mitsubishi",
          hw_revision: "rev1_0",
          active_partition: "ota_0",
          serial_number: "OHVAC-2026-974B30",
          mac_suffix: "974b30",
          mac_address: "E8:6B:EA:97:4B:30",
          mac: "E8:6B:EA:97:4B:30",
          clean_mac: "e86bea974b30",
          ip_address: "192.168.1.101",
          area: "Living Room",
          available_brands: ["mitsubishi", "daikin", "panasonic", "hisense", "midea"],
          available_versions: ["1.0.0", "1.0.1", "1.0.2-beta"],
          in_progress: false,
          update_percentage: 0,
        },
      },
    },

    callService: async (domain, service, data) => {
      console.log(`Mock callService: ${domain}.${service}`, data);
      if (domain === "linkerlabs" && service === "flash_firmware") {
        simulateCardOtaFlash();
      }
      return {};
    },

    themes: {
      darkMode: true,
    },
  };
}

function simulateOtaFlash(entryId: string) {
  let progress = 0;
  const interval = setInterval(() => {
    progress += 10;
    const currentNodes = useOpenHVACStore.getState().fleetNodes.map((n) => {
      if (n.entry_id === entryId) {
        return {
          ...n,
          ota_in_progress: progress < 100,
          ota_progress: progress,
          status_message: `Writing binary stream to active slot (${progress}%)...`,
          installed_version: progress >= 100 ? "1.0.1" : n.installed_version,
        };
      }
      return n;
    });
    useOpenHVACStore.setState({ fleetNodes: currentNodes });

    if (progress >= 100) {
      clearInterval(interval);
    }
  }, 400);
}

function simulateCardOtaFlash() {
  const store = useOpenHVACStore.getState();
  const hass = store.hass;
  if (!hass) return;

  let progress = 0;
  const entityId = "sensor.openhvac_e86bea974b30_status";
  const interval = setInterval(() => {
    progress += 10;
    const currentEntity = hass.states[entityId];
    if (currentEntity) {
      hass.states[entityId] = {
        ...currentEntity,
        attributes: {
          ...currentEntity.attributes,
          in_progress: progress < 100,
          update_percentage: progress,
          status_message: `Streaming differential binary over port 3232 (${progress}%)...`,
          installed_version: progress >= 100 ? "1.0.1" : currentEntity.attributes.installed_version,
        },
      };
      useOpenHVACStore.getState().setHass({ ...hass });
    }
    if (progress >= 100) {
      clearInterval(interval);
    }
  }, 400);
}

const DevWorkbench: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"panel" | "card">("panel");
  const hass = useOpenHVACStore((s) => s.hass);

  useEffect(() => {
    const mockHass = createMockHass();
    useOpenHVACStore.getState().setHass(mockHass);
    useOpenHVACStore.setState({
      fleetNodes: INITIAL_NODES.map((n) => ({
        ...n,
        telemetry: normalizeTelemetry(n.advanced_telemetry),
      })),
      unmanagedCandidates: INITIAL_UNMANAGED,
      isLoading: false,
    });
  }, []);

  const handleResetData = () => {
    useOpenHVACStore.setState({
      fleetNodes: INITIAL_NODES.map((n) => ({
        ...n,
        telemetry: normalizeTelemetry(n.advanced_telemetry),
      })),
      unmanagedCandidates: [...INITIAL_UNMANAGED],
      isLoading: false,
    });
  };

  return (
    <div className="openhvac-scope min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Dev Mode Banner */}
      <div className="bg-slate-900 border-b border-slate-800 px-4 py-2 flex items-center justify-between z-50 text-xs">
        <div className="flex items-center gap-3">
          <span className="font-bold tracking-wider text-sky-400 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            VITE HMR DEV WORKBENCH
          </span>
          <span className="text-slate-500">|</span>
          <div className="flex items-center gap-1 bg-slate-800 p-0.5 rounded-lg border border-slate-700">
            <button
              onClick={() => setActiveTab("panel")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all ${
                activeTab === "panel"
                  ? "bg-sky-500 text-white font-medium shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span>Supervisor Panel</span>
            </button>
            <button
              onClick={() => setActiveTab("card")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all ${
                activeTab === "card"
                  ? "bg-sky-500 text-white font-medium shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <CreditCard className="h-3.5 w-3.5" />
              <span>Lovelace Card</span>
            </button>
          </div>
        </div>

        <button
          onClick={handleResetData}
          className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset Mock State</span>
        </button>
      </div>

      {/* Main View Area */}
      <div className="flex-1">
        {activeTab === "panel" ? (
          <OpenHVACPanelApp />
        ) : (
          <div className="max-w-md mx-auto p-6 mt-6">
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Lovelace Card Preview
            </h2>
            {hass && (
              <OpenHVACCardApp
                hass={hass}
                config={{
                  type: "custom:openhvac-card",
                  mac: "E8:6B:EA:97:4B:30",
                }}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(<DevWorkbench />);
}
