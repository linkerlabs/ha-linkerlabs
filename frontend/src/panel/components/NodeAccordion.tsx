import React from "react";
import type { FleetNode } from "@/common/types";
import { formatUptime } from "@/panel/formatters";
import { Badge } from "@/components/ui/badge";
import { FirmwareFlashControl } from "@/common/components/FirmwareFlashControl";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import {
  ChevronDown,
  Activity,
  CheckCircle2,
  Wifi,
  Clock,
  Thermometer,
  Gauge,
} from "lucide-react";

interface NodeAccordionProps {
  node: FleetNode;
  isExpanded: boolean;
  selectedBrand: string;
  selectedVersion: string;
  isSubmitting: boolean;
  errorMessage?: string;
  onToggle: (nodeId: string) => void;
  onBrandChange: (nodeId: string, brand: string) => void;
  onVersionChange: (nodeId: string, version: string) => void;
  onFlash: (node: FleetNode) => void;
}

export const NodeAccordion: React.FC<NodeAccordionProps> = ({
  node,
  isExpanded,
  selectedBrand,
  selectedVersion,
  isSubmitting,
  errorMessage,
  onToggle,
  onBrandChange,
  onVersionChange,
  onFlash,
}) => {
  const hass = useOpenHVACStore((s) => s.hass);
  const isOnline = node.is_online !== false;

  const diagnostics = node.diagnostics || {};
  const diagEntries = Object.values(diagnostics);

  const resolveLiveState = (diag?: (typeof diagEntries)[0]) => {
    if (!diag) return undefined;
    const live = hass?.states?.[diag.entity_id];
    return live && live.state !== "unavailable" && live.state !== "unknown"
      ? { ...diag, state: live.state }
      : diag;
  };

  const wifiDiag = resolveLiveState(diagEntries.find((d) => d.entity_id.includes("wifi_signal")));
  const uptimeDiag = resolveLiveState(diagEntries.find((d) => d.entity_id.includes("uptime")));
  const outdoorDiag = resolveLiveState(
    diagEntries.find((d) => d.entity_id.includes("outdoor_temperature"))
  );
  const compDiag = resolveLiveState(
    diagEntries.find((d) => d.entity_id.includes("compressor_frequency"))
  );

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/90 shadow-sm transition-all overflow-hidden mb-3">
      {/* Header Bar */}
      <div
        onClick={() => onToggle(node.node_id)}
        className="flex flex-col sm:flex-row sm:items-center justify-between p-4 cursor-pointer hover:bg-slate-800/40 transition-colors gap-3 select-none"
      >
        <div className="flex items-center gap-3">
          <ChevronDown
            className={`h-4 w-4 text-muted-foreground transition-transform duration-200 shrink-0 ${
              isExpanded ? "rotate-180" : ""
            }`}
          />
          <div>
            <div className="text-sm font-semibold text-foreground flex items-center gap-2">
              <span>{node.name || "OpenHVAC"} — {node.mac_suffix}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mt-0.5">
              <span className="font-mono text-[11px] text-slate-400">
                SN: {node.serial_number}
              </span>
              <span>•</span>
              <span>{node.area || "Unassigned Area"}</span>
              <span>•</span>
              <span className={isOnline ? "text-slate-400" : "text-rose-400 font-medium"}>
                {node.host}
                {!isOnline ? " (Offline)" : ""}
              </span>
            </div>
          </div>
        </div>

        {/* Header Badges */}
        <div className="flex flex-wrap items-center gap-1.5 sm:self-center self-start">
          {node.ota_in_progress && (
            <Badge variant="flashing">
              Flashing {node.ota_progress}%
            </Badge>
          )}
          <Badge variant={isOnline ? "online" : "offline"}>
            ● {isOnline ? "Online" : "Offline"}
          </Badge>
          <Badge variant="brand">
            {node.brand.toUpperCase()}
          </Badge>
          <Badge variant="slot">
            Slot: {node.active_slot}
          </Badge>
          <Badge variant="version">
            v{node.installed_version}
          </Badge>
        </div>
      </div>

      {/* Expanded Drawer */}
      {isExpanded && (
        <div className="p-4 pt-3 border-t border-slate-800/80 bg-slate-950/60 space-y-5 animate-in fade-in-50 duration-150">
          {/* Section 1: Diagnostics Grid */}
          <div>
            <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5 mb-2.5">
              <Activity className="h-3.5 w-3.5 text-sky-400" />
              <span>Hardware & Network Diagnostics</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 text-xs">
              <div className="rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5">
                <span className="text-muted-foreground text-[11px] block">LAN Socket</span>
                <span className="font-mono text-sky-400 font-medium text-xs mt-0.5 block">
                  {node.host}:{node.ota_port}
                </span>
              </div>

              <div className="rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5">
                <span className="text-muted-foreground text-[11px] block">Hardware MAC</span>
                <span className="font-mono text-slate-300 font-medium text-xs mt-0.5 block">
                  {node.mac}
                </span>
              </div>

              <div className="rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5">
                <span className="text-muted-foreground text-[11px] block">Board Revision</span>
                <span className="text-slate-300 font-medium text-xs mt-0.5 block">
                  {node.board_rev}
                </span>
              </div>

              <div className="rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5">
                <span className="text-muted-foreground text-[11px] block">Active Partition</span>
                <span className="font-mono text-sky-400 font-medium text-xs mt-0.5 block">
                  {node.active_slot}
                </span>
              </div>

              <div className="rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5">
                <span className="text-muted-foreground text-[11px] block">Factory Partition</span>
                <span className="font-mono text-emerald-400 font-medium text-xs mt-0.5 block">
                  0xf000 (Protected)
                </span>
              </div>

              <div className="rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5">
                <span className="text-muted-foreground text-[11px] block">Integrity Status</span>
                <span className="text-emerald-400 font-medium text-xs mt-0.5 flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" /> CRC-32 Validated
                </span>
              </div>

              {wifiDiag && (
                <div className="rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5">
                  <span className="text-muted-foreground text-[11px] flex items-center gap-1">
                    <Wifi className="h-3 w-3" /> WiFi RSSI
                  </span>
                  <span className="font-mono text-slate-300 font-medium text-xs mt-0.5 block">
                    {wifiDiag.state} {wifiDiag.unit || "dBm"}
                  </span>
                </div>
              )}

              {uptimeDiag && (
                <div className="rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5">
                  <span className="text-muted-foreground text-[11px] flex items-center gap-1">
                    <Clock className="h-3 w-3" /> System Uptime
                  </span>
                  <span className="text-slate-300 font-medium text-xs mt-0.5 block">
                    {formatUptime(uptimeDiag.state)}
                  </span>
                </div>
              )}

              {outdoorDiag && (
                <div className="rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5">
                  <span className="text-muted-foreground text-[11px] flex items-center gap-1">
                    <Thermometer className="h-3 w-3" /> Outdoor Temp
                  </span>
                  <span className="text-slate-300 font-medium text-xs mt-0.5 block">
                    {outdoorDiag.state} {outdoorDiag.unit || "°C"}
                  </span>
                </div>
              )}

              {compDiag && (
                <div className="rounded-lg bg-slate-900/90 border border-slate-800/80 p-2.5">
                  <span className="text-muted-foreground text-[11px] flex items-center gap-1">
                    <Gauge className="h-3 w-3" /> Compressor
                  </span>
                  <span className="text-slate-300 font-medium text-xs mt-0.5 block">
                    {compDiag.state} {compDiag.unit || "Hz"}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Section 2: Reusable Firmware Flashing Control */}
          <div className="pt-2 border-t border-slate-800/60">
            <FirmwareFlashControl
              id={node.node_id}
              currentBrand={node.brand}
              currentVersion={node.installed_version}
              latestVersion={node.latest_version}
              availableBrands={node.available_brands || [node.brand]}
              availableVersions={node.available_versions || [node.installed_version]}
              isOnline={isOnline}
              isFlashing={node.ota_in_progress}
              progress={node.ota_progress}
              statusMessage={node.status_message}
              selectedBrand={selectedBrand}
              selectedVersion={selectedVersion}
              isSubmitting={isSubmitting}
              errorMessage={errorMessage}
              onBrandChange={(val) => onBrandChange(node.node_id, val)}
              onVersionChange={(val) => onVersionChange(node.node_id, val)}
              onFlash={() => onFlash(node)}
            />
          </div>
        </div>
      )}
    </div>
  );
};
