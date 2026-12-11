import * as React from "react";
import { cn } from "@/core/utils";
import { ShieldAlert, ShieldCheck } from "@/components/ui/icons";
import type { FleetNode } from "@/features/fleet";
import { authenticityView } from "../copy";
import { TONE_TEXT } from "./StatusPill";

/** Shield beside the lock: a green check when the shop signed this board, a warning when the signature fails. */
export const GenuineBadge: React.FC<{ node: Pick<FleetNode, "authenticity">; className?: string }> = ({ node, className }) => {
  const view = authenticityView(node.authenticity);
  if (!view) return null;
  const Icon = view.genuine ? ShieldCheck : ShieldAlert;
  return (
    <span role="img" aria-label={view.label} title={view.label} className={cn("inline-flex shrink-0", TONE_TEXT[view.tone], className)}>
      <Icon className="h-4 w-4" />
    </span>
  );
};
