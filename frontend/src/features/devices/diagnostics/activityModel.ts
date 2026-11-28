/**
 * The activity trail (core/activity.py): short technical records of what the integration did for one
 * adapter. It is a support aid, so it reads as plain technical lines, not as product wording.
 */
import type { ActivityEntry, ActivitySource } from "@/features/fleet";

export const ACTIVITY_SOURCES: { value: ActivitySource | null; label: string }[] = [
  { value: null, label: "All" },
  { value: "presence", label: "Connection" },
  { value: "telemetry", label: "Readings" },
  { value: "firmware", label: "Firmware events" },
  { value: "ota", label: "Install" },
  { value: "failure", label: "Failures" },
];

/** `14:02:10` in the viewer's time zone; "—" when the backend sent nothing parseable. */
export function activityTime(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleTimeString([], { hour12: false });
}

/** `slice name=live keys=25 ×142` */
export function activityText(entry: ActivityEntry): string {
  const fields = Object.entries(entry.fields)
    .filter(([, v]) => v !== "")
    .map(([k, v]) => `${k}=${v}`);
  const repeats = entry.count > 1 ? ` ×${entry.count}` : "";
  return [entry.event, ...fields].join(" ") + repeats;
}

/** One line per record for the support report: `14:02:10  telemetry  slice name=live keys=25 ×142`. */
export function activityLine(entry: ActivityEntry): string {
  return `${activityTime(entry.at)}  ${entry.source}  ${activityText(entry)}`;
}
