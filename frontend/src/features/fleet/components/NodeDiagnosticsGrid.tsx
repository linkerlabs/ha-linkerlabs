import React from "react";
import { cn } from "@/core/utils";
import type { FleetNode } from "../types";
import { useNodeTelemetry } from "../hooks/useNodeTelemetry";
import { useNodeUpdateStatus } from "../hooks/useNodeUpdateStatus";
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
} from "lucide-react";

interface NodeDiagnosticsGridProps {
  node: FleetNode;
}

export const NodeDiagnosticsGrid: React.FC<NodeDiagnosticsGridProps> = ({
  node,
}) => {
  const telemetry = useNodeTelemetry(node);
  const { voltage, bus, silicon, network, hasAlert, alertMessages } = telemetry;
  const presenter = useNodePresenter(node);

  const { hasUpdate, targetVersion } = useNodeUpdateStatus(node);

  return (
    <div className="space-y-4">
      {/* Critical Bus & Power Alerts if Detected */}
      {hasAlert && (
        <BannerBox
          variant="error"
          icon={<AlertTriangle className="h-4 w-4 text-rose-400" />}
          title="Hardware Diagnostics Alert:"
          description={
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {alertMessages.map((msg, i) => (
                <span key={i}>• {msg}</span>
              ))}
            </div>
          }
        />
      )}

      {/* SECTION 1: Hardware & Firmware Identity */}
      <div>
        <SectionHeader
          icon={<ShieldCheck className="h-3.5 w-3.5 text-sky-400" />}
          title="Hardware & Firmware Identity"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Tile 1: HVAC Firmware Engine */}
          <MetricTile
            icon={<Cpu className="h-3.5 w-3.5 text-sky-400" />}
            label="HVAC Firmware Engine"
            badge={
              node.brand ? (
                <span className="font-mono text-[11px] uppercase font-semibold px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/25">
                  {node.brand}
                </span>
              ) : undefined
            }
            value={<span className="font-bold"><TelemetrySlot value={presenter.friendlyBrand} /></span>}
            subValue={
              <div className="flex flex-col gap-1 mt-0.5">
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="text-ha-muted text-[11px]">Driver:</span>
                  <span
                    className={
                      presenter.hvacDriverDisplay
                        ? "text-sky-300 font-medium"
                        : "text-ha-muted"
                    }
                  >
                    <TelemetrySlot value={presenter.hvacDriverDisplay} />
                  </span>
                </div>
                {presenter.uptime && (
                  <div className="flex items-center gap-1.5 text-[11px] text-ha-muted">
                    <span>Uptime:</span>
                    <span className="text-ha-text font-medium font-mono">{presenter.uptime}</span>
                  </div>
                )}
              </div>
            }
          />

          {/* Tile 2: OpenHVAC Firmware Version */}
          <MetricTile
            icon={<GitBranch className="h-3.5 w-3.5 text-purple-400" />}
            label="OpenHVAC Firmware"
            badge={
              (() => {
                const rawAdv = node.advanced_telemetry || {};
                const officialBuild =
                  (typeof rawAdv.official_build === "boolean" ? rawAdv.official_build : undefined) ??
                  node.telemetry?.live?.officialBuild ??
                  node.telemetry?.ota?.officialBuild ??
                  node.telemetry?.static?.officialBuild ??
                  (typeof node.official_build === "boolean" ? node.official_build : undefined);

                const isCommunity = Boolean(
                  officialBuild === false ||
                  node.is_community ||
                  rawAdv.is_community ||
                  rawAdv.community ||
                  node.telemetry?.static?.isCommunity ||
                  node.telemetry?.live?.isCommunity ||
                  node.channel === "community" ||
                  rawAdv.channel === "community" ||
                  rawAdv.release_channel === "community"
                );
                const isPrerelease = Boolean(
                  !isCommunity && (
                    node.is_prerelease ||
                    rawAdv.is_prerelease ||
                    node.latest_release_info?.is_prerelease ||
                    node.channel === "prerelease" ||
                    rawAdv.channel === "prerelease" ||
                    rawAdv.release_channel === "prerelease"
                  )
                );
                return (
                  <span
                    className={cn(
                      "font-mono text-[11px] px-1.5 py-0.5 rounded border font-medium",
                      isCommunity
                        ? "bg-sky-500/10 text-sky-300 border-sky-500/20"
                        : isPrerelease
                        ? "bg-amber-500/10 text-amber-300 border-amber-500/20"
                        : "bg-purple-500/10 text-purple-300 border-purple-500/20"
                    )}
                  >
                    {isCommunity ? "Community" : isPrerelease ? "Pre-release" : "Release"}
                  </span>
                );
              })()
            }
            value={
              <div className="flex items-baseline gap-1.5">
                <span className="font-bold">
                  <TelemetrySlot value={presenter.displayVersion} />
                </span>
                {hasUpdate && (
                  <span className="text-[11px] font-sans font-medium text-amber-400">
                    (Update: {targetVersion})
                  </span>
                )}
              </div>
            }
            subValue={
              <div className="flex flex-col gap-1 mt-0.5">
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="text-ha-muted text-[11px]">Commit:</span>
                  <CommitBadge commitHash={presenter.commitHash} />
                </div>
                {presenter.buildTimeDisplay && (
                  <div className="flex items-center gap-1.5 text-[11px] text-ha-muted">
                    <span>Built:</span>
                    <span className="text-ha-text font-medium">{presenter.buildTimeDisplay}</span>
                  </div>
                )}
              </div>
            }
          />

          {/* Tile 3: PCB Revision */}
          <MetricTile
            icon={<Layers className="h-3.5 w-3.5 text-emerald-400" />}
            label="PCB Revision"
            badge={
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border font-medium">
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
          icon={<Activity className="h-3.5 w-3.5 text-sky-400" />}
          title="Pre-Flight System & Safety Readiness"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Tile 1: MCU Rail Voltage */}
          <MetricTile
            icon={
              <Zap
                className={`h-3.5 w-3.5 ${
                  voltage.isFault || voltage.health.status === "critical"
                    ? "text-rose-400"
                    : "text-emerald-400"
                }`}
              />
            }
            label="MCU Rail Voltage"
            value={
              <div className="flex items-center gap-2">
                <TelemetrySlot value={voltage.raw} />
                {node.is_online !== false && voltage.raw && voltage.health.label && (
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded font-sans font-semibold border ${
                      voltage.isFault || voltage.health.status === "critical"
                        ? "bg-rose-500/20 text-rose-300 border-rose-500/30"
                        : voltage.health.status === "warning" && voltage.health.label !== "OK"
                        ? "bg-amber-500/20 text-amber-300 border-amber-500/30"
                        : "bg-emerald-500/10 text-emerald-400 border-emerald-500/25"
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
            icon={<Layers className="h-3.5 w-3.5 text-sky-400" />}
            label="Boot Partition"
            value={
              <div className="flex items-center gap-1.5">
                <span className="text-sky-400 font-bold">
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
                  bus.isHealthy ? "text-emerald-400" : bus.cableDisconnected ? "text-rose-400" : "text-ha-muted"
                }`}
              />
            }
            label="HVAC Bus Cable"
            value={
              bus.cableDisconnected ? (
                <span className="text-rose-400 font-semibold">Disconnected</span>
              ) : bus.polarityReversed ? (
                <span className="text-amber-400 font-semibold">Inverted</span>
              ) : bus.isHealthy ? (
                <span className="text-emerald-400 flex items-center gap-1 font-sans font-medium">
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
