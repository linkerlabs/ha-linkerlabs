import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { OpenHVACPanelApp } from "@/apps/panel";
import { OpenHVACCardApp } from "@/apps/card";
import type { HomeAssistant } from "@/core/types";
import type { FleetNode, UnmanagedCandidate } from "@/features/fleet";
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
    model: "OpenHVAC Rev 1.0",
    board_rev: "rev1_0",
    brand: "mitsubishi",
    target_brand: null,
    installed_version: "1.0.0",
    latest_version: "1.0.1",
    active_slot: "ota_0",
    available_brands: ["mitsubishi", "daikin", "panasonic", "hisense", "midea"],
    available_versions: ["1.0.0", "1.0.1", "1.0.2-beta"],
    is_online: true,
    ota_in_progress: false,
    ota_progress: 0,
    status_message: "",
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
    model: "OpenHVAC Rev 1.0",
    board_rev: "rev1_0",
    brand: "daikin",
    target_brand: null,
    installed_version: "1.0.1",
    latest_version: "1.0.1",
    active_slot: "ota_1",
    available_brands: ["mitsubishi", "daikin", "panasonic"],
    available_versions: ["1.0.0", "1.0.1"],
    is_online: true,
    ota_in_progress: false,
    ota_progress: 0,
    status_message: "",
    diagnostics: {
      wifi: {
        entity_id: "sensor.bedroom_wifi_signal",
        name: "WiFi RSSI",
        state: "-64",
        unit: "dBm",
        domain: "sensor",
      },
      uptime: {
        entity_id: "sensor.bedroom_uptime",
        name: "Uptime",
        state: "86400",
        unit: "s",
        domain: "sensor",
      },
      outdoor: {
        entity_id: "sensor.bedroom_outdoor_temperature",
        name: "Outdoor Temp",
        state: "19.0",
        unit: "°C",
        domain: "sensor",
      },
      compressor: {
        entity_id: "sensor.bedroom_compressor_frequency",
        name: "Compressor",
        state: "0",
        unit: "Hz",
        domain: "sensor",
      },
    },
  },
  {
    entry_id: "entry_3",
    node_id: "node_c239f1",
    name: "Office HVAC",
    area: "Office",
    mac: "E8:6B:EA:C2:39:F1",
    clean_mac: "e86beac239f1",
    mac_suffix: "c239f1",
    serial_number: "OHVAC-2026-C239F1",
    host: "192.168.1.103",
    ota_port: 3232,
    model: "OpenHVAC Rev 1.0",
    board_rev: "rev1_0",
    brand: "panasonic",
    target_brand: null,
    installed_version: "1.0.0",
    latest_version: "1.0.1",
    active_slot: "ota_0",
    available_brands: ["panasonic", "mitsubishi"],
    available_versions: ["1.0.0", "1.0.1"],
    is_online: false,
    ota_in_progress: false,
    ota_progress: 0,
    status_message: "",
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
              offline_nodes: 0,
              flashing_nodes: 0,
              outdated_nodes: INITIAL_NODES.filter(
                (n) => n.latest_version && n.latest_version !== n.installed_version
              ).length,
              latest_version: "v1.0.1",
              available_versions: ["v1.0.1", "v1.0.0"],
              brands: { mitsubishi: 1, daikin: 1 },
            },
          },
        } as unknown as T);
        return () => console.log("Unsubscribed mock");
      },
    },
    states: {
      "update.linkerlabs_openhvac_974b30_firmware": {
        entity_id: "update.linkerlabs_openhvac_974b30_firmware",
        state: "1.0.0",
        last_changed: new Date().toISOString(),
        last_updated: new Date().toISOString(),
        attributes: {
          title: "Living Room HVAC",
          device_name: "Living Room HVAC",
          installed_version: "1.0.0",
          latest_version: "1.0.1",
          current_brand: "mitsubishi",
          target_brand: "mitsubishi",
          hw_revision: "Rev 1.0",
          active_partition: "ota_0",
          serial_number: "OHVAC-2026-974B30",
          mac_suffix: "974b30",
          mac_address: "E8:6B:EA:97:4B:30",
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
  const entityId = "update.linkerlabs_openhvac_974b30_firmware";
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
      fleetNodes: INITIAL_NODES,
      unmanagedCandidates: INITIAL_UNMANAGED,
      isLoading: false,
    });
  }, []);

  const handleResetData = () => {
    useOpenHVACStore.setState({
      fleetNodes: [...INITIAL_NODES],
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
                  entity: "update.linkerlabs_openhvac_974b30_firmware",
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
