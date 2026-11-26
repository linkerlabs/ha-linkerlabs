import * as React from "react";
import { cn, formatTelemetryTimestamp } from "@/core/utils";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { Button } from "@/components/ui/button";
import { TelemetrySlot } from "@/components/layout";
import { AlertCircle, AlertTriangle, Info, WifiOff } from "@/components/ui/icons";
import type { FleetNode, HealthReason, ReleaseChannel } from "@/features/fleet";
import { TerminalPane } from "@/features/terminal/components/TerminalPane";
import { NodeSettingsPane } from "@/features/node-actions/components/NodeSettingsModal";
import { RotateCcw } from "@/components/ui/icons";
import { DiagnosticsView } from "../diagnostics/DiagnosticsView";
import { REASON_COPY, TRACK_LABEL, activeRecipeLabel, brandLine, lineInversion } from "../copy";
import { useCatalogBrand, useDeviceMenu } from "../hooks/useDeviceActions";

type DetailTab = "overview" | "diagnostics" | "terminal" | "settings";

const TABS: ReadonlyArray<readonly [DetailTab, string]> = [
  ["overview", "Overview"],
  ["diagnostics", "Diagnostics"],
  ["terminal", "Terminal"],
  ["settings", "Settings"],
];

/**
 * Shared pane height: stays put when switching tabs, adapts to the viewport.
 * Overview may grow past it; the console / diagnostics / settings scroll inside it.
 */
const PANE_HEIGHT = "h-[min(58vh,520px)]";
const PANE_MIN_HEIGHT = "min-h-[min(58vh,520px)]";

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

const Row: React.FC<{ label: string; children: React.ReactNode; action?: React.ReactNode }> = ({
  label,
  children,
  action,
}) => (
  <div className="flex items-center justify-between gap-3 py-1.5 text-sm min-h-[36px]">
    <span className="text-ha-muted w-28 shrink-0">{label}</span>
    <span className="flex-1 min-w-0 break-words select-text">{children}</span>
    {action && <span className="shrink-0">{action}</span>}
  </div>
);

const ReasonItem: React.FC<{ reason: HealthReason; port: string | null; stale: boolean }> = ({
  reason,
  port,
  stale,
}) => {
  const copy = REASON_COPY[reason.code];
  if (!copy) return null;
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
      </div>
    </li>
  );
};

/** Everything about one adapter. Rendered inline (1 column) or inside DeviceDetailDialog. */
export const DeviceDetail: React.FC<{ node: FleetNode }> = ({ node }) => {
  const hass = useOpenHVACStore((s) => s.hass);
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);
  const setNodeChannel = useOpenHVACStore((s) => s.setNodeChannel);
  const updateNode = useOpenHVACStore((s) => s.updateNode);
  const submitting = useOpenHVACStore((s) => Boolean(s.submitting[node.node_id]));
  const brand = useCatalogBrand(node.brand);
  const menu = useDeviceMenu(node);

  const [tab, setTab] = React.useState<DetailTab>("overview");
  const [switchingTrack, setSwitchingTrack] = React.useState(false);

  const online = node.is_online !== false;
  const busy =
    node.ota_in_progress ||
    Boolean(node.action_in_progress) ||
    node.recipe?.state === "applying" ||
    node.recipe?.state === "awaiting_ac";
  const port = brand?.protocol_port ?? null;
  const reasons = node.health_reasons ?? [];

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
  const expertActions = menu.filter((m) => ["manual_ota", "rollback"].includes(m.key));

  const tabs = (
    <div className="flex items-center gap-2 border-b border-ha-divider -mt-1">
      <div role="tablist" aria-label="Adapter details" className="flex gap-1 flex-1 min-w-0 overflow-x-auto">
        {TABS.map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={cn(
              "allow-offline px-3 sm:px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap",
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
    <div className="space-y-5" data-device-offline={!online}>
      {tabs}
      {tab === "terminal" ? (
        <div className={PANE_HEIGHT}>
          {online ? (
            <TerminalPane node={node} fill />
          ) : (
            <p className="text-sm text-ha-muted py-8 text-center">
              The console is available when the adapter is online.
            </p>
          )}
        </div>
      ) : tab === "settings" ? (
        <div className={cn(PANE_HEIGHT, "overflow-y-auto pr-1")}>
          <NodeSettingsPane node={node} />
        </div>
      ) : tab === "diagnostics" ? (
        <div className={cn(PANE_HEIGHT, "overflow-y-auto pr-1 space-y-4")}>
          <DiagnosticsView node={node} />
          <div className="flex flex-wrap gap-2 pt-4 border-t border-ha-divider">
            {expertActions.map((m) => (
              <Button
                key={m.key}
                variant="outline"
                size="sm"
                disabled={m.disabled}
                onClick={m.onSelect}
                className={cn("gap-2", m.destructive && "text-fault")}
              >
                {m.icon && <m.icon className="h-4 w-4" />}
                {m.label}
              </Button>
            ))}
          </div>
        </div>
      ) : (
      <div className={cn(PANE_MIN_HEIGHT, "space-y-5")}>
      {/* 1. What's going on */}
      {(!online || reasons.length > 0) && (
        <Section title="Status">
          {!online && (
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

      {/* 2. AC & firmware */}
      <Section title="AC & firmware">
        <div className="divide-y divide-ha-divider">
          <Row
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
          </Row>
          {node.brand && node.recipe && (
            <Row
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
            </Row>
          )}
          <Row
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
          </Row>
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
