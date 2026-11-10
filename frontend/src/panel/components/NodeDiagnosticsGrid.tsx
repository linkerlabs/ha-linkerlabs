import React from "react";
import type { FleetNode } from "@/common/types";
import { useNodeTelemetry } from "@/common/hooks/useNodeTelemetry";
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

export const NodeDiagnosticsGrid: React.FC<NodeDiagnosticsGridProps> = ({
  node,
}) => {
  const telemetry = useNodeTelemetry(node);
  const { voltage, bus, silicon, hvac, network, hasAlert, alertMessages } =
    telemetry;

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

      {/* Structured Industrial Telemetry Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 text-sm">
        {/* 1. LAN Socket */}
        <div className="rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3">
          <span className="text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5">
            <Radio className="h-3.5 w-3.5 text-sky-400" /> LAN Socket
          </span>
          <span className="font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block truncate">
            {network.host}:{network.port}
          </span>
        </div>

        {/* 2. Boot Partition Slot */}
        <div className="rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3">
          <span className="text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-sky-400" /> Boot Slot
          </span>
          <span className="font-mono text-sky-400 font-semibold text-sm mt-1 block">
            {silicon.activeSlot}{" "}
            <span className="text-xs text-[var(--ha-text-secondary,#9ca3af)] font-normal">
              (Ping-Pong)
            </span>
          </span>
        </div>

        {/* 3. Power Supply Rail Voltage */}
        <div className="rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3">
          <span className="text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5">
            <Zap
              className={`h-3.5 w-3.5 ${
                voltage.isFault ? "text-rose-400" : "text-emerald-400"
              }`}
            />{" "}
            3V3 Rail Voltage
          </span>
          <span className="font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 flex items-center gap-2">
            {voltage.raw}
            <span
              className={`text-xs px-1.5 py-0.5 rounded font-sans font-medium ${
                voltage.isFault
                  ? "bg-rose-500/20 text-rose-300"
                  : "bg-emerald-500/10 text-emerald-400"
              }`}
            >
              {voltage.health.label}
            </span>
          </span>
        </div>

        {/* 4. Physical Bus Status */}
        <div className="rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3">
          <span className="text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5">
            <Cable
              className={`h-3.5 w-3.5 ${
                bus.isHealthy ? "text-emerald-400" : "text-rose-400"
              }`}
            />{" "}
            HVAC Bus Cable
          </span>
          <span className="text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 flex items-center gap-1">
            {bus.cableDisconnected ? (
              <span className="text-rose-400">Disconnected</span>
            ) : bus.polarityReversed ? (
              <span className="text-amber-400">Polarity Inverted</span>
            ) : (
              <span className="text-emerald-400 flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5" />
                {bus.port ? `Active (${bus.port})` : "Active"}
              </span>
            )}
          </span>
        </div>

        {/* 5. Wi-Fi RSSI */}
        <div className="rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3">
          <span className="text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5">
            <Wifi className={`h-3.5 w-3.5 ${network.wifiSignal.color}`} /> Wi-Fi RSSI
          </span>
          <span
            className={`font-mono font-semibold text-sm mt-1 block ${network.wifiSignal.color}`}
          >
            {network.wifiSignal.label}
          </span>
        </div>

        {/* 6. System Uptime */}
        <div className="rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3">
          <span className="text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[var(--ha-text-secondary,#9ca3af)]" /> Uptime
          </span>
          <span className="text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block truncate">
            {network.uptime}
          </span>
        </div>

        {/* 7. Hardware Reset Reason */}
        <div className="rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3">
          <span className="text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5">
            <RotateCcw className="h-3.5 w-3.5 text-[var(--ha-text-secondary,#9ca3af)]" /> Reset Reason
          </span>
          <span className="text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block truncate">
            {silicon.resetReason}
          </span>
        </div>

        {/* 8. Boot Count */}
        <div className="rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3">
          <span className="text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5">
            <Activity className="h-3.5 w-3.5 text-[var(--ha-text-secondary,#9ca3af)]" /> Boot Counter
          </span>
          <span className="font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block">
            #{silicon.bootCount}
          </span>
        </div>

        {/* 9. Outdoor Air Temp (HVAC Unit) */}
        {hvac.outdoorTemp && (
          <div className="rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3">
            <span className="text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5">
              <Thermometer className="h-3.5 w-3.5 text-sky-400" /> Outdoor Temp
            </span>
            <span className="font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block">
              {hvac.outdoorTemp}
            </span>
          </div>
        )}

        {/* 10. Compressor Frequency (HVAC Unit) */}
        {hvac.compressorHz && (
          <div className="rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3">
            <span className="text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5">
              <Gauge className="h-3.5 w-3.5 text-amber-400" /> Compressor
            </span>
            <span className="font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block">
              {hvac.compressorHz}
            </span>
          </div>
        )}

        {/* 11. Hardware Revision & Factory Partition */}
        <div className="rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3">
          <span className="text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> Factory Calibration
          </span>
          <span className="font-mono text-emerald-400 font-semibold text-sm mt-1 block truncate">
            0xf000 (Locked)
          </span>
        </div>

        {/* 12. Hardware MAC */}
        <div className="rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3">
          <span className="text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5">
            <Radio className="h-3.5 w-3.5 text-[var(--ha-text-secondary,#9ca3af)]" /> Hardware MAC
          </span>
          <span className="font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block truncate">
            {node.mac}
          </span>
        </div>
      </div>
    </div>
  );
};
