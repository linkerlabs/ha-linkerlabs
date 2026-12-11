import * as React from "react";
import { cn } from "@/core/utils";
import { OpenHvacMark } from "@/components/ui/OpenHvacMark";
import type { FleetNode } from "@/features/fleet";
import { PresenceDot } from "./PresenceDot";

/**
 * Product tile for a device: the OpenHVAC mark with the live heartbeat as a corner badge.
 * Every managed node passed the backend's hardware-signature gate, so the mark always applies.
 */
export const DeviceAvatar: React.FC<{ node: FleetNode; className?: string }> = ({ node, className }) => {
  const offline = node.is_online === false || node.health === "offline";
  return (
    <span
      className={cn(
        "relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl",
        // Quiet tile so only the mark stands out.
        "bg-ha-card-subtle/40 border border-ha-divider/60",
        offline ? "text-ha-muted" : "text-ha-text",
        className
      )}
    >
      <OpenHvacMark className="h-4" />
      <PresenceDot
        node={node}
        className="absolute -bottom-1 -right-1 ring-2 ring-ha-card box-content"
      />
    </span>
  );
};
