import * as React from "react";
import { cn, toNumber } from "@/core/utils";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { AlertCircle, AlertTriangle, CheckCircle2, Loader2, X } from "@/components/ui/icons";
import type { FleetNode, OtaState } from "@/features/fleet";
import { ACTION_COPY } from "../copy";
import { OtaSteps } from "./OtaSteps";
import type { Tone } from "../copy";

const CANCELLABLE: OtaState[] = ["preflight", "downloading", "verifying", "flashing"];

interface RunResult {
  tone: Extract<Tone, "ok" | "warn" | "fault">;
  title: string;
  detail?: string;
}

/** What to tell the user once an install ends. Reads only backend-reported fields. */
function otaResult(node: FleetNode): RunResult | null {
  if (node.ota_state === "failed") {
    return {
      tone: "fault",
      title: "The update didn't finish",
      detail: node.fail_reason || node.status_message || undefined,
    };
  }
  if (node.ota_state === "completed") {
    if (node.flash_status === "rolled_back") {
      return {
        tone: "warn",
        title: "The adapter went back to the previous version",
        detail: "The new version didn't pass its checks, so nothing was changed.",
      };
    }
    if (node.ac_response === "none") {
      return {
        tone: "warn",
        title: "Installed, but your AC isn't answering",
        detail: "Check the cable and that the AC brand matches your unit.",
      };
    }
    return { tone: "ok", title: "Update installed" };
  }
  return null; // cancelled or unknown: say nothing rather than guess
}

/**
 * Remembers how the last run in this session ended. Triggered by the in-progress flag falling,
 * so a stale "completed" from before the page loaded never produces a banner.
 */
function useFinishedRun(node: FleetNode) {
  const [result, setResult] = React.useState<RunResult | null>(null);
  const latest = React.useRef(node);
  latest.current = node;
  const wasBusy = React.useRef(node.ota_in_progress);

  React.useEffect(() => {
    if (node.ota_in_progress) setResult(null);
    else if (wasBusy.current) setResult(otaResult(latest.current));
    wasBusy.current = node.ota_in_progress;
  }, [node.ota_in_progress]);

  return { result, dismiss: () => setResult(null) };
}

const TONE_BOX: Record<RunResult["tone"], string> = {
  ok: "border-ok/30 bg-ok/10",
  warn: "border-warn/30 bg-warn/10",
  fault: "border-fault/30 bg-fault/10",
};
const TONE_ICON = { ok: CheckCircle2, warn: AlertTriangle, fault: AlertCircle } as const;
const TONE_TEXT = { ok: "text-ok", warn: "text-warn", fault: "text-fault" } as const;

/**
 * Everything the adapter is doing right now, in one place at the top of the details:
 * firmware install (steps + bar), restart / go-back, connection changes, and the outcome.
 * OTA and maintenance actions are read from their own fields and never merged.
 */
export const FirmwareProgress: React.FC<{ node: FleetNode }> = ({ node }) => {
  const cancelFlash = useOpenHVACStore((s) => s.cancelFlash);
  const { result, dismiss } = useFinishedRun(node);
  const ref = React.useRef<HTMLDivElement>(null);

  const recipeBusy = node.recipe?.state === "applying" || node.recipe?.state === "awaiting_ac";
  const active = node.ota_in_progress || Boolean(node.action_in_progress) || recipeBusy;

  // Bring the panel into view when something starts (the pane scrolls once it is long).
  React.useEffect(() => {
    if (active || result) ref.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [active, result]);

  if (!active && !result) return null;

  if (node.ota_in_progress) {
    return (
      <div ref={ref} className="rounded-lg border border-info/30 bg-info/5 p-3 space-y-3" role="status">
        <div className="flex items-center justify-between gap-3">
          <h4 className="text-sm font-medium">Updating firmware</h4>
          {node.ota_state && CANCELLABLE.includes(node.ota_state) && (
            <Button variant="ghost" size="sm" onClick={() => cancelFlash(node.entry_id)}>
              Cancel
            </Button>
          )}
        </div>
        <OtaSteps state={node.ota_state} progress={node.ota_progress} probationS={toNumber(node.advanced_telemetry?.trial_remaining_s)} />
        {node.ota_state === "flashing" && <Progress value={node.ota_progress} className="h-1.5 border-0" />}
        <p className="text-xs text-ha-muted">Keep the adapter powered. Your AC keeps running.</p>
      </div>
    );
  }

  if (node.action_in_progress) {
    const label = (node.action_state && ACTION_COPY[node.action_state]) || "Working";
    const pct = node.action_progress ?? 0;
    return (
      <div ref={ref} className="rounded-lg border border-info/30 bg-info/5 p-3 space-y-2" role="status">
        <p className="flex items-center gap-2 text-sm font-medium">
          <Loader2 className="h-4 w-4 animate-spin text-info" />
          {label}…
        </p>
        {pct > 0 && <Progress value={pct} className="h-1.5 border-0" />}
      </div>
    );
  }

  if (recipeBusy) {
    return (
      <div ref={ref} className="rounded-lg border border-info/30 bg-info/5 p-3" role="status">
        <p className="flex items-center gap-2 text-sm font-medium">
          <Loader2 className="h-4 w-4 animate-spin text-info" />
          {node.recipe?.state === "awaiting_ac" ? "Waiting for your AC to answer…" : "Applying connection settings…"}
        </p>
      </div>
    );
  }

  const Icon = TONE_ICON[result!.tone];
  return (
    <div
      ref={ref}
      role="status"
      className={cn("flex items-start gap-3 rounded-lg border p-3", TONE_BOX[result!.tone])}
    >
      <Icon className={cn("h-5 w-5 shrink-0 mt-0.5", TONE_TEXT[result!.tone])} />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">{result!.title}</p>
        {result!.detail && <p className="text-sm text-ha-muted">{result!.detail}</p>}
      </div>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss"
        className="allow-offline shrink-0 p-1 rounded text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};
