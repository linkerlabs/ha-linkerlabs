import React, { useEffect, useMemo, useRef } from "react";
import { useOpenHVACStore, type FilterStatus } from "@/store/useOpenHVACStore";
import { UnmanagedBanner, NodeAccordion, FilterPill, isNodeOutdated } from "@/features/fleet";
import { FleetFirmwareBanner } from "@/features/firmware";
import { ActionModals } from "@/features/node-actions";
import { LiveTerminalModal } from "@/features/terminal";
import { OpenCard } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { LinkerLabsLogo } from "@/components/ui/LinkerLabsLogo";
import {
  RefreshCw,
  Cpu,
  Search,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Bug,
} from "lucide-react";

export const OpenHVACPanelApp: React.FC = () => {
  const fleetNodes = useOpenHVACStore((s) => s.fleetNodes);
  const unmanagedCandidates = useOpenHVACStore((s) => s.unmanagedCandidates);
  const isRefreshing = useOpenHVACStore((s) => s.isRefreshing);
  const expandedNodes = useOpenHVACStore((s) => s.expandedNodes);
  const searchQuery = useOpenHVACStore((s) => s.searchQuery);
  const filterStatus = useOpenHVACStore((s) => s.filterStatus);
  const selectedBrands = useOpenHVACStore((s) => s.selectedBrands);
  const selectedVersions = useOpenHVACStore((s) => s.selectedVersions);
  const submitting = useOpenHVACStore((s) => s.submitting);
  const errors = useOpenHVACStore((s) => s.errors);
  const setSearchQuery = useOpenHVACStore((s) => s.setSearchQuery);
  const setFilterStatus = useOpenHVACStore((s) => s.setFilterStatus);
  const expandAll = useOpenHVACStore((s) => s.expandAll);
  const collapseAll = useOpenHVACStore((s) => s.collapseAll);
  const subscribeFleet = useOpenHVACStore((s) => s.subscribeFleet);
  const refreshFleet = useOpenHVACStore((s) => s.refreshFleet);
  const probeNode = useOpenHVACStore((s) => s.probeNode);
  const toggleAccordion = useOpenHVACStore((s) => s.toggleAccordion);
  const setSelectedBrand = useOpenHVACStore((s) => s.setSelectedBrand);
  const setSelectedVersion = useOpenHVACStore((s) => s.setSelectedVersion);
  const flashNode = useOpenHVACStore((s) => s.flashNode);
  const batchFlash = useOpenHVACStore((s) => s.batchFlash);
  const mockAllUpdates = useOpenHVACStore((s) => s.mockAllUpdatesAvailable);
  const toggleMockAllUpdates = useOpenHVACStore((s) => s.toggleMockAllUpdates);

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

  // Support Home Assistant sidebar drawer toggle in narrow mode (mounted once)
  useEffect(() => {
    const container = menuButtonContainerRef.current;
    if (!container) return;

    let menuBtn = container.querySelector("ha-menu-button") as any;
    if (!menuBtn) {
      menuBtn = document.createElement("ha-menu-button");
      container.appendChild(menuBtn);
    }
    const currentHass = useOpenHVACStore.getState().hass;
    if (currentHass) {
      menuBtn.hass = currentHass;
    }
  }, []);

  // Filter and search computation
  const filteredNodes = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return fleetNodes.filter((node) => {
      // 1. Status Filter
      if (filterStatus === "online" && node.is_online === false) return false;
      if (filterStatus === "offline" && node.is_online !== false) return false;
      if (filterStatus === "outdated" && !isNodeOutdated(node, undefined, mockAllUpdates)) {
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
  }, [fleetNodes, searchQuery, filterStatus, mockAllUpdates]);

  // Counts for filter pills
  const totalCount = fleetNodes.length;
  const onlineCount = fleetNodes.filter((n) => n.is_online !== false).length;
  const offlineCount = totalCount - onlineCount;
  const outdatedCount = fleetNodes.filter((n) =>
    isNodeOutdated(n, undefined, mockAllUpdates)
  ).length;

  const allExpanded =
    fleetNodes.length > 0 && expandedNodes.size === fleetNodes.length;

  return (
    <div className="h-full w-full flex flex-col bg-ha-bg text-ha-text font-sans selection:bg-sky-500/30 overflow-hidden">
      {/* Action Modals Container (Restart, Rollback, Changelog, Live Terminal) */}
      <ActionModals />
      <LiveTerminalModal />

      {/* App Header (Pinned at top of full-height viewport) */}
      <header className="shrink-0 flex items-center justify-between border-b border-ha-border bg-ha-card px-4 sm:px-6 lg:px-8 py-3.5 shadow-sm z-10">
        <div className="flex items-center gap-3.5">
          <div
            ref={menuButtonContainerRef}
            className="flex items-center md:hidden"
          />

          <div className="h-10 w-10 rounded-xl bg-ha-card-subtle border border-ha-border flex items-center justify-center p-2 shrink-0 shadow-inner">
            <LinkerLabsLogo className="h-5 w-auto" />
          </div>

          <div>
            <h1 className="text-lg sm:text-xl font-bold text-ha-text tracking-tight">
              LinkerLabs Firmware Supervisory
            </h1>
            <p className="text-sm text-ha-muted hidden sm:block">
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
            className="flex items-center gap-2 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle h-9 px-3.5"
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

          {__ENABLE_DEBUG_DRAWER__ && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => toggleMockAllUpdates()}
              className={`flex items-center gap-1.5 text-xs border h-9 px-3 transition ${
                mockAllUpdates
                  ? "bg-amber-500/20 text-amber-300 border-amber-500/50"
                  : "border-ha-border bg-ha-card text-ha-muted hover:text-ha-text"
              }`}
              title="Dev: Simulate pending updates on all entities for cosmetic testing"
            >
              <Bug className="h-4 w-4 text-amber-400" />
              <span className="hidden lg:inline">
                Mock Updates: {mockAllUpdates ? "ON" : "OFF"}
              </span>
            </Button>
          )}
        </div>
      </header>

      {/* Main Content Area: 100% fluid width scrollable viewport */}
      <main className="flex-1 w-full overflow-y-auto overflow-x-hidden p-3 sm:p-5 lg:p-8 space-y-3.5 sm:space-y-5 pb-24 sm:pb-32">
        {/* Top Fleet Firmware Status & Differential Update Banner */}
        <FleetFirmwareBanner />

        {/* Unmanaged Discovery Alert with 1-Click Adoption */}
        <UnmanagedBanner candidates={unmanagedCandidates} />

        {/* Search, Filter, and Accordion Controls Bar */}
        <OpenCard
          padding="sm"
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3"
        >
          {/* Search Input */}
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ha-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery((e.target as HTMLInputElement).value)}
              placeholder="Search controllers..."
              className="w-full pl-10 pr-3.5 py-2 text-sm bg-ha-bg border border-ha-border rounded-lg text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-sky-500/50"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 select-none">
            <FilterPill
              id="all"
              label="All"
              count={totalCount}
              active={filterStatus === "all"}
              onClick={setFilterStatus}
            />
            <FilterPill
              id="outdated"
              label="Updates"
              count={outdatedCount}
              active={filterStatus === "outdated"}
              onClick={setFilterStatus}
            />
            <FilterPill
              id="online"
              label="Online"
              count={onlineCount}
              active={filterStatus === "online"}
              onClick={setFilterStatus}
            />
            <FilterPill
              id="offline"
              label="Offline"
              count={offlineCount}
              active={filterStatus === "offline"}
              onClick={setFilterStatus}
            />

            <div className="h-5 w-px bg-ha-border mx-1 shrink-0" />

            {/* Expand / Collapse Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={allExpanded ? collapseAll : expandAll}
              className="h-8 px-2.5 text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-white shrink-0 flex items-center gap-1.5"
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
        </OpenCard>

        {/* Node Accordion Fleet List */}
        {filteredNodes.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-ha-border rounded-xl bg-ha-card/40 p-8">
            <Cpu className="h-10 w-10 text-ha-muted mx-auto mb-3 opacity-50" />
            <p className="text-base font-medium text-ha-text">
              No matching OpenHVAC controllers found
            </p>
            <p className="text-sm text-ha-muted mt-1">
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
                selectedBrand={selectedBrands[node.node_id] || node.brand || ""}
                selectedVersion={
                  selectedVersions[node.node_id] ||
                  node.latest_version ||
                  node.installed_version ||
                  ""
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
