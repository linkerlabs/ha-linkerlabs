import * as React from "react";
import { cn } from "@/core/utils";

export interface BannerBoxProps {
  variant?: "warning" | "error" | "info" | "success";
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

export const BannerBox: React.FC<BannerBoxProps> = ({
  variant = "warning",
  icon,
  title,
  description,
  actions,
  className,
}) => {
  const styles = {
    warning: "bg-warn/10 border-warn/30 text-warn",
    error: "bg-fault/10 border-fault/30 text-fault",
    info: "bg-info/10 border-info/30 text-info",
    success: "bg-ok/10 border-ok/30 text-ok",
  };

  return (
    <div
      className={cn(
        "rounded-xl border p-3.5 sm:p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-sans",
        styles[variant],
        className
      )}
    >
      <div className="flex items-start gap-3 min-w-0">
        {icon && <div className="shrink-0 mt-0.5 sm:mt-0">{icon}</div>}
        <div className="min-w-0 flex-1">
          <div className="text-sm font-semibold">{title}</div>
          {description && (
            <div className="text-xs opacity-90 mt-0.5">{description}</div>
          )}
        </div>
      </div>
      {actions && (
        <div className="shrink-0 flex items-center gap-2 self-start sm:self-center">
          {actions}
        </div>
      )}
    </div>
  );
};
