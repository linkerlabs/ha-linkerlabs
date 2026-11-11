import React from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { UploadCloud, AlertCircle } from "lucide-react";

export interface FlashActionButtonProps {
  isOnline: boolean;
  isFlashing: boolean;
  isSubmitting: boolean;
  hasReleases: boolean;
  isIdentical: boolean;
  progress: number;
  statusMessage?: string;
  buttonLabel?: string;
  selectedVersion?: string;
  onFlash: () => void;
}

export const FlashActionButton: React.FC<FlashActionButtonProps> = ({
  isOnline,
  isFlashing,
  isSubmitting,
  hasReleases,
  isIdentical,
  progress,
  statusMessage,
  buttonLabel,
  selectedVersion,
  onFlash,
}) => {
  if (isFlashing) {
    return (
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
    );
  }

  const isPre = selectedVersion?.includes("-");

  const resolvedLabel =
    buttonLabel ||
    (isSubmitting
      ? "Initiating OTA..."
      : !hasReleases
      ? "No Release on Git"
      : isIdentical
      ? "Re-flash Selected Firmware"
      : isPre
      ? `Flash ${selectedVersion ? selectedVersion.split("/").pop() : "Firmware"} (Pre-release)`
      : "Flash Differential Firmware");

  return (
    <div className="space-y-2 pt-1">
      <div className="flex items-center gap-3">
        <Button
          size="sm"
          onClick={onFlash}
          disabled={!isOnline || isSubmitting || !hasReleases}
          className={`h-10 px-4 text-sm font-medium flex items-center gap-2 shadow-sm ${
            !hasReleases
              ? "bg-slate-800 text-slate-500 border border-slate-700/50 cursor-not-allowed opacity-60"
              : isPre
              ? "bg-gradient-to-r from-fuchsia-700 to-sky-600 hover:from-fuchsia-600 hover:to-sky-500 text-white"
              : "bg-sky-600 hover:bg-sky-500 text-white"
          }`}
        >
          <UploadCloud className="h-4 w-4" />
          <span>{resolvedLabel}</span>
        </Button>

        <span className="text-xs font-mono text-ha-muted hidden sm:inline">
          Port 3232 Direct LAN Push
        </span>
      </div>

      {!hasReleases && (
        <p className="text-xs text-ha-muted/60 flex items-center gap-1.5 italic font-sans pt-0.5">
          <AlertCircle className="h-3.5 w-3.5 text-ha-muted/50 shrink-0" />
          <span>
            No compiled firmware binaries have been published on GitHub for this brand yet.
          </span>
        </p>
      )}
    </div>
  );
};
