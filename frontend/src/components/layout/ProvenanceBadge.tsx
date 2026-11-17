import * as React from "react";
import { cn } from "@/core/utils";

export type DataProvenance = "telemetry" | "entity" | "cached" | "config";

export interface ProvenanceBadgeProps {
  source?: DataProvenance;
  tooltip?: string;
  className?: string;
}

/**
 * Reusable data provenance indicator.
 * Subtly highlights when a metric is falling back to a Home Assistant periodic entity
 * or cached state rather than streaming live from the ESP32 telemetry RPC socket.
 */
export const ProvenanceBadge: React.FC<ProvenanceBadgeProps> = ({
  source = "telemetry",
  tooltip,
  className,
}) => {
  if (source === "telemetry" || source === "config") {
    return null;
  }

  if (source === "entity") {
    return (
      <span
        className={cn(
          "inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-sans font-medium uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/25 shrink-0 select-none cursor-help",
          className
        )}
        title={
          tooltip ||
          "Fallback: Sourced from Home Assistant periodic entity (not live RPC telemetry)"
        }
      >
        HA Entity
      </span>
    );
  }

  if (source === "cached") {
    return (
      <span
        className={cn(
          "inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-sans font-medium uppercase tracking-wider bg-ha-card-subtle text-ha-muted border border-ha-border shrink-0 select-none cursor-help",
          className
        )}
        title={tooltip || "Cached: Sourced from previous telemetry snapshot"}
      >
        Cached
      </span>
    );
  }

  return null;
};
