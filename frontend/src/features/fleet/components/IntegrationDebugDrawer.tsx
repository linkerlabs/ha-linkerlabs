import React, { useState } from "react";
import type { FleetNode } from "../types";
import {
  Activity,
  Cpu,
  Zap,
  Radio,
  Layers,
  ShieldCheck,
  Copy,
  Check,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { InspectorRow } from "@/components/layout";
import { cn, formatTelemetryTimestamp } from "@/core/utils";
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
  const telem = node.advanced_telemetry || {};

  const diagEntries = Object.values(node.diagnostics || {});
  const tempDiag = diagEntries.find(
    (d) =>
      d.entity_id.includes("internal_temp") ||
      d.entity_id.includes("die_temp") ||
      d.name?.toLowerCase().includes("internal temp") ||
      (d.device_class === "temperature" && d.name?.toLowerCase().includes("internal"))
  );
  const liveTempState = tempDiag?.state;
  const isTempFallback =
    telem.internal_temp_c === undefined &&
    liveTempState !== undefined &&
    liveTempState !== "nan";
  const internalTempDisplay =
    telem.internal_temp_c !== undefined
      ? `${Number(telem.internal_temp_c).toFixed(1)} °C`
      : liveTempState && liveTempState !== "nan" && !isNaN(parseFloat(liveTempState))
      ? `${parseFloat(liveTempState).toFixed(1)} °C`
      : "N/A";

  const wifiDiag = diagEntries.find(
    (d) => d.entity_id.includes("wifi_signal") || d.entity_id.includes("wifi")
  );
  const liveWifiState = wifiDiag?.state;
  const isWifiFallback =
    telem.wifi_rssi === undefined &&
    telem.initial_rssi === undefined &&
    liveWifiState !== undefined &&
    liveWifiState !== "nan";
  const wifiRssiDisplay =
    telem.wifi_rssi !== undefined
      ? `${telem.wifi_rssi} dBm`
      : telem.initial_rssi !== undefined
      ? `${telem.initial_rssi} dBm`
      : liveWifiState && liveWifiState !== "nan" && !isNaN(parseInt(liveWifiState, 10))
      ? `${liveWifiState} dBm`
      : "N/A";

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
      advanced_telemetry: {
        ...telem,
        ...(telem.internal_temp_c === undefined && liveTempState && !isNaN(parseFloat(liveTempState))
          ? { internal_temp_c: parseFloat(liveTempState) }
          : {}),
      },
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

  const hass = useOpenHVACStore((s) => s.hass);
  const formattedLastSeen = formatTelemetryTimestamp(node.last_seen, hass, {
    withDatePrefix: false,
    fallback: node.last_seen_time || node.last_seen_formatted,
  });

  return (
    <div className="rounded-2xl bg-ha-card/90 backdrop-blur-md border border-white/[0.06] text-ha-text text-xs p-4 sm:p-5 space-y-4 shadow-xl animate-in fade-in-50 duration-150 select-text">
      {/* Drawer Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/[0.05]">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-xs shrink-0">
            <Activity className="h-4 w-4" />
          </div>
          <div>
            <div className="font-semibold text-sm text-ha-text tracking-tight">
              Hardware & Fleet Telemetry Inspector
            </div>
            <div className="text-[11px] text-ha-muted">
              Live hardware calibration, timing cadences & protocol state engine
            </div>
          </div>
        </div>

        {/* Live Status Badges & Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Telemetry State Pill */}
          <span
            className={cn(
              "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border font-mono",
              node.telemetry_state === "real"
                ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 animate-pulse"
                : node.telemetry_state === "eco"
                ? "bg-sky-500/15 text-sky-400 border-sky-500/30"
                : "bg-ha-card-subtle text-ha-muted border-white/[0.06]"
            )}
          >
            STATE: {node.telemetry_state?.toUpperCase() || "OFF"}
          </span>

          {/* Copy JSON Diagnostic Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyJson}
            className="h-7 px-2.5 text-xs bg-ha-card-subtle/80 border border-white/[0.08] text-ha-text hover:bg-white/[0.06] rounded-lg gap-1.5 transition"
            title="Copy full telemetry JSON payload for bug reporting and support"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-ha-muted" />
            )}
            <span>{copied ? "Copied" : "Copy Payload"}</span>
          </Button>

          {/* Close Drawer Button */}
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-ha-muted hover:text-ha-text hover:bg-white/[0.06] transition"
            title="Close Inspector"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Structured Diagnostic Grid: 6 Domains */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {/* Domain 1: Cadence & Poller Engine */}
        <div className="p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight">
            <span className="p-1 rounded-md bg-amber-500/10 text-amber-400 shrink-0">
              <Activity className="h-3.5 w-3.5" />
            </span>
            <span>Cadence & Poller Engine</span>
          </div>
          <div className="space-y-0.5">
            <InspectorRow
              label="Telemetry State"
              value={node.telemetry_state || "off"}
              status={
                node.telemetry_state === "real"
                  ? "success"
                  : node.telemetry_state === "eco"
                  ? "info"
                  : "muted"
              }
            />
            <InspectorRow
              label="Effective Interval"
              value={getCadenceLabel(node)}
              status="info"
            />
            <InspectorRow
              label="Verbose Debug Switch"
              value={node.is_verbose_debug ? "ACTIVE (ON)" : "INACTIVE (OFF)"}
              status={node.is_verbose_debug ? "warning" : "muted"}
            />
            <InspectorRow
              label="Presence State"
              value={node.presence_state || (node.is_online ? "online" : "offline")}
              status={node.is_online !== false ? "success" : "error"}
            />
            <InspectorRow
              label="Last Telemetry Seen"
              value={formattedLastSeen}
              status="muted"
            />
          </div>
        </div>

        {/* Domain 2: Factory Silicon & Calibration (0xf000) */}
        <div className="p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight">
            <span className="p-1 rounded-md bg-sky-500/10 text-sky-400 shrink-0">
              <Cpu className="h-3.5 w-3.5" />
            </span>
            <span>Factory Calibration & Silicon</span>
          </div>
          <div className="space-y-0.5">
            <InspectorRow
              label="Identity Source"
              value={telem.identity_source || "—"}
              title={telem.identity_source}
            />
            <InspectorRow
              label="Hardware SKU"
              value={telem.hw_sku || "—"}
            />
            <InspectorRow
              label="Mfg Batch / CRC"
              value={telem.mfg_batch || telem.identity_crc ? `${telem.mfg_batch || "—"} (${telem.identity_crc || "—"})` : "—"}
            />
            <InspectorRow
              label="Vref Cal / Divider"
              value={telem.cal_vref != null || telem.adc_divider != null ? `${telem.cal_vref ?? "—"} mV / ${telem.adc_divider ?? "—"}` : "—"}
            />
            <InspectorRow
              label="Hardware Rev"
              value={node.board_rev || "—"}
            />
          </div>
        </div>

        {/* Domain 3: Power Rails & Transient Dips */}
        <div className="p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight">
            <span className="p-1 rounded-md bg-emerald-500/10 text-emerald-400 shrink-0">
              <Zap className="h-3.5 w-3.5" />
            </span>
            <span>Power Rails & Transient Dips</span>
          </div>
          <div className="space-y-0.5">
            <InspectorRow
              label="Supply Rail"
              value={telem.supply_voltage !== undefined ? `${Number(telem.supply_voltage).toFixed(2)} V` : "N/A"}
              status={
                telem.power_fault ? "error" : "normal"
              }
            />
            <InspectorRow
              label="Cold Boot Voltage"
              value={
                telem.cold_voltage !== undefined
                  ? `${Number(telem.cold_voltage).toFixed(2)} V`
                  : telem.v_cold_mv != null
                  ? `${(telem.v_cold_mv / 1000).toFixed(2)} V`
                  : "N/A"
              }
            />
            <InspectorRow
              label="Max RF Load Dip"
              value={telem.voltage_dip_mv !== undefined ? `${telem.voltage_dip_mv} mV` : "N/A"}
              status={Number(telem.voltage_dip_mv || 0) > 300 ? "warning" : "normal"}
            />
            <InspectorRow
              label="Power Fault Flag"
              value={telem.power_fault ? "FAULT DETECTED" : "NOMINAL"}
              status={telem.power_fault ? "error" : "success"}
            />
            <InspectorRow
              label="Brownouts Counter"
              value={telem.brownouts ?? 0}
              status={Number(telem.brownouts || 0) > 0 ? "error" : "normal"}
            />
          </div>
        </div>

        {/* Domain 4: ESP32 Heap & Watchdog */}
        <div className="p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight">
            <span className="p-1 rounded-md bg-purple-500/10 text-purple-400 shrink-0">
              <Layers className="h-3.5 w-3.5" />
            </span>
            <span>ESP32 Heap & Watchdog</span>
          </div>
          <div className="space-y-0.5">
            <InspectorRow
              label="Free / Min Heap"
              value={`${telem.free_heap_kb != null ? Number(telem.free_heap_kb).toFixed(0) : "N/A"} KB / ${telem.min_heap_kb != null ? Number(telem.min_heap_kb).toFixed(0) : "N/A"} KB`}
            />
            <InspectorRow
              label="Internal Die Temp"
              value={internalTempDisplay}
              source={isTempFallback ? "entity" : "telemetry"}
              sourceTooltip={isTempFallback ? "Fallback: Sourced from Home Assistant 60s periodic entity (not live RPC telemetry)" : undefined}
            />
            <InspectorRow
              label="Active Partition"
              value={node.active_slot || telem.active_slot || "—"}
              status="warning"
            />
            <InspectorRow
              label="Boot Count"
              value={telem.boot_count != null ? telem.boot_count : "—"}
            />
            <InspectorRow
              label="Reset Reason"
              value={telem.reset_reason || "—"}
            />
          </div>
        </div>

        {/* Domain 5: Physical HVAC Protocol Bus */}
        <div className="p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight">
            <span className="p-1 rounded-md bg-rose-500/10 text-rose-400 shrink-0">
              <Radio className="h-3.5 w-3.5" />
            </span>
            <span>HVAC Protocol & Bus Health</span>
          </div>
          <div className="space-y-0.5">
            <InspectorRow
              label="Cable Disconnected"
              value={telem.cable_disconnected ? "DISCONNECTED" : "CONNECTED"}
              status={telem.cable_disconnected ? "error" : "success"}
            />
            <InspectorRow
              label="Polarity Reversed"
              value={telem.polarity_reversed ? "INVERTED" : "NORMAL"}
              status={telem.polarity_reversed ? "error" : "success"}
            />
            <InspectorRow
              label="Framing / Parity Errs"
              value={`${telem.framing_errors ?? 0} / ${telem.parity_errors ?? 0}`}
              status={
                Number(telem.framing_errors || 0) + Number(telem.parity_errors || 0) > 0
                  ? "warning"
                  : "normal"
              }
            />
            <InspectorRow
              label="Profile Mismatch"
              value={telem.profile_mismatch ? "MISMATCH" : "OK"}
              status={telem.profile_mismatch ? "error" : "normal"}
            />
            <InspectorRow
              label="HVAC Lib Version"
              value={telem.hvac_lib_version || telem.driver_lib || "—"}
              title={telem.hvac_lib_version || telem.driver_lib}
            />
          </div>
        </div>

        {/* Domain 6: Network & Home Assistant Bindings */}
        <div className="p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight">
            <span className="p-1 rounded-md bg-teal-500/10 text-teal-400 shrink-0">
              <ShieldCheck className="h-3.5 w-3.5" />
            </span>
            <span>Network & HA Bindings</span>
          </div>
          <div className="space-y-0.5">
            <InspectorRow
              label="Host IP / Port"
              value={`${node.host}:6053`}
            />
            <InspectorRow
              label="OTA Stream Port"
              value={node.ota_port || 3232}
            />
            <InspectorRow
              label="Wi-Fi RSSI"
              value={wifiRssiDisplay}
              source={isWifiFallback ? "entity" : "telemetry"}
              sourceTooltip={isWifiFallback ? "Fallback: Sourced from Home Assistant 60s periodic entity (not live RPC telemetry)" : undefined}
            />
            <InspectorRow
              label="Config Entry ID"
              value={node.entry_id}
              title={node.entry_id}
              status="muted"
            />
            <InspectorRow
              label="Node ID"
              value={node.node_id}
              title={node.node_id}
              status="muted"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
