import { describe, expect, it } from "vitest";
import type { SupportJob } from "@/features/fleet";
import {
  captureFraction,
  captureSecondsLeft,
  collectButtonLabel,
  isActive,
  minutesLeft,
  restartBlockedReason,
  stageOf,
  startBlockedReason,
  stepViews,
} from "@/features/support/model";
import { makeNode } from "./node.fixture";

const T0 = Date.parse("2026-12-01T12:00:00Z");

const job = (over: Partial<SupportJob> = {}): SupportJob => ({
  job_id: "j1",
  entry_id: "e1",
  phase: "reading",
  duration_s: 30,
  restart_first: false,
  slices_done: 0,
  slices_total: 0,
  capture_started_at: null,
  capture_ends_at: null,
  files: [],
  size_bytes: 0,
  filename: null,
  expires_at: null,
  error: null,
  issue_url: "https://example.invalid/issues/new",
  ...over,
});

describe("support dialog stage", () => {
  it("shows the choices without a job, after a cancel and after the file expired", () => {
    expect(stageOf(undefined)).toBe("options");
    expect(stageOf(job({ phase: "cancelled" }))).toBe("options");
    expect(stageOf(job({ phase: "expired" }))).toBe("options");
  });

  it("follows the job: running, ready, failed", () => {
    for (const phase of ["restarting", "capturing", "reading", "packaging"] as const) expect(stageOf(job({ phase }))).toBe("running");
    expect(stageOf(job({ phase: "ready" }))).toBe("ready");
    expect(stageOf(job({ phase: "failed", error: "unknown" }))).toBe("failed");
    expect(isActive(job({ phase: "capturing" }))).toBe(true);
    expect(isActive(job({ phase: "ready" }))).toBe(false);
  });
});

describe("capture countdown", () => {
  const capturing = job({
    phase: "capturing",
    capture_started_at: "2026-12-01T12:00:00Z",
    capture_ends_at: "2026-12-01T12:00:30Z",
  });

  it("counts down from the backend's end time and never goes below zero", () => {
    expect(captureSecondsLeft(capturing, T0)).toBe(30);
    expect(captureSecondsLeft(capturing, T0 + 12_400)).toBe(18);
    expect(captureSecondsLeft(capturing, T0 + 99_000)).toBe(0);
    expect(captureSecondsLeft(job(), T0)).toBeNull(); // not started: no window yet
  });

  it("is a fraction of the window between 0 and 1", () => {
    expect(captureFraction(capturing, T0)).toBe(0);
    expect(captureFraction(capturing, T0 + 15_000)).toBeCloseTo(0.5);
    expect(captureFraction(capturing, T0 + 99_000)).toBe(1);
    expect(captureFraction(job(), T0)).toBe(0);
  });
});

describe("steps", () => {
  it("follows the order the backend runs them in: the log is recorded before the adapter is read", () => {
    const capturing = stepViews(
      job({ phase: "capturing", capture_started_at: "2026-12-01T12:00:00Z", capture_ends_at: "2026-12-01T12:00:30Z" }),
      T0 + 12_000
    );
    expect(capturing.map((s) => s.key)).toEqual(["capturing", "reading", "packaging"]);
    expect(capturing.map((s) => s.state)).toEqual(["active", "pending", "pending"]);
    expect(capturing[0].detail).toBe("18 s left");
    expect(stepViews(job({ phase: "capturing" }), T0)[0].detail).toBe("connecting");

    const reading = stepViews(job({ phase: "reading", slices_done: 3, slices_total: 7 }), T0);
    expect(reading.map((s) => s.state)).toEqual(["done", "active", "pending"]);
    expect(reading[1].detail).toBe("3 of 7");

    expect(stepViews(job({ phase: "packaging" }), T0).map((s) => s.state)).toEqual(["done", "done", "active"]);
    expect(stepViews(job({ phase: "ready" }), T0).every((s) => s.state === "done")).toBe(true);
  });

  it("has a restart step first only when the restart was asked for, and says it records the startup", () => {
    const restarting = stepViews(job({ phase: "restarting", restart_first: true }), T0);
    expect(restarting.map((s) => s.key)).toEqual(["restarting", "capturing", "reading", "packaging"]);
    expect(restarting.map((s) => s.state)).toEqual(["active", "pending", "pending", "pending"]);
    expect(restarting[1].label).toBe("Recording its startup log");
    const capturing = stepViews(job({ phase: "capturing", restart_first: true }), T0);
    expect(capturing.map((s) => s.state)).toEqual(["done", "active", "pending", "pending"]);
    expect(stepViews(job({ phase: "capturing" }), T0)[0].label).toBe("Recording its diagnostic log");
  });
});

describe("restart first", () => {
  it("is offered on a settled online adapter", () => {
    expect(restartBlockedReason(makeNode())).toBeNull();
  });

  it("is held back offline, on probation (a restart could undo the update) and while busy", () => {
    expect(restartBlockedReason(makeNode({ is_online: false }))).toMatch(/offline/);
    expect(restartBlockedReason(makeNode({ trial_active: true }))).toMatch(/verified/);
    expect(restartBlockedReason(makeNode({ action_in_progress: true }))).toMatch(/busy/);
    expect(restartBlockedReason(makeNode({ ota_in_progress: true }))).toMatch(/busy/);
  });
});

describe("start guard and button label", () => {
  it("holds Start back while running or while an update installs", () => {
    expect(startBlockedReason(makeNode(), undefined)).toBeNull();
    expect(startBlockedReason(makeNode(), job({ phase: "capturing" }))).toMatch(/already running/);
    expect(startBlockedReason(makeNode({ ota_in_progress: true }), undefined)).toMatch(/update is running/);
  });

  it("shows the running job on the Diagnostics button so closing the dialog never hides it", () => {
    expect(collectButtonLabel(undefined, T0)).toBe("Collect diagnostics");
    expect(collectButtonLabel(job({ phase: "ready" }), T0)).toBe("Collect diagnostics");
    expect(collectButtonLabel(job({ phase: "reading" }), T0)).toBe("Collecting…");
    expect(collectButtonLabel(job({ phase: "restarting", restart_first: true }), T0)).toBe("Restarting…");
    expect(collectButtonLabel(job({ phase: "packaging" }), T0)).toBe("Packing…");
    const capturing = job({ phase: "capturing", capture_ends_at: "2026-12-01T12:00:30Z" });
    expect(collectButtonLabel(capturing, T0 + 5_000)).toBe("Collecting… 25 s");
  });
});

describe("kept file", () => {
  it("says how many minutes remain, rounded up and never negative", () => {
    const ready = job({ phase: "ready", expires_at: "2026-12-01T12:10:00Z" });
    expect(minutesLeft(ready, T0)).toBe(10);
    expect(minutesLeft(ready, T0 + 9 * 60_000 + 30_000)).toBe(1);
    expect(minutesLeft(ready, T0 + 99 * 60_000)).toBe(0);
    expect(minutesLeft(job(), T0)).toBeNull();
  });
});
