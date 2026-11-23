import React, { useEffect, useState } from "react";
import type {
  HomeAssistant,
  OpenHVACCardConfig,
} from "@/core/types";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import {
  ConnectionStatusIndicator,
  AuthenticityBadge,
  BrandBadge,
  SlotBadge,
  VersionBadge,
  HwRevisionBadge,
  ReleaseScopeBadge,
  PrereleaseBadge,
  IntegrationDebugDrawer,
  useNodeUpdateStatus,
  type RollbackAlert,
} from "@/features/fleet";
import { FirmwareFlashControl } from "@/features/firmware";
import { OpenCard, CardHeaderLockup, OfflineShield } from "@/components/layout";
import { LinkerLabsLogo } from "@/components/ui/LinkerLabsLogo";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Activity, AlertOctagon, X } from "lucide-react";
import { useCardAdapter } from "./adapter/cardAdapter";

interface OpenHVACCardAppProps {
  hass?: HomeAssistant;
  config?: OpenHVACCardConfig;
}

export const OpenHVACCardApp: React.FC<OpenHVACCardAppProps> = ({
  hass: propHass,
  config,
}) => {
  // Single source of truth: Zustand store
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

  const [isDebugOpen, setIsDebugOpen] = useState(false);
  const hass = propHass || storeHass;

  // Domain adapter resolves matching node, state, & attributes
  const {
    nodeKey,
    isOnline,
    progress,
    isFlashing,
    currentBrand,
    currentVersion,
    latestVersion,
    hwRevision,
    activeSlot,
    statusMessage,
    availableBrands,
    availableVersions,
    matchedNode,
    cardFleetNode,
    targetEntity,
    deviceTitle,
    subtitleParts,
    probeTargetId,
  } = useCardAdapter(config, fleetNodes, hass, submitting);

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

  // High-frequency telemetry polling when inspector drawer is active
  useEffect(() => {
    if (!isDebugOpen || !probeTargetId) return undefined;
    probeNode(matchedNode?.entry_id || probeTargetId);
    focusNode(probeTargetId);
    return () => {
      focusNode(null);
    };
  }, [isDebugOpen, probeTargetId, matchedNode?.entry_id, focusNode, probeNode]);

  // Sync initial brand & version selections in Zustand store
  useEffect(() => {
    if (!nodeKey) return;

    if (!selectedBrands[nodeKey] && availableBrands.length > 0) {
      const defaultBrand =
        currentBrand && availableBrands.includes(currentBrand)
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

  if (!matchedNode && !targetEntity) {
    return (
      <div className="p-4 text-xs text-ha-muted">
        Searching for OpenHVAC controllers...
      </div>
    );
  }

  const selectedBrand = selectedBrands[nodeKey] || currentBrand || "";
  const selectedVersion =
    selectedVersions[nodeKey] || latestVersion || currentVersion;
  const isSubmitting = Boolean(submitting[nodeKey]);
  const errorMessage = errors[nodeKey];

  const handleFlash = () => {
    if (matchedNode) {
      flashNode(matchedNode);
    } else if (targetEntity) {
      flashEntity(targetEntity, selectedBrand, selectedVersion || "");
    }
  };

  const { hasUpdate } = useNodeUpdateStatus(currentVersion, latestVersion);

  const [showSuccessNotice, setShowSuccessNotice] = useState(false);

  useEffect(() => {
    if (
      cardFleetNode?.ota_state === "completed" ||
      (Boolean(cardFleetNode?.status_message) && cardFleetNode?.status_message!.includes("[Sealed]"))
    ) {
      setShowSuccessNotice(true);
      const timer = setTimeout(() => {
        setShowSuccessNotice(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
    setShowSuccessNotice(false);
    return undefined;
  }, [cardFleetNode?.ota_state, cardFleetNode?.status_message]);

  const hasRollbackAlert = Boolean(
    cardFleetNode?.has_rollback_alert || cardFleetNode?.rollback_alert?.active
  );
  const rollbackAlertData: RollbackAlert =
    (cardFleetNode?.rollback_alert as RollbackAlert) || {};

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

      {/* Temporary 5-Second Success Notification Banner */}
      {showSuccessNotice && (
        <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-emerald-300 animate-in fade-in-50">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm">
              <span className="font-semibold text-emerald-200">Firmware Update Complete:</span>{" "}
              {cardFleetNode?.status_message || "Active partition validated and committed to otadata. Rollback cancelled."}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
            <button
              type="button"
              onClick={() => setShowSuccessNotice(false)}
              className="p-1 rounded text-emerald-300 hover:text-emerald-100 hover:bg-emerald-500/20 transition"
              title="Dismiss"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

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
        {showSuccessNotice && (
          <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 flex items-center gap-1 font-semibold animate-in fade-in">
            <CheckCircle2 className="h-3 w-3 text-emerald-400" /> Updated Successfully
          </span>
        )}
        {cardFleetNode?.mac_suffix && (
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-ha-card-subtle text-ha-text border border-ha-border">
            SN: {cardFleetNode.mac_suffix}
          </span>
        )}
        <ConnectionStatusIndicator
          isOnline={isOnline}
          hasUpdate={hasUpdate}
          hasError={
            isOnline &&
            Boolean(
              cardFleetNode?.advanced_telemetry?.power_fault ||
              cardFleetNode?.advanced_telemetry?.cable_disconnected ||
              cardFleetNode?.advanced_telemetry?.polarity_reversed
            )
          }
        />
        <BrandBadge brand={currentBrand} />
        <SlotBadge slot={activeSlot} />
        <VersionBadge version={currentVersion} hasUpdate={hasUpdate} />
        {hasUpdate && cardFleetNode?.latest_release_info?.scope && (
          <ReleaseScopeBadge scope={cardFleetNode.latest_release_info.scope} />
        )}
        {hasUpdate && cardFleetNode?.latest_release_info?.is_prerelease && (
          <PrereleaseBadge />
        )}
        {Boolean(cardFleetNode?.telemetry?.static.identityCrc || cardFleetNode?.advanced_telemetry?.identity_crc) && (
          <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium">
            <CheckCircle2 className="h-3 w-3" /> CRC-32 OK
          </span>
        )}
        {cardFleetNode?.identity_status && (
          <AuthenticityBadge
            isAuthentic={cardFleetNode.identity_status === "genuine_calibrated"}
          />
        )}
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
        lastSeen={cardFleetNode?.last_seen}
        lastSeenFormatted={cardFleetNode?.last_seen_formatted}
      >
        <FirmwareFlashControl
          id={nodeKey}
          currentBrand={currentBrand}
          currentVersion={currentVersion}
          latestVersion={latestVersion}
          availableBrands={availableBrands}
          availableBrandDescriptors={cardFleetNode?.available_brand_descriptors}
          availableVersions={availableVersions}
          brandAvailableVersions={cardFleetNode?.brand_available_versions}
          isOnline={isOnline}
          isFlashing={isFlashing}
          progress={progress}
          statusMessage={statusMessage}
          otaState={cardFleetNode?.ota_state}
          selectedBrand={selectedBrand}
          selectedVersion={selectedVersion || ""}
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
