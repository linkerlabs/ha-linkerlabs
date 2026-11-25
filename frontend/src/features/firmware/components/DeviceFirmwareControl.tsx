import React from "react";
import { Cpu } from "lucide-react";
import { SectionHeader } from "@/components/layout";
import { BrandSelector } from "./BrandSelector";
import { ReleaseSelector } from "./ReleaseSelector";
import { FlashActionButton } from "./FlashActionButton";
import { ReleaseNoticeBanner } from "./ReleaseNoticeBanner";

export interface DeviceFirmwareControlProps {
  id: string;
  currentBrand?: string | null;
  currentVersion?: string | null;
  latestVersion?: string | null;
  availableBrands: string[];
  availableBrandDescriptors?: { key: string; label: string; port?: string }[];
  availableVersions: string[];
  brandAvailableVersions?: Record<string, string[]>;
  isOnline: boolean;
  isFlashing: boolean;
  progress: number;
  statusMessage?: string;
  otaState?: string;
  selectedBrand: string;
  selectedVersion: string;
  isSubmitting: boolean;
  errorMessage?: string;
  onBrandChange: (brand: string) => void;
  onVersionChange: (version: string) => void;
  onFlash: () => void;
  onViewChangelog?: (version: string) => void;
  buttonLabel?: string;
  compact?: boolean;
}

export const DeviceFirmwareControl: React.FC<DeviceFirmwareControlProps> = ({
  currentBrand,
  currentVersion,
  latestVersion,
  availableBrands,
  availableBrandDescriptors,
  availableVersions,
  brandAvailableVersions,
  isOnline,
  isFlashing,
  progress,
  statusMessage,
  otaState,
  selectedBrand,
  selectedVersion,
  isSubmitting,
  errorMessage,
  onBrandChange,
  onVersionChange,
  onFlash,
  onViewChangelog,
  buttonLabel,
  compact = false,
}) => {
  const isIdentical =
    Boolean(
      currentBrand &&
      currentVersion &&
      selectedBrand.toLowerCase() === currentBrand.toLowerCase() &&
      selectedVersion.toLowerCase() === currentVersion.toLowerCase()
    );

  const brandDescriptorsMap = React.useMemo(() => {
    const map: Record<string, string> = {};
    availableBrandDescriptors?.forEach((d) => {
      map[d.key.toLowerCase()] = d.label;
    });
    return map;
  }, [availableBrandDescriptors]);

  // Sourced strictly from Git for selected brand - zero cross-brand fallback
  const versionOptions = React.useMemo(() => {
    const brandKey = selectedBrand.toLowerCase();
    if (
      brandAvailableVersions &&
      Array.isArray(brandAvailableVersions[brandKey])
    ) {
      return brandAvailableVersions[brandKey];
    }
    // Only use availableVersions if selected brand matches the current installed brand
    if (currentBrand && brandKey === currentBrand.toLowerCase()) {
      return availableVersions || [];
    }
    return [];
  }, [brandAvailableVersions, selectedBrand, currentBrand, availableVersions]);

  const hasReleases = versionOptions.length > 0;
  const isSelectedPrerelease = selectedVersion ? selectedVersion.includes("-") : false;

  // Auto-synchronize version selection when brand changes or when current selection is not in versionOptions
  React.useEffect(() => {
    if (hasReleases && versionOptions.length > 0) {
      if (!selectedVersion || !versionOptions.includes(selectedVersion)) {
        if (selectedVersion !== versionOptions[0]) {
          onVersionChange(versionOptions[0]);
        }
      }
    }
  }, [hasReleases, versionOptions, selectedVersion, onVersionChange]);

  return (
    <div className="space-y-3.5 font-sans">
      {!compact && (
        <SectionHeader
          icon={<Cpu className="h-4 w-4 text-sky-400" />}
          title="Firmware Lifecycle & Differential Flashing"
          className="mb-1.5"
        />
      )}

      {/* Selectors Grid: Split into dedicated sub-components */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <BrandSelector
          selectedBrand={selectedBrand}
          availableBrands={availableBrands}
          brandDescriptorsMap={brandDescriptorsMap}
          disabled={isFlashing || isSubmitting}
          onBrandChange={onBrandChange}
        />

        <ReleaseSelector
          selectedVersion={selectedVersion}
          versionOptions={versionOptions}
          latestVersion={latestVersion ?? undefined}
          disabled={isFlashing || isSubmitting}
          onVersionChange={onVersionChange}
          onViewChangelog={onViewChangelog}
        />
      </div>

      {/* Contextual Warning / Error Notice */}
      <ReleaseNoticeBanner
        isPrerelease={isSelectedPrerelease}
        errorMessage={errorMessage}
        onViewChangelog={
          onViewChangelog && selectedVersion
            ? () => onViewChangelog(selectedVersion)
            : undefined
        }
      />

      {/* Flash Action / LAN Progress */}
      <FlashActionButton
        isOnline={isOnline}
        isFlashing={isFlashing}
        isSubmitting={isSubmitting}
        hasReleases={hasReleases}
        isIdentical={isIdentical}
        progress={progress}
        statusMessage={statusMessage}
        otaState={otaState}
        buttonLabel={buttonLabel}
        selectedVersion={selectedVersion}
        onFlash={onFlash}
      />
    </div>
  );
};
