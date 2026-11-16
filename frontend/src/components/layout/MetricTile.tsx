import * as React from "react";
import { cn } from "@/core/utils";

export interface MetricTileProps {
  icon?: React.ReactNode;
  label: React.ReactNode;
  value: React.ReactNode;
  badge?: React.ReactNode;
  subValue?: React.ReactNode;
  className?: string;
  variant?: "default" | "subtle";
}

export const MetricTile: React.FC<MetricTileProps> = ({
  icon,
  label,
  value,
  badge,
  subValue,
  className,
  variant = "default",
}) => (
  <div
    className={cn(
      "rounded-lg border p-3 flex flex-col justify-between text-sm transition-colors",
      variant === "default"
        ? "bg-ha-card border-ha-border"
        : "bg-ha-card-subtle border-ha-border/60",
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
    <div className="text-ha-text font-semibold text-sm truncate">{value}</div>
    {subValue && (
      <div className="text-[11px] text-ha-muted font-mono truncate mt-0.5">
        {subValue}
      </div>
    )}
  </div>
);
