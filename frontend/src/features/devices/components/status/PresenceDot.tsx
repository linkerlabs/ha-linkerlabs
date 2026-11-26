import * as React from "react";
import { cn } from "@/core/utils";
import { StatusDot } from "@/components/ui/StatusDot";
import type { FleetNode } from "@/features/fleet";
import { presenceView } from "./presence";

/** Heartbeat dot: colour = state, pulse = the adapter is live (or busy). */
export const PresenceDot: React.FC<{ node: FleetNode; className?: string }> = ({ node, className }) => {
  const { tone, pulse, label } = presenceView(node);
  return <StatusDot tone={tone} pulse={pulse} label={label} className={cn("h-2.5 w-2.5", className)} />;
};
