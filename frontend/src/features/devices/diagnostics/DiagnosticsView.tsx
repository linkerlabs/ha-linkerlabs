import * as React from "react";
import { cn } from "@/core/utils";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import type { FleetNode } from "@/features/fleet";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/CopyButton";
import { StatusDot } from "@/components/ui/StatusDot";
import { Switch } from "@/components/ui/switch";
import { AlertCircle, AlertTriangle, Check, ChevronDown, Copy, FileText, Loader2 } from "@/components/ui/icons";
import { useNow } from "@/features/support/hooks/useNow";
import { collectButtonLabel, isActive } from "@/features/support/model";
import { ON_OPEN_SLICES, buildDiagnostics, type DiagField } from "./diagnosticsModel";
import { ActivityLog } from "./ActivityLog";
import { RestartHistorySection } from "./RestartHistorySection";
import { buildSupportReport } from "./supportReport";

const FieldRow: React.FC<{ field: DiagField }> = ({ field }) => {
  const Icon = field.tone === "fault" ? AlertCircle : AlertTriangle;
  return (
    <div className="flex items-start gap-3 py-2 text-sm">
      <dt className="w-40 shrink-0 text-ha-muted">{field.label}</dt>
      <dd className="flex-1 min-w-0">
        <div className="flex items-start gap-1.5">
          {field.ok && !field.tone && (
            <span className="h-5 flex items-center shrink-0">
              <StatusDot tone="ok" />
            </span>
          )}
          {field.tone && (
            <Icon className={cn("h-4 w-4 shrink-0 mt-0.5", field.tone === "fault" ? "text-fault" : "text-warn")} />
          )}
          <span
            className={cn(
              "min-w-0 break-words select-text",
              field.code && "font-mono",
              field.value === null && "text-ha-muted",
              field.tone === "fault" && "text-fault",
              field.tone === "warn" && "text-warn"
            )}
          >
            {field.value ?? "—"}
          </span>
          {field.code && field.value && <CopyButton value={field.value} label={field.label} />}
        </div>
        {field.tone && field.hint && <p className="text-xs text-ha-muted mt-0.5">{field.hint}</p>}
      </dd>
    </div>
  );
};

/** HA-style key/value diagnostics. Sections flow into 2 columns only when the container is wide. */
export const DiagnosticsView: React.FC<{ node: FleetNode }> = ({ node }) => {
  const hass = useOpenHVACStore((s) => s.hass);
  const focusNode = useOpenHVACStore((s) => s.focusNode);
  const probeNode = useOpenHVACStore((s) => s.probeNode);
  const fetchActivity = useOpenHVACStore((s) => s.fetchActivity);
  const requestDiagnostics = useOpenHVACStore((s) => s.requestDiagnostics);
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);
  const watchSupport = useOpenHVACStore((s) => s.watchSupport);
  const supportJob = useOpenHVACStore((s) => s.supportJobs[node.entry_id]);
  const supportNow = useNow(isActive(supportJob));
  const online = node.is_online !== false;

  const [live, setLive] = React.useState(true);
  const [showAll, setShowAll] = React.useState(false);
  const [copied, setCopied] = React.useState<"done" | "failed" | null>(null);

  // A collection that is already running (the dialog was closed, the page reloaded) shows on the button again.
  React.useEffect(() => {
    void watchSupport(node);
  }, [node.entry_id, watchSupport]);

  // The rows the live stream does not fill: read once when the tab opens (not in parallel: one request at a time).
  React.useEffect(() => {
    if (!online) return undefined;
    let cancelled = false;
    void (async () => {
      for (const subpath of ON_OPEN_SLICES) {
        if (cancelled) return;
        await requestDiagnostics(node.entry_id, { subpath });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [online, node.entry_id, requestDiagnostics]);

  // Fast refresh only while this tab is visible and "Live updates" is on.
  React.useEffect(() => {
    if (!live || !online) return undefined;
    probeNode(node.entry_id);
    focusNode(node.node_id);
    return () => {
      focusNode(null);
    };
  }, [live, online, node.entry_id, node.node_id, focusNode, probeNode]);

  const sections = React.useMemo(() => buildDiagnostics(node, hass), [node, hass]);
  const visible = sections
    .map((s) => ({ ...s, fields: s.fields.filter((f) => showAll || !f.advanced || f.tone) }))
    .filter((s) => s.fields.length > 0);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2.5 text-sm cursor-pointer">
          <Switch checked={live && online} disabled={!online} onCheckedChange={setLive} />
          <span>Live updates</span>
        </label>
        <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          className="allow-offline gap-2"
          onClick={() => setActiveModal("support", node)}
        >
          {isActive(supportJob) ? <Loader2 className="h-4 w-4 animate-spin text-info" /> : <FileText className="h-4 w-4" />}
          {collectButtonLabel(supportJob, supportNow)}
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="allow-offline gap-2"
          onClick={async () => {
            try {
              // The settings-storage statistics are read on demand, once, when the report is built (never polled).
              if (online) await requestDiagnostics(node.entry_id, { subpath: "system" });
              const activity = await fetchActivity(node.entry_id, { limit: 60 });
              const fresh = useOpenHVACStore.getState().fleetNodes.find((n) => n.entry_id === node.entry_id) ?? node;
              await navigator.clipboard.writeText(buildSupportReport(fresh, hass, activity));
              setCopied("done");
            } catch {
              setCopied("failed");
            }
            setTimeout(() => setCopied(null), 2500);
          }}
        >
          {copied === "done" ? <Check className="h-4 w-4 text-ok" /> : <Copy className="h-4 w-4" />}
          {copied === "done" ? "Copied" : copied === "failed" ? "Couldn't copy" : "Copy for support"}
        </Button>
        </div>
      </div>

      <div className="[column-width:340px] [column-gap:40px]">
        {visible.map((section) => (
          <section key={section.key} className="break-inside-avoid mb-4">
            <h4 className="text-sm font-medium pb-1 border-b border-ha-divider">{section.title}</h4>
            <dl className="divide-y divide-ha-divider">
              {section.fields.map((f) => (
                <FieldRow key={f.key} field={f} />
              ))}
            </dl>
          </section>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setShowAll((v) => !v)}
        aria-expanded={showAll}
        className="allow-offline flex items-center gap-1 text-sm font-medium text-ha-primary"
      >
        <ChevronDown className={cn("h-4 w-4 transition-transform", showAll && "rotate-180")} />
        {showAll ? "Show less" : "Show all details"}
      </button>

      <RestartHistorySection node={node} />

      <ActivityLog node={node} />
    </div>
  );
};
