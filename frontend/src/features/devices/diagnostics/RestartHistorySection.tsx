import * as React from "react";
import { cn } from "@/core/utils";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import type { FleetNode, RestartHistory } from "@/features/fleet";
import { ChevronDown } from "@/components/ui/icons";
import { StatusDot } from "@/components/ui/StatusDot";
import { restartDetails, restartTitle, unexpectedCount } from "./restartModel";

const SHOWN = 5;

function when(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? "—"
    : d.toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}

/** The adapter's restarts as Home Assistant recorded them, newest first. */
export const RestartHistorySection: React.FC<{ node: FleetNode }> = ({ node }) => {
  const fetchRestarts = useOpenHVACStore((s) => s.fetchRestarts);
  const [history, setHistory] = React.useState<RestartHistory | null>(null);
  const [all, setAll] = React.useState(false);
  const boot = node.advanced_telemetry?.boot_id;

  React.useEffect(() => {
    let live = true;
    void fetchRestarts(node.entry_id).then((h) => live && setHistory(h));
    return () => {
      live = false;
    };
  }, [fetchRestarts, node.entry_id, boot]);

  if (!history) return null;
  const entries = [...history.entries].reverse();
  const unexpected = unexpectedCount(entries);

  return (
    <section className="space-y-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1 border-b border-ha-divider">
        <h4 className="text-sm font-medium">Restart history</h4>
        {history.since && (
          <span className={cn("text-xs", unexpected > 0 ? "text-warn" : "text-ha-muted")}>
            {unexpected} unexpected since {when(history.since)}
          </span>
        )}
      </div>
      {entries.length === 0 ? (
        <p className="text-sm text-ha-muted">No restarts recorded yet.</p>
      ) : (
        <ul className="divide-y divide-ha-divider">
          {(all ? entries : entries.slice(0, SHOWN)).map((e) => (
            <li key={`${e.at}-${e.boot_count}`} className="flex gap-3 py-2 text-sm">
              <span className="h-5 flex items-center shrink-0">
                <StatusDot tone={e.unexpected ? "warn" : "ok"} />
              </span>
              <span className="w-28 shrink-0 text-ha-muted">{when(e.last_at)}</span>
              <span className="min-w-0 select-text">
                <span className={cn("block", e.unexpected && "text-warn")}>{restartTitle(e)}</span>
                <span className="block text-xs text-ha-muted">{restartDetails(e)}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
      {entries.length > SHOWN && (
        <button
          type="button"
          onClick={() => setAll((v) => !v)}
          aria-expanded={all}
          className="allow-offline flex items-center gap-1 text-sm font-medium text-ha-primary"
        >
          <ChevronDown className={cn("h-4 w-4 transition-transform", all && "rotate-180")} />
          {all ? "Show fewer" : `Show all ${entries.length}`}
        </button>
      )}
    </section>
  );
};
