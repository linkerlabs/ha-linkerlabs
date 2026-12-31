import React, { useEffect, useMemo, useRef, useState } from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { selectUpdatableNodes } from "@/store/selectors";
import { ModalHost } from "./ModalHost";
import {
  DeviceCard,
  DeviceDetailDialog,
  NewDeviceCard,
  useGridColumns,
  wantsAddDialog,
  withoutAddParam,
} from "@/features/devices";
import type { FleetNode, NodeHealth } from "@/features/fleet";
import { AirConditioner, Loader2, Plus, RefreshCw, Search } from "@/components/ui/icons";
import { cn } from "@/core/utils";
import { LinkerLabsLogo } from "@/components/ui/LinkerLabsLogo";
import { Button } from "@/components/ui/button";

/** Search only earns its place once there are more adapters than fit on one screen. */
const SEARCH_THRESHOLD = 6;

const ATTENTION: NodeHealth[] = [
  "key_problem",
  "fault",
  "no_ac_response",
  "rolled_back",
  "safe_recovery",
  "not_configured",
];

interface PanelProps {
  narrow?: boolean;
}

function summarize(nodes: FleetNode[], updatable: number): string {
  if (nodes.length === 0) return "";
  const parts = [`${nodes.length} ${nodes.length === 1 ? "adapter" : "adapters"}`];
  if (updatable > 0) parts.push(`${updatable} ${updatable === 1 ? "update" : "updates"} ready`);
  const attention = nodes.filter((n) => ATTENTION.includes(n.health)).length;
  if (attention > 0) parts.push(`${attention} ${attention === 1 ? "needs" : "need"} attention`);
  const offline = nodes.filter((n) => n.health === "offline").length;
  if (offline > 0) parts.push(`${offline} offline`);
  return parts.join(" · ");
}

export const OpenHVACPanelApp: React.FC<PanelProps> = ({ narrow }) => {
  const fleetNodes = useOpenHVACStore((s) => s.fleetNodes);
  const unmanagedCandidates = useOpenHVACStore((s) => s.unmanagedCandidates);
  const isLoading = useOpenHVACStore((s) => s.isLoading);
  const isRefreshing = useOpenHVACStore((s) => s.isRefreshing);
  const searchQuery = useOpenHVACStore((s) => s.searchQuery);
  const setSearchQuery = useOpenHVACStore((s) => s.setSearchQuery);
  const subscribeFleet = useOpenHVACStore((s) => s.subscribeFleet);
  const refreshFleet = useOpenHVACStore((s) => s.refreshFleet);
  const probeNode = useOpenHVACStore((s) => s.probeNode);
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);

  const menuButtonContainerRef = useRef<HTMLDivElement>(null);
  const [gridRef, columns] = useGridColumns<HTMLDivElement>();
  const [refreshPressed, setRefreshPressed] = useState(false);

  useEffect(() => {
    let unsub: (() => void) | undefined;
    subscribeFleet().then((cleanup) => {
      unsub = cleanup;
    });
    probeNode();
    return () => unsub?.();
  }, [subscribeFleet, probeNode]);

  // `/openhvac?add=1` (the integration's Configure menu) opens the walkthrough once, then the address is cleaned.
  useEffect(() => {
    if (!wantsAddDialog(window.location.search)) return;
    setActiveModal("add_adapter");
    window.history.replaceState(null, "", `${window.location.pathname}${withoutAddParam(window.location.search)}${window.location.hash}`);
  }, [setActiveModal]);

  // Home Assistant's own sidebar toggle (shown by HA when the layout is narrow).
  useEffect(() => {
    const container = menuButtonContainerRef.current;
    if (!container) return;
    let menuBtn = container.querySelector("ha-menu-button") as any;
    if (!menuBtn) {
      menuBtn = document.createElement("ha-menu-button");
      container.appendChild(menuBtn);
    }
    menuBtn.hass = useOpenHVACStore.getState().hass;
    menuBtn.narrow = Boolean(narrow);
  }, [narrow]);

  const updatable = useMemo(() => selectUpdatableNodes(fleetNodes), [fleetNodes]);
  const summary = summarize(fleetNodes, updatable.length);

  const visibleNodes = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return fleetNodes;
    return fleetNodes.filter((n) =>
      [n.name, n.area, n.host, n.mac, n.brand].some((v) => (v || "").toLowerCase().includes(q))
    );
  }, [fleetNodes, searchQuery]);

  const showSearch = fleetNodes.length > SEARCH_THRESHOLD;
  const detailMode = columns === 1 ? "inline" : "dialog";
  const isEmpty = !isLoading && fleetNodes.length === 0 && unmanagedCandidates.length === 0;

  // In the header where there is room for it; on a narrow panel next to the summary, so it never covers the title.
  const updateAllButton = updatable.length > 0 && (
    <button
      type="button"
      onClick={() => setActiveModal("update_all")}
      className="shrink-0 h-9 px-3 rounded-full text-sm font-medium whitespace-nowrap hover:bg-[color-mix(in_srgb,currentColor_12%,transparent)] transition-colors"
    >
      Update all ({updatable.length})
    </button>
  );

  return (
    <div className="h-full w-full flex flex-col bg-ha-bg text-ha-text font-sans overflow-hidden">
      <ModalHost />
      {detailMode === "dialog" && <DeviceDetailDialog />}

      {/* Home Assistant style app header */}
      <header
        className="shrink-0 h-14 flex items-center gap-1 pl-1 pr-2 sm:pr-4 z-10"
        style={{ background: "var(--ha-header-bg)", color: "var(--ha-header-text)" }}
      >
        <div ref={menuButtonContainerRef} className="flex items-center" />
        <h1 className="ml-2 sm:ml-3 min-w-0 flex items-center gap-2 text-lg font-normal whitespace-nowrap">
          <LinkerLabsLogo className="h-5 w-auto shrink-0" />
          <span className="font-medium">LinkerLabs</span>
          <span className="min-w-0 truncate opacity-75">Companion</span>
        </h1>
        {columns > 1 && <span className="ml-4 text-sm opacity-80 truncate min-w-0">{summary}</span>}
        <div className="ml-auto flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setActiveModal("add_adapter")}
            title="Add an adapter"
            className="h-9 px-2 sm:px-3 rounded-full text-sm font-medium whitespace-nowrap flex items-center gap-1.5 hover:bg-[color-mix(in_srgb,currentColor_12%,transparent)] transition-colors"
          >
            <Plus className="h-5 w-5" />
            <span className={columns > 1 ? "" : "sr-only"}>Add adapter</span>
          </button>
          {columns > 1 && updateAllButton}
          <button
            type="button"
            title="Check for firmware updates"
            aria-label="Check for firmware updates"
            disabled={isRefreshing}
            onClick={async () => {
              setRefreshPressed(true);
              try {
                await refreshFleet();
              } finally {
                setRefreshPressed(false);
              }
            }}
            className="h-10 w-10 rounded-full flex items-center justify-center hover:bg-[color-mix(in_srgb,currentColor_12%,transparent)] transition-colors disabled:opacity-60"
          >
            <RefreshCw className={cn("h-6 w-6", (isRefreshing || refreshPressed) && "animate-spin")} />
          </button>
        </div>
      </header>

      <main className="flex-1 w-full overflow-y-auto overflow-x-hidden">
        <div ref={gridRef} className="p-4 sm:p-6 space-y-4 pb-24">
          {summary && columns === 1 && (
            <div className="flex items-center justify-between gap-2">
              <p className="min-w-0 text-sm text-ha-muted">{summary}</p>
              {updateAllButton}
            </div>
          )}

          {showSearch && (
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-ha-muted" />
              <input
                type="search"
                value={searchQuery}
                onInput={(e) => setSearchQuery((e.target as HTMLInputElement).value)}
                placeholder="Search adapters"
                aria-label="Search adapters"
                className="w-full h-10 pl-10 pr-3 text-sm bg-ha-card border border-ha-border rounded-full text-ha-text placeholder:text-ha-muted focus:outline-none focus:border-ha-primary"
              />
            </div>
          )}

          {isLoading && fleetNodes.length === 0 ? (
            <div className="flex items-center justify-center gap-2 py-24 text-ha-muted">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span className="text-sm">Loading adapters…</span>
            </div>
          ) : isEmpty ? (
            <div className="py-16 px-6 max-w-md mx-auto space-y-4">
              <div className="text-center space-y-2">
                <AirConditioner className="h-12 w-12 mx-auto text-ha-muted" />
                <p className="text-base font-medium">No OpenHVAC adapters yet</p>
              </div>
              <ol className="list-decimal pl-5 space-y-1.5 text-sm text-ha-muted">
                <li>Plug the adapter into your indoor unit.</li>
                <li>
                  Connect to its Wi-Fi network <span className="text-ha-text font-medium">OpenHVAC … Setup</span> and
                  choose your home Wi-Fi.
                </li>
                <li>Within a minute it appears here. Press Set up adapter.</li>
              </ol>
              <div className="text-center">
                <Button onClick={() => setActiveModal("add_adapter")}>Add an adapter</Button>
              </div>
            </div>
          ) : (
            <>
              {unmanagedCandidates.length > 0 && (
                <div className="space-y-3">
                  {unmanagedCandidates.map((c) => (
                    <NewDeviceCard key={c.entry_id} candidate={c} />
                  ))}
                </div>
              )}
              <div
                className="grid gap-4"
                style={{
                  gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                  alignItems: columns === 1 ? "start" : "stretch",
                }}
              >
                {visibleNodes.map((node) => (
                  <DeviceCard key={node.node_id} nodeId={node.node_id} detailMode={detailMode} />
                ))}
              </div>
              {showSearch && visibleNodes.length === 0 && (
                <p className="text-sm text-ha-muted text-center py-8">No adapters match "{searchQuery}".</p>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
};
