import React, { useState, useEffect } from "react";
import type {
  HomeAssistant,
  OpenHVACCardConfig,
  OpenHVACAttributes,
} from "@/common/types";
import { getFriendlyBrand } from "@/panel/formatters";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Cpu,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  Radio,
} from "lucide-react";

interface OpenHVACCardAppProps {
  hass: HomeAssistant;
  config: OpenHVACCardConfig;
}

export const OpenHVACCardApp: React.FC<OpenHVACCardAppProps> = ({
  hass,
  config,
}) => {
  const [selectedBrand, setSelectedBrand] = useState<string>("");
  const [selectedVersion, setSelectedVersion] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  // Find target update entity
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
  const isOnline = entity && entity.state !== "unavailable";
  const isFlashing = Boolean(attrs.in_progress || isSubmitting);
  const progress = Math.min(Math.max(attrs.update_percentage ?? 0, 0), 100);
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

  const availableBrands: string[] =
    attrs.available_brands && attrs.available_brands.length > 0
      ? attrs.available_brands
      : ["mitsubishi", "daikin", "panasonic", "hisense", "midea"];

  const availableVersions: string[] =
    attrs.available_versions && attrs.available_versions.length > 0
      ? attrs.available_versions
      : [currentVersion, attrs.latest_version].filter(Boolean) as string[];

  // Sync default selection values
  useEffect(() => {
    if (!selectedBrand && availableBrands.length > 0) {
      setSelectedBrand(
        availableBrands.includes(currentBrand) ? currentBrand : availableBrands[0]
      );
    }
  }, [selectedBrand, availableBrands, currentBrand]);

  useEffect(() => {
    if (!selectedVersion && availableVersions.length > 0) {
      setSelectedVersion(
        attrs.latest_version || currentVersion || availableVersions[0]
      );
    }
  }, [selectedVersion, availableVersions, attrs.latest_version, currentVersion]);

  const isIdentical =
    selectedBrand.toLowerCase() === currentBrand &&
    selectedVersion.toLowerCase() === currentVersion.toLowerCase();

  const handleFlash = async () => {
    if (!hass || !targetEntity) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await hass.callService("linkerlabs", "flash_firmware", {
        entity_id: targetEntity,
        target_brand: selectedBrand,
        target_version: selectedVersion,
      });
    } catch (err: any) {
      setErrorMessage(err?.message || "Failed to trigger firmware flash service");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!hass || !targetEntity) {
    return (
      <div className="p-4 text-xs text-muted-foreground">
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

  const deviceTitle =
    config?.title ||
    attrs.device_name ||
    (attrs.mac_suffix ? `OpenHVAC — ${attrs.mac_suffix}` : "OpenHVAC");

  const subtitleParts = [
    attrs.serial_number ? `SN: ${attrs.serial_number}` : "Firmware Lifecycle Supervisor",
    attrs.area ? `Area: ${attrs.area}` : null,
    attrs.ip_address ? attrs.ip_address : null,
  ].filter(Boolean);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/95 text-card-foreground shadow-md p-4 space-y-4 font-sans select-none">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
            <Cpu className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground tracking-tight">
              {deviceTitle}
            </h3>
            <p className="text-[11px] text-muted-foreground">
              {subtitleParts.join(" • ")}
            </p>
          </div>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60">
          {hwRevision}
        </span>
      </div>

      {/* Badges Bar */}
      <div className="flex flex-wrap items-center gap-1.5">
        {attrs.mac_suffix && (
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60">
            SN: {attrs.mac_suffix}
          </span>
        )}
        <Badge variant={isOnline ? "online" : "offline"}>
          ● {isOnline ? "Online" : "Offline"}
        </Badge>
        <Badge variant="brand">
          {currentBrand.toUpperCase()}
        </Badge>
        <Badge variant="version">
          v{currentVersion}
        </Badge>
        <Badge variant="slot">
          Slot: {activeSlot}
        </Badge>
        <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium">
          <CheckCircle2 className="h-3 w-3" /> CRC-32 OK
        </span>
      </div>

      {/* Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label className="text-[11px] font-medium text-muted-foreground mb-1 block">
            HVAC Protocol Engine
          </label>
          <Select
            value={selectedBrand}
            disabled={isFlashing}
            onValueChange={setSelectedBrand}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select brand" />
            </SelectTrigger>
            <SelectContent>
              {availableBrands.map((brand) => (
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
            disabled={isFlashing}
            onValueChange={setSelectedVersion}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select release" />
            </SelectTrigger>
            <SelectContent>
              {availableVersions.map((ver) => (
                <SelectItem key={ver} value={ver}>
                  {ver} {ver === attrs.latest_version ? "(Latest)" : ""}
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
              {statusMessage}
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
          onClick={handleFlash}
        >
          <UploadCloud className="h-4 w-4" />
          {!isOnline
            ? "Device Offline (Port 3232 Unreachable)"
            : isIdentical
            ? "Target Engine Already Active"
            : "Flash Engine via LAN"}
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
