/**
 * Plain-language wording for every backend state the panel renders.
 * The backend decides *what* is true (NodeHealth, HealthReasonCode, OtaState);
 * this file only decides *how it reads*. Keep all user-facing wording here.
 */
import { otaFailedReasonLabel, rollbackReasonLabel } from "./firmwareReasons";
import type {
  ActionState,
  ActiveRecipe,
  CatalogBrand,
  FailureCode,
  HealthReason,
  HealthReasonCode,
  NodeRecipe,
  NodeHealth,
  OtaState,
  ProcessFailure,
  ProcessKind,
  RecipeBlock,
  RecipeState,
  ReleaseChannel,
  UartProfile,
} from "@/features/fleet";

export type Tone = "ok" | "info" | "warn" | "fault" | "muted";

export const HEALTH_COPY: Record<NodeHealth, { label: string; tone: Tone }> = {
  ok: { label: "Working", tone: "ok" },
  update_available: { label: "Update ready", tone: "info" },
  updating: { label: "Updating", tone: "info" },
  verifying: { label: "Checking", tone: "info" },
  maintenance: { label: "Restarting", tone: "info" },
  identifying: { label: "Reading adapter", tone: "info" },
  not_configured: { label: "Needs setup", tone: "warn" },
  rolled_back: { label: "Update reverted", tone: "warn" },
  safe_recovery: { label: "AC not controlled", tone: "fault" },
  fault: { label: "Problem", tone: "fault" },
  no_ac_response: { label: "AC not responding", tone: "fault" },
  offline: { label: "Offline", tone: "muted" },
  key_problem: { label: "Security key problem", tone: "warn" },
  securing: { label: "Securing", tone: "info" },
};

export const SECURING_TEXT = "Home Assistant set a new security key. Reconnecting to the adapter.";

export type SecurityArea = "control" | "updates" | "diagnostics";

export interface SecuritySummary {
  title: string;
  note: string;
  areas: { id: SecurityArea; label: string; value: string; detail: string }[];
}

/** What the key protects, spelled out for the details view. */
export function securitySummary(hasKey: boolean): SecuritySummary {
  const area = (id: SecurityArea, label: string, value: string, detail: string) => ({ id, label, value, detail });
  return hasKey
    ? {
        title: "Secured with a security key",
        note: "Home Assistant keeps the key in this adapter's ESPHome entry.",
        areas: [
          area("control", "Control", "Encrypted", "Between Home Assistant and the adapter"),
          area("updates", "Updates", "Encrypted", "Unencrypted uploads are refused"),
          area("diagnostics", "Diagnostics", "Encrypted", "Console and live log"),
        ],
      }
    : {
        title: "Not secured",
        note: "Home Assistant normally sets a key by itself when the adapter is added in ESPHome.",
        areas: [
          area("control", "Control", "Not encrypted", "Visible on your network"),
          area("updates", "Updates", "Open", "Anyone on your network can upload firmware"),
          area("diagnostics", "Diagnostics", "Open", "Readable by anyone on your network"),
        ],
      };
}

/** Home Assistant's ESPHome page, where its prompt about an adapter's key waits. */
/** The adapter's device page in Home Assistant (its ESPHome device, with the entities and the ESPHome controls). */
export const haDevicePath = (deviceId: string): string => `/config/devices/device/${deviceId}`;

export const HA_ESPHOME_PATH = "/config/integrations/integration/esphome";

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
  key_removed: {
    title: "The adapter lost its security key",
    fix: () =>
      "Home Assistant still holds a key, but the adapter has none (it may have been reset). Open ESPHome and confirm that encryption was removed.",
  },
  key_needed: {
    title: "Home Assistant needs the adapter's key",
    fix: () => "The key Home Assistant holds doesn't work on this adapter. Open ESPHome and answer its prompt.",
  },
  key_prompt: {
    title: "ESPHome needs your attention",
    fix: () => "ESPHome is waiting for you to sign in to this adapter again. Open ESPHome and answer its prompt.",
  },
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
    fix: ({ port }) =>
      `Check the cable at ${atPort(port)}. Some indoor unit models use inverted data lines: pick your model under Connection settings.`,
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
    fix: ({ params }) => {
      const why = rollbackReasonLabel(params.reason);
      const what = params.attempted_version
        ? `Version ${params.attempted_version} didn't start correctly, so the adapter went back to its previous version.`
        : "The new version didn't start correctly, so the adapter went back to its previous version.";
      return why ? `${what} Reason: ${why}.` : what;
    },
  },
  safe_recovery: {
    title: "The adapter stopped controlling the AC",
    fix: ({ params }) =>
      params.hvac_disabled
        ? "After repeated crashes the adapter switched its control off to protect the unit. Home Assistant cannot change the temperature, mode or fan. The AC keeps its last setting and runs its own thermostat and remote. This does not clear by itself: choose Restart adapter, or unplug the adapter for a few seconds. If it comes back, reinstall the firmware, or use Collect diagnostics and send the file."
        : "The adapter stopped talking to the AC to protect it. Choose Restart adapter. If this keeps happening, reinstall the firmware.",
  },
};

/** Ordered steps shown while installing firmware (mirrors the backend OtaState FSM). */
export const OTA_STEPS: { key: string; label: string; hint: string; states: OtaState[] }[] = [
  { key: "download", label: "Downloading", hint: "Getting the file and making sure it is intact.", states: ["preflight", "downloading", "verifying"] },
  { key: "install", label: "Installing", hint: "Sending the new version to the adapter.", states: ["flashing"] },
  { key: "restart", label: "Restarting", hint: "The adapter is restarting into the new version.", states: ["rebooting"] },
  { key: "check", label: "Checking", hint: "Trial run: the new version must stay stable, or the adapter switches back by itself.", states: ["verifying_slot"] },
  { key: "connect", label: "Connecting to your AC", hint: "Waiting for your AC to answer on the new version.", states: ["awaiting_ac"] },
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

/* ------------------------------------------------------------------ */
/* Connection settings (HVAC recipes)                                  */
/* ------------------------------------------------------------------ */

const PARITY_LETTER = { none: "N", even: "E", odd: "O" } as const;

/** "9600 baud · 8E1" (only the parts present). */
export function uartFormat(u: UartProfile): string | null {
  const parts: string[] = [];
  if (u.baud) parts.push(`${u.baud} baud`);
  if (u.parity && u.stop_bits) parts.push(`8${PARITY_LETTER[u.parity]}${u.stop_bits}`);
  else if (u.parity) parts.push(`parity ${u.parity}`);
  else if (u.stop_bits) parts.push(`${u.stop_bits} stop bit${u.stop_bits === 2 ? "s" : ""}`);
  return parts.length ? parts.join(" · ") : null;
}

/** "RX and TX inverted" / "Normal" (undefined fields are left out). */
export function lineInversion(u: UartProfile): string | null {
  if (u.inv_rx === undefined && u.inv_tx === undefined) return null;
  const inv = [u.inv_rx && "RX", u.inv_tx && "TX"].filter(Boolean);
  if (inv.length === 0) return "Normal lines";
  return `${inv.join(" and ")} inverted`;
}

/** What a recipe changes, in one line: "RX and TX inverted · 19200 baud". */
export function overlaySummary(u: UartProfile): string {
  return [lineInversion(u), uartFormat(u)].filter(Boolean).join(" · ") || "No changes";
}

export const RECIPE_BLOCK_COPY: Record<RecipeBlock, string> = {
  needs_firmware: "Needs a firmware update",
  needs_format_support: "Needs firmware that can change the baud rate",
};

export const RECIPE_STEPS: { key: string; label: string; states: RecipeState[] }[] = [
  { key: "send", label: "Sending settings", states: ["applying"] },
  { key: "check", label: "Checking your AC answers", states: ["awaiting_ac"] },
];

/** Name of what the board is running, or null when the firmware doesn't report it. */
export function activeRecipeLabel(recipe: NodeRecipe | null | undefined): string | null {
  const active: ActiveRecipe | null | undefined = recipe?.active;
  if (!active) return null;
  if (active.source === "compiled" || !active.id) return "Standard";
  if (active.id === "custom") return "Custom";
  return recipe?.recipes.find((r) => r.id === active.id)?.name ?? active.id;
}

/**
 * Pill wording: when the backend resolves a generic "problem" state and also
 * says *why* (e.g. cable unplugged), the specific reason is the more useful label.
 */
export function healthLabel(node: { health: NodeHealth; health_reasons?: HealthReason[] }): string {
  const generic = HEALTH_COPY[node.health]?.label ?? HEALTH_COPY.offline.label;
  if (node.health !== "no_ac_response" && node.health !== "fault") return generic;
  const first = node.health_reasons?.[0];
  return (first && REASON_COPY[first.code]?.title) || generic;
}

/** The lock on a device card; null while the backend has not said. */
export function securityView(
  hasKey: boolean | undefined,
  health?: NodeHealth
): { secured: boolean; tone: Tone; label: string } | null {
  if (health === "key_problem") {
    return { secured: false, tone: "warn", label: "Security key problem: ESPHome is waiting for you" };
  }
  if (health === "securing") {
    return { secured: false, tone: "info", label: `Securing: ${SECURING_TEXT}` };
  }
  if (hasKey === undefined) return null;
  return hasKey
    ? { secured: true, tone: "ok", label: "Secured: control, updates and diagnostics are encrypted with the adapter's security key" }
    : { secured: false, tone: "muted", label: "Not secured: Home Assistant holds no security key for this adapter" };
}

/** Wording for maintenance actions (kept separate from OTA steps by design). */
export const ACTION_COPY: Partial<Record<ActionState, string>> = {
  restarting: "Restarting the adapter",
  rebooting: "Restarting the adapter",
  rolling_back: "Going back to the previous version",
  verifying: "Checking the adapter came back",
};

/* ------------------------------------------------------------------ */
/* Process failures (OTA, maintenance actions, recipes)                */
/* ------------------------------------------------------------------ */

/** Headline per process: what didn't happen. */
export const PROCESS_FAILURE_TITLE: Record<ProcessKind, string> = {
  ota: "The update didn't finish",
  action: "The adapter didn't finish restarting",
  recipe: "The settings weren't applied",
  setup: "The setup didn't finish",
};

/** What happened and what to do, per failure code. Never shows IPs, ports or exception text. */
export const FAILURE_HINT: Record<FailureCode, string> = {
  offline: "The adapter can't be reached. Check that the indoor unit has power and the adapter is on your Wi-Fi.",
  connect_failed: "Couldn't connect to the adapter. Check that it's on your Wi-Fi, then try again.",
  connection_lost: "The connection to the adapter dropped. Check your Wi-Fi signal, then try again.",
  timeout: "The adapter stopped responding. Give it a minute (or switch its power off and on), then try again.",
  board_rejected: "The adapter refused the request. Try again; if it keeps happening, use Collect diagnostics and send the file.",
  checksum_mismatch: "The file didn't pass the adapter's integrity check. Choose it again, or download a fresh copy.",
  auth_failed: "The adapter refused an unencrypted update. It only accepts one with its security key from the ESPHome integration.",
  wrong_key:
    "The adapter did not accept the security key Home Assistant has for it. Check the ESPHome integration for a request about this adapter.",
  encryption_not_offered:
    "Home Assistant has a security key for this adapter, but the adapter did not ask for it, so nothing was sent. If the ESPHome integration asks to confirm that encryption was removed, answer that, then try again.",
  encryption_unsupported: "This Home Assistant is too old to send an encrypted update. Update Home Assistant, then try again.",
  file_not_found: "The firmware file is no longer available. Choose it again.",
  download_failed: "The firmware couldn't be downloaded. Check your internet connection, then try again.",
  no_release: "There is no firmware published to install for this adapter yet.",
  not_available: "This adapter doesn't offer that yet. Update its firmware, then try again.",
  board_unreachable: "The adapter didn't come back in time. Check its power and Wi-Fi; it can take a minute.",
  verification_failed: "The adapter came back, but the change wasn't confirmed, so don't count on it.",
  trial_active: "The new firmware is still being verified. Try again in a minute.",
  slot_not_bootable: "The other firmware slot holds nothing that can start, so there is nothing to go back to.",
  image_verify_failed:
    "The previous firmware on the adapter is damaged (an earlier update was interrupted) and cannot be started.",
  image_rejected: "The adapter did not accept the firmware file. Choose another file, or download a fresh copy.",
  board_ota_error: "The adapter ended the update itself. Try again; if it keeps happening, use Collect diagnostics and send the file.",
  unknown: "Something unexpected went wrong. Try again; if it keeps happening, use Collect diagnostics and send the file.",
};

/** "It stopped at 14%." only when the backend reported a real partial progress. */
export function failureProgressNote(f: ProcessFailure): string | null {
  if (f.process !== "ota" || f.progress == null || f.progress <= 0 || f.progress >= 100) return null;
  return `It stopped at ${Math.round(f.progress)}%.`;
}

/** Headline and body for one failure (pure: the single place failure wording is composed). */
export function failureView(f: ProcessFailure): { title: string; hint: string } {
  const base = FAILURE_HINT[f.code] ?? FAILURE_HINT.unknown;
  // The adapter's own reason (`ota_failed`, `ota_rejected`) is the useful part when it sent one.
  const why = f.code === "board_ota_error" || f.code === "image_rejected" ? otaFailedReasonLabel(f.reason, f.stage) : null;
  const hint = why ? `${why} ${base}` : base;
  const note = failureProgressNote(f);
  return { title: PROCESS_FAILURE_TITLE[f.process], hint: note ? `${note} ${hint}` : hint };
}

/**
 * What the user should know before installing another AC brand's firmware on an adapter that already
 * has one. Empty for first-time setup or when the brand does not change.
 * The firmware itself erases a saved connection recipe once the new image has passed its trial.
 */
export function brandSwitchNotes(
  from: { key: string | null; name: string | null },
  to: CatalogBrand,
  hasSavedRecipe: boolean
): string[] {
  if (!from.key || from.key === to.key) return [];
  const old = from.name ?? from.key;
  const notes = [`The adapter switches from ${old} to ${to.brand_name} and talks to your AC in a different way.`];
  if (hasSavedRecipe) {
    notes.push(`The connection settings you saved for ${old} are reset once the new firmware has started successfully.`);
  }
  // A successful install leaves the firmware it replaced in the adapter's other slot.
  notes.push(`The ${old} firmware stays on the adapter, so you can go back afterwards.`);
  return notes;
}

/**
 * What the card says about where the adapter came from. Only a verified board earns a mark, and only a mismatch
 * a warning: community and DIY boards are welcome and must not look wrong, and "not read yet" says nothing.
 */
export function authenticityView(
  a: { status: string } | undefined
): { genuine: boolean; tone: Tone; label: string } | null {
  switch (a?.status) {
    case "verified":
      return { genuine: true, tone: "ok", label: "Genuine LinkerLabs hardware: signed by the shop and verified" };
    case "invalid":
      return { genuine: false, tone: "warn", label: "Not verified: the signature does not match this board" };
    case "unknown_key":
      return { genuine: false, tone: "warn", label: "Signed with a key this version does not know: update the integration" };
    default:
      return null;
  }
}

/** The row in Diagnostics: always says something once the board is read. */
export function authenticityText(a: { status: string; label?: string } | undefined): { text: string; genuine: boolean } | null {
  if (!a || a.status === "unknown") return null;
  return { text: a.label ?? a.status, genuine: a.status === "verified" };
}
