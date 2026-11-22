import * as React from "react";
import { cn } from "@/core/utils";
import { ProvenanceBadge, type DataProvenance } from "./ProvenanceBadge";
import { TelemetrySlot } from "./TelemetrySlot";

export interface InspectorRowProps {
  label: string;
  value: React.ReactNode;
  format?: (val: any) => React.ReactNode;
  unit?: string;
  isMismatch?: boolean;
  mismatchReason?: string;
  placeholder?: string;
  status?: "normal" | "success" | "warning" | "error" | "info" | "muted";
  source?: DataProvenance;
  sourceTooltip?: string;
  title?: string;
  className?: string;
}

export const InspectorRow: React.FC<InspectorRowProps> = ({
  label,
  value,
  format,
  unit,
  isMismatch,
  mismatchReason,
  placeholder = "—",
  status = "normal",
  source = "telemetry",
  sourceTooltip,
  title,
  className,
}) => {
  const statusColors = {
    normal: "text-ha-text",
    success: "text-emerald-400 font-semibold",
    warning: "text-amber-400 font-semibold",
    error: "text-rose-400 font-bold",
    info: "text-sky-300 font-semibold",
    muted: "text-ha-muted",
  };

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-2 text-[11px] leading-relaxed py-0.5 px-1 rounded hover:bg-white/[0.02] transition-colors",
        className
      )}
      title={title}
    >
      <span className="text-ha-muted shrink-0 select-none">{label}</span>
      <div className="flex items-center justify-end gap-1.5 max-w-[70%]">
        <div
          className={cn(
            "font-mono text-right truncate",
            statusColors[status]
          )}
        >
          {React.isValidElement(value) && !unit && !format ? (
            value
          ) : (
            <TelemetrySlot
              value={value}
              format={format}
              unit={unit}
              placeholder={placeholder}
              isMismatch={isMismatch}
              mismatchReason={mismatchReason}
            />
          )}
        </div>
        <ProvenanceBadge source={source} tooltip={sourceTooltip} />
      </div>
    </div>
  );
};
