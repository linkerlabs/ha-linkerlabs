import React from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { Button } from "@/components/ui/button";
import { OpenCard } from "@/components/layout";
import { isVersionOutdated } from "@/core/utils/formatters";
import {
  Sparkles,
  RefreshCw,
  FileText,
  ArrowUpCircle,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

export const FleetFirmwareBanner: React.FC = () => {
  const fleetSummary = useOpenHVACStore((s) => s.fleetSummary);
  const fleetNodes = useOpenHVACStore((s) => s.fleetNodes);
  const isRefreshing = useOpenHVACStore((s) => s.isRefreshing);
  const refreshFleet = useOpenHVACStore((s) => s.refreshFleet);
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);
  const batchFlash = useOpenHVACStore((s) => s.batchFlash);

  // Extract fleet brands and versions
  const brandVersions = fleetSummary?.brand_versions || {};
  const brandsList = Object.keys(fleetSummary?.brands || {});
  const isSingleBrand = brandsList.length === 1;
  const primaryBrand = isSingleBrand ? brandsList[0] : null;

  // Fleet Firmware Banner strictly promotes non-prerelease (stable) releases
  const mockAllUpdates = useOpenHVACStore((s) => s.mockAllUpdatesAvailable);
  const isMocked = Boolean(__ENABLE_DEBUG_DRAWER__ && mockAllUpdates);

  const hasStableRelease = Boolean(
    fleetSummary?.has_stable_release ||
    fleetSummary?.latest_stable_version ||
    fleetNodes.some((n) => Boolean(n.latest_stable_version)) ||
    isMocked
  );

  const rawStableVersion =
    fleetSummary?.latest_stable_version ||
    fleetNodes.find((n) => Boolean(n.latest_stable_version))?.latest_stable_version ||
    (isMocked ? "v1.0.0" : null);

  const cleanStableVersion = rawStableVersion
    ? rawStableVersion.includes("/")
      ? rawStableVersion.split("/").pop()!
      : rawStableVersion
    : null;

  // Calculate outdated nodes based strictly on stable releases
  const outdatedNodes = (hasStableRelease || isMocked)
    ? fleetNodes.filter(
        (n) =>
          isMocked ||
          (Boolean(n.latest_stable_version) &&
            isVersionOutdated(n.installed_version, n.latest_stable_version))
      )
    : [];
  const outdatedCount = outdatedNodes.length;
  const isUpToDate = hasStableRelease && fleetNodes.length > 0 && outdatedCount === 0;

  // Brands with updates available
  const updatedBrands = Array.from(
    new Set(outdatedNodes.filter((n) => n.brand).map((n) => n.brand!.toUpperCase()))
  );

  // Open the changelog modal
  const handleOpenChangelog = () => {
    const firstNode = fleetNodes[0];
    const referenceNode = firstNode || {
      entry_id: "fleet_latest",
      node_id: "fleet_latest",
      name: "OpenHVAC Fleet",
      installed_version: cleanStableVersion || null,
      latest_version: cleanStableVersion || null,
      brand: primaryBrand || null,
    };
    setActiveModal("changelog", referenceNode as any);
  };

  return (
    <OpenCard
      variant={outdatedCount > 0 ? "warning" : "default"}
      padding="default"
      className="transition-all duration-200"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
        {/* Left Section: Status, Version Info, and Fleet State */}
        <div className="flex items-start sm:items-center gap-3 sm:gap-3.5 min-w-0">
          <div
            className={`h-9 w-9 sm:h-11 sm:w-11 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 border ${
              outdatedCount > 0
                ? "bg-amber-500/15 border-amber-500/30 text-amber-400"
                : hasStableRelease
                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                : "bg-ha-card-subtle border-ha-border text-ha-muted"
            }`}
          >
            {outdatedCount > 0 ? (
              <ArrowUpCircle className="h-5 w-5 sm:h-6 sm:w-6" />
            ) : (
              <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6" />
            )}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <h2 className="text-sm sm:text-base font-bold text-ha-text tracking-tight flex items-center gap-1.5 sm:gap-2">
                <span>Fleet Firmware</span>
                {hasStableRelease && cleanStableVersion ? (
                  isSingleBrand && primaryBrand && (
                    <span className="font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium">
                      {primaryBrand.toUpperCase()} • {cleanStableVersion}
                    </span>
                  )
                ) : (
                  <span className="font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full bg-ha-card-subtle text-ha-muted border border-ha-border font-medium">
                    No Stable Release
                  </span>
                )}
              </h2>

              {/* Stability Channel Badge */}
              {hasStableRelease ? (
                <span className="font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full border font-medium bg-ha-card-subtle text-ha-text border-ha-border">
                  Stable Channel
                </span>
              ) : (
                <span className="font-mono text-[11px] sm:text-xs px-2 py-0.5 rounded-full border font-medium bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30">
                  Pre-release Testing
                </span>
              )}

              {outdatedCount > 0 ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30">
                  <AlertTriangle className="h-3 w-3" />
                  <span>
                    {outdatedCount} {outdatedCount === 1 ? "Node" : "Nodes"} Outdated
                  </span>
                </span>
              ) : hasStableRelease && isUpToDate ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>All Up to Date</span>
                </span>
              ) : (
                <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-ha-card-subtle text-ha-muted border border-ha-border">
                  No Major Release Yet
                </span>
              )}
            </div>

            <p className="text-xs sm:text-sm text-ha-muted mt-1 leading-relaxed">
              {outdatedCount > 0 ? (
                <span>
                  Differential OTA update ready for{" "}
                  <strong className="text-ha-text font-semibold">
                    {updatedBrands.join(", ")}
                  </strong>
                  . Controllers can be updated over LAN without losing calibration.
                </span>
              ) : hasStableRelease ? (
                <span>
                  Your OpenHVAC controllers are running the verified stable release with active telemetry guards.
                </span>
              ) : (
                <span>
                  No production stable release on GitHub yet. Individual controllers can be tested with pre-release builds below.
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Right Section: Action Controls */}
        <div className="grid grid-cols-2 gap-2 w-full sm:w-auto sm:flex sm:items-center sm:gap-2.5 shrink-0 pt-1 sm:pt-0">
          {/* View Changelog Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleOpenChangelog}
            className="h-9 px-3 sm:px-3.5 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2"
          >
            <FileText className="h-4 w-4 text-sky-400 shrink-0" />
            <span className="truncate">Changelog</span>
          </Button>

          {/* Refresh Releases from GitHub (Cached / ETag-Safe) */}
          <Button
            variant="outline"
            size="sm"
            disabled={isRefreshing}
            onClick={() => refreshFleet()}
            className="h-9 px-3 sm:px-3.5 text-xs sm:text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center justify-center gap-2"
          >
            <RefreshCw
              className={`h-4 w-4 text-sky-400 shrink-0 ${
                isRefreshing ? "animate-spin" : ""
              }`}
            />
            <span className="truncate">{isRefreshing ? "Checking..." : "Check Updates"}</span>
          </Button>

          {/* Flash Outdated Fleet (Visible only when stable outdated nodes exist) */}
          {outdatedCount > 0 && cleanStableVersion && (
            <Button
              size="sm"
              onClick={() => batchFlash(cleanStableVersion)}
              className="col-span-2 sm:col-span-1 h-9 px-4 text-xs sm:text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium flex items-center justify-center gap-2 shadow-sm transition-colors"
            >
              <Sparkles className="h-4 w-4 shrink-0" />
              <span>Update Fleet ({outdatedCount})</span>
            </Button>
          )}
        </div>
      </div>
    </OpenCard>
  );
};
