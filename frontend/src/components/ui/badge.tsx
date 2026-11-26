import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/core/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
        outline: "text-foreground border-border",
        online:
          "border-ok/30 bg-ok/10 text-ok font-medium",
        offline:
          "border-fault/30 bg-fault/10 text-fault font-medium",
        flashing:
          "border-info/40 bg-info/15 text-info animate-pulse font-medium",
        slot:
          "border-info/30 bg-info/10 text-info font-mono text-xs",
        brand:
          "border-info/30 bg-info/10 text-info font-semibold tracking-wider text-xs",
        version:
          "border-ha-border bg-ha-card-subtle text-ha-text font-mono text-xs",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
