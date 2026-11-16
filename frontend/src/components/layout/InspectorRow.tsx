import * as React from "react";
import { cn } from "@/core/utils";

export interface InspectorRowProps {
  label: string;
  value: React.ReactNode;
  status?: "normal" | "success" | "warning" | "error" | "info" | "muted";
  title?: string;
  className?: string;
}

export const InspectorRow: React.FC<InspectorRowProps> = ({
  label,
  value,
  status = "normal",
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
        "flex items-center justify-between gap-2 text-[11px] leading-tight py-0.5",
        className
      )}
      title={title}
    >
      <span className="text-ha-muted shrink-0 select-none">{label}:</span>
      <div
        className={cn(
          "font-mono text-right truncate max-w-[65%]",
          statusColors[status]
        )}
      >
        {value}
      </div>
    </div>
  );
};
