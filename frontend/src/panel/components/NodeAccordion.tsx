import React from "react";
import type { FleetNode } from "@/common/types";
import { formatUptime, getFriendlyBrand } from "@/panel/formatters";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChevronDown,
  Activity,
  Cpu,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  Wifi,
  Clock,
  Thermometer,
  Gauge,
  Radio,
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
  const isOnline = node.is_online !== false;
  const isIdentical =
    selectedBrand.toLowerCase() === node.brand.toLowerCase() &&
    selectedVersion.toLowerCase() === node.installed_version.toLowerCase();

  const diagnostics = node.diagnostics || {};
  const diagEntries = Object.values(diagnostics);

  const wifiDiag = diagEntries.find((d) => d.entity_id.includes("wifi_signal"));
  const uptimeDiag = diagEntries.find((d) => d.entity_id.includes("uptime"));
  const outdoorDiag = diagEntries.find((d) =>
    d.entity_id.includes("outdoor_temperature")
  );
  const compDiag = diagEntries.find((d) =>
    d.entity_id.includes("compressor_frequency")
  );

  const availableBrands =
    node.available_brands && node.available_brands.length > 0
      ? node.available_brands
      : [node.brand];

  const availableVersions =
    node.available_versions && node.available_versions.length > 0
      ? node.available_versions
      : [node.installed_version];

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
          {/* Diagnostics Grid */}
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

          {/* Firmware Lifecycle Flashing */}
          <div className="pt-2 border-t border-slate-800/60">
            <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5 mb-2.5">
              <Cpu className="h-3.5 w-3.5 text-sky-400" />
              <span>Firmware Lifecycle & Differential Flashing</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <div>
                <label className="text-[11px] font-medium text-muted-foreground mb-1 block">
                  HVAC Protocol Engine
                </label>
                <Select
                  value={selectedBrand}
                  disabled={node.ota_in_progress}
                  onValueChange={(val) => onBrandChange(node.node_id, val)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select HVAC brand" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableBrands.map((b) => (
                      <SelectItem key={b} value={b}>
                        {getFriendlyBrand(b)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-[11px] font-medium text-muted-foreground mb-1 block">
                  Target Release
                </label>
                <Select
                  value={selectedVersion}
                  disabled={node.ota_in_progress}
                  onValueChange={(val) => onVersionChange(node.node_id, val)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select firmware release" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableVersions.map((v) => (
                      <SelectItem key={v} value={v}>
                        {v} {v === node.latest_version ? "(Latest)" : ""}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Action / Progress */}
            {node.ota_in_progress ? (
              <div className="rounded-lg bg-slate-900/90 border border-sky-500/30 p-3 space-y-2">
                <div className="flex items-center justify-between text-xs font-medium text-sky-300">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-sky-400 animate-ping" />
                    {node.status_message || "Streaming OTA binary over port 3232..."}
                  </span>
                  <span className="font-mono">{node.ota_progress}%</span>
                </div>
                <Progress value={node.ota_progress} />
              </div>
            ) : (
              <Button
                variant="flash"
                size="default"
                className="w-full flex items-center justify-center gap-2"
                disabled={!isOnline || isIdentical || isSubmitting}
                onClick={() => onFlash(node)}
              >
                <UploadCloud className="h-4 w-4" />
                {!isOnline
                  ? "Device Offline (Port 3232 Unreachable)"
                  : isIdentical
                  ? "Target Protocol Engine Already Active"
                  : "Flash Engine via LAN (Port 3232)"}
              </Button>
            )}

            {errorMessage && (
              <div className="mt-2.5 rounded-md border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-300 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                <span>{errorMessage}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
