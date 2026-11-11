import React from "react";
import { getFriendlyBrand } from "@/core/utils/formatters";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UploadCloud, AlertCircle, Cpu } from "lucide-react";

export interface FirmwareFlashControlProps {
  id: string;
  currentBrand: string;
  currentVersion: string;
  latestVersion?: string;
  availableBrands: string[];
  availableBrandDescriptors?: { key: string; label: string; port?: string }[];
  availableVersions: string[];
  brandAvailableVersions?: Record<string, string[]>;
  isOnline: boolean;
  isFlashing: boolean;
  progress: number;
  statusMessage?: string;
  selectedBrand: string;
  selectedVersion: string;
  isSubmitting: boolean;
  errorMessage?: string;
  onBrandChange: (brand: string) => void;
  onVersionChange: (version: string) => void;
  onFlash: () => void;
  buttonLabel?: string;
  compact?: boolean;
}

export const FirmwareFlashControl: React.FC<FirmwareFlashControlProps> = ({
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
  selectedBrand,
  selectedVersion,
  isSubmitting,
  errorMessage,
  onBrandChange,
  onVersionChange,
  onFlash,
  buttonLabel,
  compact = false,
}) => {
  const isIdentical =
    selectedBrand.toLowerCase() === currentBrand.toLowerCase() &&
    selectedVersion.toLowerCase() === currentVersion.toLowerCase();

  const brandDescriptorsMap = React.useMemo(() => {
    const map: Record<string, string> = {};
    availableBrandDescriptors?.forEach((d) => {
      map[d.key.toLowerCase()] = d.label;
    });
    return map;
  }, [availableBrandDescriptors]);

  const brandOptions =
    availableBrands.length > 0 ? availableBrands : [currentBrand];
  const versionOptions = React.useMemo(() => {
    const brandKey = selectedBrand.toLowerCase();
    if (brandAvailableVersions && brandAvailableVersions[brandKey] && brandAvailableVersions[brandKey].length > 0) {
      return brandAvailableVersions[brandKey];
    }
    return availableVersions.length > 0 ? availableVersions : [currentVersion];
  }, [brandAvailableVersions, selectedBrand, availableVersions, currentVersion]);

  return (
    <div className="space-y-3.5 font-sans">
      {!compact && (
        <div className="text-sm font-semibold text-ha-muted flex items-center gap-2 mb-1.5">
          <Cpu className="h-4 w-4 text-sky-400" />
          <span>Firmware Lifecycle & Differential Flashing</span>
        </div>
      )}

      {/* Selectors Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-semibold text-ha-muted mb-1.5 block">
            HVAC Protocol Engine
          </label>
          <Select
            value={selectedBrand}
            disabled={isFlashing || isSubmitting}
            onValueChange={onBrandChange}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select HVAC brand" />
            </SelectTrigger>
            <SelectContent>
              {brandOptions.map((brand) => (
                <SelectItem key={brand} value={brand}>
                  {brandDescriptorsMap[brand.toLowerCase()] || getFriendlyBrand(brand)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="text-xs font-semibold text-ha-muted mb-1.5 block">
            Target Release
          </label>
          <Select
            value={selectedVersion}
            disabled={isFlashing || isSubmitting}
            onValueChange={onVersionChange}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select release" />
            </SelectTrigger>
            <SelectContent>
              {versionOptions.map((ver) => {
                const cleanVer = ver.includes("/") ? ver.split("/").pop()! : ver;
                const isPre = cleanVer.includes("-");
                const isLatest = ver === latestVersion || cleanVer === latestVersion;
                return (
                  <SelectItem key={ver} value={ver}>
                    {cleanVer} {isPre ? "(Pre-release)" : ""} {isLatest ? "(Latest)" : ""}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Action / Flashing Progress */}
      {isFlashing ? (
        <div className="rounded-lg bg-ha-card border border-sky-500/30 p-3.5 space-y-2.5">
          <div className="flex items-center justify-between text-sm font-medium text-sky-300">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-sky-400 animate-ping" />
              <span>{statusMessage || "Streaming binary over LAN..."}</span>
            </span>
            <span className="font-mono font-semibold">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2.5" />
        </div>
      ) : (
        <div className="flex items-center gap-3 pt-1">
          <Button
            size="sm"
            onClick={onFlash}
            disabled={!isOnline || isSubmitting}
            className="h-10 px-4 text-sm font-medium bg-sky-600 hover:bg-sky-500 text-white flex items-center gap-2 shadow-sm"
          >
            <UploadCloud className="h-4 w-4" />
            <span>
              {isSubmitting
                ? "Initiating OTA..."
                : buttonLabel || (isIdentical ? "Re-flash Selected Firmware" : "Flash Differential Firmware")}
            </span>
          </Button>

          <span className="text-xs font-mono text-ha-muted hidden sm:inline">
            Port 3232 Direct LAN Push
          </span>
        </div>
      )}

      {/* Error Message */}
      {errorMessage && (
        <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
};
