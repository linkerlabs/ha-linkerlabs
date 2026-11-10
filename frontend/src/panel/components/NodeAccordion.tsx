import React from "react";
import type { FleetNode } from "@/common/types";
import { Button } from "@/components/ui/button";
import { FirmwareFlashControl } from "@/common/components/FirmwareFlashControl";
import { NodeDiagnosticsGrid } from "./NodeDiagnosticsGrid";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import {
  ConnectionStatusIndicator,
  BrandBadge,
  SlotBadge,
  VersionBadge,
  FlashingBadge,
} from "@/common/components/Badges";
import {
  ChevronDown,
  RotateCcw,
  History,
  FileText,
  Activity,
  Ban,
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
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);
  const cancelFlash = useOpenHVACStore((s) => s.cancelFlash);

  const isOnline = node.is_online !== false;
  const hasUpdate =
    Boolean(node.latest_version) &&
    node.latest_version !== node.installed_version;

  return (
    <div className="rounded-xl border border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-card,#111827)] shadow-sm transition-all overflow-hidden mb-3">
      {/* Primary Header Bar */}
      <div
        onClick={() => onToggle(node.node_id)}
        className="flex flex-col sm:flex-row sm:items-center justify-between p-4 cursor-pointer hover:bg-slate-800/30 transition-colors gap-3 select-none"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`p-1.5 rounded-lg border transition-transform duration-200 shrink-0 ${
              isExpanded
                ? "bg-slate-850 border-slate-700 rotate-180"
                : "bg-slate-900 border-[var(--ha-card-border,rgba(255,255,255,0.12))]"
            }`}
          >
            <ChevronDown className="h-4 w-4 text-[var(--ha-text-secondary,#9ca3af)]" />
          </div>

          <div className="min-w-0">
            <div className="text-sm font-semibold text-[var(--ha-text-primary,#f3f4f6)] flex items-center gap-2 truncate">
              <span className="truncate">{node.name || "OpenHVAC"}</span>
              <span className="font-mono text-xs text-[var(--ha-text-secondary,#9ca3af)] font-normal">
                ({node.mac_suffix})
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ha-text-secondary,#9ca3af)] mt-0.5 font-mono">
              <span className="text-[var(--ha-text-primary,#f3f4f6)] font-sans">
                {node.area || "Unassigned"}
              </span>
              <span>•</span>
              <span
                className={
                  isOnline
                    ? "text-[var(--ha-text-secondary,#9ca3af)]"
                    : "text-rose-400 font-semibold"
                }
              >
                {node.host}
                {!isOnline && " (Offline)"}
              </span>
              <span>•</span>
              <span className="text-[var(--ha-text-secondary,#9ca3af)] text-[11px] hidden md:inline">
                SN: {node.serial_number}
              </span>
            </div>
          </div>
        </div>

        {/* Right Status Badges & Quick Action Icons */}
        <div className="flex flex-wrap items-center gap-1.5 sm:self-center self-start shrink-0">
          {node.ota_in_progress && (
            <FlashingBadge progress={node.ota_progress} />
          )}

          {/* Clean indicator: green pulsating dot when online, solid red when offline */}
          <ConnectionStatusIndicator isOnline={isOnline} />

          <BrandBadge brand={node.brand} />
          <SlotBadge slot={node.active_slot} />
          <VersionBadge
            version={node.installed_version}
            hasUpdate={hasUpdate}
          />
        </div>
      </div>

      {/* Expanded Control & Diagnostics Drawer */}
      {isExpanded && (
        <div className="p-4 pt-3 border-t border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-bg,#0b0f19)]/60 space-y-5 animate-in fade-in-50 duration-150">
          {/* Quick Node Action Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--ha-card-border,rgba(255,255,255,0.1))]">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveModal("restart", node);
                }}
                className="h-8 px-2.5 text-xs border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 flex items-center gap-1.5"
              >
                <RotateCcw className="h-3.5 w-3.5 text-amber-400" />
                <span>Restart</span>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveModal("rollback", node);
                }}
                className="h-8 px-2.5 text-xs border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 flex items-center gap-1.5"
              >
                <History className="h-3.5 w-3.5 text-sky-400" />
                <span>Slot Rollback</span>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveModal("changelog", node);
                }}
                className="h-8 px-2.5 text-xs border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 flex items-center gap-1.5"
              >
                <FileText className="h-3.5 w-3.5 text-[var(--ha-text-secondary,#9ca3af)]" />
                <span>Changelog</span>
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
                className="h-8 px-2.5 text-xs bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center gap-1"
              >
                <Ban className="h-3.5 w-3.5" />
                <span>Cancel OTA</span>
              </Button>
            )}
          </div>

          {/* Section 1: Hardware & Bus Diagnostics Grid */}
          <div>
            <div className="text-xs font-semibold text-[var(--ha-text-secondary,#9ca3af)] flex items-center gap-1.5 mb-2.5">
              <Activity className="h-3.5 w-3.5 text-sky-400" />
              <span>Hardware & Bus Diagnostics</span>
            </div>
            <NodeDiagnosticsGrid node={node} />
          </div>

          {/* Section 2: Reusable Firmware Flashing Control */}
          <div className="pt-2 border-t border-[var(--ha-card-border,rgba(255,255,255,0.1))]">
            <FirmwareFlashControl
              id={node.node_id}
              currentBrand={node.brand}
              currentVersion={node.installed_version}
              latestVersion={node.latest_version}
              availableBrands={node.available_brands || [node.brand]}
              availableVersions={
                node.available_versions || [node.installed_version]
              }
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
