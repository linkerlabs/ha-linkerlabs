import React, { useEffect, useMemo, useRef } from "react";
import { useOpenHVACStore, type FilterStatus } from "@/store/useOpenHVACStore";
import { UnmanagedBanner } from "./components/UnmanagedBanner";
import { NodeAccordion } from "./components/NodeAccordion";
import { ActionModals } from "./components/ActionModals";
import { Button } from "@/components/ui/button";
import {
  RefreshCw,
  Cpu,
  Search,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from "lucide-react";

export const OpenHVACPanelApp: React.FC = () => {
  const {
    hass,
    fleetNodes,
    unmanagedCandidates,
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
        return (
          matchName ||
          matchArea ||
          matchHost ||
          matchMac ||
          matchBrand ||
          matchSuffix
        );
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

  const allExpanded =
    fleetNodes.length > 0 && expandedNodes.size === fleetNodes.length;

  return (
    <div className="min-h-screen bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-primary,#f3f4f6)] flex flex-col font-sans selection:bg-sky-500/30">
      {/* Action Modals Container (Restart, Rollback, Changelog) */}
      <ActionModals />

      {/* App Header (Clean Home Assistant Community Look) */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-card,#111827)]/95 backdrop-blur-md px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3">
          <div
            ref={menuButtonContainerRef}
            className="flex items-center md:hidden"
          />

          <div className="h-9 w-9 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
            <Cpu className="h-5 w-5" />
          </div>

          <div>
            <h1 className="text-base font-bold text-[var(--ha-text-primary,#f3f4f6)] tracking-tight">
              LinkerLabs Firmware Supervisory
            </h1>
            <p className="text-xs text-[var(--ha-text-secondary,#9ca3af)] hidden sm:block">
              OpenHVAC controller fleet & differential firmware manager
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
            className="flex items-center gap-2 text-xs border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 h-8 px-3"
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
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 space-y-4">
        {/* Unmanaged Discovery Alert with 1-Click Adoption */}
        <UnmanagedBanner candidates={unmanagedCandidates} />

        {/* Search, Filter, and Accordion Controls Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[var(--ha-card,#111827)] p-3 rounded-xl border border-[var(--ha-card-border,rgba(255,255,255,0.12))]">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--ha-text-secondary,#9ca3af)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search controllers..."
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-[var(--ha-bg,#0b0f19)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] rounded-lg text-[var(--ha-text-primary,#f3f4f6)] placeholder:text-[var(--ha-text-secondary,#9ca3af)]/60 focus:outline-none focus:border-sky-500/50"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 select-none">
            {(
              [
                { id: "all", label: "All", count: totalCount },
                { id: "outdated", label: "Updates", count: outdatedCount },
                { id: "online", label: "Online", count: onlineCount },
                { id: "offline", label: "Offline", count: offlineCount },
              ] as const
            ).map((pill) => (
              <button
                key={pill.id}
                onClick={() => setFilterStatus(pill.id as FilterStatus)}
                className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors flex items-center gap-1.5 shrink-0 ${
                  filterStatus === pill.id
                    ? "bg-sky-500 text-white shadow-sm"
                    : "bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-secondary,#9ca3af)] hover:text-white border border-[var(--ha-card-border,rgba(255,255,255,0.12))]"
                }`}
              >
                <span>{pill.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    filterStatus === pill.id
                      ? "bg-white/20 text-white font-semibold"
                      : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {pill.count}
                </span>
              </button>
            ))}

            <div className="h-4 w-px bg-[var(--ha-card-border,rgba(255,255,255,0.12))] mx-1 shrink-0" />

            {/* Expand / Collapse Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={allExpanded ? collapseAll : expandAll}
              className="h-7 px-2 text-xs border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-secondary,#9ca3af)] hover:text-white shrink-0 flex items-center gap-1"
            >
              {allExpanded ? (
                <>
                  <ChevronUp className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">Collapse</span>
                </>
              ) : (
                <>
                  <ChevronDown className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">Expand</span>
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Node Accordion Fleet List */}
        {filteredNodes.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-[var(--ha-card-border,rgba(255,255,255,0.12))] rounded-xl bg-[var(--ha-card,#111827)]/40 p-6">
            <Cpu className="h-8 w-8 text-[var(--ha-text-secondary,#9ca3af)] mx-auto mb-2 opacity-50" />
            <p className="text-sm font-medium text-[var(--ha-text-primary,#f3f4f6)]">
              No matching OpenHVAC controllers found
            </p>
            <p className="text-xs text-[var(--ha-text-secondary,#9ca3af)] mt-1">
              Try adjusting your search query or filter status.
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
                isSubmitting={Boolean(submitting[node.node_id])}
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
