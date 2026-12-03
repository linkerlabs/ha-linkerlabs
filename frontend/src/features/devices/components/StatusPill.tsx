import * as React from "react";
import { cn } from "@/core/utils";
import type { NodeHealth } from "@/features/fleet";
import { HEALTH_COPY, type Tone } from "../copy";

export const TONE_TEXT: Record<Tone, string> = {
  ok: "text-ok",
  info: "text-info",
  warn: "text-warn",
  fault: "text-fault",
  muted: "text-ha-muted",
};

const TONE_PILL: Record<Tone, string> = {
  ok: "bg-ok/10 text-ok",
  info: "bg-info/10 text-info",
  warn: "bg-warn/15 text-warn",
  fault: "bg-fault/10 text-fault",
  muted: "bg-ha-card-subtle text-ha-muted",
};

/** The single status indicator per device. Motion only while work is in progress. */
export const StatusPill: React.FC<{ health: NodeHealth; label?: string; className?: string; dot?: boolean }> = ({
  health,
  label: labelOverride,
  className,
  dot = true,
}) => {
  const { label: defaultLabel, tone } = HEALTH_COPY[health] ?? HEALTH_COPY.offline;
  const label = labelOverride ?? defaultLabel;
  const busy = health === "updating" || health === "verifying" || health === "maintenance" || health === "securing";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        TONE_PILL[tone],
        className
      )}
    >
      {dot && <span className={cn("h-2 w-2 rounded-full bg-current", busy && "animate-pulse")} aria-hidden />}
      {label}
    </span>
  );
};
