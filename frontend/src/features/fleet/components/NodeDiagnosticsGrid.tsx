import React from "react";
import type { FleetNode } from "../types";
import { useNodeTelemetry } from "../hooks/useNodeTelemetry";
import { useNodeUpdateStatus } from "../hooks/useNodeUpdateStatus";
import { getFriendlyBrand } from "@/core/utils/formatters";
import { SectionHeader, MetricTile, BannerBox, ProvenanceBadge } from "@/components/layout";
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

  const brandDescriptor = React.useMemo(() => {
    return node.available_brand_descriptors?.find(
      (d) => d.key.toLowerCase() === node.brand?.toLowerCase()
    );
  }, [node.available_brand_descriptors, node.brand]);

  const defaultDriverMap: Record<string, string> = {
    mitsubishi: "MitsubishiCN105 (UART2)",
    daikin: "DaikinS21 (UART2)",
    midea: "MideaUART (UART2)",
    panasonic: "PanasonicCZ (UART2)",
    hisense: "HisenseUART (UART2)",
  };

  const hvacDriver =
    node.advanced_telemetry?.driver_lib ||
    node.advanced_telemetry?.driver ||
    node.advanced_telemetry?.recipe ||
    defaultDriverMap[node.brand?.toLowerCase() || ""] ||
    (brandDescriptor?.port ? `${brandDescriptor.port} (UART2)` : (node.is_online !== false ? "UART2 Driver" : "Offline"));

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
              <span className="font-mono text-[11px] uppercase font-semibold px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/25">
                {node.brand}
              </span>
            }
            value={<span className="font-bold">{friendlyBrand}</span>}
            subValue={
              <span>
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
            }
          />

          {/* Tile 2: OpenHVAC Firmware Version */}
          <MetricTile
            icon={<GitBranch className="h-3.5 w-3.5 text-purple-400" />}
            label="OpenHVAC Firmware"
            badge={
              <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20 font-medium">
                {node.latest_release_info?.is_prerelease ? "Pre-release" : "Release"}
              </span>
            }
            value={
              <div className="flex items-baseline gap-1.5">
                <span className="font-bold">{displayVersion}</span>
                {hasUpdate && (
                  <span className="text-[11px] font-sans font-medium text-amber-400">
                    (Update: {targetVersion})
                  </span>
                )}
              </div>
            }
            subValue={
              <span>
                Commit: <span className="text-ha-text font-medium">{commitTag}</span>
              </span>
            }
          />

          {/* Tile 3: PCB Revision */}
          <MetricTile
            icon={<Layers className="h-3.5 w-3.5 text-emerald-400" />}
            label="PCB Revision"
            badge={
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border font-medium">
                {node.board_rev || "Rev 1.0"}
              </span>
            }
            value={node.model || "OpenHVAC Controller"}
            subValue={
              <span>
                MAC: <span className="text-ha-text font-medium">{node.mac}</span>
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
                <span>{voltage.raw}</span>
                {node.is_online !== false && voltage.health.label !== "Offline" && (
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
              <span className={network.wifiSignal.color}>
                {network.wifiSignal.label}
              </span>
            }
            subValue={`${network.host}:${network.port}`}
          />

          {/* Tile 3: Dual Boot Partition (Ping-Pong) */}
          <MetricTile
            icon={<Layers className="h-3.5 w-3.5 text-sky-400" />}
            label="Boot Partition"
            value={
              <div className="flex items-center gap-1.5">
                <span className="text-sky-400">{silicon.activeSlot}</span>
                {node.flash_status === "verifying" && (
                  <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/25 animate-pulse">
                    TRIAL
                  </span>
                )}
              </div>
            }
            subValue={`Target: ${silicon.activeSlot === "ota_0" ? "ota_1" : "ota_0"}`}
          />

          {/* Tile 4: HVAC Bus Cable */}
          <MetricTile
            icon={
              <Cable
                className={`h-3.5 w-3.5 ${
                  bus.isHealthy ? "text-emerald-400" : "text-ha-muted"
                }`}
              />
            }
            label="HVAC Bus Cable"
            value={
              bus.cableDisconnected ? (
                <span className="text-rose-400">Disconnected</span>
              ) : bus.polarityReversed ? (
                <span className="text-amber-400">Inverted</span>
              ) : bus.isHealthy ? (
                <span className="text-emerald-400 flex items-center gap-1 font-sans">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Active
                </span>
              ) : (
                <span className="text-ha-muted font-normal">Offline</span>
              )
            }
            subValue={network.uptime}
          />
        </div>
      </div>
    </div>
  );
};
