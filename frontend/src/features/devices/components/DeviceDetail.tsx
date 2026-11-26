import * as React from "react";
import { cn, formatTelemetryTimestamp } from "@/core/utils";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { Button } from "@/components/ui/button";
import { TelemetrySlot } from "@/components/layout";
import {
  AlertCircle,
  AlertTriangle,
  ChevronDown,
  Info,
  WifiOff,
} from "@/components/ui/icons";
import type { FleetNode, HealthReason, ReleaseChannel } from "@/features/fleet";
import { NodeDiagnosticsGrid } from "@/features/fleet/components/NodeDiagnosticsGrid";
import { IntegrationDebugDrawer } from "@/features/fleet/components/IntegrationDebugDrawer";
import { REASON_COPY, TRACK_LABEL, brandLine } from "../copy";
import { useCatalogBrand, useDeviceMenu } from "../hooks/useDeviceActions";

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
  const focusNode = useOpenHVACStore((s) => s.focusNode);
  const probeNode = useOpenHVACStore((s) => s.probeNode);
  const brand = useCatalogBrand(node.brand);
  const menu = useDeviceMenu(node);

  const [showDiagnostics, setShowDiagnostics] = React.useState(false);
  const [switchingTrack, setSwitchingTrack] = React.useState(false);

  const online = node.is_online !== false;
  const busy = node.ota_in_progress || Boolean(node.action_in_progress);
  const port = brand?.protocol_port ?? null;
  const reasons = node.health_reasons ?? [];

  // Fast telemetry only while diagnostics are open.
  React.useEffect(() => {
    if (!showDiagnostics || !online) return undefined;
    probeNode(node.entry_id);
    focusNode(node.node_id);
    return () => {
      focusNode(null);
    };
  }, [showDiagnostics, online, node.entry_id, node.node_id, focusNode, probeNode]);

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

  const quickActions = menu.filter((m) => ["restart", "terminal", "settings"].includes(m.key));
  const expertActions = menu.filter((m) => ["manual_ota", "rollback"].includes(m.key));

  return (
    <div className="space-y-5" data-device-offline={!online}>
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

      {/* 3. Adapter */}
      <Section title="Adapter">
        <div className="divide-y divide-ha-divider">
          <Row label="IP address">
            <TelemetrySlot value={node.host} />
          </Row>
          <Row label="MAC">
            <TelemetrySlot value={node.mac} />
          </Row>
          <Row label="Serial">
            <TelemetrySlot value={node.serial_number} />
          </Row>
          {online && lastSeen && <Row label="Last update">{lastSeen}</Row>}
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          {quickActions.map((m) => (
            <Button key={m.key} variant="outline" size="sm" disabled={m.disabled} onClick={m.onSelect} className="gap-2">
              {m.icon && <m.icon className="h-4 w-4" />}
              {m.label}
            </Button>
          ))}
        </div>
      </Section>

      {/* 4. Diagnostics (expert) */}
      <section className="space-y-3">
        <button
          type="button"
          onClick={() => setShowDiagnostics((v) => !v)}
          aria-expanded={showDiagnostics}
          className="allow-offline flex items-center gap-1 text-sm font-medium text-ha-muted hover:text-ha-text"
        >
          <ChevronDown className={cn("h-4 w-4 transition-transform", showDiagnostics && "rotate-180")} />
          Diagnostics & advanced
        </button>
        {showDiagnostics && (
          <div className="space-y-4">
            <NodeDiagnosticsGrid node={node} />
            <IntegrationDebugDrawer node={node} onClose={() => setShowDiagnostics(false)} />
            <div className="flex flex-wrap gap-2">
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
        )}
      </section>
    </div>
  );
};
