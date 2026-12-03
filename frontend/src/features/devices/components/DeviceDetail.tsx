import * as React from "react";
import { cn, formatTelemetryTimestamp } from "@/core/utils";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { Button } from "@/components/ui/button";
import { InspectorRow, TelemetrySlot } from "@/components/layout";
import { Loader2, AlertCircle, AlertTriangle, Info, WifiOff } from "@/components/ui/icons";
import type { FleetNode, HealthReason, ReleaseChannel } from "@/features/fleet";
import { TerminalPane } from "@/features/terminal";
import { NodeSettingsPane } from "@/features/node-actions";
import { RotateCcw } from "@/components/ui/icons";
import { FirmwareProgress } from "./FirmwareProgress";
import { ProcessFailures } from "./ProcessFailures";
import { AtAGlance } from "./AtAGlance";
import { StatusDot } from "@/components/ui/StatusDot";
import { BUILD_KIND_LABEL, buildInfo } from "../buildInfo";
import { nodeBusy } from "../busy";
import { FirmwareAdvanced } from "./FirmwareAdvanced";
import { DiagnosticsView } from "../diagnostics/DiagnosticsView";
import {
  REASON_COPY,
  SECURING_TEXT,
  SECURITY_NOTE,
  TRACK_LABEL,
  activeRecipeLabel,
  brandLine,
  lineInversion,
  securityRows,
} from "../copy";
import { OpenEsphomeLink } from "./OpenEsphomeLink";
import { useCatalogBrand, useDeviceMenu } from "../hooks/useDeviceActions";
import { DETAIL_TABS, useDetailTabs, useRequestedDetailTab, type DetailTabsApi } from "../hooks/useDetailTabs";

const Section: React.FC<{ title: string; children: React.ReactNode; className?: string }> = ({
  title,
  children,
  className,
}) => (
  <section className={cn("space-y-2", className)}>
    <h4 className="text-sm font-medium text-ha-muted">{title}</h4>
    {children}
  </section>
);

const ReasonItem: React.FC<{ reason: HealthReason; port: string | null; stale: boolean }> = ({
  reason,
  port,
  stale,
}) => {
  const copy = REASON_COPY[reason.code];
  if (!copy) return null;
  // A pending key prompt is Home Assistant's own, current state: never "last reported", and it has somewhere to go.
  const aboutKey = reason.code.startsWith("key_");
  stale = stale && !aboutKey;
  const Icon = reason.severity === "fault" ? AlertCircle : AlertTriangle;
  const tone = stale ? "text-ha-muted" : reason.severity === "fault" ? "text-fault" : "text-warn";
  return (
    <li className="flex gap-3">
      <Icon className={cn("h-5 w-5 shrink-0 mt-0.5", tone)} />
      <div className="min-w-0">
        <p className="text-sm font-medium">
          {stale && <span className="text-ha-muted font-normal">Last reported: </span>}
          {copy.title}
        </p>
        <p className="text-sm text-ha-muted">{copy.fix({ port, params: reason.params })}</p>
        {aboutKey && <OpenEsphomeLink className="mt-2" />}
      </div>
    </li>
  );
};

/** Everything about one adapter. Rendered inline (1 column) or inside DeviceDetailDialog. */
/**
 * `tabs` is supplied by the dialog so it can resize with the active tab;
 * inline (single column) use manages its own. `fixed` = the dialog has a user-set size, so
 * panes fill it (and scroll inside) instead of using the tab's automatic height.
 */
export const DeviceDetail: React.FC<{ node: FleetNode; tabs?: DetailTabsApi; fixed?: boolean }> = ({
  node,
  tabs: tabsProp,
  fixed = false,
}) => {
  const ownTabs = useDetailTabs();
  const { tab, setTab, layout } = tabsProp ?? ownTabs;
  // Inline use only: the dialog applies requests itself (it also resets the tab per device).
  useRequestedDetailTab(node.node_id, setTab, !tabsProp);
  // An install started from anywhere: show it where its progress lives.
  React.useEffect(() => {
    if (node.ota_in_progress) setTab("overview");
  }, [node.ota_in_progress, setTab]);
  const paneClass = fixed ? "flex-1 min-h-0" : layout.pane;
  const hass = useOpenHVACStore((s) => s.hass);
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);
  const setNodeChannel = useOpenHVACStore((s) => s.setNodeChannel);
  const updateNode = useOpenHVACStore((s) => s.updateNode);
  const submitting = useOpenHVACStore((s) => Boolean(s.submitting[node.node_id]));
  const brand = useCatalogBrand(node.brand);
  const menu = useDeviceMenu(node);

  const [switchingTrack, setSwitchingTrack] = React.useState(false);

  const online = node.is_online !== false;
  const busy = nodeBusy(node);
  const port = brand?.protocol_port ?? null;
  const reasons = node.health_reasons ?? [];
  const build = buildInfo(node);

  const lastSeen = formatTelemetryTimestamp(node.last_seen, hass, {
    withRelative: true,
    fallback: node.last_seen_formatted ?? null,
  });

  const onTrack = async (channel: ReleaseChannel) => {
    if (channel === node.track) return;
    setSwitchingTrack(true);
    try {
      await setNodeChannel(node, channel);
    } finally {
      setSwitchingTrack(false);
    }
  };

  const restart = menu.find((m) => m.key === "restart");

  const tabs = (
    <div className="flex items-center gap-2 border-b border-ha-divider -mt-1 shrink-0">
      <div role="tablist" aria-label="Adapter details" className="flex gap-1 flex-1 min-w-0 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {DETAIL_TABS.map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={cn(
              "allow-offline px-3 sm:px-4 py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
              tab === key
                ? "border-ha-primary text-ha-primary"
                : "border-transparent text-ha-muted hover:text-ha-text"
            )}
          >
            {label}
          </button>
        ))}
      </div>
      {restart && (
        <Button
          variant="ghost"
          size="sm"
          disabled={restart.disabled}
          onClick={restart.onSelect}
          className="shrink-0 gap-1.5 mb-1"
          title="Restart adapter"
        >
          <RotateCcw className="h-4 w-4" />
          <span className="hidden sm:inline">Restart</span>
        </Button>
      )}
    </div>
  );

  return (
    <div
      className={fixed ? "flex flex-col gap-5 flex-1 min-h-0" : "space-y-5"}
      data-device-offline={!online}
    >
      {tabs}
      {tab === "terminal" ? (
        <div className={cn(paneClass, "min-w-0")}>
          {online ? (
            <TerminalPane node={node} fill />
          ) : (
            <p className="text-sm text-ha-muted py-8 text-center">
              The console is available when the adapter is online.
            </p>
          )}
        </div>
      ) : tab === "settings" ? (
        <div className={cn(paneClass, "overflow-y-auto pr-1")}>
          <NodeSettingsPane node={node} />
        </div>
      ) : tab === "diagnostics" ? (
        <div className={cn(paneClass, "overflow-y-auto pr-1 space-y-4")}>
          <DiagnosticsView node={node} />
        </div>
      ) : (
      <div className={cn(fixed ? "flex-1 min-h-0 overflow-y-auto pr-1" : layout.paneMin, "space-y-5")}>
      {/* 0. What the adapter is doing right now */}
      <FirmwareProgress node={node} />
      <ProcessFailures node={node} />

      {/* 1. What's going on */}
      {(!online || reasons.length > 0 || node.health === "securing") && (
        <Section title="Status">
          {node.health === "securing" && (
            <div className="flex gap-3">
              <Loader2 className="h-5 w-5 shrink-0 mt-0.5 animate-spin text-info" />
              <p className="text-sm">{SECURING_TEXT}</p>
            </div>
          )}
          {!online && node.health !== "securing" && (
            <div className="flex gap-3">
              <WifiOff className="h-5 w-5 shrink-0 mt-0.5 text-ha-muted" />
              <div>
                <p className="text-sm font-medium">Can't reach the adapter</p>
                <p className="text-sm text-ha-muted">
                  Check that the indoor unit has power and the adapter is on your Wi-Fi.
                  {lastSeen ? ` Last seen ${lastSeen}.` : ""}
                </p>
              </div>
            </div>
          )}
          {reasons.length > 0 && (
            <ul className="space-y-3">
              {reasons.map((r) => (
                <ReasonItem key={r.code} reason={r} port={port} stale={!online} />
              ))}
            </ul>
          )}
        </Section>
      )}

      {/* 1b. Live facts */}
      {online && (
        <Section title="At a glance">
          <AtAGlance node={node} />
        </Section>
      )}

      {/* 1c. What the security key protects (while it is changing or in question, the status above speaks) */}
      {node.has_security_key !== undefined && node.health !== "securing" && node.health !== "key_problem" && (
        <Section title="Security">
          <dl className="space-y-1 text-sm">
            {securityRows(node.has_security_key).map((row) => (
              <div key={row.label} className="flex gap-3">
                <dt className="text-ha-muted w-28 shrink-0">{row.label}</dt>
                <dd className={cn("min-w-0", !node.has_security_key && "text-warn")}>{row.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-xs text-ha-muted">{SECURITY_NOTE[node.has_security_key ? "secured" : "open"]}</p>
        </Section>
      )}

      {/* 2. AC & firmware */}
      <Section title="AC & firmware">
        <div className="divide-y divide-ha-divider">
          <InspectorRow
            label="Connected to"
            action={
              <Button
                variant="outline"
                size="sm"
                disabled={!online || busy}
                onClick={() => setActiveModal("change_ac", node)}
              >
                Change
              </Button>
            }
          >
            <TelemetrySlot value={brandLine(brand, node.brand)} />
          </InspectorRow>
          {node.brand && node.recipe && (
            <InspectorRow
              label="Connection"
              action={
                node.recipe.supported ? (
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={!online || busy}
                    onClick={() => setActiveModal("recipe", node)}
                  >
                    Change
                  </Button>
                ) : undefined
              }
            >
              {node.recipe.supported ? (
                <>
                  <TelemetrySlot value={activeRecipeLabel(node.recipe)} />
                  {node.recipe.active && node.recipe.active.source === "nvs" && lineInversion(node.recipe.active.uart) && (
                    <span className="block text-xs text-ha-muted">{lineInversion(node.recipe.active.uart)}</span>
                  )}
                  {node.recipe.active?.source === "compiled" && node.recipe.suggested.length > 0 && (
                    <span className="block text-xs text-info">A profile matches your indoor unit model</span>
                  )}
                </>
              ) : (
                <span className="text-ha-muted">Needs a firmware update to change</span>
              )}
            </InspectorRow>
          )}
          <InspectorRow
            label="Firmware"
            action={
              node.update?.available && node.update.to_version && !busy ? (
                <Button size="sm" disabled={!online} isLoading={submitting} onClick={() => updateNode(node)}>
                  Update to {node.update.to_version}
                </Button>
              ) : undefined
            }
          >
            <TelemetrySlot value={node.installed_version} />
          </InspectorRow>
          <InspectorRow label="Build">
            {build.kind || build.commit ? (
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                {build.kind && (
                  <span className="inline-flex items-center gap-1.5">
                    <StatusDot tone={build.kind === "official" ? "ok" : build.kind === "local" ? "warn" : "info"} />
                    {BUILD_KIND_LABEL[build.kind]}
                  </span>
                )}
                {build.commit && <code className="font-mono text-sm">{build.commit}</code>}
                {build.dirty && (
                  <span className="text-xs text-warn" title="Built from files that had uncommitted changes">
                    uncommitted changes
                  </span>
                )}
              </span>
            ) : (
              <TelemetrySlot value={null} />
            )}
          </InspectorRow>
          <div className="py-2 space-y-2">
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-ha-muted w-28 shrink-0">Updates</span>
              <div
                role="radiogroup"
                aria-label="Release track"
                className="inline-flex rounded-lg border border-ha-border p-0.5 bg-ha-bg"
              >
                {(["stable", "prerelease"] as ReleaseChannel[]).map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    role="radio"
                    aria-checked={node.track === ch}
                    disabled={switchingTrack || busy}
                    onClick={() => onTrack(ch)}
                    className={cn(
                      "allow-offline px-3 py-1 text-sm rounded-md transition-colors",
                      node.track === ch
                        ? "bg-ha-primary text-primary-foreground"
                        : "text-ha-muted hover:text-ha-text"
                    )}
                  >
                    {TRACK_LABEL[ch]}
                  </button>
                ))}
              </div>
            </div>
            {node.track_state === "early_access_only" && (
              <p className="flex gap-2 text-sm text-ha-muted">
                <Info className="h-4 w-4 shrink-0 mt-0.5 text-info" />
                <span>
                  There's no stable release for {brand?.brand_name ?? "this AC"} yet. Choose Early access to
                  get the latest firmware.
                </span>
              </p>
            )}
            {node.track_state === "no_releases" && (
              <p className="flex gap-2 text-sm text-ha-muted">
                <Info className="h-4 w-4 shrink-0 mt-0.5 text-info" />
                <span>No firmware has been published for this AC brand yet.</span>
              </p>
            )}
            {node.track === "prerelease" && node.track_state === "available" && (
              <p className="text-sm text-ha-muted">
                Early access gets new firmware first. It's tested, but may have rough edges.
              </p>
            )}
          </div>
        </div>
        <FirmwareAdvanced node={node} disabled={!online || busy} />
        <div className="flex flex-wrap gap-2 pt-1">
          {menu
            .filter((m) => m.key === "version_history" || m.key === "changelog")
            .map((m) => (
              <Button key={m.key} variant="ghost" size="sm" disabled={m.disabled} onClick={m.onSelect} className="allow-offline text-ha-primary">
                {m.label}
              </Button>
            ))}
        </div>
      </Section>

      </div>
      )}
    </div>
  );
};
