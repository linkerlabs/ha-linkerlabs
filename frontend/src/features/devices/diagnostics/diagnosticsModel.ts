/**
 * Single field model for the Diagnostics tab.
 *
 * Every value appears exactly once, keyed to the firmware's own telemetry keys
 * (openhvac_core telemetry_dispatcher.h: Static / Ota / Live slices). Missing values
 * stay null and render as "—" (AGENTS.md §2.7). Colour (`tone`) is used only for
 * values that are out of range — normal values are neutral.
 */
import type { HomeAssistant } from "@/core/types";
import type { FleetNode } from "@/features/fleet";
import {
  getVoltageHealth,
  formatBuildTime,
  formatCommitSha,
  formatTelemetryTimestamp,
  formatUptime,
  toNumber,
  formatWifiSignal,
} from "@/core/utils";
import { decodeHwSku, decodeIdentitySource } from "./decoders";
import { activeRecipeLabel, authenticityText, lineInversion, uartFormat } from "../copy";
import { buildInfo, runningBuildLabel } from "../buildInfo";
import { changeKindLabel, previousFirmwareLabel, slotStatusLabel } from "@/features/fleet";
import { sealReasonLabel, wifiGateView } from "../firmwareReasons";

/**
 * Slices the panel streams (`live`) and the board's boot message do not carry, but some rows need: brownouts, crash
 * restarts and storage (`system`), the voltages at power-on and with Wi-Fi on (`power`), the branch and factory
 * identifiers (`static`). They change rarely, so opening the Diagnostics tab reads each once, one after the other.
 */
export const ON_OPEN_SLICES = ["static", "power", "system"] as const;

export type DiagTone = "warn" | "fault";

export interface DiagField {
  key: string;
  label: string;
  value: string | null;
  /** Monospace + copy button (hashes, MACs, IDs). */
  code?: boolean;
  tone?: DiagTone;
  /** Positively healthy: shown with a green dot. Never set together with `tone`. */
  ok?: boolean;
  /** Short explanation shown under the value when the tone is set. */
  hint?: string;
  /** Hidden until "Show all" is on. */
  advanced?: boolean;
  /** Left out of the panel while it has no value: the board only reports it in some situations (a trial, a rollback). */
  hideWhenEmpty?: boolean;
  /** Identifiers for the support report only; the panel does not show them. */
  supportOnly?: boolean;
}

/** Who the model is built for: the panel is curated, the support report keeps every row. */
export type DiagAudience = "panel" | "support";

export interface DiagSection {
  key: string;
  title: string;
  fields: DiagField[];
}

const num = toNumber;
const str = (v: unknown): string | null => {
  if (v === null || v === undefined) return null;
  const s = String(v).trim();
  return s && s !== "unknown" && s !== "None" ? s : null;
};
const join = (...parts: (string | null | undefined)[]) => {
  const p = parts.filter(Boolean) as string[];
  return p.length ? p.join(" · ") : null;
};

const SETUP_LABEL: Record<string, string> = { virgin: "Not done yet", configured: "Done" };

const WIFI_WORDS = ["", "Weak", "Fair", "Good", "Excellent"];

const BUS_LINK: Record<string, { label: string; tone?: DiagTone; hint?: string }> = {
  synced: { label: "Connected" },
  boot_grace: { label: "Starting up" },
  cable_disconnected: {
    label: "No response",
    tone: "fault",
    hint: "Check the cable is plugged in and the indoor unit is powered.",
  },
  polarity_inverted: {
    label: "Data lines swapped",
    tone: "fault",
    hint: "Swap the A/B (or +/−) wires at the connector.",
  },
  polarity_healed: { label: "Connected (polarity corrected)" },
  noisy: { label: "Noisy signal", tone: "warn", hint: "Check for loose wiring or interference." },
  parity_error: { label: "Corrupted data", tone: "warn", hint: "Check cable shielding and grounding." },
  protocol_mismatch: {
    label: "Different protocol detected",
    tone: "warn",
    hint: "The AC is talking, but not in the selected brand's protocol.",
  },
  safe_recovery: {
    label: "Control switched off after repeated errors",
    tone: "fault",
    hint: "The AC keeps its last setting and runs on its own. Restart the adapter to resume control.",
  },
};

function refreshRate(node: FleetNode): string | null {
  if (node.is_online === false || node.telemetry_state === "off") return "Paused";
  if (typeof node.effective_interval_s === "number" && node.effective_interval_s > 0) {
    return `Every ${node.effective_interval_s.toFixed(1)} s${node.is_focused ? " (live)" : ""}`;
  }
  return null;
}

export function buildDiagnostics(node: FleetNode, hass?: HomeAssistant | null, audience: DiagAudience = "panel"): DiagSection[] {
  return curate(buildAll(node, hass), audience);
}

/** The panel drops support-only identifiers and the rows that have nothing to say right now. */
export function curate(sections: DiagSection[], audience: DiagAudience): DiagSection[] {
  if (audience === "support") return sections;
  return sections
    .map((sec) => ({ ...sec, fields: sec.fields.filter((f) => !f.supportOnly && !(f.hideWhenEmpty && f.value === null)) }))
    .filter((sec) => sec.fields.length > 0);
}

function buildAll(node: FleetNode, hass?: HomeAssistant | null): DiagSection[] {
  const t: Record<string, unknown> = node.advanced_telemetry || {};
  const online = node.is_online !== false;
  const active = node.recipe?.active ?? null;

  // --- Connection
  const rssi = num(t.wifi_rssi ?? t.initial_rssi);
  const wifi = formatWifiSignal(rssi);
  const lastUpdate = formatTelemetryTimestamp(node.last_seen, hass, {
    withRelative: true,
    fallback: node.last_seen_formatted ?? null,
  });

  // --- HVAC bus
  const busKey = String(t.bus_status || node.bus_status || "").toLowerCase();
  const bus = BUS_LINK[busKey] ?? (busKey ? { label: busKey.replace(/_/g, " ") } : null);
  const framing = num(t.framing_errors);
  const parity = num(t.parity_errors);
  const fifo = num(t.fifo_overflows);
  const breaks = num(t.break_detects);
  const errorTotal = [framing, parity, fifo, breaks].reduce<number>((a, b) => a + (b ?? 0), 0);
  const hasErrorData = [framing, parity, fifo, breaks].some((v) => v !== null);
  const integration = str(t.hvac_integration);
  const library = integration === "generic" ? "Built in" : join(integration, str(t.hvac_lib_version));

  // --- Power
  const supply = num(t.supply_voltage);
  const powerFault = t.power_fault === true;
  const brownouts = num(t.brownouts);
  const coldMv = num(t.v_cold_mv);
  const postRfMv = num(t.v_post_rf_mv);
  const dipMv = num(t.voltage_dip_mv);
  const noiseMv = num(t.peak_noise_mv);

  // --- System
  const freeHeap = num(t.free_heap_kb);
  const minHeap = num(t.min_heap_kb);
  const freeBlock = num(t.free_block_kb);
  const frag = num(t.heap_frag_pct);
  const unstable = num(t.unstable_boots);
  // Settings storage (NVS entries): conditional, only present when the board could read it.
  const nvsUsed = num(t.nvs_used);
  const nvsTotal = num(t.nvs_total);
  const nvsGroups = num(t.nvs_ns);
  const temp = num(t.internal_temp_c);

  // --- Identity
  const identity = str(t.identity_status);
  const signed = identity === "signed" || identity === "genuine_calibrated" || identity === "genuine_signed";
  const identityLabel =
    identity === "signed" || identity === "genuine_calibrated" || identity === "genuine_signed"
      ? "Signed"
      : identity === "unsigned"
      ? "Unsigned"
      : identity === "unknown_revision"
      ? "Unknown hardware revision"
      : identity?.replace(/_/g, " ") ?? null;
  const build = buildInfo(node);
  const prevFw = node.previous_firmware;
  const gate = wifiGateView(t.wifi_gate);
  const boardRev = str(node.board_rev) ?? (str(t.board_rev) ? `Rev ${str(t.board_rev)}` : null);

  return [
    {
      key: "connection",
      title: "Connection",
      fields: [
        { key: "status", label: "Status", value: online ? join("Online", lastUpdate && `updated ${lastUpdate}`) : join("Offline", lastUpdate && `last seen ${lastUpdate}`), tone: online ? undefined : "warn", ok: online },
        {
          key: "wifi",
          label: "Wi‑Fi",
          value: wifi.raw ? `${WIFI_WORDS[wifi.bars]} (${wifi.raw})` : null,
          tone: wifi.bars === 1 ? "warn" : undefined,
          ok: wifi.bars >= 3,
          hint: wifi.bars === 1 ? "Weak signal can delay commands. Consider moving the access point closer." : undefined,
        },
        { key: "ip", label: "IP address", value: str(node.host), code: true },
        { key: "wifi_check", label: "Wi‑Fi check", value: gate?.label ?? null, tone: gate?.tone, ok: gate?.ok, hint: gate?.hint, advanced: true, hideWhenEmpty: true },
        { key: "wifi_aps", label: "Networks seen", value: num(t.wifi_aps) !== null ? String(num(t.wifi_aps)) : null, advanced: true, hideWhenEmpty: true },
        { key: "wifi_own", label: "Your network visible", value: typeof t.wifi_own_ssid === "boolean" ? (t.wifi_own_ssid ? "Yes" : "No") : null, advanced: true, hideWhenEmpty: true },
        { key: "wifi_reason", label: "Last Wi‑Fi disconnect code", value: num(t.wifi_last_reason) !== null ? String(num(t.wifi_last_reason)) : null, code: true, advanced: true, hideWhenEmpty: true },
        { key: "uptime", label: "Running for", value: formatUptime(num(t.uptime_s)) },
        { key: "refresh", label: "Refresh rate", value: refreshRate(node), advanced: true },
        { key: "ports", label: "Ports", value: join(`API ${node.api_port ?? "—"}`, `OTA ${node.ota_port}`, node.diag_port ? `Terminal ${node.diag_port}` : null), advanced: true },
      ],
    },
    {
      key: "bus",
      title: "AC connection",
      fields: [
        { key: "link", label: "Link", value: bus?.label ?? null, tone: bus?.tone, ok: busKey === "synced" || busKey === "polarity_healed", hint: bus?.hint },
        {
          key: "errors",
          label: "Transmission errors",
          value: hasErrorData ? (errorTotal === 0 ? "None" : `${errorTotal}`) : null,
          tone: errorTotal > 0 ? "warn" : undefined,
          ok: hasErrorData && errorTotal === 0,
          hint:
            errorTotal > 0
              ? join(
                  framing ? `${framing} framing` : null,
                  parity ? `${parity} parity` : null,
                  fifo ? `${fifo} overflow` : null,
                  breaks ? `${breaks} line breaks` : null
                ) ?? undefined
              : undefined,
        },
        { key: "latency", label: "Response time", value: num(t.latency_ms) !== null ? `${num(t.latency_ms)} ms` : null },
        {
          key: "recipe",
          label: "Connection profile",
          // Firmware reports the recipe id in `recipe` (LAYERED builds) or `driver` (older builds).
          value: activeRecipeLabel(node.recipe) ?? str(t.recipe) ?? str(t.driver),
        },
        { key: "inversion", label: "Line inversion", value: active ? lineInversion(active.uart) : null, advanced: true },
        {
          key: "format",
          label: "Data format",
          value: active ? uartFormat(active.uart) : num(t.baud) !== null ? `${num(t.baud)} baud` : null,
          advanced: true,
        },
        { key: "library", label: "Protocol library", value: library, advanced: true, hideWhenEmpty: true },
        { key: "noise", label: "Peak line noise", value: noiseMv !== null ? `${noiseMv} mV` : null, advanced: true },
      ],
    },
    {
      key: "power",
      title: "Power",
      fields: [
        {
          key: "supply",
          label: "Supply voltage",
          value: supply !== null ? `${supply.toFixed(2)} V` : null,
          tone: powerFault ? "fault" : undefined,
          ok: supply !== null && !powerFault && getVoltageHealth(supply).label === "OK",
          hint: powerFault ? "Out of range. Check the cable and connector." : undefined,
        },
        { key: "power_status", label: "Power status", value: str(t.power_status)?.replace(/_/g, " ") ?? null, advanced: true },
        {
          key: "brownouts",
          label: "Brownouts",
          value: brownouts !== null ? (brownouts === 0 ? "None" : String(brownouts)) : null,
          tone: brownouts && brownouts > 0 ? "warn" : undefined,
          hint: brownouts && brownouts > 0 ? "The supply dipped low enough to reset the adapter." : undefined,
        },
        { key: "cold", label: "Voltage at power-on", value: coldMv !== null ? `${(coldMv / 1000).toFixed(2)} V` : null, advanced: true },
        { key: "post_rf", label: "Voltage with Wi‑Fi on", value: postRfMv !== null ? `${(postRfMv / 1000).toFixed(2)} V` : null, advanced: true },
        { key: "dip", label: "Largest dip under load", value: dipMv !== null ? `${dipMv} mV` : null, tone: dipMv !== null && dipMv > 300 ? "warn" : undefined, advanced: true },
        { key: "divider", label: "ADC divider", value: str(t.adc_divider), supportOnly: true },
      ],
    },
    {
      key: "firmware",
      title: "Firmware",
      fields: [
        { key: "version", label: "Version", value: join(str(node.installed_version), runningBuildLabel(node)) },
        { key: "slot", label: "Running partition", value: str(node.active_slot), code: true },
        {
          key: "trial",
          label: "Trial run",
          value: node.trial_active
            ? node.trial_extended
              ? "Waiting for Wi-Fi to confirm stability"
              : join("Checking stability", node.trial_remaining_s ? `${node.trial_remaining_s} s left` : null)
            : null,
          advanced: true,
          hideWhenEmpty: true,
        },
        { key: "sealed", label: "Verified by", value: sealReasonLabel(t.seal_reason), advanced: true, hideWhenEmpty: true },
        { key: "prev_fw", label: "Previous firmware", value: join(previousFirmwareLabel(prevFw), slotStatusLabel(prevFw?.status)), advanced: true },
        { key: "last_change", label: "Last firmware change", value: changeKindLabel(prevFw?.last_change), advanced: true },
        { key: "commit", label: "Commit", value: formatCommitSha(t.commit) ?? null, code: true, advanced: true },
        { key: "branch", label: "Branch", value: str(t.branch), code: true, advanced: true, hideWhenEmpty: true },
        { key: "built", label: "Built", value: formatBuildTime(t.build_time, hass), advanced: true },
        { key: "official", label: "Official build", value: build.kind === null ? null : build.kind === "official" ? "Yes" : build.kind === "local" ? "No (built from uncommitted changes)" : "No (community build)", ok: build.kind === "official", advanced: true },
        {
          key: "rollbacks",
          label: "Automatic rollbacks",
          // The firmware sends the count only above zero; once it has answered at all, no count means none.
          value: num(t.rollback_cnt) !== null ? String(num(t.rollback_cnt)) : t.official_build !== undefined ? "None" : null,
          advanced: true,
        },
      ],
    },
    {
      key: "hardware",
      title: "Hardware",
      fields: [
        { key: "board", label: "Board", value: join(str(t.board_name), boardRev) },
        { key: "mac", label: "MAC address", value: str(node.mac), code: true },
        { key: "serial", label: "Serial number", value: str(node.serial_number), code: true },
        { key: "identity", label: "Authenticity", value: authenticityText(node.authenticity)?.text ?? identityLabel, ok: authenticityText(node.authenticity)?.genuine ?? signed },
        { key: "sku", label: "Hardware SKU", value: decodeHwSku(t.hw_sku) ?? null, code: true, supportOnly: true },
        { key: "batch", label: "Manufacturing batch", value: str(t.mfg_batch), code: true, supportOnly: true },
        { key: "id_source", label: "Identity source", value: decodeIdentitySource(t.identity_source) ?? null, supportOnly: true },
        { key: "temp", label: "Chip temperature", value: temp !== null ? `${temp.toFixed(1)} °C` : null, tone: temp !== null && temp > 80 ? "warn" : undefined, advanced: true },
      ],
    },
    {
      key: "system",
      title: "System",
      fields: [
        { key: "reset", label: "Last restart reason", value: str(t.reset_reason), advanced: true },
        { key: "boots", label: "Boot count", value: num(t.boot_count) !== null ? String(num(t.boot_count)) : null, advanced: true },
        { key: "unstable", label: "Crash restarts in a row", value: unstable !== null ? (unstable === 0 ? "None" : String(unstable)) : null, tone: unstable && unstable > 0 ? "warn" : undefined, advanced: true },
        { key: "heap", label: "Free memory", value: join(freeHeap !== null ? `${Math.round(freeHeap)} KB free` : null, minHeap !== null ? `${Math.round(minHeap)} KB lowest` : null), advanced: true },
        { key: "block", label: "Largest free block", value: join(freeBlock !== null ? `${Math.round(freeBlock)} KB` : null, frag !== null ? `${frag}% fragmented` : null), advanced: true },
        { key: "setup", label: "Setup", value: SETUP_LABEL[node.setup?.state ?? ""] ?? null, advanced: true },
        {
          key: "nvs",
          label: "Settings storage",
          value:
            nvsUsed !== null && nvsTotal !== null
              ? join(`${nvsUsed} of ${nvsTotal} entries used`, nvsGroups !== null ? `${nvsGroups} groups` : null)
              : null,
          advanced: true,
          hideWhenEmpty: true,
        },
        { key: "verbose", label: "Verbose logging", value: node.is_verbose_debug === undefined ? null : node.is_verbose_debug ? "On" : "Off", advanced: true },
        { key: "entry", label: "Config entry ID", value: str(node.entry_id), code: true, supportOnly: true },
        { key: "node", label: "Node ID", value: str(node.node_id), code: true, supportOnly: true },
      ],
    },
  ];
}
