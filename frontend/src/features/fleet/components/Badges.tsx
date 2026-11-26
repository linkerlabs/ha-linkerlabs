import React from "react";
import { Badge } from "@/components/ui/badge";
import { Check, Copy } from "@/components/ui/icons";
import { TelemetrySlot, isMissingValue } from "@/components/layout";
import { cn } from "@/core/utils";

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
        "font-mono font-medium animate-pulse bg-warn/10 text-warn border-warn/30",
        isCompact ? "text-xs px-1.5 py-0.5" : "text-xs",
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
      "text-xs font-mono font-medium px-1.5 py-0.5 bg-ok/15 text-ok border-ok/30 animate-in fade-in",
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
        "inline-flex items-center gap-1.5 font-mono text-xs transition-colors group cursor-pointer bg-transparent border-0 p-0 text-left outline-none",
        className
      )}
    >
      <span className="text-ha-text font-medium group-hover:text-ha-primary transition-colors">
        {cleanSha}
      </span>
      {isDirty && (
        <span className="text-xs font-semibold uppercase px-1.5 py-0.5 rounded bg-warn/20 text-warn border border-warn/30 tracking-wider">
          dirty
        </span>
      )}
      {copied ? (
        <Check className="h-2.5 w-2.5 text-ok animate-in zoom-in-50" />
      ) : (
        <Copy className="h-2.5 w-2.5 text-ha-muted opacity-0 group-hover:opacity-100 transition-opacity" />
      )}
    </button>
  );
};


