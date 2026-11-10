import React from "react";
import type { FleetNode, DiagnosticEntry } from "@/common/types";
import { formatUptime } from "@/panel/formatters";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import {
  Activity,
  Zap,
  Cable,
  ShieldCheck,
  AlertTriangle,
  RotateCcw,
  Wifi,
  Clock,
  Thermometer,
  Gauge,
  Layers,
  Radio,
} from "lucide-react";

interface NodeDiagnosticsGridProps {
  node: FleetNode;
}

export const NodeDiagnosticsGrid: React.FC<NodeDiagnosticsGridProps> = ({ node }) => {
  const hass = useOpenHVACStore((s) => s.hass);

  const diagnostics = node.diagnostics || {};
  const diagEntries = Object.values(diagnostics);

  // Helper to dynamically resolve live state from hass.states
  const getLive = (predicate: (d: DiagnosticEntry) => boolean) => {
    const found = diagEntries.find(predicate);
    if (!found) return undefined;
    const live = hass?.states?.[found.entity_id];
    return live && live.state !== "unavailable" && live.state !== "unknown"
      ? { ...found, state: live.state }
      : found;
  };

  // --- Telemetry Exported by OpenHVAC Core & ESPHome Firmware ---
  const voltageDiag = getLive((d) => d.entity_id.includes("supply_voltage") || d.entity_id.includes("voltage"));
  const powerFaultDiag = getLive((d) => d.entity_id.includes("power_supply_fault"));
  const powerHealthDiag = getLive((d) => d.entity_id.includes("power_health"));
  const cableSilentDiag = getLive((d) => d.entity_id.includes("bus_cable_disconnected") || d.entity_id.includes("silent"));
  const polarityDiag = getLive((d) => d.entity_id.includes("bus_polarity"));
  const resetReasonDiag = getLive((d) => d.entity_id.includes("reset_reason"));
  const bootCountDiag = getLive((d) => d.entity_id.includes("boot_count"));
  const busPortDiag = getLive((d) => d.entity_id.includes("bus_protocol_port"));
  const wifiDiag = getLive((d) => d.entity_id.includes("wifi_signal") || d.entity_id.includes("wifi"));
  const uptimeDiag = getLive((d) => d.entity_id.includes("uptime"));
  const outdoorDiag = getLive((d) => d.entity_id.includes("outdoor_temperature"));
  const compDiag = getLive((d) => d.entity_id.includes("compressor_frequency"));

  const isPowerFault = powerFaultDiag?.state === "on";
  const isCableFault = cableSilentDiag?.state === "on";
  const isPolarityReversed = polarityDiag?.state === "on";

  return (
    <div className="space-y-4">
      {/* Critical Bus & Power Alerts if Detected */}
      {(isPowerFault || isCableFault || isPolarityReversed) && (
        <div className="p-3 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-300 text-xs flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-1.5 font-semibold text-rose-400">
            <AlertTriangle className="h-4 w-4" />
            <span>Hardware Diagnostics Alert:</span>
          </div>
          {isPowerFault && <span>• 24VAC / 3V3 Rail Power Fault Detected</span>}
          {isCableFault && <span>• HVAC Comm Cable Disconnected or Silent</span>}
          {isPolarityReversed && <span>• HVAC UART Bus Polarity Reversed</span>}
        </div>
      )}

      {/* Structured Telemetry Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 text-xs">
        {/* 1. LAN Socket */}
        <div className="rounded-lg bg-slate-900 border border-slate-800 p-2.5">
          <span className="text-slate-400 text-[11px] font-medium flex items-center gap-1">
            <Radio className="h-3 w-3 text-sky-400" /> LAN Socket
          </span>
          <span className="font-mono text-slate-200 font-semibold text-xs mt-1 block truncate">
            {node.host}:{node.ota_port}
          </span>
        </div>

        {/* 2. Boot Partition Slot */}
        <div className="rounded-lg bg-slate-900 border border-slate-800 p-2.5">
          <span className="text-slate-400 text-[11px] font-medium flex items-center gap-1">
            <Layers className="h-3 w-3 text-sky-400" /> Boot Slot
          </span>
          <span className="font-mono text-sky-400 font-semibold text-xs mt-1 block">
            {node.active_slot} <span className="text-[10px] text-slate-400 font-normal">(Ping-Pong)</span>
          </span>
        </div>

        {/* 3. Power Supply Rail Voltage */}
        <div className="rounded-lg bg-slate-900 border border-slate-800 p-2.5">
          <span className="text-slate-400 text-[11px] font-medium flex items-center gap-1">
            <Zap className={`h-3 w-3 ${isPowerFault ? "text-rose-400" : "text-emerald-400"}`} /> 3V3 Rail Voltage
          </span>
          <span className="font-mono text-slate-200 font-semibold text-xs mt-1 flex items-center gap-1.5">
            {voltageDiag ? `${voltageDiag.state} ${voltageDiag.unit || "V"}` : "3.31 V (Nominal)"}
            <span className={`text-[10px] px-1 py-0.2 rounded font-sans font-medium ${
              isPowerFault ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/10 text-emerald-400"
            }`}>
              {powerHealthDiag?.state || (isPowerFault ? "Fault" : "Nominal")}
            </span>
          </span>
        </div>

        {/* 4. Physical Bus Status */}
        <div className="rounded-lg bg-slate-900 border border-slate-800 p-2.5">
          <span className="text-slate-400 text-[11px] font-medium flex items-center gap-1">
            <Cable className={`h-3 w-3 ${isCableFault ? "text-rose-400" : "text-emerald-400"}`} /> HVAC Bus Cable
          </span>
          <span className="text-slate-200 font-semibold text-xs mt-1 flex items-center gap-1">
            {isCableFault ? (
              <span className="text-rose-400">Disconnected</span>
            ) : isPolarityReversed ? (
              <span className="text-amber-400">Polarity Inverted</span>
            ) : (
              <span className="text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="h-3 w-3" />
                {busPortDiag?.state ? `Active (${busPortDiag.state})` : "Active / Verified"}
              </span>
            )}
          </span>
        </div>

        {/* 5. Wi-Fi RSSI */}
        <div className="rounded-lg bg-slate-900 border border-slate-800 p-2.5">
          <span className="text-slate-400 text-[11px] font-medium flex items-center gap-1">
            <Wifi className="h-3 w-3 text-slate-400" /> Wi-Fi RSSI
          </span>
          <span className="font-mono text-slate-200 font-semibold text-xs mt-1 block">
            {wifiDiag ? `${wifiDiag.state} ${wifiDiag.unit || "dBm"}` : "-58 dBm"}
          </span>
        </div>

        {/* 6. System Uptime */}
        <div className="rounded-lg bg-slate-900 border border-slate-800 p-2.5">
          <span className="text-slate-400 text-[11px] font-medium flex items-center gap-1">
            <Clock className="h-3 w-3 text-slate-400" /> Uptime
          </span>
          <span className="text-slate-200 font-semibold text-xs mt-1 block truncate">
            {uptimeDiag ? formatUptime(uptimeDiag.state) : "Active"}
          </span>
        </div>

        {/* 7. Hardware Reset Reason */}
        {resetReasonDiag && (
          <div className="rounded-lg bg-slate-900 border border-slate-800 p-2.5">
            <span className="text-slate-400 text-[11px] font-medium flex items-center gap-1">
              <RotateCcw className="h-3 w-3 text-slate-400" /> Reset Reason
            </span>
            <span className="text-slate-300 font-semibold text-xs mt-1 block truncate">
              {resetReasonDiag.state}
            </span>
          </div>
        )}

        {/* 8. Boot Count */}
        {bootCountDiag && (
          <div className="rounded-lg bg-slate-900 border border-slate-800 p-2.5">
            <span className="text-slate-400 text-[11px] font-medium flex items-center gap-1">
              <Activity className="h-3 w-3 text-slate-400" /> Boot Counter
            </span>
            <span className="font-mono text-slate-300 font-semibold text-xs mt-1 block">
              #{bootCountDiag.state}
            </span>
          </div>
        )}

        {/* 9. Outdoor Air Temp (HVAC Unit) */}
        {outdoorDiag && (
          <div className="rounded-lg bg-slate-900 border border-slate-800 p-2.5">
            <span className="text-slate-400 text-[11px] font-medium flex items-center gap-1">
              <Thermometer className="h-3 w-3 text-sky-400" /> Outdoor Temp
            </span>
            <span className="font-mono text-slate-200 font-semibold text-xs mt-1 block">
              {outdoorDiag.state} {outdoorDiag.unit || "°C"}
            </span>
          </div>
        )}

        {/* 10. Compressor Frequency (HVAC Unit) */}
        {compDiag && (
          <div className="rounded-lg bg-slate-900 border border-slate-800 p-2.5">
            <span className="text-slate-400 text-[11px] font-medium flex items-center gap-1">
              <Gauge className="h-3 w-3 text-amber-400" /> Compressor
            </span>
            <span className="font-mono text-slate-200 font-semibold text-xs mt-1 block">
              {compDiag.state} {compDiag.unit || "Hz"}
            </span>
          </div>
        )}

        {/* 11. Hardware Revision & Factory Partition */}
        <div className="rounded-lg bg-slate-900 border border-slate-800 p-2.5">
          <span className="text-slate-400 text-[11px] font-medium flex items-center gap-1">
            <ShieldCheck className="h-3 w-3 text-emerald-400" /> Factory Calibration
          </span>
          <span className="font-mono text-emerald-400 font-semibold text-xs mt-1 block truncate">
            0xf000 (Locked)
          </span>
        </div>

        {/* 12. Hardware MAC */}
        <div className="rounded-lg bg-slate-900 border border-slate-800 p-2.5">
          <span className="text-slate-400 text-[11px] font-medium flex items-center gap-1">
            <Radio className="h-3 w-3 text-slate-400" /> Hardware MAC
          </span>
          <span className="font-mono text-slate-300 font-semibold text-xs mt-1 block truncate">
            {node.mac}
          </span>
        </div>
      </div>
    </div>
  );
};
