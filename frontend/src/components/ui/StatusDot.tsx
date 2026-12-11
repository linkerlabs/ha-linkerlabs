import * as React from "react";
import { cn } from "@/core/utils";

export type DotTone = "ok" | "info" | "warn" | "fault" | "muted";
export type DotPulse = "none" | "slow" | "fast";

const TONE: Record<DotTone, string> = {
  ok: "bg-ok text-ok",
  info: "bg-info text-info",
  warn: "bg-warn text-warn",
  fault: "bg-fault text-fault",
  muted: "bg-ha-muted text-ha-muted",
};

export interface StatusDotProps {
  tone: DotTone;
  /** Heartbeat ring: "slow" = alive, "fast" = busy. Only for things that are live. */
  pulse?: DotPulse;
  /** Accessible name; omit when the dot sits next to text that already says it. */
  label?: string;
  className?: string;
}

/** The one dot used everywhere (presence badge, healthy values, build kind). */
export const StatusDot: React.FC<StatusDotProps> = ({ tone, pulse = "none", label, className }) => (
  <span
    role={label ? "img" : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : true}
    title={label}
    data-pulse={pulse}
    className={cn("presence-dot inline-block h-2 w-2 shrink-0 rounded-full", TONE[tone], className)}
  />
);
