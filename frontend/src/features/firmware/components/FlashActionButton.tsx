import React from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { UploadCloud, AlertCircle, ShieldAlert, CheckCircle2, AlertOctagon, X } from "lucide-react";

export interface FlashActionButtonProps {
  isOnline: boolean;
  isFlashing: boolean;
  isSubmitting: boolean;
  hasReleases: boolean;
  isIdentical: boolean;
  progress: number;
  statusMessage?: string;
  otaState?: string;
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
  otaState,
  buttonLabel,
  selectedVersion,
  onFlash,
}) => {
  const [completedDismissed, setCompletedDismissed] = React.useState(false);
  const [countdown, setCountdown] = React.useState(5);

  const isRecentlyCompleted =
    (otaState === "completed" ||
      (Boolean(statusMessage) && statusMessage!.includes("[Sealed]"))) &&
    !completedDismissed;

  // 5-second graceful auto-dismiss timer upon sealing
  React.useEffect(() => {
    if (otaState === "completed" || (Boolean(statusMessage) && statusMessage!.includes("[Sealed]"))) {
      setCompletedDismissed(false);
      setCountdown(5);

      const interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setCompletedDismissed(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(interval);
    }
    setCompletedDismissed(false);
    setCountdown(5);
    return undefined;
  }, [otaState, statusMessage]);

  if (isFlashing) {
    const isProbation =
      otaState === "verifying_slot" ||
      (Boolean(statusMessage) && statusMessage!.toLowerCase().includes("probation"));

    if (isProbation) {
      return (
        <div className="rounded-lg bg-amber-500/10 border border-amber-500/40 p-3.5 space-y-2.5 animate-in fade-in-50">
          <div className="flex items-center justify-between text-sm font-medium text-amber-300">
            <span className="flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-amber-400 animate-pulse shrink-0" />
              <span className="font-semibold text-amber-200">
                {statusMessage || "Probation: Qualifying stability (30s window)..."}
              </span>
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 border border-amber-500/30 uppercase tracking-wider font-bold">
              TRIAL
            </span>
          </div>
          <div className="text-xs text-amber-300/80">
            Silicon watchdog observing runtime qualification gates. Rollback will self-trigger on crash.
          </div>
        </div>
      );
    }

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

  if (isRecentlyCompleted) {
    return (
      <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/40 p-3.5 space-y-2 animate-in fade-in-50">
        <div className="flex items-center justify-between text-sm font-medium text-emerald-300">
          <span className="flex items-center gap-2 min-w-0">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span className="font-semibold text-emerald-200 truncate">
              {statusMessage || "Firmware Stability Sealed (Probation Passed)"}
            </span>
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200 border border-emerald-500/30 uppercase tracking-wider font-bold">
              SEALED
            </span>
            <button
              type="button"
              onClick={() => setCompletedDismissed(true)}
              className="p-1 rounded text-emerald-400 hover:text-emerald-100 hover:bg-emerald-500/20 transition"
              title="Dismiss"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between text-xs text-emerald-300/80 pt-0.5">
          <span>Partition validated and committed to otadata. Rollback cancelled.</span>
          <span className="font-mono text-[11px] text-emerald-400/90 shrink-0 ml-2">
            Dismissing in {countdown}s
          </span>
        </div>
      </div>
    );
  }

  const isFailed = otaState === "failed";
  if (isFailed && statusMessage && statusMessage !== "Idle") {
    return (
      <div className="rounded-lg bg-rose-500/10 border border-rose-500/40 p-3.5 space-y-2 animate-in fade-in-50">
        <div className="flex items-center justify-between text-sm font-medium text-rose-300">
          <span className="flex items-center gap-2">
            <AlertOctagon className="h-4 w-4 text-rose-400 shrink-0" />
            <span className="font-semibold text-rose-200">
              {statusMessage || "OTA Flashing / Verification Failed"}
            </span>
          </span>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-200 border border-rose-500/30 uppercase tracking-wider font-bold">
            FAILED
          </span>
        </div>
      </div>
    );
  }

  const cleanVersion = selectedVersion ? selectedVersion.split("/").pop() : "";

  const resolvedLabel =
    buttonLabel ||
    (!isOnline
      ? "Device Offline"
      : isSubmitting
      ? "Initiating OTA..."
      : !hasReleases
      ? "No Release Available"
      : isIdentical
      ? "Re-flash Selected Firmware"
      : cleanVersion
      ? `Flash Firmware (${cleanVersion})`
      : "Flash Differential Firmware");

  return (
    <div className="space-y-2 pt-1">
      <div className="flex items-center gap-3">
        <Button
          size="sm"
          onClick={onFlash}
          disabled={!isOnline || isSubmitting || !hasReleases}
          className="h-10 px-4 text-sm font-medium flex items-center gap-2 bg-sky-600 hover:bg-sky-500 text-white shadow-sm transition-all"
        >
          <UploadCloud className="h-4 w-4" />
          <span>{resolvedLabel}</span>
        </Button>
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
