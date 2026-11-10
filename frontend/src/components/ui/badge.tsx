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
          "border-emerald-500/30 bg-emerald-500/10 text-emerald-400 font-medium",
        offline:
          "border-rose-500/30 bg-rose-500/10 text-rose-400 font-medium",
        flashing:
          "border-sky-500/40 bg-sky-500/15 text-sky-300 animate-pulse font-medium",
        slot:
          "border-cyan-500/30 bg-cyan-500/10 text-cyan-400 font-mono text-[11px]",
        brand:
          "border-indigo-500/30 bg-indigo-500/10 text-indigo-300 font-semibold tracking-wider text-[11px]",
        version:
          "border-slate-700 bg-slate-800/80 text-slate-300 font-mono text-[11px]",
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
