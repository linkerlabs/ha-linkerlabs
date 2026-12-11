import * as React from "react";
import { cn } from "@/core/utils";

export interface SwitchProps {
  /** Controlled checked/active state */
  checked?: boolean;
  /** Callback triggered when checked state changes */
  onCheckedChange?: (checked: boolean) => void;
  /** Whether the switch is disabled */
  disabled?: boolean;
  /** Optional element ID */
  id?: string;
  /** Size tier ('default' or 'sm') */
  size?: "default" | "sm";
  /** Optional custom color variant for active state */
  activeColorClass?: string;
  /** Custom className applied to the root switch track */
  className?: string;
  /** Accessibility label */
  "aria-label"?: string;
}

/**
 * Preact-native, accessible Toggle Switch primitive for LinkerLabs OpenHVAC.
 * Built with smooth sliding thumb animations and strict theme token consumption.
 */
export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  (
    {
      checked = false,
      onCheckedChange,
      disabled = false,
      id,
      size = "default",
      activeColorClass = "bg-ha-primary border-ha-primary",
      className,
      "aria-label": ariaLabel,
    },
    ref
  ) => {
    const handleToggle = () => {
      if (disabled) return;
      onCheckedChange?.(!checked);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
      if (disabled) return;
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        onCheckedChange?.(!checked);
      }
    };

    const isSmall = size === "sm";

    return (
      <button
        ref={ref}
        type="button"
        id={id}
        role="switch"
        aria-checked={checked}
        aria-disabled={disabled}
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        className={cn(
          "peer relative inline-flex shrink-0 cursor-pointer items-center rounded-full border transition-colors select-none",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary focus-visible:ring-offset-1 focus-visible:ring-offset-ha-card",
          isSmall ? "h-4 w-7 border-transparent" : "h-5 w-9 border-transparent",
          checked
            ? activeColorClass
            : "bg-ha-card-subtle border-ha-border hover:border-ha-border/80",
          disabled && "cursor-not-allowed opacity-50",
          className
        )}
      >
        <span
          className={cn(
            "pointer-events-none block rounded-full bg-white shadow-sm ring-0 transition-transform duration-150 ease-in-out",
            isSmall
              ? cn("h-3 w-3", checked ? "translate-x-3.5" : "translate-x-0.5")
              : cn("h-4 w-4", checked ? "translate-x-[18px]" : "translate-x-0.5")
          )}
        />
      </button>
    );
  }
);

Switch.displayName = "Switch";
