import React from "react";
import { cn } from "@/core/utils";
import type { FleetNode } from "../types";
import { useNodeTelemetry } from "../hooks/useNodeTelemetry";
import { useNodePresenter } from "../presenters/nodePresenter";
import { TrialBadge, SealedBadge, CommitBadge } from "./Badges";
import { SectionHeader, MetricTile, BannerBox, ProvenanceBadge, TelemetrySlot } from "@/components/layout";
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
} from "@/components/ui/icons";

interface NodeDiagnosticsGridProps {
  node: FleetNode;
}

export const NodeDiagnosticsGrid: React.FC<NodeDiagnosticsGridProps> = ({
  node,
}) => {
  const telemetry = useNodeTelemetry(node);
  const { voltage, bus, silicon, network } = telemetry;
  const presenter = useNodePresenter(node);

  // Update availability is resolved by the backend (node.update); never compared client-side.
  const hasUpdate = Boolean(node.update?.available);
  const targetVersion = node.update?.to_version ?? "";

  return (
    <div className="space-y-4">
      {/* SECTION 1: Hardware & Firmware Identity */}
      <div>
        <SectionHeader
          icon={<ShieldCheck className="h-3.5 w-3.5 text-info" />}
          title="Hardware & firmware"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Tile 1: HVAC Firmware Engine */}
          <MetricTile
            icon={<Cpu className="h-3.5 w-3.5 text-info" />}
            label="HVAC Firmware Engine"
            badge={
              node.brand ? (
                <span className="font-mono text-xs uppercase font-semibold px-2 py-0.5 rounded bg-info/10 text-info border border-info/25">
                  {node.brand}
                </span>
              ) : undefined
            }
            value={<span className="font-bold"><TelemetrySlot value={presenter.friendlyBrand} /></span>}
            subValue={
              <div className="flex flex-col gap-1 mt-0.5">
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="text-ha-muted text-xs">Driver:</span>
                  <span
                    className={
                      presenter.hvacDriverDisplay
                        ? "text-info font-medium"
                        : "text-ha-muted"
                    }
                  >
                    <TelemetrySlot value={presenter.hvacDriverDisplay} />
                  </span>
                </div>
                {presenter.uptime && (
                  <div className="flex items-center gap-1.5 text-xs text-ha-muted">
                    <span>Uptime:</span>
                    <span className="text-ha-text font-medium font-mono">{presenter.uptime}</span>
                  </div>
                )}
              </div>
            }
          />

          {/* Tile 2: OpenHVAC Firmware Version */}
          <MetricTile
            icon={<GitBranch className="h-3.5 w-3.5 text-info" />}
            label="OpenHVAC Firmware"
            badge={
              node.track ? (
                <span
                  className={cn(
                    "text-xs px-1.5 py-0.5 rounded font-medium",
                    node.track === "prerelease" ? "bg-info/10 text-info" : "bg-ha-card-subtle text-ha-muted"
                  )}
                >
                  {node.track === "prerelease" ? "Early access" : "Stable"}
                </span>
              ) : undefined
            }
            value={
              <div className="flex items-baseline gap-1.5">
                <span className="font-bold">
                  <TelemetrySlot value={presenter.displayVersion} />
                </span>
                {hasUpdate && (
                  <span className="text-xs font-sans font-medium text-warn">
                    (Update: {targetVersion})
                  </span>
                )}
              </div>
            }
            subValue={
              <div className="flex flex-col gap-1 mt-0.5">
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="text-ha-muted text-xs">Commit:</span>
                  <CommitBadge commitHash={presenter.commitHash} />
                </div>
                {presenter.buildTimeDisplay && (
                  <div className="flex items-center gap-1.5 text-xs text-ha-muted">
                    <span>Built:</span>
                    <span className="text-ha-text font-medium">{presenter.buildTimeDisplay}</span>
                  </div>
                )}
              </div>
            }
          />

          {/* Tile 3: PCB Revision */}
          <MetricTile
            icon={<Layers className="h-3.5 w-3.5 text-ok" />}
            label="PCB Revision"
            badge={
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border font-medium">
                <TelemetrySlot value={node.board_rev} />
              </span>
            }
            value={node.model}
            subValue={
              <span>
                MAC: <span className="text-ha-text font-medium"><TelemetrySlot value={node.mac} /></span>
                {silicon.dieTemp && (
                  <>
                    {" • "}
                    <span className="text-ha-text font-medium">{silicon.dieTemp}</span>
                  </>
                )}
              </span>
            }
          />
        </div>
      </div>

      {/* SECTION 2: Pre-Flight System & Safety Readiness */}
      <div>
        <SectionHeader
          icon={<Activity className="h-3.5 w-3.5 text-info" />}
          title="Power, network & bus"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Tile 1: MCU Rail Voltage */}
          <MetricTile
            icon={
              <Zap
                className={`h-3.5 w-3.5 ${
                  voltage.isFault || voltage.health.status === "critical"
                    ? "text-fault"
                    : "text-ok"
                }`}
              />
            }
            label="MCU Rail Voltage"
            value={
              <div className="flex items-center gap-2">
                <TelemetrySlot value={voltage.raw} />
                {node.is_online !== false && voltage.raw && voltage.health.label && (
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded font-sans font-semibold border ${
                      voltage.isFault || voltage.health.status === "critical"
                        ? "bg-fault/20 text-fault border-fault/30"
                        : voltage.health.status === "warning" && voltage.health.label !== "OK"
                        ? "bg-warn/20 text-warn border-warn/30"
                        : "bg-ok/10 text-ok border-ok/25"
                    }`}
                  >
                    {voltage.health.label}
                  </span>
                )}
              </div>
            }
          />

          {/* Tile 2: Wi-Fi RSSI & LAN Socket */}
          <MetricTile
            icon={<Wifi className={`h-3.5 w-3.5 ${network.wifiSignal.color}`} />}
            label="Wi-Fi & LAN"
            badge={network.isWifiFallback ? <ProvenanceBadge source="entity" /> : undefined}
            value={
              network.wifiSignal.raw ? (
                <span className={network.wifiSignal.color}>
                  {network.wifiSignal.label}
                </span>
              ) : (
                <TelemetrySlot value={null} />
              )
            }
            subValue={`${network.host}:${network.port}`}
          />

          {/* Tile 3: Dual Boot Partition (Ping-Pong) */}
          <MetricTile
            icon={<Layers className="h-3.5 w-3.5 text-info" />}
            label="Boot Partition"
            value={
              <div className="flex items-center gap-1.5">
                <span className="text-info font-bold">
                  <TelemetrySlot value={silicon.activeSlot} />
                </span>
                {node.flash_status === "verifying" && node.ota_state !== "completed" && (
                  <TrialBadge variant="compact" />
                )}
                {(node.ota_state === "completed" || (Boolean(node.status_message) && node.status_message!.includes("[Sealed]"))) && (
                  <SealedBadge />
                )}
              </div>
            }
            subValue={
              silicon.activeSlot === "ota_0"
                ? "Target: ota_1"
                : silicon.activeSlot === "ota_1"
                ? "Target: ota_0"
                : undefined
            }
          />

          {/* Tile 4: HVAC Bus Cable */}
          <MetricTile
            icon={
              <Cable
                className={`h-3.5 w-3.5 ${
                  bus.isHealthy ? "text-ok" : bus.cableDisconnected ? "text-fault" : "text-ha-muted"
                }`}
              />
            }
            label="HVAC Bus Cable"
            value={
              bus.cableDisconnected ? (
                <span className="text-fault font-semibold">Disconnected</span>
              ) : bus.polarityReversed ? (
                <span className="text-warn font-semibold">Inverted</span>
              ) : bus.isHealthy ? (
                <span className="text-ok flex items-center gap-1 font-sans font-medium">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Active
                </span>
              ) : (
                <TelemetrySlot value={null} />
              )
            }
            subValue={bus.port || network.uptime || undefined}
          />
        </div>
      </div>
    </div>
  );
};
