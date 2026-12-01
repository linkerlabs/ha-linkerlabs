import type { FleetNode, SupportJob, SupportPhase } from "@/features/fleet";

/** The capture windows the backend accepts (`ALLOWED_DURATIONS`). */
export const DURATIONS = [10, 30, 60] as const;
export type Duration = (typeof DURATIONS)[number];
export const DEFAULT_DURATION: Duration = 30;

export const DURATION_HINT: Record<Duration, string> = {
  10: "Quick look",
  30: "Recommended",
  60: "For a problem that comes and goes",
};

const ACTIVE: ReadonlySet<SupportPhase> = new Set(["reading", "capturing", "packaging"]);

export const isActive = (job: SupportJob | undefined | null): boolean => !!job && ACTIVE.has(job.phase);

/** What the dialog shows: the choices, the running steps, the finished file, or the failure. */
export type SupportStage = "options" | "running" | "ready" | "failed";

export function stageOf(job: SupportJob | undefined | null): SupportStage {
  if (!job) return "options";
  if (ACTIVE.has(job.phase)) return "running";
  if (job.phase === "ready") return "ready";
  if (job.phase === "failed") return "failed";
  return "options"; // cancelled or expired: choose again
}

export interface StepView {
  key: "reading" | "capturing" | "packaging";
  label: string;
  state: "pending" | "active" | "done";
  /** Short live detail ("3 of 7", "18 s left"), when there is one. */
  detail: string | null;
}

const STEP_ORDER = ["reading", "capturing", "packaging"] as const;

/** Seconds left of the capture window, from the backend's own end time (never counted from a click). */
export function captureSecondsLeft(job: SupportJob, nowMs: number): number | null {
  if (!job.capture_ends_at) return null;
  return Math.max(0, Math.ceil((Date.parse(job.capture_ends_at) - nowMs) / 1000));
}

/** 0..1 of the capture window that has passed (0 until it starts). */
export function captureFraction(job: SupportJob, nowMs: number): number {
  if (!job.capture_ends_at || !job.capture_started_at) return 0;
  const start = Date.parse(job.capture_started_at);
  const end = Date.parse(job.capture_ends_at);
  return end > start ? Math.min(1, Math.max(0, (nowMs - start) / (end - start))) : 1;
}

export function stepViews(job: SupportJob, nowMs: number): StepView[] {
  const current = STEP_ORDER.indexOf(job.phase as (typeof STEP_ORDER)[number]);
  const done = current === -1 && job.phase === "ready" ? STEP_ORDER.length : current;
  const left = captureSecondsLeft(job, nowMs);
  const details: Record<StepView["key"], string | null> = {
    reading: job.slices_total > 0 ? `${job.slices_done} of ${job.slices_total}` : null,
    capturing: left === null ? "connecting" : `${left} s left`,
    packaging: null,
  };
  const labels: Record<StepView["key"], string> = {
    reading: "Reading the adapter",
    capturing: "Recording its diagnostic log",
    packaging: "Packing and cleaning the file",
  };
  return STEP_ORDER.map((key, i) => ({
    key,
    label: labels[key],
    state: i < done ? "done" : i === done ? "active" : "pending",
    detail: i === done ? details[key] : null,
  }));
}

/** Why the Start button is held back, or null when it can start. */
export function startBlockedReason(node: FleetNode, job: SupportJob | undefined | null): string | null {
  if (isActive(job)) return "A collection is already running for this adapter.";
  if (node.ota_in_progress) return "An update is running. Collect diagnostics when it has finished.";
  return null;
}

/** Button label on the Diagnostics tab: it shows the running job, so closing the dialog never hides it. */
export function collectButtonLabel(job: SupportJob | undefined | null, nowMs: number): string {
  if (!job || !isActive(job)) return "Collect diagnostics";
  if (job.phase === "capturing") {
    const left = captureSecondsLeft(job, nowMs);
    return left === null ? "Collecting…" : `Collecting… ${left} s`;
  }
  return job.phase === "packaging" ? "Packing…" : "Collecting…";
}

/** Whole minutes the finished file is still kept (never negative). */
export function minutesLeft(job: SupportJob, nowMs: number): number | null {
  if (!job.expires_at) return null;
  return Math.max(0, Math.ceil((Date.parse(job.expires_at) - nowMs) / 60000));
}
