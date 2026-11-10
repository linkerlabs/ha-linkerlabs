import React, { useEffect, useRef } from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { KpiStrip } from "./components/KpiStrip";
import { UnmanagedBanner } from "./components/UnmanagedBanner";
import { NodeAccordion } from "./components/NodeAccordion";
import { Button } from "@/components/ui/button";
import { RefreshCw, Cpu, ServerOff } from "lucide-react";

export const OpenHVACPanelApp: React.FC = () => {
  const {
    hass,
    fleetNodes,
    unmanagedCandidates,
    isLoading,
    isRefreshing,
    expandedNodes,
    selectedBrands,
    selectedVersions,
    submitting,
    errors,
    subscribeFleet,
    refreshFleet,
    probeNode,
    toggleAccordion,
    setSelectedBrand,
    setSelectedVersion,
    flashNode,
  } = useOpenHVACStore();

  const menuButtonContainerRef = useRef<HTMLDivElement>(null);

  // Subscribe to real-time fleet events on mount
  useEffect(() => {
    let unsub: (() => void) | undefined;
    subscribeFleet().then((cleanup) => {
      unsub = cleanup;
    });

    // Initial probe
    probeNode();

    // Periodic foreground presence check
    const interval = window.setInterval(() => {
      probeNode();
    }, 8000);

    return () => {
      if (unsub) unsub();
      window.clearInterval(interval);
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

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* App Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-800/80 bg-slate-900/90 backdrop-blur-md px-5 py-3.5">
        <div className="flex items-center gap-3">
          <div ref={menuButtonContainerRef} className="flex items-center md:hidden" />
          
          <div className="h-9 w-9 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
            <Cpu className="h-5 w-5" />
          </div>

          <div>
            <h1 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
              LinkerLabs OpenHVAC
              <span className="text-[11px] font-mono font-medium px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30">
                PRO
              </span>
            </h1>
            <p className="text-xs text-muted-foreground">
              Commercial Smart HVAC Protocol & Firmware Supervisor
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          disabled={isRefreshing}
          onClick={() => refreshFleet()}
          className="flex items-center gap-2 text-xs border-slate-700 bg-slate-800/80 hover:bg-slate-700 hover:text-white"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 text-sky-400 ${
              isRefreshing ? "animate-spin" : ""
            }`}
          />
          <span className="hidden sm:inline">
            {isRefreshing ? "Checking Fleet..." : "Refresh Fleet"}
          </span>
        </Button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6">
        {/* KPI Summary Tiles */}
        <KpiStrip fleetNodes={fleetNodes} />

        {/* Unmanaged Discovery Alert */}
        <UnmanagedBanner candidates={unmanagedCandidates} />

        {/* Fleet Nodes List or Empty State */}
        {fleetNodes.length === 0 && !isLoading ? (
          <div className="rounded-xl border border-dashed border-slate-800 bg-slate-900/40 p-12 text-center my-6 flex flex-col items-center justify-center">
            <div className="p-3 rounded-full bg-slate-800/60 text-slate-500 mb-3">
              <ServerOff className="h-8 w-8" />
            </div>
            <h3 className="text-sm font-semibold text-slate-200">
              No OpenHVAC Controllers Found
            </h3>
            <p className="text-xs text-slate-400 max-w-sm mt-1">
              Ensure your LinkerLabs OpenHVAC controllers are powered on and connected to the local network with Zeroconf active.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {fleetNodes.map((node) => (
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
