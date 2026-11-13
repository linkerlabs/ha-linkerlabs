import React from "react";
import type { FleetNode } from "../types";
import { useNodeTelemetry } from "../hooks/useNodeTelemetry";
import { useNodeUpdateStatus } from "../hooks/useNodeUpdateStatus";
import { getFriendlyBrand } from "@/core/utils/formatters";
import {
  Activity,
  Zap,
  Cable,
  ShieldCheck,
  AlertTriangle,
  Wifi,
  Layers,
  Cpu,
  GitBranch,
} from "lucide-react";

interface NodeDiagnosticsGridProps {
  node: FleetNode;
}

export const NodeDiagnosticsGrid: React.FC<NodeDiagnosticsGridProps> = ({
  node,
}) => {
  const telemetry = useNodeTelemetry(node);
  const { voltage, bus, silicon, network, hasAlert, alertMessages } = telemetry;

  const { hasUpdate, targetVersion } = useNodeUpdateStatus(node);
  const displayVersion = node.installed_version
    ? (node.installed_version.startsWith("v") ? node.installed_version : `v${node.installed_version}`)
    : "v1.0.0";

  const friendlyBrand = getFriendlyBrand(node.brand);

  // Sourced strictly from live telemetry snapshot (openhvac_core driver_lib) - zero hardcoded fallback guesses
  const hvacDriver =
    node.advanced_telemetry?.driver_lib ||
    (node.is_online !== false ? "Awaiting Telemetry..." : "Offline");

  const commitTag = React.useMemo(() => {
    if (
      node.advanced_telemetry?.commit &&
      node.advanced_telemetry.commit !== "unknown"
    ) {
      return String(node.advanced_telemetry.commit).slice(0, 7);
    }
    if (
      node.advanced_telemetry?.git_commit &&
      node.advanced_telemetry.git_commit !== "unknown"
    ) {
      return String(node.advanced_telemetry.git_commit).slice(0, 7);
    }
    if (node.latest_release_info?.tag) {
      return node.latest_release_info.tag;
    }
    if (node.mac_suffix) {
      return `#${node.mac_suffix}`;
    }
    return "—";
  }, [node]);

  return (
    <div className="space-y-4">
      {/* Critical Bus & Power Alerts if Detected */}
      {hasAlert && (
        <div className="p-3.5 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-300 text-sm flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2 font-semibold text-rose-400">
            <AlertTriangle className="h-4 w-4" />
            <span>Hardware Diagnostics Alert:</span>
          </div>
          {alertMessages.map((msg, i) => (
            <span key={i}>• {msg}</span>
          ))}
        </div>
      )}

      {/* SECTION 1: Hardware & Firmware Identity */}
      <div>
        <div className="text-xs font-bold text-ha-muted uppercase tracking-wider flex items-center gap-1.5 mb-2.5">
          <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
          <span>Hardware & Firmware Identity</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
          {/* Tile 1: HVAC Firmware Engine */}
          <div className="rounded-lg bg-ha-card border border-ha-border p-3">
            <span className="text-ha-muted text-xs font-medium flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5 text-sky-400" /> HVAC Firmware Engine
              </span>
              <span className="font-mono text-[11px] uppercase font-semibold px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/25">
                {node.brand}
              </span>
            </span>
            <div className="mt-1">
              <span className="font-mono text-ha-text font-bold text-sm block truncate">
                {friendlyBrand}
              </span>
              <span className="text-[11px] text-ha-muted block truncate mt-0.5 font-mono">
                Driver:{" "}
                <span
                  className={
                    node.advanced_telemetry?.driver_lib
                      ? "text-sky-300 font-medium"
                      : "text-ha-muted"
                  }
                >
                  {hvacDriver}
                </span>
              </span>
            </div>
          </div>

          {/* Tile 2: OpenHVAC Firmware Version */}
          <div className="rounded-lg bg-ha-card border border-ha-border p-3">
            <span className="text-ha-muted text-xs font-medium flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <GitBranch className="h-3.5 w-3.5 text-purple-400" /> OpenHVAC Firmware
              </span>
              <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20 font-medium">
                {node.latest_release_info?.is_prerelease ? "Pre-release" : "Release"}
              </span>
            </span>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="font-mono text-ha-text font-bold text-sm">
                {displayVersion}
              </span>
              {hasUpdate && (
                <span className="text-[11px] font-sans font-medium text-amber-400">
                  (Update: {targetVersion})
                </span>
              )}
            </div>
            <span className="font-mono text-ha-muted text-[11px] block truncate mt-0.5">
              Commit: <span className="text-slate-300">{commitTag}</span>
            </span>
          </div>

          {/* Tile 3: PCB Revision */}
          <div className="rounded-lg bg-ha-card border border-ha-border p-3">
            <span className="text-ha-muted text-xs font-medium flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-emerald-400" /> PCB Revision
              </span>
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60 font-medium">
                {node.board_rev || "Rev 1.0"}
              </span>
            </span>
            <div className="mt-1">
              <span className="font-mono text-ha-text font-semibold text-sm block truncate">
                {node.model || "OpenHVAC Controller"}
              </span>
              <span className="font-mono text-ha-muted text-[11px] block truncate mt-0.5">
                MAC: <span className="text-slate-300">{node.mac}</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: Pre-Flight System & Safety Readiness */}
      <div>
        <div className="text-xs font-bold text-ha-muted uppercase tracking-wider flex items-center gap-1.5 mb-2.5">
          <Activity className="h-3.5 w-3.5 text-sky-400" />
          <span>Pre-Flight System & Safety Readiness</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
          {/* Tile 1: 3V3 Supply Rail */}
          <div className="rounded-lg bg-ha-card border border-ha-border p-3">
            <span className="text-ha-muted text-xs font-medium flex items-center gap-1.5">
              <Zap
                className={`h-3.5 w-3.5 ${
                  voltage.isFault ? "text-rose-400" : "text-emerald-400"
                }`}
              />{" "}
              3V3 Rail Voltage
            </span>
            <div className="mt-1 flex items-center gap-2">
              <span className="font-mono text-ha-text font-semibold text-sm">
                {voltage.raw}
              </span>
              {node.is_online !== false && voltage.health.label !== "Offline" && (
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded font-sans font-medium ${
                    voltage.isFault
                      ? "bg-rose-500/20 text-rose-300"
                      : "bg-emerald-500/10 text-emerald-400"
                  }`}
                >
                  {voltage.health.label}
                </span>
              )}
            </div>
          </div>

          {/* Tile 2: Wi-Fi RSSI & LAN Socket */}
          <div className="rounded-lg bg-ha-card border border-ha-border p-3">
            <span className="text-ha-muted text-xs font-medium flex items-center gap-1.5">
              <Wifi className={`h-3.5 w-3.5 ${network.wifiSignal.color}`} /> Wi-Fi & LAN
            </span>
            <div className="mt-1 flex items-baseline justify-between gap-1">
              <span className={`font-mono font-semibold text-sm ${network.wifiSignal.color}`}>
                {network.wifiSignal.label}
              </span>
              <span className="font-mono text-[11px] text-ha-muted truncate">
                {network.host}:{network.port}
              </span>
            </div>
          </div>

          {/* Tile 3: Dual Boot Partition (Ping-Pong) */}
          <div className="rounded-lg bg-ha-card border border-ha-border p-3">
            <span className="text-ha-muted text-xs font-medium flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-sky-400" /> Boot Partition
            </span>
            <div className="mt-1 flex items-baseline justify-between gap-1">
              <span className="font-mono text-sky-400 font-semibold text-sm">
                {silicon.activeSlot}
              </span>
              <span className="text-[11px] text-ha-muted font-mono">
                Target: {silicon.activeSlot === "ota_0" ? "ota_1" : "ota_0"}
              </span>
            </div>
          </div>

          {/* Tile 4: HVAC Bus Cable */}
          <div className="rounded-lg bg-ha-card border border-ha-border p-3">
            <span className="text-ha-muted text-xs font-medium flex items-center gap-1.5">
              <Cable
                className={`h-3.5 w-3.5 ${
                  bus.isHealthy ? "text-emerald-400" : "text-ha-muted"
                }`}
              />{" "}
              HVAC Bus Cable
            </span>
            <div className="mt-1 flex items-baseline justify-between gap-1">
              <span className="text-ha-text font-semibold text-sm">
                {bus.cableDisconnected ? (
                  <span className="text-rose-400">Disconnected</span>
                ) : bus.polarityReversed ? (
                  <span className="text-amber-400">Inverted</span>
                ) : bus.isHealthy ? (
                  <span className="text-emerald-400 flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Active
                  </span>
                ) : (
                  <span className="text-ha-muted font-normal">Offline</span>
                )}
              </span>
              <span className="text-[11px] text-ha-muted truncate">
                {network.uptime}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
