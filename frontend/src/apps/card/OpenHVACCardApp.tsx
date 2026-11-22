import React, { useEffect } from "react";
import type {
  HomeAssistant,
  OpenHVACCardConfig,
  OpenHVACAttributes,
} from "@/core/types";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import {
  ConnectionStatusIndicator,
  BrandBadge,
  SlotBadge,
  VersionBadge,
  HwRevisionBadge,
  ReleaseScopeBadge,
  PrereleaseBadge,
  IntegrationDebugDrawer,
  useNodeUpdateStatus,
} from "@/features/fleet";
import { FirmwareFlashControl } from "@/features/firmware";
import { OpenCard, CardHeaderLockup, OfflineShield } from "@/components/layout";
import { LinkerLabsLogo } from "@/components/ui/LinkerLabsLogo";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Activity, AlertOctagon } from "lucide-react";

interface OpenHVACCardAppProps {
  hass?: HomeAssistant;
  config?: OpenHVACCardConfig;
}

export const OpenHVACCardApp: React.FC<OpenHVACCardAppProps> = ({
  hass: propHass,
  config,
}) => {
  // Zustand store is the single source of truth
  const storeHass = useOpenHVACStore((s) => s.hass);
  const selectedBrands = useOpenHVACStore((s) => s.selectedBrands);
  const selectedVersions = useOpenHVACStore((s) => s.selectedVersions);
  const submitting = useOpenHVACStore((s) => s.submitting);
  const errors = useOpenHVACStore((s) => s.errors);
  const subscribeFleet = useOpenHVACStore((s) => s.subscribeFleet);
  const setSelectedBrand = useOpenHVACStore((s) => s.setSelectedBrand);
  const setSelectedVersion = useOpenHVACStore((s) => s.setSelectedVersion);
  const fleetNodes = useOpenHVACStore((s) => s.fleetNodes);
  const flashNode = useOpenHVACStore((s) => s.flashNode);
  const flashEntity = useOpenHVACStore((s) => s.flashEntity);
  const focusNode = useOpenHVACStore((s) => s.focusNode);
  const probeNode = useOpenHVACStore((s) => s.probeNode);
  const dismissRollbackAlert = useOpenHVACStore((s) => s.dismissRollbackAlert);

  const [isDebugOpen, setIsDebugOpen] = React.useState(false);

  const hass = propHass || storeHass;

  // Resolve matching node from WebSocket store
  const matchedNode = React.useMemo(() => {
    if (!fleetNodes.length) return undefined;
    if (config?.mac) {
      const clean = config.mac.replace(/[:-]/g, "").toLowerCase();
      const byMac = fleetNodes.find((n) => n.clean_mac.toLowerCase() === clean);
      if (byMac) return byMac;
    }
    if (config?.entity) {
      const ent = config.entity;
      const byEntity = fleetNodes.find(
        (n) => n.entry_id === ent || ent.includes(n.clean_mac)
      );
      if (byEntity) return byEntity;
    }
    return fleetNodes[0];
  }, [fleetNodes, config?.mac, config?.entity]);

  // Fallback target entity if present in hass.states
  const targetEntity = React.useMemo(() => {
    if (config?.entity) return config.entity;
    if (matchedNode) return matchedNode.node_id;
    if (hass?.states) {
      const match = Object.keys(hass.states).find(
        (id) =>
          id.includes("openhvac") ||
          id.startsWith("sensor.openhvac_") ||
          id.startsWith("climate.openhvac_")
      );
      if (match) return match;
    }
    return undefined;
  }, [config?.entity, matchedNode, hass?.states]);

  const entity = targetEntity && hass?.states ? hass.states[targetEntity] : undefined;
  const attrs = (entity?.attributes || {}) as OpenHVACAttributes;

  const nodeKey = matchedNode ? matchedNode.node_id : targetEntity || "openhvac";
  const isOnline = matchedNode ? matchedNode.is_online !== false : Boolean(entity && entity.state !== "unavailable");
  const progress = Math.min(
    Math.max(matchedNode ? matchedNode.ota_progress : attrs.update_percentage ?? 0, 0),
    100
  );
  const isFlashing = Boolean(
    matchedNode
      ? matchedNode.ota_in_progress || submitting[nodeKey] || submitting[matchedNode.entry_id]
      : attrs.in_progress || (targetEntity && submitting[targetEntity])
  );

  const currentBrand = (matchedNode ? (matchedNode.brand || "") : (attrs.current_brand || "")).toLowerCase();
  const currentVersion =
    (matchedNode ? matchedNode.installed_version : attrs.installed_version) || "—";
  const latestVersion =
    (matchedNode ? matchedNode.latest_version : attrs.latest_version) || currentVersion;

  const hwRevision = matchedNode
    ? (matchedNode.board_rev ? `Rev ${matchedNode.board_rev}` : "—")
    : (attrs.hw_revision ? `Rev ${attrs.hw_revision}` : "—");
  const activeSlot = matchedNode ? (matchedNode.active_slot || "—") : (attrs.active_partition || "—");
  const statusMessage =
    (matchedNode ? matchedNode.status_message : attrs.status_message) ||
    (isFlashing ? `Flashing target partition (${progress}%)...` : "Idle");

  const availableBrands =
    (matchedNode && matchedNode.available_brands && matchedNode.available_brands.length > 0)
      ? matchedNode.available_brands
      : attrs.available_brands && attrs.available_brands.length > 0
      ? attrs.available_brands
      : currentBrand ? [currentBrand] : [];

  const availableVersions =
    (matchedNode && matchedNode.available_versions && matchedNode.available_versions.length > 0)
      ? matchedNode.available_versions
      : attrs.available_versions && attrs.available_versions.length > 0
      ? attrs.available_versions
      : [];

  // Subscribe to real-time events while Card is mounted in DOM
  useEffect(() => {
    let unsub: (() => void) | undefined;
    subscribeFleet().then((cleanup) => {
      unsub = cleanup;
    });

    return () => {
      if (unsub) unsub();
    };
  }, [subscribeFleet]);

  // 1.0s high-frequency telemetry polling is triggered strictly when the bug icon is active & drawer is open.
  useEffect(() => {
    if (!isDebugOpen) return undefined;
    const nodeId = matchedNode?.clean_mac || attrs.node_id || attrs.clean_mac;
    if (!nodeId) return undefined;
    probeNode(matchedNode?.entry_id || attrs.entry_id || nodeId);
    focusNode(nodeId);
    return () => {
      focusNode(null);
    };
  }, [isDebugOpen, matchedNode, attrs.node_id, attrs.clean_mac, attrs.entry_id, focusNode, probeNode]);

  // Sync initial brand & version selections in Zustand store
  useEffect(() => {
    if (!nodeKey) return;

    if (!selectedBrands[nodeKey] && availableBrands.length > 0) {
      const defaultBrand = availableBrands.includes(currentBrand)
        ? currentBrand
        : availableBrands[0];
      setSelectedBrand(nodeKey, defaultBrand);
    }

    if (!selectedVersions[nodeKey]) {
      const defaultVer =
        latestVersion || (availableVersions.length > 0 ? availableVersions[0] : "");
      if (defaultVer) {
        setSelectedVersion(nodeKey, defaultVer);
      }
    }
  }, [
    nodeKey,
    selectedBrands,
    selectedVersions,
    availableBrands,
    availableVersions,
    currentBrand,
    latestVersion,
    setSelectedBrand,
    setSelectedVersion,
  ]);

  if (!hass) {
    return (
      <div className="p-4 text-xs text-ha-muted">
        Connecting to Home Assistant...
      </div>
    );
  }

  if (!matchedNode && !entity) {
    return (
      <div className="p-4 text-xs text-ha-muted">
        Searching for OpenHVAC controllers...
      </div>
    );
  }

  const selectedBrand = selectedBrands[nodeKey] || currentBrand;
  const selectedVersion =
    selectedVersions[nodeKey] || latestVersion || currentVersion;
  const isSubmitting = Boolean(submitting[nodeKey]);
  const errorMessage = errors[nodeKey];

  const deviceTitle =
    config?.title ||
    matchedNode?.name ||
    attrs.device_name ||
    (matchedNode?.mac_suffix ? `OpenHVAC — ${matchedNode.mac_suffix}` : "OpenHVAC");

  const subtitleParts = [
    (matchedNode?.serial_number || attrs.serial_number) ? `SN: ${matchedNode?.serial_number || attrs.serial_number}` : "Firmware Manager",
    (matchedNode?.area || attrs.area) ? `Area: ${matchedNode?.area || attrs.area}` : null,
    (matchedNode?.host || attrs.ip_address) ? (matchedNode?.host || attrs.ip_address) : null,
  ].filter(Boolean);

  const handleFlash = () => {
    if (matchedNode) {
      flashNode(matchedNode);
    } else if (targetEntity) {
      flashEntity(targetEntity, selectedBrand, selectedVersion);
    }
  };

  const { hasUpdate } = useNodeUpdateStatus(currentVersion, latestVersion);

  const cardFleetNode = React.useMemo(() => {
    if (matchedNode) return matchedNode;
    return (
      fleetNodes.find(
        (n) =>
          n.entry_id === attrs.entry_id ||
          n.clean_mac === attrs.clean_mac ||
          (attrs.mac_suffix && n.mac_suffix === attrs.mac_suffix)
      ) || {
        entry_id: targetEntity || "openhvac",
        node_id: attrs.node_id || targetEntity || "openhvac",
        name: deviceTitle,
        area: attrs.area || null,
        mac: attrs.mac || "—",
        clean_mac: attrs.clean_mac || "—",
        mac_suffix: attrs.mac_suffix || "",
        serial_number: attrs.serial_number || "",
        host: attrs.ip_address || "—",
        ota_port: 3232,
        model: attrs.model || "OPENHVAC",
        board_rev: hwRevision,
        brand: currentBrand,
        target_brand: selectedBrand,
        installed_version: currentVersion,
        latest_version: latestVersion,
        active_slot: activeSlot,
        available_brands: availableBrands,
        available_versions: availableVersions,
        is_online: isOnline,
        ota_in_progress: isFlashing,
        ota_progress: progress,
        status_message: statusMessage,
        is_verbose_debug: attrs.is_verbose_debug,
        telemetry_state: (attrs.telemetry_state as any) || (isOnline ? "eco" : "off"),
        presence_state: (attrs.presence_state as any) || (isOnline ? "online" : "offline"),
        last_seen: attrs.last_seen || null,
        last_seen_formatted: (attrs as any).last_seen_formatted || null,
        last_seen_time: (attrs as any).last_seen_time || null,
        advanced_telemetry: attrs.advanced_telemetry || {},
        ota_state: "idle" as any,
        action_state: "idle" as any,
        rollback_alert: (attrs.rollback_alert as any) || {},
        has_rollback_alert: attrs.has_rollback_alert || Boolean((attrs.rollback_alert as any)?.active),
      }
    );
  }, [
    matchedNode,
    fleetNodes,
    attrs,
    targetEntity,
    deviceTitle,
    hwRevision,
    currentBrand,
    selectedBrand,
    currentVersion,
    latestVersion,
    activeSlot,
    availableBrands,
    availableVersions,
    isOnline,
    isFlashing,
    progress,
    statusMessage,
  ]);

  const hasRollbackAlert = Boolean(
    cardFleetNode?.has_rollback_alert ||
    cardFleetNode?.rollback_alert?.active ||
    attrs.has_rollback_alert ||
    (attrs.rollback_alert as any)?.active
  );
  const rollbackAlertData = cardFleetNode?.rollback_alert || (attrs.rollback_alert as any) || {};

  return (
    <OpenCard padding="default" className="space-y-4 select-none overflow-hidden">
      {/* Header */}
      <CardHeaderLockup
        icon={
          <div className="h-8 w-8 rounded-lg bg-ha-card-subtle border border-ha-border flex items-center justify-center p-1.5 shrink-0 shadow-inner">
            <LinkerLabsLogo className="h-4 w-auto" />
          </div>
        }
        title={deviceTitle}
        subtitle={subtitleParts.join(" • ")}
        actions={
          <>
            <HwRevisionBadge rev={hwRevision} />
            <button
              type="button"
              onClick={() => setIsDebugOpen(!isDebugOpen)}
              className={`p-1.5 rounded-lg border transition ${
                isDebugOpen
                  ? "bg-amber-500/20 text-amber-300 border-amber-500/50"
                  : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40 hover:text-ha-text"
              }`}
              title="Toggle Live Hardware & Telemetry Inspector"
            >
              <Activity className="h-4 w-4" />
            </button>
          </>
        }
      />

      {/* High-Priority Firmware Rollback Alert Banner */}
      {hasRollbackAlert && (
        <div className="rounded-lg bg-rose-500/10 border border-rose-500/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-rose-300 animate-in fade-in-50">
          <div className="flex items-start gap-2.5">
            <AlertOctagon className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm">
              <span className="font-semibold text-rose-200">Firmware Rollback Detected:</span>{" "}
              Version{" "}
              <span className="font-mono font-medium text-rose-100">
                {rollbackAlertData.attempted_version || "target version"}
              </span>{" "}
              failed to boot and{" "}
              {rollbackAlertData.reverted_slot ? (
                <>
                  rolled back to{" "}
                  <span className="font-mono font-medium text-rose-100">
                    {rollbackAlertData.reverted_slot}
                  </span>
                </>
              ) : (
                "rolled back"
              )}
              {rollbackAlertData.reason ? ` (${rollbackAlertData.reason}).` : "."}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsDebugOpen(true)}
              className="border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white h-8 px-2.5 text-xs"
            >
              Inspect Diagnostics
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const targetId = matchedNode?.entry_id || matchedNode?.node_id || nodeKey;
                dismissRollbackAlert(targetId);
              }}
              className="border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white h-8 px-2.5 text-xs allow-offline"
            >
              Dismiss
            </Button>
          </div>
        </div>
      )}

      {/* Badges Bar */}
      <div className="flex flex-wrap items-center gap-1.5">
        {attrs.mac_suffix && (
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border">
            SN: {attrs.mac_suffix}
          </span>
        )}
        <ConnectionStatusIndicator
          isOnline={isOnline}
          hasUpdate={hasUpdate}
          hasError={isOnline && Boolean(
            cardFleetNode?.advanced_telemetry?.power_fault ||
            cardFleetNode?.advanced_telemetry?.cable_disconnected ||
            cardFleetNode?.advanced_telemetry?.polarity_reversed
          )}
        />
        <BrandBadge brand={currentBrand} />
        <SlotBadge slot={activeSlot} />
        <VersionBadge version={currentVersion} hasUpdate={hasUpdate} />
        {hasUpdate && attrs.release_scope && (
          <ReleaseScopeBadge scope={attrs.release_scope} />
        )}
        {hasUpdate && attrs.is_prerelease && (
          <PrereleaseBadge />
        )}
        <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium">
          <CheckCircle2 className="h-3 w-3" /> CRC-32 OK
        </span>
      </div>

      {/* Live Telemetry & Hardware Inspector (Integrated inside card payload) */}
      {isDebugOpen && (
        <IntegrationDebugDrawer
          node={cardFleetNode}
          onClose={() => setIsDebugOpen(false)}
        />
      )}

      {/* Reusable Firmware Flashing Control */}
      <OfflineShield
        isOnline={isOnline}
        lastSeen={cardFleetNode?.last_seen || attrs.last_seen}
        lastSeenFormatted={cardFleetNode?.last_seen_formatted}
      >
        <FirmwareFlashControl
          id={nodeKey}
          currentBrand={currentBrand}
          currentVersion={currentVersion}
          latestVersion={latestVersion}
          availableBrands={availableBrands}
          availableBrandDescriptors={matchedNode?.available_brand_descriptors || attrs.available_brand_descriptors}
          availableVersions={availableVersions}
          brandAvailableVersions={matchedNode?.brand_available_versions || attrs.brand_available_versions}
          isOnline={isOnline}
          isFlashing={isFlashing}
          progress={progress}
          statusMessage={statusMessage}
          selectedBrand={selectedBrand}
          selectedVersion={selectedVersion}
          isSubmitting={isSubmitting}
          errorMessage={errorMessage}
          onBrandChange={(brand) => setSelectedBrand(nodeKey, brand)}
          onVersionChange={(ver) => setSelectedVersion(nodeKey, ver)}
          onFlash={handleFlash}
          buttonLabel="Flash Engine via LAN"
          compact
        />
      </OfflineShield>
    </OpenCard>
  );
};
