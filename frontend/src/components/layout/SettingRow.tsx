import * as React from "react";
import { cn } from "@/core/utils";

export interface SettingRowProps {
  /** Optional lead icon element */
  icon?: React.ReactNode;
  /** Primary title of the setting */
  title: React.ReactNode;
  /** Detailed description or explanation of what this setting does */
  description?: React.ReactNode;
  /** Optional status badge or indicator node */
  badge?: React.ReactNode;
  /** Control element rendered on the right side (Switch, Checkbox, Select, Button, Input) */
  children: React.ReactNode;
  /** Whether the row is disabled */
  disabled?: boolean;
  /** Optional container click handler (useful for whole-row toggle) */
  onClick?: () => void;
  /** Custom className applied to the row */
  className?: string;
  /** Whether to omit the bottom border */
  noBorder?: boolean;
}

/**
 * Standardized modular layout primitive for setting and configuration items.
 * Enforces unified spacing, high-contrast typography, and single-source styling.
 */
export const SettingRow: React.FC<SettingRowProps> = ({
  icon,
  title,
  description,
  badge,
  children,
  disabled = false,
  onClick,
  className,
  noBorder = false,
}) => {
  return (
    <div
      onClick={!disabled ? onClick : undefined}
      className={cn(
        "py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4",
        !noBorder && "border-b border-ha-border/60",
        disabled && "opacity-50 pointer-events-none",
        onClick && !disabled && "cursor-pointer hover:bg-ha-card-subtle/40 -mx-2 px-2 rounded-lg transition-colors",
        className
      )}
    >
      {/* Left side: Icon + Title + Description */}
      <div className="flex items-start gap-3 min-w-0 flex-1">
        {icon && (
          <div className="h-8 w-8 rounded-lg shrink-0 flex items-center justify-center border border-ha-border bg-ha-card-subtle text-ha-primary mt-0.5">
            {icon}
          </div>
        )}
        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs sm:text-sm font-semibold text-ha-text tracking-tight">
              {title}
            </span>
            {badge}
          </div>
          {description && (
            <p className="text-[11px] sm:text-xs text-ha-muted leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* Right side: Interactive Control */}
      <div className="shrink-0 flex items-center justify-end self-end sm:self-center">
        {children}
      </div>
    </div>
  );
};
