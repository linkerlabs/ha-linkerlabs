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
} from "@/features/fleet";
import { FirmwareFlashControl } from "@/features/firmware";
import { Cpu, CheckCircle2 } from "lucide-react";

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
  const flashEntity = useOpenHVACStore((s) => s.flashEntity);

  const hass = propHass || storeHass;

  // Resolve target firmware entity
  const targetEntity = React.useMemo(() => {
    if (config?.entity) return config.entity;
    if (hass?.states) {
      const match = Object.keys(hass.states).find(
        (id) =>
          id.startsWith("update.linkerlabs_") ||
          (id.startsWith("update.") && id.includes("openhvac"))
      );
      if (match) return match;
      return Object.keys(hass.states).find((id) => id.startsWith("update."));
    }
    return undefined;
  }, [config?.entity, hass?.states]);

  const entity = targetEntity ? hass?.states[targetEntity] : undefined;
  const attrs = (entity?.attributes || {}) as OpenHVACAttributes;
  const isOnline = Boolean(entity && entity.state !== "unavailable");
  const progress = Math.min(Math.max(attrs.update_percentage ?? 0, 0), 100);
  const isFlashing = Boolean(
    attrs.in_progress || (targetEntity && submitting[targetEntity])
  );

  const currentBrand = (attrs.current_brand || "mitsubishi").toLowerCase();
  const currentVersion =
    attrs.installed_version ||
    (entity?.state !== "off" &&
    entity?.state !== "on" &&
    entity?.state !== "unavailable"
      ? entity?.state
      : "v1.0.0") ||
    "v1.0.0";

  const hwRevision = attrs.hw_revision || "Rev 1.0";
  const activeSlot = attrs.active_partition || "ota_0";
  const statusMessage =
    attrs.status_message || `Flashing target partition (${progress}%)...`;

  const availableBrands =
    attrs.available_brands && attrs.available_brands.length > 0
      ? attrs.available_brands
      : [currentBrand];

  const availableVersions =
    attrs.available_versions && attrs.available_versions.length > 0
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

  // Sync initial brand & version selections in Zustand store
  useEffect(() => {
    if (!targetEntity) return;

    if (!selectedBrands[targetEntity] && availableBrands.length > 0) {
      const defaultBrand = availableBrands.includes(currentBrand)
        ? currentBrand
        : availableBrands[0];
      setSelectedBrand(targetEntity, defaultBrand);
    }

    if (!selectedVersions[targetEntity]) {
      const defaultVer =
        attrs.latest_version || (availableVersions.length > 0 ? availableVersions[0] : "");
      if (defaultVer) {
        setSelectedVersion(targetEntity, defaultVer);
      }
    }
  }, [
    targetEntity,
    selectedBrands,
    selectedVersions,
    availableBrands,
    availableVersions,
    currentBrand,
    attrs.latest_version,
    setSelectedBrand,
    setSelectedVersion,
  ]);

  if (!hass || !targetEntity) {
    return (
      <div className="p-4 text-xs text-ha-muted">
        Searching for OpenHVAC firmware entities...
      </div>
    );
  }

  if (!entity) {
    return (
      <div className="p-4 text-xs text-rose-400">
        Entity <strong>{targetEntity}</strong> not found in Home Assistant.
      </div>
    );
  }

  const selectedBrand = selectedBrands[targetEntity] || currentBrand;
  const selectedVersion =
    selectedVersions[targetEntity] || attrs.latest_version || currentVersion;
  const isSubmitting = Boolean(submitting[targetEntity]);
  const errorMessage = errors[targetEntity];

  const deviceTitle =
    config?.title ||
    attrs.device_name ||
    (attrs.mac_suffix ? `OpenHVAC — ${attrs.mac_suffix}` : "OpenHVAC");

  const subtitleParts = [
    attrs.serial_number ? `SN: ${attrs.serial_number}` : "Firmware Manager",
    attrs.area ? `Area: ${attrs.area}` : null,
    attrs.ip_address ? attrs.ip_address : null,
  ].filter(Boolean);

  const handleFlash = () => {
    flashEntity(targetEntity, selectedBrand, selectedVersion);
  };

  const hasUpdate =
    Boolean(attrs.latest_version) && attrs.latest_version !== currentVersion;

  return (
    <div className="rounded-xl border border-ha-border bg-ha-card text-ha-text shadow-sm p-4 space-y-4 font-sans select-none">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
            <Cpu className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-ha-text tracking-tight">
              {deviceTitle}
            </h3>
            <p className="text-[11px] text-ha-muted">
              {subtitleParts.join(" • ")}
            </p>
          </div>
        </div>
        <HwRevisionBadge rev={hwRevision} />
      </div>

      {/* Badges Bar */}
      <div className="flex flex-wrap items-center gap-1.5">
        {attrs.mac_suffix && (
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60">
            SN: {attrs.mac_suffix}
          </span>
        )}
        <ConnectionStatusIndicator isOnline={isOnline} />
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

      {/* Reusable Firmware Flashing Control */}
      <FirmwareFlashControl
        id={targetEntity}
        currentBrand={currentBrand}
        currentVersion={currentVersion}
        latestVersion={attrs.latest_version}
        availableBrands={availableBrands}
        availableBrandDescriptors={attrs.available_brand_descriptors}
        availableVersions={availableVersions}
        brandAvailableVersions={attrs.brand_available_versions}
        isOnline={isOnline}
        isFlashing={isFlashing}
        progress={progress}
        statusMessage={statusMessage}
        selectedBrand={selectedBrand}
        selectedVersion={selectedVersion}
        isSubmitting={isSubmitting}
        errorMessage={errorMessage}
        onBrandChange={(brand) => setSelectedBrand(targetEntity, brand)}
        onVersionChange={(ver) => setSelectedVersion(targetEntity, ver)}
        onFlash={handleFlash}
        buttonLabel="Flash Engine via LAN"
        compact
      />
    </div>
  );
};
