import * as React from "react";
import { cn, formatTelemetryTimestamp } from "@/core/utils";
import { formatWifiSignal } from "@/core/utils/formatters";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { useNode } from "@/store/selectors";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight, Loader2, WifiOff } from "@/components/ui/icons";
import { TelemetrySlot } from "@/components/layout";
import type { FleetNode, OtaState } from "@/features/fleet";
import { HEALTH_COPY, REASON_COPY, TRACK_LABEL, brandLine } from "../copy";
import { useCatalogBrand, useDeviceMenu } from "../hooks/useDeviceActions";
import { OtaSteps } from "./OtaSteps";
import { OverflowMenu } from "./OverflowMenu";
import { StatusPill, TONE_TEXT } from "./StatusPill";
import { DeviceDetail } from "./DeviceDetail";

const WIFI_WORDS = ["", "weak", "fair", "good", "excellent"];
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

  if (!node) return null;

  const showInline = detailMode === "inline" && expanded;
  const onDetails = () => (detailMode === "inline" ? toggleExpanded(nodeId) : openDetail(nodeId));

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
      <CardFooter node={node} onDetails={onDetails} expanded={showInline} detailMode={detailMode} />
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
  const wifi = formatWifiSignal(node.advanced_telemetry?.wifi_rssi ?? null);
  const firstReason = node.health_reasons?.[0];
  const healthTone = HEALTH_COPY[node.health]?.tone ?? "muted";

  let statusLine: React.ReactNode;
  if (node.health === "offline") {
    statusLine = <span className="text-ha-muted">Can't reach the adapter</span>;
  } else if (firstReason && node.health !== "updating" && node.health !== "verifying") {
    statusLine = (
      <span className={TONE_TEXT[healthTone]}>{REASON_COPY[firstReason.code]?.title}</span>
    );
  } else if (node.health === "not_configured") {
    statusLine = <span className="text-warn">Choose which AC this adapter is connected to</span>;
  } else {
    statusLine = <span className="text-ha-muted">No problems reported</span>;
  }

  return (
    <button
      type="button"
      onClick={onDetails}
      aria-expanded={expanded}
      className="allow-offline text-left px-4 pt-4 pb-3 space-y-2 rounded-t-[var(--radius)] hover:bg-ha-card-subtle/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base font-medium truncate">{node.name}</h3>
          {node.area && <p className="text-sm text-ha-muted truncate">{node.area}</p>}
        </div>
        <StatusPill health={node.health} className="shrink-0 mt-0.5" />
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
            {node.track && node.installed_version && (
              <span className="text-ha-muted"> · {TRACK_LABEL[node.track]}</span>
            )}
          </dd>
        </div>
      </dl>

      <p className="text-sm flex items-center gap-2 min-w-0">
        <span className="truncate">{statusLine}</span>
        {node.health !== "offline" && wifi.bars > 0 && (
          <span className="text-ha-muted shrink-0">· Wi-Fi {WIFI_WORDS[wifi.bars]}</span>
        )}
      </p>
    </button>
  );
};

const CardFooter: React.FC<{
  node: FleetNode;
  onDetails: () => void;
  expanded: boolean;
  detailMode: "inline" | "dialog";
}> = ({ node, onDetails, expanded, detailMode }) => {
  const hass = useOpenHVACStore((s) => s.hass);
  const submitting = useOpenHVACStore((s) => Boolean(s.submitting[node.node_id]));
  const error = useOpenHVACStore((s) => s.errors[node.node_id]);
  const updateNode = useOpenHVACStore((s) => s.updateNode);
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
        <OtaSteps state={node.ota_state} progress={node.ota_progress} compact />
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
  } else if (node.update?.available && node.update.to_version) {
    primary = (
      <div className="flex items-center gap-2">
        <Button onClick={() => updateNode(node)} isLoading={submitting} loadingText="Starting…">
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
        <OverflowMenu items={menu} label={`More actions for ${node.name}`} />
      </div>
      {error && <p className="text-xs text-fault">{error}</p>}
    </footer>
  );
};
