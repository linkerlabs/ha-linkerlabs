import * as React from "react";
import { cn } from "@/core/utils";
import type { OtaState } from "@/features/fleet";
import { Progress } from "@/components/ui/progress";
import { Check, Loader2 } from "@/components/ui/icons";
import { OTA_STEPS, otaStepIndex } from "../copy";

interface OtaStepsProps {
  state: OtaState | undefined;
  progress: number;
  /** Trial length the adapter reported (`trial_remaining_s` on the node). */
  probationS?: number | null;
  /** The probation passed without a commit (`trial_extended`): the adapter waits for Wi-Fi, so there is no countdown. */
  extended?: boolean;
  compact?: boolean;
}

/**
 * Seconds spent in the trial step. The adapter reports the trial length once, at its start
 * (it does not stream a countdown), so we count real time since the step began against it.
 * No reported length = elapsed time only, never an invented total.
 */
function useTrialTimer(state: OtaState | undefined, probationS: number | null | undefined) {
  const active = state === "verifying_slot";
  const [run, setRun] = React.useState<{ startedAt: number; total: number | null } | null>(null);
  const [now, setNow] = React.useState(() => Date.now());

  // Start/stop with the step; tick once a second only while it runs.
  React.useEffect(() => {
    if (!active) {
      setRun(null);
      return undefined;
    }
    setRun((r) => r ?? { startedAt: Date.now(), total: null });
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [active]);

  // The reported length is captured once; later values (it is zeroed when the trial seals) are ignored.
  React.useEffect(() => {
    if (active && probationS && probationS > 0) {
      setRun((r) => (r && r.total === null ? { ...r, total: probationS } : r));
    }
  }, [active, probationS]);

  if (!run) return null;
  return { elapsed: Math.max(0, Math.floor((now - run.startedAt) / 1000)), total: run.total };
}

/** "18 s left" / "Almost done" / "12 s" (when no length was reported). */
function timerLabel(t: { elapsed: number; total: number | null }): string {
  if (t.total === null) return `${t.elapsed} s`;
  const left = t.total - t.elapsed;
  return left > 0 ? `${left} s left` : "Almost done";
}

/** Install progress as plain steps (compact: one line + bar, for the card footer). */
export const OtaSteps: React.FC<OtaStepsProps> = ({ state, progress, probationS, extended = false, compact = false }) => {
  const current = otaStepIndex(state);
  const step = OTA_STEPS[Math.max(0, Math.min(current, OTA_STEPS.length - 1))];
  const showBar = state === "flashing";
  const counted = useTrialTimer(state, extended ? null : probationS);
  const timer = extended && state === "verifying_slot" ? { label: "waiting for Wi-Fi" } : counted ? { label: timerLabel(counted) } : null;

  if (compact) {
    return (
      <div className="w-full min-w-0 space-y-1.5">
        <div className="flex items-center justify-between gap-2 text-sm">
          <span className="flex items-center gap-2 min-w-0 text-ha-text">
            <Loader2 className="h-4 w-4 animate-spin text-info shrink-0" />
            <span className="truncate">{step ? step.label : "Preparing"}…</span>
            {timer && <span className="text-ha-muted shrink-0 tabular-nums">· {timer.label}</span>}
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
    <div className="space-y-3">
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
              <span className={cn(active ? "text-ha-text font-medium" : done ? "text-ha-text" : "text-ha-muted")}>
                {s.label}
                {active && s.key === "install" ? ` (${Math.round(progress)}%)` : ""}
                {active && timer && s.key === "check" && (
                  <span className="font-normal text-info tabular-nums"> · {timer.label}</span>
                )}
              </span>
            </li>
          );
        })}
      </ol>
      {step && current >= 0 && current < OTA_STEPS.length && (
        <p className="text-sm text-ha-muted">{step.hint}</p>
      )}
    </div>
  );
};
