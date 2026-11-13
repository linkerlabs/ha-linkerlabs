import React from "react";
import { Badge } from "@/components/ui/badge";
import { Layers, Sparkles, ShieldCheck } from "lucide-react";

/**
 * Authentic hardware certification badge.
 */
export const AuthenticityBadge: React.FC<{
  isAuthentic?: boolean;
  className?: string;
}> = ({ isAuthentic = true, className = "" }) => (
  <span
    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono uppercase font-semibold tracking-wide border ${
      isAuthentic
        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
        : "bg-rose-500/10 text-rose-400 border-rose-500/30"
    } ${className}`}
    title={
      isAuthentic
        ? "Verified Authentic LinkerLabs Hardware"
        : "Unverified Hardware"
    }
  >
    <ShieldCheck className="h-3.5 w-3.5" />
    <span>{isAuthentic ? "Genuine Hardware" : "Unverified HW"}</span>
  </span>
);

/**
 * Pulsating emerald dot when online, static rose dot when offline.
 */
export const ConnectionStatusDot: React.FC<{
  isOnline: boolean;
  className?: string;
}> = ({ isOnline, className = "" }) => (
  <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
    {isOnline ? (
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
      </span>
    ) : (
      <span className="inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" />
    )}
  </div>
);

/**
 * Clean connection indicator with optional text label.
 */
export const ConnectionStatusIndicator: React.FC<{
  isOnline: boolean;
  showLabel?: boolean;
  className?: string;
}> = ({ isOnline, showLabel = true, className = "" }) => {
  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${
        isOnline
          ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
          : "border-rose-500/20 bg-rose-500/10 text-rose-400"
      } ${className}`}
    >
      <ConnectionStatusDot isOnline={isOnline} />
      {showLabel && (
        <span className="font-sans text-[11px] font-medium">
          {isOnline ? "Online" : "Offline"}
        </span>
      )}
    </div>
  );
};

export const BrandBadge: React.FC<{
  brand: string;
  className?: string;
}> = ({ brand, className = "" }) => (
  <Badge variant="brand" className={className}>
    {brand.toUpperCase()}
  </Badge>
);

export const VersionBadge: React.FC<{
  version: string;
  hasUpdate?: boolean;
  className?: string;
}> = ({ version, hasUpdate = false, className = "" }) => {
  const raw = version || "1.0.0";
  const withoutPrefix = raw.includes("/") ? raw.split("/").pop()! : raw;
  const clean = withoutPrefix.replace(/^v/, "");
  return (
    <Badge
      variant={hasUpdate ? "version" : "outline"}
      className={`${
        hasUpdate
          ? "border-amber-500/40 text-amber-300 font-semibold"
          : "border-slate-700/60 text-slate-300"
      } ${className}`}
    >
      {hasUpdate && <Sparkles className="h-2.5 w-2.5 mr-1 text-amber-400" />}
      v{clean}
      {hasUpdate && " (Update)"}
    </Badge>
  );
};

export const ReleaseScopeBadge: React.FC<{
  scope?: "brand" | "global" | string;
  className?: string;
}> = ({ scope = "brand", className = "" }) => {
  const isBrand = scope === "brand";
  return (
    <span
      className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium font-mono uppercase tracking-wide border ${
        isBrand
          ? "bg-violet-500/10 text-violet-300 border-violet-500/30"
          : "bg-sky-500/10 text-sky-300 border-sky-500/30"
      } ${className}`}
    >
      {isBrand ? "Brand Patch" : "Fleet Core"}
    </span>
  );
};

export const PrereleaseBadge: React.FC<{
  stage?: string | null;
  className?: string;
}> = ({ stage = "pre", className = "" }) => {
  const cleanStage = (stage || "pre").toLowerCase();
  return (
    <span
      className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono uppercase font-semibold border bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30 ${className}`}
    >
      {cleanStage}
    </span>
  );
};

export const SlotBadge: React.FC<{
  slot: string;
  className?: string;
}> = ({ slot, className = "" }) => (
  <Badge variant="slot" className={className}>
    <Layers className="h-2.5 w-2.5 mr-1" />
    {slot}
  </Badge>
);

export const FlashingBadge: React.FC<{
  progress: number;
  className?: string;
}> = ({ progress, className = "" }) => (
  <Badge
    variant="flashing"
    className={`flex items-center gap-1.5 animate-pulse ${className}`}
  >
    <span>Flashing {Math.round(progress)}%</span>
  </Badge>
);

export const HwRevisionBadge: React.FC<{
  rev: string;
  className?: string;
}> = ({ rev, className = "" }) => (
  <span
    className={`text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60 ${className}`}
  >
    {rev}
  </span>
);
