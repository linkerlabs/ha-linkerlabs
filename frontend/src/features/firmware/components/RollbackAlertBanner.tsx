import React from "react";
import { AlertOctagon } from "lucide-react";
import { BannerBox } from "@/components/layout/BannerBox";
import { Button } from "@/components/ui/button";
import { TelemetrySlot } from "@/components/layout";

export interface RollbackAlertBannerProps {
  attemptedVersion?: string | null;
  revertedSlot?: string | null;
  reason?: string | null;
  onInspect: () => void;
  onDismiss: () => void;
  className?: string;
}

/**
 * Standardized, self-styling banner for hardware firmware rollback alerts.
 * Features diagnostics inspection and dismiss actions.
 */
export const RollbackAlertBanner: React.FC<RollbackAlertBannerProps> = ({
  attemptedVersion,
  revertedSlot,
  reason,
  onInspect,
  onDismiss,
  className,
}) => {
  return (
    <BannerBox
      variant="error"
      icon={<AlertOctagon className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />}
      title="Firmware Rollback Detected"
      description={
        <span>
          Version{" "}
          <span className="font-mono font-medium text-rose-100">
            <TelemetrySlot value={attemptedVersion} />
          </span>{" "}
          failed to boot and rolled back to{" "}
          <span className="font-mono font-medium text-rose-100">
            <TelemetrySlot value={revertedSlot} />
          </span>
          {reason ? ` (${reason}).` : "."}
        </span>
      }
      actions={
        <>
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onInspect();
            }}
            className="border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white shrink-0 h-8 px-2.5 text-xs"
          >
            Inspect Diagnostics
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onDismiss();
            }}
            className="border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white shrink-0 h-8 px-2.5 text-xs allow-offline"
          >
            Dismiss
          </Button>
        </>
      }
      className={className}
    />
  );
};
