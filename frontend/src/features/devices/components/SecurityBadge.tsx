import * as React from "react";
import { cn } from "@/core/utils";
import { Lock, LockOpen } from "@/components/ui/icons";
import type { FleetNode } from "@/features/fleet";
import { securityView } from "../copy";
import { TONE_TEXT } from "./StatusPill";

/** Lock beside the device name: whether Home Assistant holds a security key for the adapter. */
export const SecurityBadge: React.FC<{ node: Pick<FleetNode, "has_security_key" | "health">; className?: string }> = ({
  node,
  className,
}) => {
  const view = securityView(node.has_security_key, node.health);
  if (!view) return null;
  const Icon = view.secured ? Lock : LockOpen;
  return (
    <span
      role="img"
      aria-label={view.label}
      title={view.label}
      className={cn("inline-flex shrink-0", TONE_TEXT[view.tone], className)}
    >
      <Icon className="h-4 w-4" />
    </span>
  );
};
