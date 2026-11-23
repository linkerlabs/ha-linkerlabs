import React from "react";
import { CheckCircle2, X } from "lucide-react";
import { BannerBox } from "@/components/layout/BannerBox";

export interface OtaSuccessBannerProps {
  statusMessage?: string | null;
  countdown?: number;
  onDismiss: () => void;
  className?: string;
}

/**
 * Standardized, self-styling success banner for completed OTA firmware updates
 * with partition sealing and auto-dismissal countdown.
 */
export const OtaSuccessBanner: React.FC<OtaSuccessBannerProps> = ({
  statusMessage,
  countdown,
  onDismiss,
  className,
}) => {
  return (
    <BannerBox
      variant="success"
      icon={<CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />}
      title="Firmware Update Complete"
      description={
        <span>
          {statusMessage || "Active partition validated and committed to otadata. Rollback cancelled."}
          {countdown !== undefined && countdown > 0 && (
            <span className="font-mono text-[11px] text-emerald-400/90 ml-2">
              (Dismissing in {countdown}s)
            </span>
          )}
        </span>
      }
      actions={
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDismiss();
          }}
          className="p-1 rounded text-emerald-300 hover:text-emerald-100 hover:bg-emerald-500/20 transition"
          title="Dismiss"
        >
          <X className="h-4 w-4" />
        </button>
      }
      className={className}
    />
  );
};
