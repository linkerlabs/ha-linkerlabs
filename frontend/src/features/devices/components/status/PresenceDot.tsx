import * as React from "react";
import { cn } from "@/core/utils";
import type { FleetNode } from "@/features/fleet";
import { presenceView } from "./presence";

const TONE_BG: Record<string, string> = {
  ok: "bg-ok text-ok",
  info: "bg-info text-info",
  warn: "bg-warn text-warn",
  fault: "bg-fault text-fault",
  muted: "bg-ha-muted text-ha-muted",
};

/** Heartbeat dot: colour = state, pulse = the adapter is live (or busy). */
export const PresenceDot: React.FC<{ node: FleetNode; className?: string }> = ({ node, className }) => {
  const { tone, pulse, label } = presenceView(node);
  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      data-pulse={pulse}
      className={cn("presence-dot inline-block h-2.5 w-2.5 shrink-0 rounded-full", TONE_BG[tone], className)}
    />
  );
};
