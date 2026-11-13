import React, { useState } from "react";
import type { FleetNode } from "../types";
import {
  Wrench,
  Bug,
  Copy,
  Check,
  X,
  Activity,
  Cpu,
  Zap,
  Radio,
  Layers,
  ShieldCheck,
  RotateCw,
  Sparkles,
} from "lucide-react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";

interface IntegrationDebugDrawerProps {
  node: FleetNode;
  onClose: () => void;
}

export const IntegrationDebugDrawer: React.FC<IntegrationDebugDrawerProps> = ({
  node,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  const mockAllUpdates = useOpenHVACStore((s) => s.mockAllUpdatesAvailable);
  const toggleMockAllUpdates = useOpenHVACStore((s) => s.toggleMockAllUpdates);
  const telem = node.advanced_telemetry || {};

  const handleCopyJson = () => {
    const payload = {
      node_id: node.node_id,
      entry_id: node.entry_id,
      serial_number: node.serial_number,
      mac: node.mac,
      host: node.host,
      is_online: node.is_online,
      presence_state: node.presence_state,
      telemetry_state: node.telemetry_state,
      is_verbose_debug: node.is_verbose_debug,
      installed_version: node.installed_version,
      active_slot: node.active_slot,
      model: node.model,
      board_rev: node.board_rev,
      advanced_telemetry: telem,
      diagnostics_summary: node.diagnostics,
      timestamp: new Date().toISOString(),
    };

    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getCadenceLabel = (n: FleetNode) => {
    if (n.telemetry_state === "off" || n.is_online === false) {
      return "0 Hz (Dormant Sleep)";
    }
    if (typeof n.effective_interval_s === "number" && n.effective_interval_s > 0) {
      const modeDesc = n.is_focused ? "Focused" : "Background";
      return `${n.effective_interval_s.toFixed(1)}s (${modeDesc})`;
    }
    if (n.telemetry_state === "real") {
      return "1.0s (Real-Time)";
    }
    if (n.telemetry_state === "eco") {
      return "5.0s (Eco Background)";
    }
    return "Unknown";
  };

  return (
    <div className="rounded-t-xl bg-slate-950/95 border-b-2 border-amber-500/40 text-slate-200 text-xs font-mono p-4 space-y-4 shadow-2xl animate-in slide-in-from-top-2 duration-200 select-text">
      {/* Drawer Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Bug className="h-4 w-4" />
          </div>
          <div>
            <div className="font-bold text-slate-100 flex items-center gap-2">
              <span>HA Integration & Fleet Telemetry Inspector</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 uppercase tracking-widest font-sans font-semibold">
                DEV
              </span>
            </div>
            <div className="text-[11px] text-slate-400 font-sans">
              Live hardware calibration, timing cadences & state machine engine
            </div>
          </div>
        </div>

        {/* Live Status Badges & Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Telemetry State Pill */}
          <span
            className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
              node.telemetry_state === "real"
                ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40 animate-pulse"
                : node.telemetry_state === "eco"
                ? "bg-sky-500/20 text-sky-300 border-sky-500/40"
                : "bg-slate-700/40 text-slate-400 border-slate-600/40"
            }`}
          >
            STATE: {node.telemetry_state?.toUpperCase() || "OFF"}
          </span>

          {/* Copy JSON Diagnostic Button */}
          <button
            onClick={handleCopyJson}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 transition font-sans font-medium text-[11px]"
            title="Copy full telemetry JSON payload for bug reporting"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-slate-300" />
            )}
            <span>{copied ? "Copied JSON" : "Copy Payload"}</span>
          </button>

          {/* Dev Mock Updates Toggle Button (Cosmetic Check) */}
          <button
            onClick={toggleMockAllUpdates}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border transition font-sans font-medium text-[11px] ${
              mockAllUpdates
                ? "bg-amber-500/20 text-amber-300 border-amber-500/50"
                : "bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300"
            }`}
            title="Cosmetics Test: Force all nodes to show pending update state"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>Mock Updates: {mockAllUpdates ? "ON" : "OFF"}</span>
          </button>

          {/* Close Drawer Button */}
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition"
            title="Close Debug Drawer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Structured Diagnostic Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {/* Domain 1: Telemetry & State Engine */}
        <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 space-y-2">
          <div className="flex items-center gap-1.5 font-semibold text-amber-400 border-b border-slate-800/80 pb-1.5">
            <Activity className="h-3.5 w-3.5" />
            <span>Cadence & Poller Engine</span>
          </div>
          <div className="space-y-1 text-[11px]">
            <div className="flex justify-between">
              <span className="text-slate-400">Telemetry State:</span>
              <span
                className={`font-semibold uppercase ${
                  node.telemetry_state === "real"
                    ? "text-emerald-400 font-bold"
                    : node.telemetry_state === "eco"
                    ? "text-sky-300"
                    : "text-slate-400"
                }`}
              >
                {node.telemetry_state || "off"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Effective Interval:</span>
              <span className="text-sky-300 font-semibold">
                {getCadenceLabel(node)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Verbose Debug Switch:</span>
              <span
                className={
                  node.is_verbose_debug
                    ? "text-amber-400 font-bold"
                    : "text-slate-400"
                }
              >
                {node.is_verbose_debug ? "ACTIVE (ON)" : "INACTIVE (OFF)"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Presence State:</span>
              <span
                className={
                  node.is_online !== false
                    ? "text-emerald-400"
                    : "text-rose-400"
                }
              >
                {node.presence_state || (node.is_online ? "online" : "offline")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Last Telemetry Seen:</span>
              <span className="text-slate-300 truncate max-w-[130px]">
                {node.last_seen ? node.last_seen.split("T")[1]?.slice(0, 8) : "N/A"}
              </span>
            </div>
          </div>
        </div>

        {/* Domain 2: Hardware Silicon & Factory Calibration (0xf000) */}
        <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 space-y-2">
          <div className="flex items-center gap-1.5 font-semibold text-sky-400 border-b border-slate-800/80 pb-1.5">
            <Cpu className="h-3.5 w-3.5" />
            <span>Factory Calibration & Silicon</span>
          </div>
          <div className="space-y-1 text-[11px]">
            <div className="flex justify-between">
              <span className="text-slate-400">Identity Source:</span>
              <span className="text-slate-200 truncate max-w-[150px]" title={telem.identity_source}>
                {telem.identity_source || "Factory NVS"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Hardware SKU:</span>
              <span className="text-slate-200">{telem.hw_sku || "OH-ESP32-R10"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Mfg Batch / CRC:</span>
              <span className="text-slate-200">
                {telem.mfg_batch || "2026-W46"} ({telem.identity_crc || "0x6732"})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Vref Cal / Divider:</span>
              <span className="text-slate-200">
                {telem.cal_vref ?? 1100} mV / {telem.adc_divider ?? "2.000"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Hardware Rev:</span>
              <span className="text-slate-200">{node.board_rev || "1.0"}</span>
            </div>
          </div>
        </div>

        {/* Domain 3: Power Rails & Dip Analysis */}
        <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 space-y-2">
          <div className="flex items-center gap-1.5 font-semibold text-emerald-400 border-b border-slate-800/80 pb-1.5">
            <Zap className="h-3.5 w-3.5" />
            <span>Power Rails & Transient Dips</span>
          </div>
          <div className="space-y-1 text-[11px]">
            <div className="flex justify-between">
              <span className="text-slate-400">Supply Rail:</span>
              <span className="font-bold text-slate-100">
                {telem.supply_voltage !== undefined ? `${telem.supply_voltage} V` : "N/A"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Cold Boot Voltage:</span>
              <span className="text-slate-200">
                {telem.cold_voltage !== undefined ? `${telem.cold_voltage} V` : `${telem.v_cold_mv ?? "N/A"} mV`}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Max RF Load Dip:</span>
              <span className={Number(telem.voltage_dip_mv || 0) > 300 ? "text-amber-400 font-bold" : "text-slate-200"}>
                {telem.voltage_dip_mv !== undefined ? `${telem.voltage_dip_mv} mV` : "N/A"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Power Fault Flag:</span>
              <span className={telem.power_fault ? "text-rose-400 font-bold" : "text-emerald-400"}>
                {telem.power_fault ? "FAULT DETECTED" : "NOMINAL"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Brownouts Counter:</span>
              <span className={Number(telem.brownouts || 0) > 0 ? "text-rose-400" : "text-slate-300"}>
                {telem.brownouts ?? 0}
              </span>
            </div>
          </div>
        </div>

        {/* Domain 4: ESP32 Memory & Watchdog */}
        <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 space-y-2">
          <div className="flex items-center gap-1.5 font-semibold text-purple-400 border-b border-slate-800/80 pb-1.5">
            <Layers className="h-3.5 w-3.5" />
            <span>ESP32 Heap & Watchdog</span>
          </div>
          <div className="space-y-1 text-[11px]">
            <div className="flex justify-between">
              <span className="text-slate-400">Free / Min Heap:</span>
              <span className="text-slate-200 font-semibold">
                {telem.free_heap_kb ?? "N/A"} KB / {telem.min_heap_kb ?? "N/A"} KB
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Internal Die Temp:</span>
              <span className="text-slate-200">
                {telem.internal_temp_c !== undefined ? `${telem.internal_temp_c} °C` : "N/A"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Active Partition:</span>
              <span className="text-amber-300 font-semibold">{node.active_slot || telem.active_slot || "ota_0"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Boot Count:</span>
              <span className="text-slate-200">{telem.boot_count ?? 1}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Reset Reason:</span>
              <span className="text-slate-300 truncate max-w-[140px]">{telem.reset_reason || "Power On"}</span>
            </div>
          </div>
        </div>

        {/* Domain 5: Physical HVAC Protocol Bus */}
        <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 space-y-2">
          <div className="flex items-center gap-1.5 font-semibold text-rose-400 border-b border-slate-800/80 pb-1.5">
            <Radio className="h-3.5 w-3.5" />
            <span>HVAC Protocol & Bus Health</span>
          </div>
          <div className="space-y-1 text-[11px]">
            <div className="flex justify-between">
              <span className="text-slate-400">Cable Disconnected:</span>
              <span className={telem.cable_disconnected ? "text-rose-400 font-bold" : "text-emerald-400"}>
                {telem.cable_disconnected ? "DISCONNECTED" : "CONNECTED"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Polarity Reversed:</span>
              <span className={telem.polarity_reversed ? "text-rose-400 font-bold" : "text-emerald-400"}>
                {telem.polarity_reversed ? "INVERTED" : "NORMAL"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Framing / Parity Errs:</span>
              <span className={Number(telem.framing_errors || 0) + Number(telem.parity_errors || 0) > 0 ? "text-amber-400 font-bold" : "text-slate-300"}>
                {telem.framing_errors ?? 0} / {telem.parity_errors ?? 0}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Profile Mismatch:</span>
              <span className={telem.profile_mismatch ? "text-rose-400 font-bold" : "text-slate-300"}>
                {telem.profile_mismatch ? "MISMATCH" : "OK"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Driver Lib:</span>
              <span className="text-slate-300 truncate max-w-[130px]" title={telem.driver_lib}>
                {telem.driver_lib || "MitsubishiCN105"}
              </span>
            </div>
          </div>
        </div>

        {/* Domain 6: Network & Home Assistant Core */}
        <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 space-y-2">
          <div className="flex items-center gap-1.5 font-semibold text-teal-400 border-b border-slate-800/80 pb-1.5">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Network & HA Bindings</span>
          </div>
          <div className="space-y-1 text-[11px]">
            <div className="flex justify-between">
              <span className="text-slate-400">Host IP / Port:</span>
              <span className="text-slate-200 font-semibold">{node.host}:6053</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">OTA Stream Port:</span>
              <span className="text-slate-200">{node.ota_port || 3232}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Wi-Fi RSSI:</span>
              <span className="text-slate-200">{telem.wifi_rssi ? `${telem.wifi_rssi} dBm` : "N/A"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Config Entry ID:</span>
              <span className="text-slate-400 truncate max-w-[120px]" title={node.entry_id}>
                {node.entry_id}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Node ID:</span>
              <span className="text-slate-400 truncate max-w-[120px]" title={node.node_id}>
                {node.node_id}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
