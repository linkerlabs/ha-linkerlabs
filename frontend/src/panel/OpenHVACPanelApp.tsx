import React, { useEffect, useMemo, useRef } from "react";
import { useOpenHVACStore, type FilterStatus } from "@/store/useOpenHVACStore";
import { KpiStrip } from "./components/KpiStrip";
import { UnmanagedBanner } from "./components/UnmanagedBanner";
import { NodeAccordion } from "./components/NodeAccordion";
import { ActionModals } from "./components/ActionModals";
import { Button } from "@/components/ui/button";
import {
  RefreshCw,
  Cpu,
  ServerOff,
  Search,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Zap,
} from "lucide-react";

export const OpenHVACPanelApp: React.FC = () => {
  const {
    hass,
    fleetNodes,
    unmanagedCandidates,
    fleetSummary,
    isLoading,
    isRefreshing,
    expandedNodes,
    searchQuery,
    filterStatus,
    selectedBrands,
    selectedVersions,
    submitting,
    errors,
    setSearchQuery,
    setFilterStatus,
    expandAll,
    collapseAll,
    subscribeFleet,
    refreshFleet,
    probeNode,
    toggleAccordion,
    setSelectedBrand,
    setSelectedVersion,
    flashNode,
    batchFlash,
  } = useOpenHVACStore();

  const menuButtonContainerRef = useRef<HTMLDivElement>(null);

  // Subscribe to real-time fleet events on mount
  useEffect(() => {
    let unsub: (() => void) | undefined;
    subscribeFleet().then((cleanup) => {
      unsub = cleanup;
    });

    // Initial presence probe on mount
    probeNode();

    return () => {
      if (unsub) unsub();
    };
  }, [subscribeFleet, probeNode]);

  // Support Home Assistant sidebar drawer toggle in narrow mode
  useEffect(() => {
    if (menuButtonContainerRef.current) {
      menuButtonContainerRef.current.innerHTML = "";
      const menuBtn = document.createElement("ha-menu-button") as any;
      if (hass) menuBtn.hass = hass;
      menuButtonContainerRef.current.appendChild(menuBtn);
    }
  }, [hass]);

  // Filter and search computation
  const filteredNodes = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return fleetNodes.filter((node) => {
      // 1. Status Filter
      if (filterStatus === "online" && node.is_online === false) return false;
      if (filterStatus === "offline" && node.is_online !== false) return false;
      if (
        filterStatus === "outdated" &&
        (!node.latest_version || node.latest_version === node.installed_version)
      ) {
        return false;
      }

      // 2. Search Query Matching
      if (q) {
        const matchName = (node.name || "").toLowerCase().includes(q);
        const matchArea = (node.area || "").toLowerCase().includes(q);
        const matchHost = (node.host || "").toLowerCase().includes(q);
        const matchMac = (node.mac || "").toLowerCase().includes(q);
        const matchBrand = (node.brand || "").toLowerCase().includes(q);
        const matchSuffix = (node.mac_suffix || "").toLowerCase().includes(q);
        return matchName || matchArea || matchHost || matchMac || matchBrand || matchSuffix;
      }

      return true;
    });
  }, [fleetNodes, searchQuery, filterStatus]);

  // Counts for filter pills
  const totalCount = fleetNodes.length;
  const onlineCount = fleetNodes.filter((n) => n.is_online !== false).length;
  const offlineCount = totalCount - onlineCount;
  const outdatedCount = fleetNodes.filter(
    (n) => n.latest_version && n.latest_version !== n.installed_version
  ).length;

  const allExpanded = fleetNodes.length > 0 && expandedNodes.size === fleetNodes.length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-sky-500/30">
      {/* Action Modals Container (Restart, Rollback, Changelog) */}
      <ActionModals />

      {/* App Header (Clean Enterprise Industrial) */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-800/80 bg-slate-900/95 backdrop-blur-md px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3">
          <div ref={menuButtonContainerRef} className="flex items-center md:hidden" />

          <div className="h-9 w-9 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
            <Cpu className="h-5 w-5" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold text-white tracking-tight">
                LinkerLabs OpenHVAC
              </h1>
              <span className="text-[11px] font-mono font-medium px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30">
                ENTERPRISE
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Commercial HVAC Protocol, Diagnostics & Differential OTA Supervisor
            </p>
          </div>
        </div>

        {/* Global Toolbar */}
        <div className="flex items-center gap-2">
          {outdatedCount > 0 && (
            <Button
              size="sm"
              onClick={() => batchFlash()}
              className="hidden md:flex text-xs bg-amber-600/90 hover:bg-amber-500 text-white font-medium items-center gap-1.5 h-8"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Update All ({outdatedCount})</span>
            </Button>
          )}

          <Button
            variant="outline"
            size="sm"
            disabled={isRefreshing}
            onClick={() => refreshFleet()}
            className="flex items-center gap-2 text-xs border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white h-8 px-3"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-sky-400 ${
                isRefreshing ? "animate-spin" : ""
              }`}
            />
            <span className="hidden sm:inline">
              {isRefreshing ? "Checking Fleet..." : "Refresh"}
            </span>
          </Button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 space-y-6">
        {/* KPI Summary Tiles */}
        <KpiStrip fleetNodes={fleetNodes} />

        {/* Unmanaged Discovery Alert with 1-Click Adoption */}
        <UnmanagedBanner candidates={unmanagedCandidates} />

        {/* Search, Filter, and Accordion Controls Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by name, area, IP, brand, or MAC..."
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-sky-500/50"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 select-none">
            {(
              [
                { id: "all", label: `All (${totalCount})` },
                { id: "outdated", label: `Update (${outdatedCount})` },
                { id: "online", label: `Online (${onlineCount})` },
                { id: "offline", label: `Offline (${offlineCount})` },
              ] as { id: FilterStatus; label: string }[]
            ).map((f) => (
              <button
                key={f.id}
                onClick={() => setFilterStatus(f.id)}
                className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors shrink-0 ${
                  filterStatus === f.id
                    ? "bg-sky-500/20 text-sky-300 border border-sky-500/40"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                }`}
              >
                {f.label}
              </button>
            ))}

            {/* Expand / Collapse All Toggle */}
            <div className="h-4 w-px bg-slate-800 mx-1 hidden sm:block shrink-0" />
            <Button
              variant="ghost"
              size="sm"
              onClick={allExpanded ? collapseAll : expandAll}
              className="h-7 px-2 text-xs text-slate-400 hover:text-slate-200 shrink-0 hidden sm:flex items-center gap-1"
            >
              {allExpanded ? (
                <>
                  <ChevronUp className="h-3.5 w-3.5" />
                  <span>Collapse All</span>
                </>
              ) : (
                <>
                  <ChevronDown className="h-3.5 w-3.5" />
                  <span>Expand All</span>
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Fleet Nodes List or Empty State */}
        {filteredNodes.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-800 bg-slate-900/40 p-12 text-center my-6 flex flex-col items-center justify-center">
            <div className="p-3 rounded-full bg-slate-800 text-slate-400 mb-3">
              <ServerOff className="h-8 w-8" />
            </div>
            <h3 className="text-sm font-semibold text-slate-200">
              {totalCount === 0 ? "No OpenHVAC Controllers Found" : "No Matching Controllers"}
            </h3>
            <p className="text-xs text-slate-400 max-w-sm mt-1">
              {totalCount === 0
                ? "Ensure your LinkerLabs OpenHVAC controllers are powered on and connected to the local network with Zeroconf active."
                : "No controllers matched your active filter or search criteria."}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredNodes.map((node) => (
              <NodeAccordion
                key={node.node_id}
                node={node}
                isExpanded={expandedNodes.has(node.node_id)}
                selectedBrand={selectedBrands[node.node_id] || node.brand}
                selectedVersion={
                  selectedVersions[node.node_id] ||
                  node.latest_version ||
                  node.installed_version
                }
                isSubmitting={submitting[node.node_id] || false}
                errorMessage={errors[node.node_id]}
                onToggle={toggleAccordion}
                onBrandChange={setSelectedBrand}
                onVersionChange={setSelectedVersion}
                onFlash={flashNode}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
