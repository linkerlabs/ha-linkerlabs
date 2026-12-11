import { describe, expect, it } from "vitest";
import type { FailureCode, ProcessFailure } from "@/features/fleet";
import { FAILURE_HINT, failureProgressNote, failureView } from "@/features/devices/copy";
import { buildSupportReport } from "@/features/devices/diagnostics/supportReport";
import { makeNode } from "./node.fixture";

const failure = (over: Partial<ProcessFailure> = {}): ProcessFailure => ({
  process: "ota",
  code: "timeout",
  stage: "transfer",
  progress: 14.2,
  at: "2026-11-28T01:42:34+00:00",
  reason: null,
  detail: "Socket timed out after 15.0s on 192.168.3.150:3232",
  ...over,
});

describe("failureView", () => {
  it("has wording for every backend failure code", () => {
    const codes: FailureCode[] = [
      "offline", "connect_failed", "connection_lost", "timeout", "board_rejected", "checksum_mismatch",
      "auth_failed", "wrong_key", "encryption_not_offered", "encryption_unsupported", "file_not_found", "download_failed", "no_release", "not_available",
      "board_unreachable", "verification_failed", "trial_active", "slot_not_bootable", "image_verify_failed",
      "image_rejected", "board_ota_error", "unknown",
    ];
    for (const c of codes) expect(FAILURE_HINT[c]).toBeTruthy();
  });

  it("never renders the technical detail", () => {
    const { title, hint } = failureView(failure());
    expect(`${title} ${hint}`).not.toMatch(/192\.168|3232|Socket/);
  });

  it("words the adapter's own OTA error with its reason and stage", () => {
    const { hint } = failureView(failure({ code: "board_ota_error", reason: "flash_write", stage: "write", progress: 40 }));
    expect(hint).toContain("could not write the firmware");
    expect(hint).toContain("while writing the firmware");
    expect(hint).toContain("It stopped at 40%.");
    expect(failureView(failure({ code: "board_ota_error", reason: "brand_new_reason", stage: null })).hint).toContain("brand_new_reason");
    expect(failureView(failure({ code: "image_rejected", reason: "no_descriptor" })).hint).toContain("not OpenHVAC firmware");
  });

  it("notes partial OTA progress only when the backend reported one", () => {
    expect(failureProgressNote(failure())).toBe("It stopped at 14%.");
    expect(failureProgressNote(failure({ progress: null }))).toBeNull();
    expect(failureProgressNote(failure({ progress: 100 }))).toBeNull();
    expect(failureProgressNote(failure({ process: "action" }))).toBeNull();
  });
});

describe("support report", () => {
  it("includes the failure and its technical detail", () => {
    const report = buildSupportReport(makeNode({ failures: { ota: failure() } }));
    expect(report).toContain("timeout (transfer at 14%)");
    expect(report).toContain("192.168.3.150:3232");
  });
});
