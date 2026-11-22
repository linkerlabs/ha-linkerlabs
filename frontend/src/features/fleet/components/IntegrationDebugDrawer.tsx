import React, { useState } from "react";
import type { FleetNode } from "../types";
import {
  Activity,
  Cpu,
  Zap,
  Radio,
  Layers,
  ShieldCheck,
  Copy,
  Check,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { InspectorRow } from "@/components/layout";
import { cn } from "@/core/utils";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import {
  buildDiagnosticDomains,
  type DomainIconType,
} from "../presenters/diagnosticsPresenter";

interface IntegrationDebugDrawerProps {
  node: FleetNode;
  onClose: () => void;
}

const DOMAIN_ICONS: Record<DomainIconType, React.ElementType> = {
  activity: Activity,
  cpu: Cpu,
  zap: Zap,
  layers: Layers,
  radio: Radio,
  shield: ShieldCheck,
};

export const IntegrationDebugDrawer: React.FC<IntegrationDebugDrawerProps> = ({
  node,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  const hass = useOpenHVACStore((s) => s.hass);

  const domains = React.useMemo(
    () => buildDiagnosticDomains(node, hass),
    [node, hass]
  );

  const handleCopyJson = () => {
    const payload = {
      node_id: node.node_id,
      entry_id: node.entry_id,
      serial_number: node.serial_number,
      mac: node.mac,
      host: node.host,
      is_online: node.is_online,
      presence_state: node.presence_state,
      telemetry_state: node.telemetry_state,
      is_verbose_debug: node.is_verbose_debug,
      installed_version: node.installed_version,
      active_slot: node.active_slot,
      model: node.model,
      board_rev: node.board_rev,
      telemetry: node.telemetry,
      advanced_telemetry: node.advanced_telemetry,
      diagnostics_summary: node.diagnostics,
      timestamp: new Date().toISOString(),
    };

    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-2xl bg-ha-card/90 backdrop-blur-md border border-white/[0.06] text-ha-text text-xs p-4 sm:p-5 space-y-4 shadow-xl animate-in fade-in-50 duration-150 select-text">
      {/* Drawer Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/[0.05]">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-xs shrink-0">
            <Activity className="h-4 w-4" />
          </div>
          <div>
            <div className="font-semibold text-sm text-ha-text tracking-tight">
              Hardware & Fleet Telemetry Inspector
            </div>
            <div className="text-[11px] text-ha-muted">
              Live hardware calibration, timing cadences & protocol state engine
            </div>
          </div>
        </div>

        {/* Live Status Badges & Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Telemetry State Pill */}
          <span
            className={cn(
              "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border font-mono",
              node.telemetry_state === "real"
                ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 animate-pulse"
                : node.telemetry_state === "eco"
                ? "bg-sky-500/15 text-sky-400 border-sky-500/30"
                : "bg-ha-card-subtle text-ha-muted border-white/[0.06]"
            )}
          >
            STATE: {node.telemetry_state?.toUpperCase() || "OFF"}
          </span>

          {/* Copy JSON Diagnostic Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyJson}
            className="h-7 px-2.5 text-xs bg-ha-card-subtle/80 border border-white/[0.08] text-ha-text hover:bg-white/[0.06] rounded-lg gap-1.5 transition"
            title="Copy full telemetry JSON payload for bug reporting and support"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-ha-muted" />
            )}
            <span>{copied ? "Copied" : "Copy Payload"}</span>
          </Button>

          {/* Close Drawer Button */}
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-ha-muted hover:text-ha-text hover:bg-white/[0.06] transition"
            title="Close Inspector"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Structured Diagnostic Grid: 6 Domains Declaratively Mapped */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {domains.map((domain) => {
          const IconComponent = DOMAIN_ICONS[domain.iconType] || Activity;
          return (
            <div
              key={domain.id}
              className="p-3.5 rounded-xl bg-ha-bg/60 border border-white/[0.04] hover:border-white/[0.08] transition-colors space-y-2"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-ha-text tracking-tight">
                <span
                  className={cn(
                    "p-1 rounded-md shrink-0",
                    domain.badgeBg,
                    domain.colorClass
                  )}
                >
                  <IconComponent className="h-3.5 w-3.5" />
                </span>
                <span>{domain.title}</span>
              </div>
              <div className="space-y-0.5">
                {domain.rows.map((row) => (
                  <InspectorRow
                    key={row.label}
                    label={row.label}
                    value={row.value}
                    unit={row.unit}
                    format={row.format}
                    status={row.status}
                    title={row.title}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
