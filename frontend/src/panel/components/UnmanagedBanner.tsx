import React from "react";
import type { UnmanagedCandidate } from "@/common/types";
import { Zap, AlertTriangle } from "lucide-react";

interface UnmanagedBannerProps {
  candidates: UnmanagedCandidate[];
}

export const UnmanagedBanner: React.FC<UnmanagedBannerProps> = ({ candidates }) => {
  if (!candidates || candidates.length === 0) return null;
  const first = candidates[0];

  return (
    <div className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 shadow-sm flex items-start gap-3">
      <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400 mt-0.5">
        <Zap className="h-5 w-5" />
      </div>
      <div>
        <div className="text-sm font-semibold text-amber-300 flex items-center gap-2">
          <span>{candidates.length} Unmanaged OpenHVAC Controller Detected on LAN</span>
        </div>
        <div className="text-xs text-amber-200/80 mt-1">
          Found <strong>{first.title}</strong> ({first.host}) broadcasting OpenHVAC zeroconf. It is ready for adoption into LinkerLabs supervisor for 1-click LAN differential firmware updates.
        </div>
      </div>
    </div>
  );
};
