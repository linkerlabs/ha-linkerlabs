import React from "react";
import { AlertCircle, AlertTriangle } from "lucide-react";

export interface ReleaseNoticeBannerProps {
  isPrerelease: boolean;
  errorMessage?: string;
}

export const ReleaseNoticeBanner: React.FC<ReleaseNoticeBannerProps> = ({
  isPrerelease,
  errorMessage,
}) => {
  if (errorMessage) {
    return (
      <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2">
        <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
        <span>{errorMessage}</span>
      </div>
    );
  }

  if (isPrerelease) {
    return (
      <div className="p-2.5 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/25 text-fuchsia-300 text-xs flex items-center gap-2 font-sans">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-fuchsia-400" />
        <span>
          Experimental pre-release build. Active telemetry guards and dual-partition OTA rollback protection enabled.
        </span>
      </div>
    );
  }

  return null;
};
