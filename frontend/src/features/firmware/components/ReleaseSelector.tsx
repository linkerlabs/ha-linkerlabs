import React from "react";
import { FileText } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface ReleaseSelectorProps {
  selectedVersion: string;
  versionOptions: string[];
  latestVersion?: string;
  disabled?: boolean;
  onVersionChange: (version: string) => void;
  onViewChangelog?: (version: string) => void;
}

export const ReleaseSelector: React.FC<ReleaseSelectorProps> = ({
  selectedVersion,
  versionOptions,
  latestVersion,
  disabled = false,
  onVersionChange,
  onViewChangelog,
}) => {
  const hasReleases = versionOptions.length > 0;

  // Categorize versions into stable and pre-release
  const { stableVersions, prereleaseVersions } = React.useMemo(() => {
    const stable: string[] = [];
    const pre: string[] = [];
    versionOptions.forEach((ver) => {
      const clean = ver.includes("/") ? ver.split("/").pop()! : ver;
      if (clean.includes("-")) {
        pre.push(ver);
      } else {
        stable.push(ver);
      }
    });
    return { stableVersions: stable, prereleaseVersions: pre };
  }, [versionOptions]);

  // Resolve active version, defaulting to first available release if current selection is invalid
  const activeVersion =
    selectedVersion && versionOptions.includes(selectedVersion)
      ? selectedVersion
      : (hasReleases ? versionOptions[0] : "");

  const activeClean = activeVersion.includes("/")
    ? activeVersion.split("/").pop()!
    : activeVersion;
  const isActivePre = activeClean.includes("-");

  const triggerLabel = hasReleases && activeClean ? (
    <span>
      {activeClean} {isActivePre ? "(Pre-release)" : ""}
    </span>
  ) : (
    <span className="text-ha-muted/50 italic font-normal">
      No release available on Git
    </span>
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-xs font-semibold text-ha-muted block">
          Target Release
        </label>
        {hasReleases && onViewChangelog && (
          <button
            type="button"
            onClick={() => onViewChangelog(activeVersion)}
            className="text-[11px] text-sky-400 hover:text-sky-300 font-medium flex items-center gap-1 transition-colors hover:underline cursor-pointer"
          >
            <FileText className="h-3 w-3" />
            <span>Changelog</span>
          </button>
        )}
      </div>
      <Select
        value={hasReleases ? activeVersion : ""}
        disabled={disabled || !hasReleases}
        onValueChange={onVersionChange}
      >
        <SelectTrigger className={!hasReleases ? "opacity-60 bg-ha-bg/40" : ""}>
          <SelectValue placeholder="No release on Git">{triggerLabel}</SelectValue>
        </SelectTrigger>

        <SelectContent>
          {!hasReleases ? (
            <div className="p-3 text-center text-xs text-ha-muted/60 italic font-mono">
              No firmware release published on Git yet
            </div>
          ) : (
            <>
              {/* Stable Releases */}
              {stableVersions.length === 0 ? (
                <div className="px-2.5 py-1.5 text-[11px] text-ha-muted/50 font-mono italic border-b border-ha-border/40">
                  No major release yet
                </div>
              ) : (
                stableVersions.map((ver) => {
                  const clean = ver.includes("/") ? ver.split("/").pop()! : ver;
                  const isLatest = ver === latestVersion || clean === latestVersion;
                  return (
                    <SelectItem key={ver} value={ver}>
                      <span className="font-mono">{clean}</span>
                      <span className="text-xs text-ha-muted ml-2 font-normal">
                        (Stable)
                      </span>
                      {isLatest && (
                        <span className="ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans">
                          (Latest)
                        </span>
                      )}
                    </SelectItem>
                  );
                })
              )}

              {/* Pre-release Group */}
              {prereleaseVersions.length > 0 && (
                <>
                  <div className="px-2.5 pt-2 pb-1 text-[10px] font-semibold text-fuchsia-400 uppercase tracking-wider font-mono">
                    Pre-releases
                  </div>
                  {prereleaseVersions.map((ver) => {
                    const clean = ver.includes("/") ? ver.split("/").pop()! : ver;
                    const isLatest =
                      ver === latestVersion || clean === latestVersion;
                    return (
                      <SelectItem key={ver} value={ver}>
                        <span className="font-mono text-fuchsia-300">
                          {clean}
                        </span>
                        <span className="text-xs text-fuchsia-400/80 ml-2 font-normal">
                          (Pre-release)
                        </span>
                        {isLatest && (
                          <span className="ml-1.5 text-[11px] text-emerald-400 font-semibold font-sans">
                            (Latest)
                          </span>
                        )}
                      </SelectItem>
                    );
                  })}
                </>
              )}
            </>
          )}
        </SelectContent>
      </Select>
    </div>
  );
};
