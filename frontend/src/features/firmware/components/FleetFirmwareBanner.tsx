import React from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  RefreshCw,
  FileText,
  ArrowUpCircle,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

export const FleetFirmwareBanner: React.FC = () => {
  const {
    fleetSummary,
    fleetNodes,
    isRefreshing,
    refreshFleet,
    setActiveModal,
    batchFlash,
  } = useOpenHVACStore();

  // Compute latest available firmware version across summary and nodes
  const latestVersion =
    fleetSummary?.latest_version ||
    fleetNodes.find((n) => Boolean(n.latest_version))?.latest_version ||
    "v1.0.1";

  // Calculate outdated nodes (devices whose installed version does not match latestVersion)
  const outdatedNodes = fleetNodes.filter(
    (n) => n.latest_version && n.latest_version !== n.installed_version
  );
  const outdatedCount = outdatedNodes.length;
  const isUpToDate = fleetNodes.length > 0 && outdatedCount === 0;

  // Open the changelog modal for the latest firmware release
  const handleOpenChangelog = () => {
    // We pass a dummy or first node reference for the modal context
    const referenceNode = fleetNodes[0] || {
      entry_id: "fleet_latest",
      node_id: "fleet_latest",
      name: "OpenHVAC Fleet",
      installed_version: latestVersion,
      latest_version: latestVersion,
      brand: "mitsubishi",
    };
    setActiveModal("changelog", referenceNode as any);
  };

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 shadow-sm transition-all duration-200 ${
        outdatedCount > 0
          ? "bg-gradient-to-br from-amber-500/10 via-ha-card to-ha-card border-amber-500/30"
          : "bg-ha-card border-ha-border"
      }`}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left Section: Status, Version Info, and Fleet State */}
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          <div
            className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 border ${
              outdatedCount > 0
                ? "bg-amber-500/15 border-amber-500/30 text-amber-400"
                : "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
            }`}
          >
            {outdatedCount > 0 ? (
              <ArrowUpCircle className="h-6 w-6" />
            ) : (
              <CheckCircle2 className="h-6 w-6" />
            )}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-bold text-ha-text tracking-tight flex items-center gap-2">
                <span>Firmware Channel</span>
                <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium">
                  {latestVersion}
                </span>
              </h2>

              {outdatedCount > 0 ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30">
                  <AlertTriangle className="h-3 w-3" />
                  <span>
                    {outdatedCount} {outdatedCount === 1 ? "Node" : "Nodes"} Outdated
                  </span>
                </span>
              ) : (
                isUpToDate && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    <CheckCircle2 className="h-3 w-3" />
                    <span>All Up to Date</span>
                  </span>
                )
              )}
            </div>

            <p className="text-sm text-ha-muted mt-0.5">
              {outdatedCount > 0 ? (
                <span>
                  Differential OTA binary available. Controllers can be updated seamlessly without losing calibration.
                </span>
              ) : (
                <span>
                  Your OpenHVAC controllers are running the verified stable release with active telemetry guards.
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Right Section: Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5 sm:self-center self-start shrink-0">
          {/* View Changelog Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleOpenChangelog}
            className="h-9 px-3.5 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2"
          >
            <FileText className="h-4 w-4 text-sky-400" />
            <span>Changelog</span>
          </Button>

          {/* Refresh Releases from GitHub (Cached / ETag-Safe) */}
          <Button
            variant="outline"
            size="sm"
            disabled={isRefreshing}
            onClick={() => refreshFleet()}
            className="h-9 px-3.5 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2"
          >
            <RefreshCw
              className={`h-4 w-4 text-sky-400 ${
                isRefreshing ? "animate-spin" : ""
              }`}
            />
            <span>{isRefreshing ? "Checking..." : "Check for Updates"}</span>
          </Button>

          {/* Flash Outdated Fleet (Visible only when outdated nodes exist) */}
          {outdatedCount > 0 && (
            <Button
              size="sm"
              onClick={() => batchFlash(latestVersion)}
              className="h-9 px-4 text-sm bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-semibold flex items-center gap-2 shadow-sm"
            >
              <Sparkles className="h-4 w-4" />
              <span>Update Fleet ({outdatedCount})</span>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
