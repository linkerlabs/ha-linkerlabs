import React, { useState, useEffect } from "react";
import type { FleetNode } from "../types";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import {
  Cpu,
  Zap,
  Activity,
  FileText,
  RotateCw,
  Save,
  CheckCircle2,
  AlertCircle,
  HardDrive,
} from "lucide-react";

interface AdvancedDiagnosticsPanelProps {
  node: FleetNode;
}

export const AdvancedDiagnosticsPanel: React.FC<AdvancedDiagnosticsPanelProps> = ({ node }) => {
  const isFetching = useOpenHVACStore((s) => Boolean(s.isFetchingTelemetry[node.entry_id]));
  const requestDiagnostics = useOpenHVACStore((s) => s.requestDiagnostics);
  const setVerboseDebug = useOpenHVACStore((s) => s.setVerboseDebug);
  const saveNodeMetadata = useOpenHVACStore((s) => s.saveNodeMetadata);

  const [fetchError, setFetchError] = useState<string | null>(null);

  // Field notes editing state
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [indoorModel, setIndoorModel] = useState(node.indoor_model || "");
  const [outdoorModel, setOutdoorModel] = useState(node.outdoor_model || "");
  const [locationTag, setLocationTag] = useState(node.location_tag || "");
  const [customNotes, setCustomNotes] = useState(node.custom_notes || "");
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const adv = node.advanced_telemetry || {};
  const hasAdv = Object.keys(adv).length > 0;

  // Safe Stale-While-Revalidate: Auto-fetch upon expanding card if online and data is stale (>60s)
  useEffect(() => {
    if (node.is_online === false) return;
    requestDiagnostics(node.entry_id, { minIntervalMs: 60_000 });
  }, [node.entry_id, node.is_online, requestDiagnostics]);

  const handleFetch = async () => {
    setFetchError(null);
    try {
      const res = await requestDiagnostics(node.entry_id, { minIntervalMs: 0 });
      if (!res) {
        setFetchError("Telemetry service timed out or unavailable.");
      }
    } catch (err: any) {
      setFetchError(err?.message || "Failed to fetch on-demand diagnostics.");
    }
  };

  const handleSaveNotes = async () => {
    setIsSaving(true);
    try {
      const ok = await saveNodeMetadata(node.entry_id, {
        indoor_model: indoorModel,
        outdoor_model: outdoorModel,
        location_tag: locationTag,
        custom_notes: customNotes,
      });
      if (ok) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 2500);
        setIsEditingNotes(false);
      }
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-4 pt-2 border-t border-ha-border/60">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-sky-400" />
          <span className="text-xs font-semibold uppercase tracking-wider text-ha-muted">
            Advanced On-Demand Diagnostics & Field Notes
          </span>
        </div>
        <div className="flex items-center gap-2">
          {node.telemetry_state && (
            <span
              className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase border transition ${
                node.telemetry_state === "real"
                  ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
                  : node.telemetry_state === "eco"
                  ? "bg-sky-500/20 text-sky-300 border-sky-500/40"
                  : "bg-slate-500/20 text-slate-400 border-slate-500/40"
              }`}
              title={`Telemetry Cadence State: ${node.telemetry_state.toUpperCase()}`}
            >
              {node.telemetry_state === "real" ? "REAL" : node.telemetry_state === "eco" ? "ECO" : "OFF"}
            </span>
          )}
          <button
            onClick={() => setVerboseDebug(node.entry_id, !node.is_verbose_debug)}
            disabled={node.is_online === false}
            title="Automatically reverts to OFF when tab or panel is closed"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border transition ${
              node.is_verbose_debug
                ? "bg-amber-500/20 text-amber-300 border-amber-500/50 hover:bg-amber-500/30"
                : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-border/40"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                node.is_verbose_debug ? "bg-amber-400 animate-pulse" : "bg-slate-500"
              }`}
            />
            Verbose Debug {node.is_verbose_debug ? "ON" : "OFF"}
          </button>
          <button
            onClick={handleFetch}
            disabled={isFetching || node.is_online === false}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md bg-ha-card border border-ha-border hover:bg-ha-border/40 text-ha-text disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            <RotateCw className={`h-3 w-3 ${isFetching ? "animate-spin text-sky-400" : ""}`} />
            {node.is_online === false ? "Offline" : isFetching ? "Refreshing..." : "Fetch Telemetry"}
          </button>
        </div>
      </div>

      {fetchError && (
        <div className="p-2.5 rounded text-xs border border-rose-500/30 bg-rose-500/10 text-rose-300 flex items-center gap-2">
          <AlertCircle className="h-3.5 w-3.5 text-rose-400 shrink-0" />
          <span>{fetchError}</span>
        </div>
      )}

      {/* Advanced Telemetry Sub-Grid */}
      {hasAdv ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 text-xs">
          {/* Cold Boot Voltage */}
          <div className="rounded bg-ha-card/60 border border-ha-border/70 p-2.5">
            <span className="text-ha-muted flex items-center gap-1 font-medium">
              <Zap className="h-3 w-3 text-sky-400" /> Cold Voltage
            </span>
            <span className="font-mono font-semibold text-ha-text block mt-1">
              {adv.cold_voltage != null
                ? `${Number(adv.cold_voltage).toFixed(2)} V`
                : adv.v_cold_mv != null
                ? `${(adv.v_cold_mv / 1000).toFixed(2)} V`
                : "—"}
            </span>
          </div>

          {/* Voltage Dip (mV) */}
          <div className="rounded bg-ha-card/60 border border-ha-border/70 p-2.5">
            <span className="text-ha-muted flex items-center gap-1 font-medium">
              <Zap className="h-3 w-3 text-amber-400" /> Max RF Dip
            </span>
            <span className="font-mono font-semibold text-ha-text block mt-1">
              {adv.voltage_dip_mv != null ? `${adv.voltage_dip_mv} mV` : "—"}
            </span>
          </div>

          {/* Framing Errors */}
          <div className="rounded bg-ha-card/60 border border-ha-border/70 p-2.5">
            <span className="text-ha-muted flex items-center gap-1 font-medium">
              <Activity className="h-3 w-3 text-purple-400" /> Framing Errs
            </span>
            <span
              className={`font-mono font-semibold block mt-1 ${
                adv.framing_errors > 0 ? "text-amber-400" : "text-emerald-400"
              }`}
            >
              {adv.framing_errors ?? 0}
            </span>
          </div>

          {/* Parity Errors */}
          <div className="rounded bg-ha-card/60 border border-ha-border/70 p-2.5">
            <span className="text-ha-muted flex items-center gap-1 font-medium">
              <Activity className="h-3 w-3 text-purple-400" /> Parity Errs
            </span>
            <span
              className={`font-mono font-semibold block mt-1 ${
                adv.parity_errors > 0 ? "text-amber-400" : "text-emerald-400"
              }`}
            >
              {adv.parity_errors ?? 0}
            </span>
          </div>

          {/* Free Heap */}
          <div className="rounded bg-ha-card/60 border border-ha-border/70 p-2.5">
            <span className="text-ha-muted flex items-center gap-1 font-medium">
              <Cpu className="h-3 w-3 text-sky-400" /> Free Heap
            </span>
            <span className="font-mono font-semibold text-ha-text block mt-1">
              {adv.free_heap_kb != null ? `${Number(adv.free_heap_kb).toFixed(0)} KB` : "—"}
            </span>
          </div>

          {/* Min Heap */}
          <div className="rounded bg-ha-card/60 border border-ha-border/70 p-2.5">
            <span className="text-ha-muted flex items-center gap-1 font-medium">
              <HardDrive className="h-3 w-3 text-ha-muted" /> Min Heap
            </span>
            <span className="font-mono font-semibold text-ha-text block mt-1">
              {adv.min_heap_kb != null ? `${Number(adv.min_heap_kb).toFixed(0)} KB` : "—"}
            </span>
          </div>
        </div>
      ) : (
        <div className="p-3 rounded bg-ha-card/40 border border-ha-border/60 text-xs text-ha-muted flex items-center justify-between">
          <span>No on-demand telemetry captured yet. Click "Fetch Telemetry" to sample live silicon and bus metrics.</span>
        </div>
      )}

      {/* Persistent Field Notes & Location Tagging */}
      <div className="p-3 rounded-lg bg-ha-card border border-ha-border space-y-2 text-xs">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-ha-text flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5 text-ha-muted" />
            Installation & Technician Field Notes (Localhost Stored)
          </span>
          <button
            onClick={() => {
              if (isEditingNotes) {
                handleSaveNotes();
              } else {
                setIsEditingNotes(true);
              }
            }}
            disabled={isSaving}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-ha-border/30 hover:bg-ha-border/60 text-ha-text text-xs transition"
          >
            {isEditingNotes ? (
              <>
                <Save className="h-3 w-3 text-sky-400" />
                {isSaving ? "Saving..." : "Save Notes"}
              </>
            ) : (
              "Edit Notes"
            )}
          </button>
        </div>

        {saveSuccess && (
          <div className="text-emerald-400 flex items-center gap-1 text-[11px]">
            <CheckCircle2 className="h-3 w-3" /> Saved permanently to Home Assistant host storage.
          </div>
        )}

        {isEditingNotes ? (
          <div className="space-y-2 pt-1">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div>
                <label className="text-[11px] text-ha-muted block mb-0.5">Indoor AC Model</label>
                <input
                  type="text"
                  value={indoorModel}
                  onChange={(e) => setIndoorModel((e.target as HTMLInputElement).value)}
                  placeholder="e.g. MSZ-AP25VGK"
                  className="w-full px-2 py-1 rounded bg-ha-card border border-ha-border text-ha-text text-xs focus:outline-none focus:border-sky-400"
                />
              </div>
              <div>
                <label className="text-[11px] text-ha-muted block mb-0.5">Outdoor Condenser Model</label>
                <input
                  type="text"
                  value={outdoorModel}
                  onChange={(e) => setOutdoorModel((e.target as HTMLInputElement).value)}
                  placeholder="e.g. MUZ-AP25VG"
                  className="w-full px-2 py-1 rounded bg-ha-card border border-ha-border text-ha-text text-xs focus:outline-none focus:border-sky-400"
                />
              </div>
              <div>
                <label className="text-[11px] text-ha-muted block mb-0.5">Location / Circuit</label>
                <input
                  type="text"
                  value={locationTag}
                  onChange={(e) => setLocationTag((e.target as HTMLInputElement).value)}
                  placeholder="e.g. Server Room / Breaker 14"
                  className="w-full px-2 py-1 rounded bg-ha-card border border-ha-border text-ha-text text-xs focus:outline-none focus:border-sky-400"
                />
              </div>
            </div>
            <div>
              <label className="text-[11px] text-ha-muted block mb-0.5">Technician / Field Notes</label>
              <textarea
                value={customNotes}
                onChange={(e) => setCustomNotes((e.target as HTMLTextAreaElement).value)}
                placeholder="Enter field notes, installation dates, wiring details, or diagnostic logs..."
                rows={2}
                className="w-full px-2 py-1 rounded bg-ha-card border border-ha-border text-ha-text text-xs focus:outline-none focus:border-sky-400"
              />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-ha-text pt-1">
            <div className="bg-ha-border/10 p-2 rounded">
              <span className="text-[11px] text-ha-muted block">Indoor Model:</span>
              <span className="font-medium">{node.indoor_model || "—"}</span>
            </div>
            <div className="bg-ha-border/10 p-2 rounded">
              <span className="text-[11px] text-ha-muted block">Outdoor Model:</span>
              <span className="font-medium">{node.outdoor_model || "—"}</span>
            </div>
            <div className="bg-ha-border/10 p-2 rounded">
              <span className="text-[11px] text-ha-muted block">Location / Circuit:</span>
              <span className="font-medium">{node.location_tag || "—"}</span>
            </div>
            {node.custom_notes && (
              <div className="sm:col-span-3 bg-ha-border/10 p-2 rounded">
                <span className="text-[11px] text-ha-muted block">Field Notes:</span>
                <span className="font-sans whitespace-pre-wrap">{node.custom_notes}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
