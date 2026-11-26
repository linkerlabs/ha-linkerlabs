import * as React from "react";
import { cn } from "@/core/utils";
import { TelemetrySlot } from "./TelemetrySlot";

export interface MetricTileProps {
  icon?: React.ReactNode;
  label: React.ReactNode;
  value: React.ReactNode;
  format?: (val: any) => React.ReactNode;
  unit?: string;
  badge?: React.ReactNode;
  subValue?: React.ReactNode;
  className?: string;
  variant?: "default" | "subtle";
}

export const MetricTile: React.FC<MetricTileProps> = ({
  icon,
  label,
  value,
  format,
  unit,
  badge,
  subValue,
  className,
  variant = "default",
}) => (
  <div
    className={cn(
      "rounded-xl border p-3 flex flex-col justify-between text-sm transition-colors shadow-xs",
      variant === "default"
        ? "bg-ha-card border-ha-border hover:border-ha-divider"
        : "bg-ha-card-subtle/50 border-ha-border/60 hover:border-ha-border",
      className
    )}
  >
    <div className="text-ha-muted text-xs font-medium flex items-center justify-between gap-1 mb-1">
      <span className="flex items-center gap-1.5 truncate">
        {icon}
        <span className="truncate">{label}</span>
      </span>
      {badge}
    </div>
    <div className="text-ha-text font-semibold text-sm truncate">
      {React.isValidElement(value) && !unit && !format ? (
        value
      ) : (
        <TelemetrySlot value={value} format={format} unit={unit} />
      )}
    </div>
    {subValue && (
      <div className="text-xs text-ha-muted font-mono truncate mt-0.5">
        {subValue}
      </div>
    )}
  </div>
);
