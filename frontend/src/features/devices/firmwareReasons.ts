/**
 * Wording for what the board says about a trial: why it rolled back, how it was sealed, and the
 * Wi-Fi verdict it reached while waiting. Codes come from the firmware (`ota` slice, events); the
 * backend never translates them for the panel. A code this list does not know is shown as the board
 * sent it, never guessed at. The same causes are worded in `core/firmware_reasons.py` for the logbook.
 */
const HEALTH_CHECK = "Health check failed";

const ROLLBACK_REASON: Record<string, string> = {
  reset_during_trial: "Reset before it was verified (power cut, crash or restart)",
  wifi_cannot_associate: "Could not join your Wi-Fi although the network is in range",
  ota_component_failed: `${HEALTH_CHECK} (OTA component)`,
  scheduler_starvation: `${HEALTH_CHECK} (scheduler starved)`,
  dram_starvation: `${HEALTH_CHECK} (out of memory)`,
  dram_fragmentation: `${HEALTH_CHECK} (memory fragmented)`,
  stack_headroom_low: `${HEALTH_CHECK} (stack headroom too low)`,
  panic_crash: "Software crash (panic or exception)",
  interrupt_watchdog: "Interrupt watchdog timeout (ISR hang)",
  task_watchdog: "Task watchdog timeout (FreeRTOS lockup)",
  other_watchdog: "Hardware watchdog reset",
  supply_brownout: "Power supply voltage dip (brownout)",
  bootloop_detected: "Consecutive crash threshold exceeded",
  manual_rollback: "User-requested rollback",
  ota_rollback_triggered: "Trial qualification rollback",
  power_fault: "Power fault",
  brownout_reset: "Power supply voltage dip (brownout)",
};

const NO_REASON = new Set(["", "none", "unknown"]);

/** Why the board went back to the previous firmware; null when none was reported. */
export function rollbackReasonLabel(reason: unknown): string | null {
  const code = typeof reason === "string" ? reason.trim() : "";
  if (NO_REASON.has(code.toLowerCase())) return null;
  return ROLLBACK_REASON[code.toLowerCase()] ?? code;
}

const SEAL_REASON: Record<string, string> = {
  probation_passed: "Passed its trial",
  ota_started: "Sealed when an update started",
  router_absent: "Sealed without Wi-Fi (router not visible)",
  credentials_changed: "Sealed without Wi-Fi (password seems to have changed)",
  setup_ap_ok: "Sealed after an update through the setup hotspot",
};

/** How the running image was declared good; null when it has not been (or the board did not say). */
export function sealReasonLabel(reason: unknown): string | null {
  const code = typeof reason === "string" ? reason.trim() : "";
  return code ? SEAL_REASON[code] ?? code : null;
}

export interface WifiGateView {
  label: string;
  tone?: "warn" | "fault";
  ok?: boolean;
  hint?: string;
}

const WIFI_GATE: Record<string, WifiGateView> = {
  connected: { label: "Connected", ok: true },
  credentials_changed: {
    label: "Password seems wrong",
    tone: "warn",
    hint: "The Wi-Fi password seems to have changed. Update it via the setup hotspot.",
  },
  router_absent: {
    label: "Router not visible",
    tone: "warn",
    hint: "The router was not visible. Check that it is powered and in range.",
  },
  setup_ap_ok: {
    label: "Set up through the hotspot",
    tone: "warn",
    hint: "Updated through the setup hotspot; no Wi-Fi is configured yet. Set up Wi-Fi to bring the device online.",
  },
  wifi_cannot_associate: {
    label: "Cannot join the network",
    tone: "fault",
    hint: "The device sees your network but cannot join it.",
  },
  no_evidence: { label: "Waiting for Wi-Fi", hint: "Verifying firmware, waiting for Wi-Fi (no networks seen)." },
};

/** The Wi-Fi verdict the board reached during its trial; an unknown verdict is shown as sent. */
export function wifiGateView(gate: unknown): WifiGateView | null {
  const code = typeof gate === "string" ? gate.trim() : "";
  return code ? WIFI_GATE[code] ?? { label: code } : null;
}
