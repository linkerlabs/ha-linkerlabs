import * as React from "react";
import { cn, formatTelemetryTimestamp } from "@/core/utils";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { useNode } from "@/store/selectors";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight, ExternalLink, Loader2, Terminal, WifiOff } from "@/components/ui/icons";
import { TelemetrySlot } from "@/components/layout";
import type { FleetNode, OtaState } from "@/features/fleet";
import { REASON_COPY, SECURING_TEXT, brandLine, haDevicePath, healthLabel } from "../copy";
import { runningBuildLabel } from "../buildInfo";
import { useCatalogBrand, useDeviceMenu } from "../hooks/useDeviceActions";
import { OtaSteps } from "./OtaSteps";
import { OverflowMenu } from "./OverflowMenu";
import { StatusPill } from "./StatusPill";
import { SecurityBadge } from "./SecurityBadge";
import { GenuineBadge } from "./GenuineBadge";
import { OpenEsphomeLink } from "./OpenEsphomeLink";
import { DeviceDetail } from "./DeviceDetail";
import { BrandChip } from "./brand/BrandChip";
import { DeviceAvatar, TelemetryStrip } from "./status";

const CANCELLABLE: OtaState[] = ["preflight", "downloading", "verifying", "flashing"];

interface DeviceCardProps {
  nodeId: string;
  /** "inline": details expand inside the card (1 column). "dialog": details open in a dialog. */
  detailMode: "inline" | "dialog";
}

export const DeviceCard: React.FC<DeviceCardProps> = ({ nodeId, detailMode }) => {
  const node = useNode(nodeId);
  const expanded = useOpenHVACStore((s) => s.expandedNodes.has(nodeId));
  const toggleExpanded = useOpenHVACStore((s) => s.toggleExpanded);
  const openDetail = useOpenHVACStore((s) => s.openDetail);
  const showDetailTab = useOpenHVACStore((s) => s.showDetailTab);

  if (!node) return null;

  const showInline = detailMode === "inline" && expanded;
  const onDetails = () => (detailMode === "inline" ? toggleExpanded(nodeId) : openDetail(nodeId));
  // The console lives in the detail view's Terminal tab: same window, no separate dialog.
  const onTerminal = () =>
    detailMode === "inline" ? showDetailTab(nodeId, "terminal") : openDetail(nodeId, "terminal");

  return (
    <article
      className={cn(
        "flex flex-col rounded-[var(--radius)] border border-ha-border bg-ha-card text-ha-text",
        "shadow-[var(--ha-shadow)]"
      )}
      data-device-offline={node.is_online === false}
    >
      <CardSummary node={node} onDetails={onDetails} expanded={showInline} />
      {showInline && (
        <div className="border-t border-ha-divider px-4 py-4">
          <DeviceDetail node={node} />
        </div>
      )}
      <CardFooter
        node={node}
        onDetails={onDetails}
        onTerminal={onTerminal}
        expanded={showInline}
        detailMode={detailMode}
      />
    </article>
  );
};

const CardSummary: React.FC<{ node: FleetNode; onDetails: () => void; expanded: boolean }> = ({
  node,
  onDetails,
  expanded,
}) => {
  const brand = useCatalogBrand(node.brand);
  const line = brandLine(brand, node.brand);
  const online = node.is_online !== false && node.health !== "offline";

  return (
    <button
      type="button"
      onClick={onDetails}
      aria-expanded={expanded}
      className="allow-offline text-left px-4 pt-4 pb-3 space-y-2 rounded-t-[var(--radius)] hover:bg-ha-card-subtle/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <DeviceAvatar node={node} />
          <div className="min-w-0">
            <h3 className="text-base font-medium truncate">{node.name}</h3>
            <div className="flex items-center gap-2 min-w-0">
              <BrandChip node={node} />
              {node.area && <p className="text-sm text-ha-muted truncate">{node.area}</p>}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <GenuineBadge node={node} />
          <SecurityBadge node={node} />
          {/* A healthy adapter needs no words: the dot on its tile says it. The pill is for everything else. */}
          {node.health !== "ok" && <StatusPill health={node.health} label={healthLabel(node)} dot={false} />}
        </div>
      </div>

      <dl className="text-sm space-y-1">
        <div className="flex gap-2 min-w-0">
          <dt className="text-ha-muted w-20 shrink-0">AC</dt>
          <dd className="truncate">
            <TelemetrySlot value={line} />
          </dd>
        </div>
        <div className="flex gap-2 min-w-0">
          <dt className="text-ha-muted w-20 shrink-0">Firmware</dt>
          <dd className="truncate">
            <TelemetrySlot value={node.installed_version} />
            {node.installed_version && runningBuildLabel(node) && (
              <span className="text-ha-muted"> · {runningBuildLabel(node)}</span>
            )}
          </dd>
        </div>
      </dl>

      {node.health === "key_problem" && node.health_reasons[0] && (
        <p className="text-sm text-warn truncate">{REASON_COPY[node.health_reasons[0].code]?.title}</p>
      )}
      {node.health === "securing" && <p className="text-sm text-info">{SECURING_TEXT}</p>}
      {(node.health === "not_configured" || node.setup.needs_onboarding) && (
        <p className="text-sm text-warn truncate">Choose which AC this adapter is connected to</p>
      )}
      {online && <TelemetryStrip nodeId={node.node_id} />}
    </button>
  );
};

const CardFooter: React.FC<{
  node: FleetNode;
  onDetails: () => void;
  onTerminal: () => void;
  expanded: boolean;
  detailMode: "inline" | "dialog";
}> = ({ node, onDetails, onTerminal, expanded, detailMode }) => {
  const hass = useOpenHVACStore((s) => s.hass);
  const submitting = useOpenHVACStore((s) => Boolean(s.submitting[node.node_id]));
  const error = useOpenHVACStore((s) => s.errors[node.node_id]);
  const cancelFlash = useOpenHVACStore((s) => s.cancelFlash);
  const dismissRollbackAlert = useOpenHVACStore((s) => s.dismissRollbackAlert);
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);
  const menu = useDeviceMenu(node);

  const DetailsIcon = detailMode === "inline" ? ChevronDown : ChevronRight;
  const detailsButton = (
    <Button
      variant="ghost"
      size="sm"
      onClick={onDetails}
      className="allow-offline text-ha-primary gap-1"
      aria-expanded={detailMode === "inline" ? expanded : undefined}
    >
      {expanded ? "Hide details" : "Details"}
      <DetailsIcon className={cn("h-4 w-4 transition-transform", expanded && "rotate-180")} />
    </Button>
  );

  let primary: React.ReactNode;
  if (node.ota_in_progress) {
    primary = (
      <div className="flex items-center gap-3 w-full min-w-0">
        <OtaSteps state={node.ota_state} progress={node.ota_progress} probationS={node.trial_remaining_s} extended={node.trial_extended} compact />
        {node.ota_state && CANCELLABLE.includes(node.ota_state) && (
          <Button variant="ghost" size="sm" onClick={() => cancelFlash(node.entry_id)}>
            Cancel
          </Button>
        )}
      </div>
    );
  } else if (node.action_in_progress) {
    primary = (
      <span className="flex items-center gap-2 text-sm text-ha-muted">
        <Loader2 className="h-4 w-4 animate-spin text-info" /> Restarting…
      </span>
    );
  } else if (node.health === "securing") {
    primary = (
      <span className="flex items-center gap-2 text-sm text-ha-muted">
        <Loader2 className="h-4 w-4 animate-spin text-info" /> Reconnecting…
      </span>
    );
  } else if (node.health === "key_problem") {
    primary = (
      <div className="flex items-center gap-2">
        <OpenEsphomeLink />
        {detailsButton}
      </div>
    );
  } else if (node.health === "offline") {
    const lastSeen = formatTelemetryTimestamp(node.last_seen, hass, {
      withRelative: true,
      fallback: node.last_seen_formatted ?? null,
    });
    primary = (
      <span className="flex items-center gap-2 text-sm text-ha-muted min-w-0">
        <WifiOff className="h-4 w-4 shrink-0" />
        <span className="truncate">{lastSeen ? `Last seen ${lastSeen}` : "Offline"}</span>
      </span>
    );
  } else if (node.setup.needs_onboarding) {
    primary = <Button onClick={() => setActiveModal("setup", node)}>Set up</Button>;
  } else if (node.health === "not_configured") {
    primary = <Button onClick={() => setActiveModal("change_ac", node)}>Set up</Button>;
  } else if (node.health === "rolled_back") {
    primary = (
      <div className="flex items-center gap-2">
        <Button variant="outline" onClick={() => dismissRollbackAlert(node.node_id)}>
          Got it
        </Button>
        {detailsButton}
      </div>
    );
  } else if (node.update?.available && node.update.to_version && !expanded) {
    primary = (
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <Button variant="update" onClick={() => setActiveModal("update", node)} isLoading={submitting} loadingText="Starting…">
          Update to {node.update.to_version}
        </Button>
        {detailsButton}
      </div>
    );
  } else if (node.health === "no_ac_response" || node.health === "fault" || node.health === "safe_recovery") {
    primary = (
      <Button variant="outline" onClick={onDetails} className="allow-offline">
        Troubleshoot
      </Button>
    );
  } else {
    primary = detailsButton;
  }

  return (
    <footer className="mt-auto border-t border-ha-divider px-4 py-2.5 space-y-1">
      <div className="flex items-center justify-between gap-2 min-h-[40px]">
        <div className="min-w-0 flex-1 flex items-center">{primary}</div>
        <div className="flex items-center gap-1 shrink-0">
          {node.device_id && (
            <a
              href={haDevicePath(node.device_id)}
              target="_top"
              title="Open the device in Home Assistant"
              aria-label={`Open ${node.name} in Home Assistant`}
              className="allow-offline h-10 w-10 rounded-full inline-flex items-center justify-center text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary"
            >
              <ExternalLink className="h-5 w-5" />
            </a>
          )}
          <Button
            variant="ghost"
            size="icon"
            title="Live terminal"
            aria-label={`Live terminal for ${node.name}`}
            disabled={node.is_online === false}
            onClick={onTerminal}
          >
            <Terminal className="h-5 w-5" />
          </Button>
          <OverflowMenu items={menu} label={`More actions for ${node.name}`} />
        </div>
      </div>
      {error && <p className="text-xs text-fault">{error}</p>}
    </footer>
  );
};
