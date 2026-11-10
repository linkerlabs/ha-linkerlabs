import React from "react";
import { getFriendlyBrand } from "@/panel/formatters";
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
  availableVersions: string[];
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

/**
 * Universal Firmware Flashing Control.
 * Shared directly by both the Lovelace Custom Card and the Sidebar Management Panel.
 */
export const FirmwareFlashControl: React.FC<FirmwareFlashControlProps> = ({
  currentBrand,
  currentVersion,
  latestVersion,
  availableBrands,
  availableVersions,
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

  const brandOptions =
    availableBrands.length > 0 ? availableBrands : [currentBrand];
  const versionOptions =
    availableVersions.length > 0 ? availableVersions : [currentVersion];

  return (
    <div className="space-y-3 font-sans">
      {!compact && (
        <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5 mb-1">
          <Cpu className="h-3.5 w-3.5 text-sky-400" />
          <span>Firmware Lifecycle & Differential Flashing</span>
        </div>
      )}

      {/* Selectors Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label className="text-[11px] font-medium text-muted-foreground mb-1 block">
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
                  {getFriendlyBrand(brand)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="text-[11px] font-medium text-muted-foreground mb-1 block">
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
              {versionOptions.map((ver) => (
                <SelectItem key={ver} value={ver}>
                  {ver} {ver === latestVersion ? "(Latest)" : ""}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Action / Flashing Progress */}
      {isFlashing ? (
        <div className="rounded-lg bg-slate-950/80 border border-sky-500/30 p-3 space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-sky-300">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-sky-400 animate-ping" />
              {statusMessage || `Flashing target partition (${progress}%)...`}
            </span>
            <span className="font-mono">{progress}%</span>
          </div>
          <Progress value={progress} />
        </div>
      ) : (
        <Button
          variant="flash"
          size="default"
          className="w-full flex items-center justify-center gap-2"
          disabled={!isOnline || isIdentical || isSubmitting}
          onClick={onFlash}
        >
          <UploadCloud className="h-4 w-4" />
          {!isOnline
            ? "Device Offline (Port 3232 Unreachable)"
            : isIdentical
            ? "Target Protocol Engine Already Active"
            : buttonLabel || "Flash Engine via LAN (Port 3232)"}
        </Button>
      )}

      {/* Inline Error */}
      {errorMessage && (
        <div className="rounded-md border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-300 flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
};
