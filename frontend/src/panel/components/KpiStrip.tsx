import React from "react";
import type { FleetNode } from "@/common/types";
import { Server, Cpu, Activity, ShieldCheck } from "lucide-react";

interface KpiStripProps {
  fleetNodes: FleetNode[];
}

export const KpiStrip: React.FC<KpiStripProps> = ({ fleetNodes }) => {
  const onlineCount = fleetNodes.filter((n) => n.is_online !== false).length;
  const offlineCount = fleetNodes.length - onlineCount;
  const updateAvailableCount = fleetNodes.filter(
    (n) => n.latest_version && n.latest_version !== n.installed_version
  ).length;

  const nodeStatusType =
    offlineCount === 0 ? "success" : onlineCount > 0 ? "warning" : "error";

  const nodeStatusText =
    fleetNodes.length === 0
      ? "0 Nodes"
      : offlineCount === 0
      ? `${onlineCount} Online`
      : onlineCount === 0
      ? `${offlineCount} Offline`
      : `${onlineCount} Online • ${offlineCount} Offline`;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
      {/* Managed Nodes */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm">
        <div className="flex items-center justify-between text-muted-foreground text-xs font-medium">
          <span>Managed Nodes</span>
          <Server className="h-3.5 w-3.5 opacity-60" />
        </div>
        <div className="mt-2 flex items-center gap-2">
          <span
            className={`inline-block h-2 w-2 rounded-full ${
              nodeStatusType === "success"
                ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]"
                : nodeStatusType === "warning"
                ? "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]"
                : "bg-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.6)]"
            }`}
          />
          <span className="text-sm font-semibold text-foreground">
            {nodeStatusText}
          </span>
        </div>
      </div>

      {/* Firmware Status */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm">
        <div className="flex items-center justify-between text-muted-foreground text-xs font-medium">
          <span>Firmware Lifecycle</span>
          <Activity className="h-3.5 w-3.5 opacity-60" />
        </div>
        <div className="mt-2">
          <span
            className={`text-sm font-semibold ${
              updateAvailableCount > 0
                ? "text-amber-400"
                : "text-emerald-400"
            }`}
          >
            {updateAvailableCount > 0
              ? `${updateAvailableCount} Update Available`
              : "All Up to Date"}
          </span>
        </div>
      </div>

      {/* LAN Socket Push */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm">
        <div className="flex items-center justify-between text-muted-foreground text-xs font-medium">
          <span>LAN Socket Push</span>
          <Cpu className="h-3.5 w-3.5 opacity-60" />
        </div>
        <div className="mt-2 text-sm font-semibold text-foreground">
          Port 3232 (Direct)
        </div>
      </div>

      {/* Hardware Profile */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm">
        <div className="flex items-center justify-between text-muted-foreground text-xs font-medium">
          <span>Hardware Profile</span>
          <ShieldCheck className="h-3.5 w-3.5 opacity-60" />
        </div>
        <div className="mt-2 text-sm font-semibold text-foreground">
          Rev 1.0 (ESP32)
        </div>
      </div>
    </div>
  );
};
