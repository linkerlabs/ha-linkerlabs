import * as React from "react";
import { cn } from "@/core/utils";

export interface CardHeaderLockupProps {
  icon?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const CardHeaderLockup: React.FC<CardHeaderLockupProps> = ({
  icon,
  title,
  subtitle,
  actions,
  className,
  onClick,
}) => (
  <div
    onClick={onClick}
    className={cn(
      "flex items-center justify-between gap-3 select-none",
      onClick && "cursor-pointer hover:opacity-90 transition-opacity",
      className
    )}
  >
    <div className="flex items-center gap-3 min-w-0 flex-1">
      {icon && <div className="shrink-0">{icon}</div>}
      <div className="min-w-0 flex-1">
        <div className="text-sm sm:text-base font-semibold text-ha-text tracking-tight truncate">
          {title}
        </div>
        {subtitle && (
          <div className="text-[11px] sm:text-xs text-ha-muted mt-0.5 truncate">
            {subtitle}
          </div>
        )}
      </div>
    </div>
    {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
  </div>
);
