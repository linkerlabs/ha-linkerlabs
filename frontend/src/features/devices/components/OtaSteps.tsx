import * as React from "react";
import { cn } from "@/core/utils";
import type { OtaState } from "@/features/fleet";
import { Progress } from "@/components/ui/progress";
import { Check, Loader2 } from "@/components/ui/icons";
import { OTA_STEPS, otaStepIndex } from "../copy";

interface OtaStepsProps {
  state: OtaState | undefined;
  progress: number;
  compact?: boolean;
}

/** Install progress as plain steps (compact: one line + bar, for the card footer). */
export const OtaSteps: React.FC<OtaStepsProps> = ({ state, progress, compact = false }) => {
  const current = otaStepIndex(state);
  const step = OTA_STEPS[Math.max(0, Math.min(current, OTA_STEPS.length - 1))];
  const showBar = state === "flashing";

  if (compact) {
    return (
      <div className="w-full min-w-0 space-y-1.5">
        <div className="flex items-center justify-between gap-2 text-sm">
          <span className="flex items-center gap-2 min-w-0 text-ha-text">
            <Loader2 className="h-4 w-4 animate-spin text-info shrink-0" />
            <span className="truncate">{step ? step.label : "Preparing"}…</span>
          </span>
          <span className="text-xs text-ha-muted shrink-0">
            Step {Math.max(1, current + 1)} of {OTA_STEPS.length}
          </span>
        </div>
        {showBar && <Progress value={progress} className="h-1.5 border-0" />}
      </div>
    );
  }

  return (
    <ol className="space-y-2.5">
      {OTA_STEPS.map((s, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={s.key} className="flex items-center gap-3 text-sm">
            <span
              className={cn(
                "h-6 w-6 rounded-full flex items-center justify-center shrink-0 border",
                done && "bg-ok text-primary-foreground border-ok",
                active && "border-info text-info",
                !done && !active && "border-ha-border text-ha-muted"
              )}
            >
              {done ? (
                <Check className="h-4 w-4" />
              ) : active ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <span className="text-xs">{i + 1}</span>
              )}
            </span>
            <span
              className={cn(
                active ? "text-ha-text font-medium" : done ? "text-ha-text" : "text-ha-muted"
              )}
            >
              {s.label}
              {active && s.key === "install" ? ` (${Math.round(progress)}%)` : ""}
            </span>
          </li>
        );
      })}
    </ol>
  );
};
