import * as React from "react";
import { Check } from "@/components/ui/icons";
import { cn } from "@/core/utils";

export interface CheckboxProps {
  /** Controlled checked state */
  checked?: boolean;
  /** Callback triggered when checked state changes */
  onCheckedChange?: (checked: boolean) => void;
  /** Whether the checkbox is disabled */
  disabled?: boolean;
  /** Optional element ID */
  id?: string;
  /** Optional title or label node */
  label?: React.ReactNode;
  /** Optional secondary description node */
  description?: React.ReactNode;
  /** Custom className applied to the root container */
  className?: string;
  /** Custom className applied to the checkbox box element */
  boxClassName?: string;
  /** Accessibility label */
  "aria-label"?: string;
}

/**
 * Preact-native, accessible Checkbox primitive for LinkerLabs OpenHVAC.
 * Conforms to centralized theme tokens (--ha-card, --ha-border, --ha-primary, --ha-text).
 */
export const Checkbox = React.forwardRef<HTMLDivElement, CheckboxProps>(
  (
    {
      checked = false,
      onCheckedChange,
      disabled = false,
      id,
      label,
      description,
      className,
      boxClassName,
      "aria-label": ariaLabel,
    },
    ref
  ) => {
    const handleToggle = () => {
      if (disabled) return;
      onCheckedChange?.(!checked);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (disabled) return;
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        onCheckedChange?.(!checked);
      }
    };

    const box = (
      <div
        ref={ref}
        id={id}
        role="checkbox"
        aria-checked={checked}
        aria-disabled={disabled}
        aria-label={ariaLabel || (typeof label === "string" ? label : undefined)}
        tabIndex={disabled ? -1 : 0}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        className={cn(
          "h-4 w-4 shrink-0 rounded border transition-colors select-none",
          "flex items-center justify-center cursor-pointer",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary focus-visible:ring-offset-1 focus-visible:ring-offset-ha-card",
          checked
            ? "bg-ha-primary border-ha-primary text-primary-foreground shadow-xs"
            : "bg-ha-card border-ha-border text-transparent hover:border-ha-border/90",
          disabled && "cursor-not-allowed opacity-50 border-ha-border bg-ha-card-subtle",
          boxClassName
        )}
      >
        <Check
          className={cn(
            "h-3 w-3 stroke-[3] transition-transform duration-100",
            checked ? "scale-100 opacity-100" : "scale-50 opacity-0"
          )}
        />
      </div>
    );

    if (!label && !description) {
      return box;
    }

    return (
      <div
        onClick={handleToggle}
        className={cn(
          "flex items-start gap-2.5 select-none",
          disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer",
          className
        )}
      >
        <div className="pt-0.5">{box}</div>
        <div className="space-y-0.5">
          {label && (
            <label className="text-xs font-medium text-ha-text leading-tight block cursor-pointer">
              {label}
            </label>
          )}
          {description && (
            <p className="text-xs text-ha-muted leading-relaxed block">
              {description}
            </p>
          )}
        </div>
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";
