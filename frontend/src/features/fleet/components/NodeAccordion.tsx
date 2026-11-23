import React from "react";
import type { FleetNode } from "../types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { OpenCard, SectionHeader, OfflineShield, TelemetrySlot } from "@/components/layout";
import { FirmwareFlashControl } from "@/features/firmware";
import { NodeDiagnosticsGrid } from "./NodeDiagnosticsGrid";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import {
  ConnectionStatusDot,
  AuthenticityBadge,
  FlashingBadge,
} from "./Badges";
import {
  ChevronDown,
  RotateCcw,
  History,
  FileText,
  Activity,
  Ban,
  Terminal,
  AlertTriangle,
  AlertOctagon,
  ShieldAlert,
  FileUp,
  Settings,
  CheckCircle2,
  X,
} from "lucide-react";
import { IntegrationDebugDrawer } from "./IntegrationDebugDrawer";
import { useNodeUpdateStatus } from "../hooks/useNodeUpdateStatus";
import { useNodeTelemetry } from "../hooks/useNodeTelemetry";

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
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);
  const cancelFlash = useOpenHVACStore((s) => s.cancelFlash);
  const dismissRollbackAlert = useOpenHVACStore((s) => s.dismissRollbackAlert);
  const focusNode = useOpenHVACStore((s) => s.focusNode);
  const probeNode = useOpenHVACStore((s) => s.probeNode);
  const [isDebugOpen, setIsDebugOpen] = React.useState(false);
  const [showSuccessNotice, setShowSuccessNotice] = React.useState(false);

  // 5-second graceful success notification upon sealing/completion
  React.useEffect(() => {
    if (
      node.ota_state === "completed" ||
      (Boolean(node.status_message) && node.status_message!.includes("[Sealed]"))
    ) {
      setShowSuccessNotice(true);
      const timer = setTimeout(() => {
        setShowSuccessNotice(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
    setShowSuccessNotice(false);
    return undefined;
  }, [node.ota_state, node.status_message]);

  // 1.0s high-frequency telemetry polling is triggered strictly when the bug icon is active & drawer is open.
  // Otherwise, cadence remains at relaxed 5.0s panel rate.
  React.useEffect(() => {
    if (!isDebugOpen) return undefined;
    const targetId = node.node_id || node.entry_id;
    probeNode(node.entry_id);
    focusNode(targetId);
    return () => {
      focusNode(null);
    };
  }, [isDebugOpen, node.node_id, node.entry_id, focusNode, probeNode]);

  const telemetry = useNodeTelemetry(node);
  const isOnline = node.is_online !== false;
  const { hasUpdate } = useNodeUpdateStatus(node);
  const hasError = isOnline && Boolean(telemetry.hasAlert);

  return (
    <OpenCard
      padding="none"
      className={`mb-4 transition-all ${
        isExpanded ? "overflow-visible" : "overflow-hidden"
      }`}
    >
      {/* Primary Header Bar */}
      <div
        onClick={() => onToggle(node.node_id)}
        className="flex items-center justify-between p-3.5 sm:p-4.5 cursor-pointer hover:bg-ha-card-subtle/50 transition-colors gap-2.5 sm:gap-3 select-none"
      >
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
          {/* Chevron Collapsible Toggle */}
          <div
            className={`p-1.5 sm:p-2 rounded-lg border transition-transform duration-200 shrink-0 ${
              isExpanded
                ? "bg-ha-card-subtle border-ha-border rotate-180"
                : "bg-ha-card border-ha-border"
            }`}
          >
            <ChevronDown className="h-4 w-4 text-ha-muted" />
          </div>

          {/* Connection & Update Status Dot */}
          <ConnectionStatusDot
            isOnline={isOnline}
            hasUpdate={hasUpdate}
            hasError={hasError}
          />

          {/* Device Title & Details */}
          <div className="min-w-0 flex-1">
            <div className="text-sm sm:text-base font-semibold text-ha-text truncate">
              {node.name || "OpenHVAC"}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-ha-muted mt-0.5 font-mono">
              <span className="text-ha-text font-sans">
                {node.area || "Unassigned"}
              </span>
              <span>•</span>
              <span className="text-ha-muted">
                {node.host}
                {!isOnline && " (Offline)"}
              </span>
              {node.serial_number && (
                <>
                  <span>•</span>
                  <span className="text-ha-muted/80">
                    SN: {node.serial_number}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Right Status Badges & Quick Action Icons */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {(node.has_rollback_alert || node.rollback_alert?.active) && (
            <Badge
              variant="outline"
              className="bg-rose-500/15 text-rose-300 border-rose-500/40 text-[11px] font-semibold animate-pulse flex items-center gap-1"
              title={`Rollback detected: reverted to ${node.rollback_alert?.reverted_slot || "previous slot"}`}
            >
              <AlertOctagon className="h-3 w-3 text-rose-400" />
              <span className="hidden xs:inline">Rollback</span>
            </Badge>
          )}
          {node.ota_in_progress && (
            <FlashingBadge
              progress={node.ota_progress}
              otaState={node.ota_state}
              statusMessage={node.status_message}
            />
          )}
          {showSuccessNotice && !node.ota_in_progress && (
            <Badge
              variant="outline"
              className="bg-emerald-500/15 text-emerald-300 border-emerald-500/40 text-[11px] font-semibold flex items-center gap-1 animate-in fade-in"
              title="Firmware update completed and stability sealed"
            >
              <CheckCircle2 className="h-3 w-3 text-emerald-400" />
              <span>Updated Successfully</span>
            </Badge>
          )}
          {node.flash_status === "verifying" && !node.ota_in_progress && !showSuccessNotice && (
            <Badge
              variant="outline"
              className="bg-amber-500/10 text-amber-300 border-amber-500/30 text-[11px] font-medium animate-pulse hidden sm:inline-flex"
              title="ESP-IDF 30-second trial qualification window in progress"
            >
              Trial Qualifying (~30s)
            </Badge>
          )}
          {node.identity_status && (
            <AuthenticityBadge isAuthentic={node.identity_status === "genuine_calibrated"} />
          )}
          {(node.telemetry?.live?.safeRecovery || node.advanced_telemetry?.safe_recovery) && (
            <Badge
              variant="outline"
              className="bg-amber-500/15 text-amber-300 border-amber-500/40 text-[11px] font-medium flex items-center gap-1.5 animate-pulse"
              title="Safe Recovery: HVAC bus isolated due to repeated crashes"
            >
              <ShieldAlert className="h-3 w-3 text-amber-400" />
              <span>Safe Recovery</span>
            </Badge>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (!isDebugOpen && !isExpanded) {
                onToggle(node.node_id);
              }
              setIsDebugOpen(!isDebugOpen);
            }}
            className={`p-1.5 rounded-lg border transition ${
              isDebugOpen
                ? "bg-amber-500/20 text-amber-300 border-amber-500/50"
                : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40 hover:text-ha-text"
            }`}
            title="Toggle Live Hardware & Telemetry Inspector"
          >
            <Activity className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Expanded Control & Diagnostics Drawer (overflow-visible to prevent clipping popovers) */}
      {isExpanded && (
        <div className="p-3.5 sm:p-5 pt-3 border-t border-ha-border bg-ha-bg/60 space-y-4 sm:space-y-5 overflow-visible animate-in fade-in-50 duration-150">
          {/* Temporary 5-Second Success Notification Banner */}
          {showSuccessNotice && (
            <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-emerald-300 animate-in fade-in-50">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm">
                  <span className="font-semibold text-emerald-200">Firmware Update Complete:</span>{" "}
                  {node.status_message || "Active partition validated and committed to otadata. Rollback cancelled."}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowSuccessNotice(false);
                  }}
                  className="p-1 rounded text-emerald-300 hover:text-emerald-100 hover:bg-emerald-500/20 transition"
                  title="Dismiss"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Permanent Dismissible Rollback Alert Banner */}
          {(node.has_rollback_alert || node.rollback_alert?.active) && (
            <div className="rounded-lg bg-rose-500/10 border border-rose-500/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-rose-300 animate-in fade-in-50">
              <div className="flex items-start gap-2.5">
                <AlertOctagon className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm">
                  <span className="font-semibold text-rose-200">Firmware Rollback Detected:</span>{" "}
                  Version{" "}
                  <span className="font-mono font-medium text-rose-100">
                    <TelemetrySlot value={node.rollback_alert?.attempted_version} />
                  </span>{" "}
                  failed to boot and rolled back to{" "}
                  <span className="font-mono font-medium text-rose-100">
                    <TelemetrySlot value={node.rollback_alert?.reverted_slot} />
                  </span>{" "}
                  {node.rollback_alert?.reason ? `(${node.rollback_alert.reason}).` : "."}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsDebugOpen(true);
                  }}
                  className="border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white shrink-0 h-8 px-2.5 text-xs"
                >
                  Inspect Diagnostics
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    dismissRollbackAlert(node.node_id);
                  }}
                  className="border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white shrink-0 h-8 px-2.5 text-xs allow-offline"
                >
                  Dismiss
                </Button>
              </div>
            </div>
          )}

          {/* Safe Recovery Mode Banner */}
          {(node.telemetry?.live?.safeRecovery || node.advanced_telemetry?.safe_recovery) && (
            <div className="rounded-lg bg-amber-500/10 border border-amber-500/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-amber-300 animate-in fade-in-50">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm">
                  <span className="font-semibold text-amber-200">Safe Recovery Mode Active:</span>{" "}
                  HVAC serial bus communication is halted to isolate the equipment after {node.telemetry?.live?.unstableBoots || node.advanced_telemetry?.unstable_boots || "3"} consecutive software crashes ({node.advanced_telemetry?.reset_reason || "Panic"}). Wi-Fi and OTA management remain online for diagnosis. Safe Recovery will self-heal after 30 seconds of stable runtime.
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsDebugOpen(true);
                  }}
                  className="border-amber-500/40 bg-amber-950/40 text-amber-200 hover:bg-amber-900/60 hover:text-white shrink-0 h-8 px-2.5 text-xs"
                >
                  Inspect Diagnostics
                </Button>
              </div>
            </div>
          )}

          <OfflineShield
            isOnline={isOnline}
            lastSeen={node.last_seen}
            lastSeenFormatted={node.last_seen_formatted}
          >
            {/* Quick Node Action Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-ha-border">
              <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-2.5 w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveModal("restart", node);
                  }}
                  className="h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2"
                >
                  <RotateCcw className="h-4 w-4 text-amber-400 shrink-0" />
                  <span className="truncate">Restart</span>
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveModal("rollback", node);
                  }}
                  className="h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2"
                >
                  <History className="h-4 w-4 text-sky-400 shrink-0" />
                  <span className="truncate">Slot Rollback</span>
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveModal("changelog", node, selectedVersion);
                  }}
                  className="h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2 allow-offline"
                >
                  <FileText className="h-4 w-4 text-ha-muted shrink-0" />
                  <span className="truncate">Changelog</span>
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveModal("terminal", node);
                  }}
                  className="h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2"
                  title="Open live on-demand diagnostic stream and bus sniffer"
                >
                  <Terminal className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span className="truncate">Live Terminal</span>
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveModal("manual_ota", node);
                  }}
                  className="h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2"
                  title="Upload and flash a custom or local .bin / .ota.bin image directly over LAN"
                >
                  <FileUp className="h-4 w-4 text-purple-400 shrink-0" />
                  <span className="truncate">Manual Flash</span>
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveModal("settings", node);
                  }}
                  className="h-10 sm:h-9 px-3 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2"
                  title="Configure controller settings, debug mode, and installation metadata"
                >
                  <Settings className="h-4 w-4 text-sky-400 shrink-0" />
                  <span className="truncate">Settings</span>
                </Button>
              </div>

              {node.ota_in_progress && (
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    cancelFlash(node.entry_id);
                  }}
                  className="h-10 sm:h-9 px-3 text-xs sm:text-sm bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center justify-center gap-1.5 w-full sm:w-auto"
                >
                  <Ban className="h-4 w-4" />
                  <span>Cancel OTA</span>
                </Button>
              )}
            </div>

            {/* Live Telemetry & Hardware Inspector (Integrated inside expanded accordion payload) */}
            {isDebugOpen && (
              <IntegrationDebugDrawer
                node={node}
                onClose={() => setIsDebugOpen(false)}
              />
            )}

            {/* Section 1: Hardware & Bus Diagnostics Grid */}
            <NodeDiagnosticsGrid node={node} />

            {/* Section 2: Reusable Firmware Flashing Control */}
            <div className="pt-3 border-t border-ha-border overflow-visible">
              <FirmwareFlashControl
                id={node.node_id}
                currentBrand={node.brand}
                currentVersion={node.installed_version}
                latestVersion={node.latest_version}
                availableBrands={node.available_brands || (node.brand ? [node.brand] : [])}
                availableBrandDescriptors={node.available_brand_descriptors}
                availableVersions={
                  node.available_versions || (node.installed_version ? [node.installed_version] : [])
                }
                brandAvailableVersions={node.brand_available_versions}
                isOnline={isOnline}
                isFlashing={node.ota_in_progress}
                progress={node.ota_progress}
                statusMessage={node.status_message}
                otaState={node.ota_state}
                selectedBrand={selectedBrand}
                selectedVersion={selectedVersion}
                isSubmitting={isSubmitting}
                errorMessage={errorMessage}
                onBrandChange={(val) => onBrandChange(node.node_id, val)}
                onVersionChange={(val) => onVersionChange(node.node_id, val)}
                onFlash={() => onFlash(node)}
                onViewChangelog={(ver) => setActiveModal("changelog", node, ver)}
              />
            </div>
          </OfflineShield>
        </div>
      )}
    </OpenCard>
  );
};
