import * as React from "react";
import { cn } from "@/core/utils";

export interface SectionHeaderProps {
  icon?: React.ReactNode;
  title: string;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  icon,
  title,
  badge,
  actions,
  className,
}) => (
  <div
    className={cn(
      "flex items-center justify-between gap-2 mb-2.5 select-none",
      className
    )}
  >
    <div className="flex items-center gap-1.5 text-xs font-bold text-ha-muted uppercase tracking-wider">
      {icon}
      <span>{title}</span>
      {badge}
    </div>
    {actions && <div className="flex items-center gap-2">{actions}</div>}
  </div>
);
