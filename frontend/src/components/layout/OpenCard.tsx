import * as React from "react";
import { cn } from "@/core/utils";

export interface OpenCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "subtle" | "ghost" | "warning" | "alert";
  padding?: "none" | "sm" | "default" | "lg";
}

export const OpenCard = React.forwardRef<HTMLDivElement, OpenCardProps>(
  ({ className, variant = "default", padding = "default", ...props }, ref) => {
    const variantStyles = {
      default: "bg-ha-card border-ha-border text-ha-text shadow-sm",
      subtle: "bg-ha-card-subtle border-ha-border/60 text-ha-text",
      ghost: "bg-transparent border-transparent text-ha-text",
      warning:
        "bg-gradient-to-br from-warn/10 via-ha-card to-ha-card border-warn/30 text-ha-text shadow-sm",
      alert: "bg-fault/10 border-fault/30 text-fault",
    };

    const paddingStyles = {
      none: "p-0",
      sm: "p-2.5 sm:p-3",
      default: "p-3.5 sm:p-[18px]",
      lg: "p-4 sm:p-6",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-xl border transition-all font-sans",
          variantStyles[variant],
          paddingStyles[padding],
          className
        )}
        {...props}
      />
    );
  }
);
OpenCard.displayName = "OpenCard";
