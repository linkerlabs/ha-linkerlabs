import * as React from "react";
import { cn } from "@/core/utils";
import { formatBytes } from "@/core/utils/formatters";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { useNode } from "@/store/selectors";
import { OpenModal } from "@/components/layout";
import { Button, buttonVariants } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { AlertTriangle, Check, CheckCircle2, Download, FileText, Info, Loader2 } from "@/components/ui/icons";
import { FAILURE_HINT } from "@/features/devices/copy";
import { buildSupportReport } from "@/features/devices/diagnostics/supportReport";
import { CountdownRing } from "./components/CountdownRing";
import { useNow } from "./hooks/useNow";
import {
  DEFAULT_DURATION,
  DURATIONS,
  DURATION_HINT,
  captureFraction,
  captureSecondsLeft,
  isActive,
  minutesLeft,
  restartBlockedReason,
  stageOf,
  startBlockedReason,
  stepViews,
  type Duration,
} from "./model";

/**
 * "Collect diagnostics": choose a window, watch it run, download one zip, attach it to an issue.
 * The job runs on the server and is followed by the store, so closing this dialog never stops it (the Diagnostics
 * button shows it running) and reopening it, or reloading the page, picks it up again.
 */
export const CollectDialog: React.FC<{ nodeId: string; onClose: () => void }> = ({ nodeId, onClose }) => {
  const node = useNode(nodeId);
  const hass = useOpenHVACStore((s) => s.hass);
  const job = useOpenHVACStore((s) => (node ? s.supportJobs[node.entry_id] : undefined));
  const startSupport = useOpenHVACStore((s) => s.startSupport);
  const watchSupport = useOpenHVACStore((s) => s.watchSupport);
  const cancelSupport = useOpenHVACStore((s) => s.cancelSupport);
  const forgetSupport = useOpenHVACStore((s) => s.forgetSupport);
  const fetchActivity = useOpenHVACStore((s) => s.fetchActivity);

  const [duration, setDuration] = React.useState<Duration>(DEFAULT_DURATION);
  const [restartFirst, setRestartFirst] = React.useState(false);
  const [starting, setStarting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const now = useNow(!!job && (isActive(job) || job.phase === "ready"));

  const entryId = node?.entry_id;
  React.useEffect(() => {
    if (node) void watchSupport(node);
    // Follow the adapter's job once when the dialog opens; `node` changes on every telemetry tick.
  }, [entryId]);

  if (!node) return null;

  const stage = stageOf(job);
  const blocked = startBlockedReason(node, job);
  const restartBlocked = restartBlockedReason(node);
  const restart = restartFirst && !restartBlocked;

  const start = async () => {
    setStarting(true);
    setError(null);
    // The panel's readable report goes into the bundle: built from what the panel shows now.
    const activity = await fetchActivity(node.entry_id, { limit: 60 });
    const failure = await startSupport(node, duration, buildSupportReport(node, hass, activity), restart);
    setStarting(false);
    if (failure) setError(failure);
  };

  let body: React.ReactNode;
  let footer: React.ReactNode;

  if (stage === "options") {
    body = (
      <div className="space-y-4">
        <p className="text-sm text-ha-muted">
          Collects what a maintainer needs to understand a problem: the adapter's state, its own diagnostic log for a
          few seconds, and this integration's activity, in one file you can attach to an issue.
        </p>
        {job?.phase === "expired" && (
          <p className="flex gap-2 text-sm text-ha-muted">
            <Info className="h-4 w-4 shrink-0 mt-0.5 text-info" />
            The last file is no longer kept. Collect it again.
          </p>
        )}
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium mb-1">How long should the log be recorded?</legend>
          <div className="grid grid-cols-3 gap-2">
            {DURATIONS.map((d) => (
              <label
                key={d}
                className={cn(
                  "cursor-pointer rounded-lg border px-3 py-2.5 text-center transition-colors",
                  "border-ha-border hover:border-ha-primary has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ha-primary",
                  duration === d && "border-ha-primary bg-ha-card-subtle/60"
                )}
              >
                <input
                  type="radio"
                  name="duration"
                  className="sr-only"
                  checked={duration === d}
                  onChange={() => setDuration(d)}
                />
                <span className="block text-sm font-medium">{d} s</span>
                <span className="block text-xs text-ha-muted">{DURATION_HINT[d]}</span>
              </label>
            ))}
          </div>
          <p className="text-xs text-ha-muted">
            Try the problem again while it records. Verbose logging is switched on for the recording and off again
            afterwards.
          </p>
        </fieldset>
        <label
          className={cn(
            "flex items-start gap-3 rounded-lg border border-ha-border px-3 py-2.5",
            restartBlocked ? "opacity-60" : "cursor-pointer"
          )}
        >
          <Switch checked={restart} disabled={!!restartBlocked} onCheckedChange={setRestartFirst} className="mt-0.5" />
          <span className="text-sm">
            <span className="font-medium">Restart the adapter first</span>
            <span className="block text-ha-muted">
              {restartBlocked ??
                "Records its startup too, which helps when the problem happens at power-up. Adds about 15 seconds; your AC keeps running and its control pauses briefly."}
            </span>
          </span>
        </label>
        {node.is_online === false && (
          <p className="flex gap-2 text-sm text-warn">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
            The adapter is offline, so the file will only hold what Home Assistant knows.
          </p>
        )}
        <details className="rounded-lg border border-ha-border px-3 py-2 text-sm">
          <summary className="cursor-pointer font-medium">What goes into the file</summary>
          <ul className="mt-2 list-disc pl-5 space-y-1 text-ha-muted">
            <li>The adapter's state, firmware, recipe, setup and everything it reports.</li>
            <li>Its diagnostic log for the chosen time, and Home Assistant's log lines about this integration.</li>
            <li>The integration's activity trail, versions and open Repairs.</li>
            <li>The readable report from the Diagnostics tab.</li>
          </ul>
          <p className="mt-2">
            <span className="font-medium">Removed:</span> IP addresses, Wi-Fi network names (also the neighbours' that the
            adapter sees), passwords and tokens, your adapter's name, area and notes.{" "}
            <span className="font-medium">Kept, so the adapter can be identified:</span> its MAC address and serial number.
          </p>
        </details>
        {(blocked || error) && <p className="text-sm text-fault">{blocked ?? error}</p>}
      </div>
    );
    footer = (
      <>
        <Button variant="ghost" onClick={onClose}>
          Close
        </Button>
        <Button onClick={start} isLoading={starting} loadingText="Starting…" disabled={!!blocked}>
          Collect diagnostics
        </Button>
      </>
    );
  } else if (stage === "running" && job) {
    const steps = stepViews(job, now);
    body = (
      <div className="space-y-4">
        <p className="text-sm text-ha-muted" aria-live="polite">
          {job.phase === "capturing"
            ? "Recording the adapter's diagnostic log. Try the problem again now."
            : job.phase === "packaging"
              ? "Almost done: packing the file and removing private details."
              : "Reading the adapter's state."}
        </p>
        <ol className="space-y-3">
          {steps.map((s) => (
            <li key={s.key} className="flex items-center gap-3 min-h-8">
              {s.key === "capturing" && s.state === "active" ? (
                <CountdownRing fraction={captureFraction(job, now)} secondsLeft={captureSecondsLeft(job, now)} />
              ) : (
                <span className="flex h-8 w-8 items-center justify-center shrink-0">
                  {s.state === "done" ? (
                    <Check className="h-5 w-5 text-ok" />
                  ) : s.state === "active" ? (
                    <Loader2 className="h-5 w-5 animate-spin text-info" />
                  ) : (
                    <span className="h-2 w-2 rounded-full bg-ha-divider" />
                  )}
                </span>
              )}
              <span className={cn("text-sm", s.state === "pending" && "text-ha-muted")}>
                {s.label}
                {s.detail && s.key !== "capturing" && <span className="text-ha-muted tabular-nums"> · {s.detail}</span>}
              </span>
            </li>
          ))}
        </ol>
        <p className="text-xs text-ha-muted">You can close this window; it keeps running and the Diagnostics tab shows it.</p>
      </div>
    );
    footer = (
      <>
        <Button variant="ghost" onClick={() => void cancelSupport(node)}>
          Cancel collection
        </Button>
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
      </>
    );
  } else if (stage === "ready" && job) {
    const left = minutesLeft(job, now);
    body = (
      <div className="space-y-4">
        <div className="flex gap-3">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-ok" />
          <div className="space-y-0.5 min-w-0">
            <p className="text-sm font-medium">Your file is ready</p>
            <p className="text-sm text-ha-muted break-all">
              {job.filename} · {formatBytes(job.size_bytes)}
              {left !== null && ` · kept for ${left} more minute${left === 1 ? "" : "s"}`}
            </p>
          </div>
        </div>
        <ol className="space-y-3 text-sm">
          <li className="flex items-center justify-between gap-3">
            <span>1. Download it</span>
            <a
              href={job.download_url}
              download={job.filename ?? undefined}
              className={cn(buttonVariants({ variant: "default", size: "sm" }), "gap-2")}
            >
              <Download className="h-4 w-4" />
              Download
            </a>
          </li>
          <li className="flex items-center justify-between gap-3">
            <span>2. Open the issue form</span>
            <a
              href={job.issue_url}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Open on GitHub
            </a>
          </li>
          <li className="text-ha-muted">3. Drag the file into the "Diagnostics file" field and send the issue.</li>
        </ol>
        <details className="rounded-lg border border-ha-border px-3 py-2 text-sm">
          <summary className="cursor-pointer font-medium">What is inside ({job.files.length} files)</summary>
          <ul className="mt-2 space-y-1 max-h-40 overflow-y-auto">
            {job.files.map((f) => (
              <li key={f.name} className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 min-w-0">
                  <FileText className="h-4 w-4 shrink-0 text-ha-muted" />
                  <span className="truncate font-mono text-xs">{f.name}</span>
                </span>
                <span className="text-xs text-ha-muted tabular-nums shrink-0">{formatBytes(f.size)}</span>
              </li>
            ))}
          </ul>
        </details>
      </div>
    );
    footer = (
      <>
        <Button
          variant="ghost"
          onClick={() => {
            forgetSupport(node);
          }}
        >
          Collect again
        </Button>
        <Button onClick={onClose}>Done</Button>
      </>
    );
  } else {
    body = (
      <div className="flex gap-3">
        <AlertTriangle className="h-6 w-6 shrink-0 text-fault" />
        <div className="space-y-1">
          <p className="text-sm font-medium">The diagnostics couldn't be collected</p>
          <p className="text-sm text-ha-muted">{FAILURE_HINT[job?.error ?? "unknown"]}</p>
        </div>
      </div>
    );
    footer = (
      <>
        <Button variant="ghost" onClick={onClose}>
          Close
        </Button>
        <Button onClick={() => forgetSupport(node)}>Try again</Button>
      </>
    );
  }

  return (
    <OpenModal
      open
      onOpenChange={(open) => !open && onClose()}
      size="md"
      icon={<FileText className="h-5 w-5" />}
      title="Collect diagnostics"
      subtitle={stage === "options" ? "One file for a bug report" : undefined}
      footer={<div className="flex flex-wrap justify-end gap-2 w-full">{footer}</div>}
    >
      <div className="py-2">{body}</div>
    </OpenModal>
  );
};
