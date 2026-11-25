import React from "react";
import { Badge } from "@/components/ui/badge";
import { Layers, Sparkles, ShieldCheck, CheckCircle2, Check, Copy } from "lucide-react";
import { TelemetrySlot, isMissingValue } from "@/components/layout";
import { cn } from "@/core/utils";

/**
 * Authentic hardware certification badge.
 */
export const AuthenticityBadge: React.FC<{
  isAuthentic: boolean;
  className?: string;
}> = ({ isAuthentic, className = "" }) => (
  <Badge
    variant="outline"
    className={cn(
      "gap-1.5 font-mono uppercase font-semibold tracking-wide text-[10px] sm:text-[11px] px-2 sm:px-2.5 py-0.5 sm:py-1",
      isAuthentic
        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
        : "bg-rose-500/10 text-rose-400 border-rose-500/30",
      className
    )}
    title={
      isAuthentic
        ? "Verified Authentic LinkerLabs Hardware"
        : "Unverified Hardware"
    }
  >
    <ShieldCheck className="h-3 sm:h-3.5 w-3 sm:w-3.5" />
    <span className="hidden sm:inline">{isAuthentic ? "Genuine Hardware" : "Unverified HW"}</span>
    <span className="sm:hidden">{isAuthentic ? "Genuine" : "Unverified"}</span>
  </Badge>
);

export type DeviceStatus = "online" | "update" | "offline" | "error";

/**
 * Authoritative connection status resolver enforcing strict domain boundaries:
 * 1. If explicitStatus is provided, honor it.
 * 2. If !isOnline, device is OFFLINE (gray dot). Live errors cannot exist when disconnected.
 * 3. If online and hasError, status is ERROR / FAULT (pulsating red dot).
 * 4. If online and hasUpdate, status is UPDATE (pulsating amber dot).
 * 5. If online and healthy, status is ONLINE (pulsating emerald dot).
 */
export function resolveDeviceConnectionStatus(
  isOnline: boolean,
  options: {
    hasError?: boolean;
    hasUpdate?: boolean;
    explicitStatus?: DeviceStatus;
  } = {}
): DeviceStatus {
  if (options.explicitStatus) return options.explicitStatus;
  if (!isOnline) return "offline";
  if (options.hasError) return "error";
  if (options.hasUpdate) return "update";
  return "online";
}

/**
 * Pulsating emerald dot when online, pulsating amber dot when update available,
 * non-pulsating gray dot when offline, red dot strictly reserved for error/fault while online.
 */
export const ConnectionStatusDot: React.FC<{
  isOnline: boolean;
  hasUpdate?: boolean;
  hasError?: boolean;
  status?: DeviceStatus;
  className?: string;
}> = ({
  isOnline,
  hasUpdate = false,
  hasError = false,
  status: explicitStatus,
  className = "",
}) => {
  const resolvedStatus: DeviceStatus = resolveDeviceConnectionStatus(isOnline, {
    hasError,
    hasUpdate,
    explicitStatus,
  });

  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
      {resolvedStatus === "error" && (
        <span className="relative flex h-2.5 w-2.5" title="Error / Diagnostic Fault">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500 shadow-sm shadow-rose-500/50" />
        </span>
      )}

      {resolvedStatus === "update" && (
        <span className="relative flex h-2.5 w-2.5" title="Firmware Update Available">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500 shadow-sm shadow-amber-500/50" />
        </span>
      )}

      {resolvedStatus === "online" && (
        <span className="relative flex h-2.5 w-2.5" title="Online & Healthy">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-sm shadow-emerald-500/50" />
        </span>
      )}

      {resolvedStatus === "offline" && (
        <span
          className="inline-flex rounded-full h-2.5 w-2.5 bg-ha-muted/80 border border-ha-muted/40"
          title="Offline"
        />
      )}
    </div>
  );
};

/**
 * Clean connection indicator with optional text label.
 */
export const ConnectionStatusIndicator: React.FC<{
  isOnline: boolean;
  hasUpdate?: boolean;
  hasError?: boolean;
  status?: DeviceStatus;
  showLabel?: boolean;
  className?: string;
}> = ({
  isOnline,
  hasUpdate = false,
  hasError = false,
  status: explicitStatus,
  showLabel = true,
  className = "",
}) => {
  const resolvedStatus: DeviceStatus = resolveDeviceConnectionStatus(isOnline, {
    hasError,
    hasUpdate,
    explicitStatus,
  });

  const config = {
    error: {
      border: "border-rose-500/30 bg-rose-500/10 text-rose-400",
      label: "Fault",
    },
    update: {
      border: "border-amber-500/30 bg-amber-500/10 text-amber-400",
      label: "Update Available",
    },
    online: {
      border: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
      label: "Online",
    },
    offline: {
      border: "border-ha-border bg-ha-card-subtle text-ha-muted",
      label: "Offline",
    },
  }[resolvedStatus];

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${config.border} ${className}`}
    >
      <ConnectionStatusDot
        status={resolvedStatus}
        isOnline={isOnline}
        hasUpdate={hasUpdate}
        hasError={hasError}
      />
      {showLabel && (
        <span className="font-sans text-[11px] font-medium">
          {config.label}
        </span>
      )}
    </div>
  );
};

export const BrandBadge: React.FC<{
  brand?: string | null;
  className?: string;
}> = ({ brand, className = "" }) => (
  <Badge variant="brand" className={className}>
    <TelemetrySlot value={brand} format={(b) => String(b).toUpperCase()} />
  </Badge>
);

export const VersionBadge: React.FC<{
  version?: string | null;
  hasUpdate?: boolean;
  className?: string;
}> = ({ version, hasUpdate = false, className = "" }) => {
  const isAvailable = !isMissingValue(version);
  return (
    <Badge
      variant={isAvailable && hasUpdate ? "version" : "outline"}
      className={cn(
        isAvailable && hasUpdate
          ? "border-amber-500/40 text-amber-300 font-semibold"
          : "border-ha-border text-ha-text",
        className
      )}
    >
      <TelemetrySlot
        value={version}
        format={(v) => {
          const raw = String(v);
          const withoutPrefix = raw.includes("/") ? raw.split("/").pop()! : raw;
          const clean = withoutPrefix.replace(/^v/, "");
          return (
            <>
              {hasUpdate && <Sparkles className="h-2.5 w-2.5 mr-1 text-amber-400 inline" />}
              v{clean}
              {hasUpdate && " (Update)"}
            </>
          );
        }}
      />
    </Badge>
  );
};

export const ReleaseScopeBadge: React.FC<{
  scope?: "brand" | "global" | string;
  className?: string;
}> = ({ scope = "brand", className = "" }) => {
  const isBrand = scope === "brand";
  return (
    <Badge
      variant="outline"
      className={cn(
        "text-[10px] font-medium font-mono uppercase tracking-wide px-1.5 py-0.5",
        isBrand
          ? "bg-violet-500/10 text-violet-300 border-violet-500/30"
          : "bg-sky-500/10 text-sky-300 border-sky-500/30",
        className
      )}
    >
      {isBrand ? "Brand Patch" : "Fleet Core"}
    </Badge>
  );
};

export const PrereleaseBadge: React.FC<{
  stage?: string | null;
  className?: string;
}> = ({ stage = "pre", className = "" }) => (
  <Badge
    variant="outline"
    className={cn(
      "text-[10px] font-mono uppercase font-semibold px-1.5 py-0.5 bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30",
      className
    )}
  >
    {(stage || "pre").toLowerCase()}
  </Badge>
);

export const SlotBadge: React.FC<{
  slot?: string | null;
  className?: string;
}> = ({ slot, className = "" }) => (
  <Badge variant="slot" className={className}>
    <Layers className="h-2.5 w-2.5 mr-1" />
    <TelemetrySlot value={slot} />
  </Badge>
);

export const FlashingBadge: React.FC<{
  progress: number;
  otaState?: string;
  statusMessage?: string;
  className?: string;
}> = ({ progress, otaState, statusMessage, className = "" }) => {
  const isProbation =
    otaState === "verifying_slot" ||
    (Boolean(statusMessage) && statusMessage!.toLowerCase().includes("probation"));

  if (isProbation) {
    return (
      <Badge
        variant="outline"
        className={cn(
          "bg-amber-500/15 text-amber-300 border-amber-500/40 text-[11px] font-medium flex items-center gap-1.5 animate-pulse",
          className
        )}
      >
        <span className="h-2 w-2 rounded-full bg-amber-400" />
        <span>Probation Trial</span>
      </Badge>
    );
  }

  return (
    <Badge
      variant="flashing"
      className={cn("flex items-center gap-1.5 animate-pulse", className)}
    >
      <span>Flashing {Math.round(progress)}%</span>
    </Badge>
  );
};

export const HwRevisionBadge: React.FC<{
  rev?: string | null;
  className?: string;
}> = ({ rev, className = "" }) => (
  <Badge variant="version" className={cn("px-2 py-0.5 font-normal", className)}>
    <TelemetrySlot value={rev} />
  </Badge>
);

export const SuccessBadge: React.FC<{
  label?: string;
  className?: string;
}> = ({ label = "Updated Successfully", className = "" }) => (
  <Badge
    variant="outline"
    className={cn(
      "bg-emerald-500/15 text-emerald-300 border-emerald-500/40 text-[11px] font-semibold flex items-center gap-1 animate-in fade-in",
      className
    )}
    title="Firmware update completed and stability sealed"
  >
    <CheckCircle2 className="h-3 w-3 text-emerald-400" />
    <span>{label}</span>
  </Badge>
);

export const TrialBadge: React.FC<{
  variant?: "full" | "compact";
  label?: string;
  className?: string;
}> = ({ variant = "full", label, className = "" }) => {
  const isCompact = variant === "compact";
  return (
    <Badge
      variant="outline"
      className={cn(
        "font-mono font-medium animate-pulse bg-amber-500/10 text-amber-300 border-amber-500/30",
        isCompact ? "text-[10px] px-1.5 py-0.5" : "text-[11px]",
        className
      )}
      title="ESP-IDF trial qualification window in progress"
    >
      {label || (isCompact ? "TRIAL" : "Trial Qualifying (~30s)")}
    </Badge>
  );
};

export const SealedBadge: React.FC<{
  label?: string;
  className?: string;
}> = ({ label = "SEALED", className = "" }) => (
  <Badge
    variant="outline"
    className={cn(
      "text-[10px] font-mono font-medium px-1.5 py-0.5 bg-emerald-500/15 text-emerald-300 border-emerald-500/30 animate-in fade-in",
      className
    )}
    title="Firmware stability confirmed and marked valid in otadata"
  >
    {label}
  </Badge>
);

export const CommitBadge: React.FC<{
  commitHash?: string | null;
  className?: string;
}> = ({ commitHash, className = "" }) => {
  const [copied, setCopied] = React.useState(false);

  if (!commitHash || isMissingValue(commitHash)) {
    return <TelemetrySlot value={commitHash} />;
  }

  const isDirty = commitHash.endsWith("-dirty");
  const cleanSha = isDirty ? commitHash.slice(0, -6) : commitHash;

  const handleCopy = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    try {
      navigator.clipboard.writeText(commitHash);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={
        copied
          ? "Copied to clipboard!"
          : isDirty
          ? `Commit ${commitHash} (uncommitted local modifications) - Click to copy`
          : `Commit ${commitHash} - Click to copy`
      }
      className={cn(
        "inline-flex items-center gap-1.5 font-mono text-[11px] transition-colors group cursor-pointer bg-transparent border-0 p-0 text-left outline-none",
        className
      )}
    >
      <span className="text-ha-text font-medium group-hover:text-ha-primary transition-colors">
        {cleanSha}
      </span>
      {isDirty && (
        <span className="text-[9px] font-semibold uppercase px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 tracking-wider">
          dirty
        </span>
      )}
      {copied ? (
        <Check className="h-2.5 w-2.5 text-emerald-400 animate-in zoom-in-50" />
      ) : (
        <Copy className="h-2.5 w-2.5 text-ha-muted opacity-0 group-hover:opacity-100 transition-opacity" />
      )}
    </button>
  );
};


