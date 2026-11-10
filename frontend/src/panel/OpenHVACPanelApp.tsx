import React, { useEffect, useMemo, useRef } from "react";
import { useOpenHVACStore, type FilterStatus } from "@/store/useOpenHVACStore";
import { UnmanagedBanner } from "./components/UnmanagedBanner";
import { NodeAccordion } from "./components/NodeAccordion";
import { ActionModals } from "./components/ActionModals";
import { LiveTerminalModal } from "./components/LiveTerminalModal";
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
    <div className="min-h-full flex flex-col bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-primary,#f3f4f6)] font-sans selection:bg-sky-500/30">
      {/* Action Modals Container (Restart, Rollback, Changelog, Live Terminal) */}
      <ActionModals />
      <LiveTerminalModal />

      {/* App Header (Non-sticky to avoid clipping under Home Assistant toolbars) */}
      <header className="flex items-center justify-between border-b border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-card,#111827)] px-4 sm:px-6 py-4 shadow-sm">
        <div className="flex items-center gap-3.5">
          <div
            ref={menuButtonContainerRef}
            className="flex items-center md:hidden"
          />

          <div className="h-10 w-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
            <Cpu className="h-6 w-6" />
          </div>

          <div>
            <h1 className="text-lg sm:text-xl font-bold text-[var(--ha-text-primary,#f3f4f6)] tracking-tight">
              LinkerLabs Firmware Supervisory
            </h1>
            <p className="text-sm text-[var(--ha-text-secondary,#9ca3af)] hidden sm:block">
              OpenHVAC controller fleet & differential firmware manager
            </p>
          </div>
        </div>

        {/* Global Toolbar */}
        <div className="flex items-center gap-2.5">
          {outdatedCount > 0 && (
            <Button
              size="sm"
              onClick={() => batchFlash()}
              className="hidden md:flex text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium items-center gap-2 h-9 px-3.5"
            >
              <Sparkles className="h-4 w-4" />
              <span>Update All ({outdatedCount})</span>
            </Button>
          )}

          <Button
            variant="outline"
            size="sm"
            disabled={isRefreshing}
            onClick={() => refreshFleet()}
            className="flex items-center gap-2 text-sm border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 h-9 px-3.5"
          >
            <RefreshCw
              className={`h-4 w-4 text-sky-400 ${
                isRefreshing ? "animate-spin" : ""
              }`}
            />
            <span className="hidden sm:inline">
              {isRefreshing ? "Checking Fleet..." : "Refresh"}
            </span>
          </Button>
        </div>
      </header>

      {/* Main Content Area with generous bottom padding for dropdown menus */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 space-y-5 pb-32">
        {/* Unmanaged Discovery Alert with 1-Click Adoption */}
        <UnmanagedBanner candidates={unmanagedCandidates} />

        {/* Search, Filter, and Accordion Controls Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[var(--ha-card,#111827)] p-3.5 rounded-xl border border-[var(--ha-card-border,rgba(255,255,255,0.12))]">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--ha-text-secondary,#9ca3af)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search controllers..."
              className="w-full pl-10 pr-3.5 py-2 text-sm bg-[var(--ha-bg,#0b0f19)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] rounded-lg text-[var(--ha-text-primary,#f3f4f6)] placeholder:text-[var(--ha-text-secondary,#9ca3af)]/60 focus:outline-none focus:border-sky-500/50"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 select-none">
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
                className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-colors flex items-center gap-2 shrink-0 ${
                  filterStatus === pill.id
                    ? "bg-sky-500 text-white shadow-sm"
                    : "bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-secondary,#9ca3af)] hover:text-white border border-[var(--ha-card-border,rgba(255,255,255,0.12))]"
                }`}
              >
                <span>{pill.label}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    filterStatus === pill.id
                      ? "bg-white/20 text-white font-semibold"
                      : "bg-slate-800 text-slate-300"
                  }`}
                >
                  {pill.count}
                </span>
              </button>
            ))}

            <div className="h-5 w-px bg-[var(--ha-card-border,rgba(255,255,255,0.12))] mx-1 shrink-0" />

            {/* Expand / Collapse Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={allExpanded ? collapseAll : expandAll}
              className="h-8 px-2.5 text-xs border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-secondary,#9ca3af)] hover:text-white shrink-0 flex items-center gap-1.5"
            >
              {allExpanded ? (
                <>
                  <ChevronUp className="h-4 w-4" />
                  <span className="hidden md:inline">Collapse</span>
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4" />
                  <span className="hidden md:inline">Expand</span>
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Node Accordion Fleet List */}
        {filteredNodes.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-[var(--ha-card-border,rgba(255,255,255,0.12))] rounded-xl bg-[var(--ha-card,#111827)]/40 p-8">
            <Cpu className="h-10 w-10 text-[var(--ha-text-secondary,#9ca3af)] mx-auto mb-3 opacity-50" />
            <p className="text-base font-medium text-[var(--ha-text-primary,#f3f4f6)]">
              No matching OpenHVAC controllers found
            </p>
            <p className="text-sm text-[var(--ha-text-secondary,#9ca3af)] mt-1">
              Try adjusting your search query or filter status.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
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
