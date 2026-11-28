import * as React from "react";
import { cn } from "@/core/utils";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import type { ActivityEntry, ActivitySource, FleetNode } from "@/features/fleet";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "@/components/ui/icons";
import { ACTIVITY_SOURCES, activityText, activityTime } from "./activityModel";

const SHOWN = 150;

/**
 * What the integration did for this adapter, newest first. Replaces turning on Home Assistant's global
 * debug log (which also prints every ESPHome client message); nothing here is a payload.
 */
export const ActivityLog: React.FC<{ node: FleetNode }> = ({ node }) => {
  const fetchActivity = useOpenHVACStore((s) => s.fetchActivity);
  const [open, setOpen] = React.useState(false);
  const [source, setSource] = React.useState<ActivitySource | null>(null);
  const [entries, setEntries] = React.useState<ActivityEntry[] | null>(null);
  const [loading, setLoading] = React.useState(false);

  const load = React.useCallback(async () => {
    setLoading(true);
    setEntries(await fetchActivity(node.entry_id, { source, limit: SHOWN }));
    setLoading(false);
  }, [fetchActivity, node.entry_id, source]);

  React.useEffect(() => {
    if (open) void load();
  }, [open, load]);

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="allow-offline flex items-center gap-1 text-sm font-medium text-ha-primary"
      >
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
        {open ? "Hide activity log" : "Show activity log"}
      </button>

      {open && (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1">
              {ACTIVITY_SOURCES.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setSource(s.value)}
                  className={cn(
                    "allow-offline px-2 py-0.5 rounded text-xs font-medium transition-colors",
                    source === s.value
                      ? "bg-ha-primary text-primary-foreground"
                      : "bg-ha-card-subtle text-ha-muted hover:text-ha-text hover:bg-ha-border"
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <Button variant="outline" size="sm" className="allow-offline" isLoading={loading} onClick={load}>
              Refresh
            </Button>
          </div>

          <div className="max-h-72 overflow-auto rounded border border-ha-divider bg-ha-card-subtle p-2 font-mono text-xs leading-relaxed select-text">
            {entries === null || entries.length === 0 ? (
              <p className="text-ha-muted">{entries === null ? "Loading…" : "Nothing recorded yet."}</p>
            ) : (
              [...entries].reverse().map((e) => (
                <div key={`${e.first_at}-${e.source}-${e.event}-${activityText(e)}`} className="flex gap-2">
                  <span className="shrink-0 text-ha-muted">{activityTime(e.at)}</span>
                  <span className="shrink-0 text-ha-muted w-16 truncate">{e.source}</span>
                  <span className="min-w-0 break-words">{activityText(e)}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
