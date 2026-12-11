/**
 * "Copy for support": one readable report a person can paste into an email or issue.
 *
 * Top: the facts a supporter asks for first (what, which version, how healthy, what happened last).
 * Middle: every Diagnostics field, from the same model as the tab, so it never drifts.
 * Bottom: the raw telemetry as JSON, for anything the summary leaves out.
 *
 * Deliberately left out: the device name, area, location tag and free-text notes (personal), and
 * the Wi-Fi network. Included: MAC, serial and LAN IP, which support needs to find the board.
 * Missing values print as "—", never a guess (AGENTS.md section 2.7).
 */
import type { HomeAssistant } from "@/core/types";
import type { ActivityEntry, FleetNode } from "@/features/fleet";
import { BUILD_KIND_LABEL, buildInfo, runningBuildLabel } from "../buildInfo";
import { sealReasonLabel, wifiGateView } from "../firmwareReasons";
import { HEALTH_COPY, REASON_COPY, TRACK_LABEL, activeRecipeLabel } from "../copy";
import { activityLine } from "./activityModel";
import { buildDiagnostics } from "./diagnosticsModel";

const DASH = "\u2014";
const show = (v: unknown): string => (v === null || v === undefined || v === "" ? DASH : String(v));

function line(label: string, value: unknown): string {
  return `- ${label}: ${show(value)}`;
}

function section(title: string, lines: string[]): string {
  return `## ${title}\n${lines.join("\n")}`;
}

function healthLines(node: FleetNode): string[] {
  const label = HEALTH_COPY[node.health]?.label;
  const out = [line("State", label ? `${label} (${node.health})` : node.health)];
  if (node.health_reasons?.length) {
    for (const r of node.health_reasons) {
      const title = REASON_COPY[r.code]?.title;
      const params = Object.keys(r.params ?? {}).length ? ` ${JSON.stringify(r.params)}` : "";
      out.push(`- Reason: ${r.code} [${r.severity}]${title ? ` \u2013 ${title}` : ""}${params}`);
    }
  } else {
    out.push("- Reasons: none");
  }
  out.push(line("Presence", node.presence_state));
  out.push(line("AC answering after last install", node.ac_response));
  return out;
}

function firmwareLines(node: FleetNode): string[] {
  const t = node.advanced_telemetry ?? {};
  const b = buildInfo(node);
  const kind = b.kind ? BUILD_KIND_LABEL[b.kind] : null;
  const out = [
    line("Installed", node.installed_version),
    line("Updates follow", node.track ? TRACK_LABEL[node.track] : null),
    line("Build", kind),
    line("Running as", runningBuildLabel(node)),
    line("Commit", b.commit ? `${b.commit}${b.dirty ? " (uncommitted changes)" : ""}` : null),
    line("Running partition", node.active_slot),
    line("Trial run", node.trial_active ? (node.trial_extended ? "extended (waiting for Wi-Fi)" : "in progress") : "no"),
    line("Verified by", sealReasonLabel(t.seal_reason)),
    line("Wi-Fi check", wifiGateView(t.wifi_gate)?.label),
    line("Automatic rollbacks", t.rollback_cnt),
  ];
  if (node.update?.available) {
    out.push(line("Update available", `${show(node.update.from_version)} \u2192 ${show(node.update.to_version)}`));
  } else {
    out.push("- Update available: no");
  }
  return out;
}

function lastRunLines(node: FleetNode): string[] {
  const out = [
    line("Install state", node.ota_in_progress ? `${node.ota_state} (${Math.round(node.ota_progress)}%)` : node.ota_state),
    line("Flash result", node.flash_status),
    line("Failure reason", node.fail_reason),
    line("Last status message", node.status_message),
  ];
  const trial = node.trial_remaining_s;
  if (typeof trial === "number" && trial > 0) out.push(line("Trial length (s)", trial));
  if (node.action_in_progress) out.push(line("Maintenance action", `${node.action_state} (${Math.round(node.action_progress ?? 0)}%)`));
  for (const f of Object.values(node.failures ?? {})) {
    if (!f) continue;
    const where = [f.stage, f.progress != null ? `${Math.round(f.progress)}%` : null].filter(Boolean).join(" at ");
    out.push(line(`Last ${f.process} failure`, `${f.code}${where ? ` (${where})` : ""} at ${f.at}`));
    if (f.reason) out.push(line(`Last ${f.process} failure reason`, f.reason));
    if (f.detail) out.push(line(`Last ${f.process} failure detail`, f.detail));
  }
  const rb = node.rollback_alert;
  if (rb?.active) {
    out.push(
      line("Rollback alert", `${show(rb.attempted_version)} reverted from ${show(rb.reverted_slot)}; reason: ${show(rb.reason)}${rb.dismissed_at ? " (dismissed)" : ""}`)
    );
  }
  return out;
}

function acLines(node: FleetNode): string[] {
  const r = node.recipe;
  const out = [
    line("Brand", node.brand),
    line("Indoor model", node.indoor_model),
    line("Outdoor model", node.outdoor_model),
  ];
  if (r) {
    out.push(line("Connection profile", activeRecipeLabel(r)));
    out.push(line("Profile source", r.active?.source));
    out.push(line("Overrides", r.active?.overrides?.length ? r.active.overrides.join(", ") : null));
    out.push(line("Profile change state", r.state));
  } else {
    out.push("- Connection profile: not supported by the backend for this node");
  }
  return out;
}

export function buildSupportReport(
  node: FleetNode,
  hass?: HomeAssistant | null,
  activity: ActivityEntry[] = []
): string {
  const parts: string[] = [
    "# OpenHVAC support report",
    [
      line("Generated", new Date().toISOString()),
      line("Home Assistant", hass?.config?.version),
      line("Browser", typeof navigator !== "undefined" ? navigator.userAgent : null),
    ].join("\n"),
    section("Device", [
      line("Model", node.model),
      line("Board", node.board_rev),
      line("MAC", node.mac),
      line("Serial", node.serial_number),
      line("IP", node.host),
    ]),
    section("Health", healthLines(node)),
    section("Firmware", firmwareLines(node)),
    section("Last install / action", lastRunLines(node)),
    section("AC", acLines(node)),
  ];

  for (const s of buildDiagnostics(node, hass, "support")) {
    parts.push(
      section(
        s.title,
        s.fields.map((f) => {
          const flag = f.tone === "fault" ? " [FAULT]" : f.tone === "warn" ? " [WARNING]" : "";
          const hint = f.tone && f.hint ? ` \u2013 ${f.hint}` : "";
          return `- ${f.label}: ${show(f.value)}${flag}${hint}`;
        })
      )
    );
  }

  if (activity.length) {
    parts.push(section("Recent activity", activity.map(activityLine)));
  }

  parts.push(
    "## Raw telemetry\n```json\n" + JSON.stringify(node.advanced_telemetry ?? {}, null, 2) + "\n```"
  );
  return parts.join("\n\n") + "\n";
}
