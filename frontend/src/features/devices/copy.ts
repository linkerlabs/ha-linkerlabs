/**
 * Plain-language wording for every backend state the panel renders.
 * The backend decides *what* is true (NodeHealth, HealthReasonCode, OtaState);
 * this file only decides *how it reads*. Keep all user-facing wording here.
 */
import type {
  CatalogBrand,
  HealthReason,
  HealthReasonCode,
  NodeHealth,
  OtaState,
  ReleaseChannel,
} from "@/features/fleet";

export type Tone = "ok" | "info" | "warn" | "fault" | "muted";

export const HEALTH_COPY: Record<NodeHealth, { label: string; tone: Tone }> = {
  ok: { label: "Working", tone: "ok" },
  update_available: { label: "Update ready", tone: "info" },
  updating: { label: "Updating", tone: "info" },
  verifying: { label: "Checking", tone: "info" },
  maintenance: { label: "Restarting", tone: "info" },
  not_configured: { label: "Needs setup", tone: "warn" },
  rolled_back: { label: "Update reverted", tone: "warn" },
  safe_recovery: { label: "Paused", tone: "warn" },
  fault: { label: "Problem", tone: "fault" },
  no_ac_response: { label: "AC not responding", tone: "fault" },
  offline: { label: "Offline", tone: "muted" },
};

export const TRACK_LABEL: Record<ReleaseChannel, string> = {
  stable: "Stable",
  prerelease: "Early access",
};

interface ReasonCopy {
  title: string;
  fix: (ctx: { port: string | null; params: HealthReason["params"] }) => string;
}

const atPort = (port: string | null) => (port ? `the ${port} port` : "the AC connector");

export const REASON_COPY: Record<HealthReasonCode, ReasonCopy> = {
  cable_disconnected: {
    title: "Cable unplugged",
    fix: ({ port }) =>
      `Make sure the adapter is firmly plugged into ${atPort(port)} on the indoor unit.`,
  },
  bus_silent: {
    title: "Your AC isn't answering",
    fix: ({ port }) =>
      `Check the adapter is in ${atPort(port)}. If it is, the selected AC brand may not match your unit.`,
  },
  polarity_reversed: {
    title: "Data lines are swapped",
    fix: ({ port }) => `Check the wiring of the cable at ${atPort(port)}.`,
  },
  power_fault: {
    title: "Power problem",
    fix: ({ params }) =>
      params.supply_voltage != null
        ? `The adapter's supply dropped to ${params.supply_voltage} V. Check the cable and connector.`
        : "The adapter's supply voltage is out of range. Check the cable and connector.",
  },
  rolled_back: {
    title: "The last update was reverted",
    fix: ({ params }) =>
      params.attempted_version
        ? `Version ${params.attempted_version} didn't start correctly, so the adapter went back to its previous version.`
        : "The new version didn't start correctly, so the adapter went back to its previous version.",
  },
  safe_recovery: {
    title: "Communication paused after repeated errors",
    fix: () =>
      "The adapter stopped talking to the AC to protect it and will retry by itself. If this keeps happening, reinstall the firmware.",
  },
};

/** Ordered steps shown while installing firmware (mirrors the backend OtaState FSM). */
export const OTA_STEPS: { key: string; label: string; states: OtaState[] }[] = [
  { key: "download", label: "Downloading", states: ["preflight", "downloading", "verifying"] },
  { key: "install", label: "Installing", states: ["flashing"] },
  { key: "restart", label: "Restarting", states: ["rebooting"] },
  { key: "check", label: "Checking", states: ["verifying_slot"] },
  { key: "connect", label: "Connecting to your AC", states: ["awaiting_ac"] },
];

export function otaStepIndex(state: OtaState | undefined): number {
  if (!state) return -1;
  if (state === "completed") return OTA_STEPS.length;
  return OTA_STEPS.findIndex((s) => s.states.includes(state));
}

/** "Mitsubishi Electric · CN105" from the catalog; raw brand key when the catalog doesn't list it. */
export function brandLine(brand: CatalogBrand | undefined, rawKey: string | null): string | null {
  if (brand) return `${brand.brand_name} · ${brand.protocol_port}`;
  return rawKey;
}
