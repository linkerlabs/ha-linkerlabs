/** Words for the restart history (core/restart_history.py). */
import type { RestartCause, RestartEntry } from "@/features/fleet";

const CAUSE_TEXT: Record<RestartCause, string> = {
  restart: "Restart asked by Home Assistant",
  update: "Update from Home Assistant",
  revert: "Revert asked by Home Assistant",
  factory_reset: "Factory reset from Home Assistant",
};

export function restartTitle(entry: RestartEntry): string {
  const repeats = entry.count > 1 ? ` ×${entry.count}` : "";
  if (entry.cause) return CAUSE_TEXT[entry.cause] + repeats;
  if (entry.change === "rollback") return "Rolled back to the previous firmware" + repeats;
  if (!entry.unexpected) return "New firmware installed" + repeats;
  return (entry.reason ?? "Restarted") + repeats;
}

/** `3 d 4 h`, `12 min`, `40 s` */
export function duration(seconds: number): string {
  if (seconds < 60) return `${seconds} s`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} h ${minutes % 60} min`;
  return `${Math.floor(hours / 24)} d ${hours % 24} h`;
}

export function restartDetails(entry: RestartEntry): string {
  const parts: string[] = [];
  if ((entry.cause || !entry.unexpected || entry.change) && entry.reason) parts.push(entry.reason);
  if (entry.ran_for_s !== null) parts.push(`ran at least ${duration(entry.ran_for_s)} before`);
  if (entry.min_heap_kb !== null) parts.push(`lowest free memory ${entry.min_heap_kb} kB`);
  if (entry.wifi_rssi !== null) parts.push(`Wi\u2011Fi ${entry.wifi_rssi} dBm`);
  if (entry.version) parts.push(entry.version);
  if (entry.missed > 0) parts.push(`${entry.missed} more not seen`);
  return parts.join(" · ");
}

export function unexpectedCount(entries: RestartEntry[]): number {
  return entries.filter((e) => e.unexpected).reduce((sum, e) => sum + e.count + e.missed, 0);
}
