import React, { useState, useEffect } from "react";
import type { FleetNode } from "@/features/fleet";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { OpenModal, SettingRow } from "@/components/layout";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { NodeFieldNotesInputs } from "./NodeFieldNotesInputs";
import { useNodeMetadataForm } from "../hooks/useNodeMetadataForm";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Settings,
  Activity,
  Cpu,
  FileText,
  Save,
  CheckCircle2,
  AlertCircle,
  Sliders,
  RotateCw,
} from "@/components/ui/icons";

export interface NodeSettingsPaneProps {
  node: FleetNode;
  /** Called after a successful save (modal closes, tab stays put). */
  onSaved?: () => void;
  /** Shows a Cancel button (modal only). */
  onCancel?: () => void;
}

/** Settings form + save bar. Rendered inside the modal and as a detail tab. */
export const NodeSettingsPane: React.FC<NodeSettingsPaneProps> = ({ node, onSaved, onCancel }) => {
  const isTogglingDebug = useOpenHVACStore((s) =>
    node ? Boolean(s.isTogglingVerboseDebug[node.entry_id]) : false
  );
  const setVerboseDebug = useOpenHVACStore((s) => s.setVerboseDebug);
  const requestDiagnostics = useOpenHVACStore((s) => s.requestDiagnostics);

  // Field Notes & Metadata Form Hook
  const {
    indoorModel,
    setIndoorModel,
    outdoorModel,
    setOutdoorModel,
    locationTag,
    setLocationTag,
    customNotes,
    setCustomNotes,
    isSaving: isSavingMeta,
    saveSuccess: metaSaveSuccess,
    errorMessage: metaError,
    saveMetadata,
  } = useNodeMetadataForm(node);

  // Form State
  const [telemetryMode, setTelemetryMode] = useState<string>("responsive");
  const [autoFetchOnExpand, setAutoFetchOnExpand] = useState<boolean>(true);

  // Submission feedback
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setErrorMessage(null);
    setSaveSuccess(false);
  }, [node.entry_id]);

  const handleToggleDebug = async (checked: boolean) => {
    if (!node.is_online) return;
    try {
      await setVerboseDebug(node.entry_id, checked);
    } catch (err: any) {
      setErrorMessage(err?.message || "Failed to toggle debug logging.");
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    setErrorMessage(null);
    setSaveSuccess(false);

    try {
      // 1. Save metadata to Home Assistant backend (.storage)
      const metaOk = await saveMetadata();

      if (metaOk) {
        setSaveSuccess(true);
        setTimeout(() => {
          setSaveSuccess(false);
          onSaved?.();
        }, 1200);
      } else {
        setErrorMessage("Failed to save configuration to Home Assistant backend.");
      }
    } catch (err: any) {
      setErrorMessage(err?.message || "An unexpected error occurred while saving.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="space-y-6 py-2 select-text">
        {/* Section 1: Telemetry & Protocol Diagnostics */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 pb-2 border-b border-ha-border">
            <Activity className="h-4 w-4 text-info" />
            <h3 className="text-xs font-semibold text-ha-text uppercase tracking-wider">
              Telemetry & Protocol Diagnostics
            </h3>
          </div>

          {/* Toggle 1: Verbose Protocol Debug */}
          <SettingRow
            icon={<Cpu className="h-4 w-4 text-warn" />}
            title="Verbose Protocol Debugging"
            description="Stream raw UART packet frames, byte dumps, and internal state transitions over TCP port 8888. Automatically reverts to OFF when panel closes."
            badge={
              node.is_verbose_debug ? (
                <span className="text-xs uppercase font-mono px-1.5 py-0.5 rounded bg-warn/20 text-warn border border-warn/40 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-warn animate-pulse" />
                  Active
                </span>
              ) : undefined
            }
          >
            <Switch
              checked={Boolean(node.is_verbose_debug)}
              disabled={isTogglingDebug || node.is_online === false}
              activeColorClass="bg-warn border-warn"
              onCheckedChange={handleToggleDebug}
              aria-label="Toggle Verbose Protocol Debugging"
            />
          </SettingRow>

          {/* Selector 1: Telemetry Cadence */}
          <SettingRow
            icon={<Sliders className="h-4 w-4 text-info" />}
            title="Telemetry Stream Cadence"
            description="Sampling frequency for live HVAC temperatures, power rails, and silicon diagnostics."
          >
            <div className="w-56">
              <Select value={telemetryMode} onValueChange={setTelemetryMode}>
                <SelectTrigger className="h-8 text-xs bg-ha-bg">
                  <SelectValue placeholder="Select mode" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="responsive">
                    Responsive (1.0s focused / 15s fleet)
                  </SelectItem>
                  <SelectItem value="balanced">
                    Balanced (2.0s focused / 20s fleet)
                  </SelectItem>
                  <SelectItem value="eco">
                    Eco Mode (5.0s focused / 30s fleet)
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </SettingRow>

          {/* Checkbox 1: Auto-fetch Telemetry on Card Expansion */}
          <SettingRow
            icon={<RotateCw className="h-4 w-4 text-ok" />}
            title="Auto-Query On Expansion"
            description="Automatically trigger on-demand hardware diagnostics when expanding this controller card."
            noBorder={true}
          >
            <Checkbox
              checked={autoFetchOnExpand}
              onCheckedChange={setAutoFetchOnExpand}
              aria-label="Toggle Auto-Query On Expansion"
            />
          </SettingRow>
        </div>

        {/* Section 3: Physical Asset Tagging & Field Notes */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 pb-2 border-b border-ha-border">
            <FileText className="h-4 w-4 text-info" />
            <h3 className="text-xs font-semibold text-ha-text uppercase tracking-wider">
              Physical Installation & Field Notes
            </h3>
          </div>

          <NodeFieldNotesInputs
            indoorModel={indoorModel}
            setIndoorModel={setIndoorModel}
            outdoorModel={outdoorModel}
            setOutdoorModel={setOutdoorModel}
            locationTag={locationTag}
            setLocationTag={setLocationTag}
            customNotes={customNotes}
            setCustomNotes={setCustomNotes}
          />
        </div>
      </div>
      <div className="pt-3 border-t border-ha-border">
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs min-h-5 flex items-center">
            {saveSuccess && (
              <span className="text-ok flex items-center gap-1.5 font-medium animate-in fade-in">
                <CheckCircle2 className="h-4 w-4" />
                Settings saved permanently to Home Assistant host.
              </span>
            )}
            {errorMessage && (
              <span className="text-fault flex items-center gap-1.5 font-medium animate-in fade-in">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {errorMessage}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center">
            {onCancel && (
              <Button
                variant="outline"
                size="sm"
                disabled={isSaving}
                onClick={onCancel}
                className="border-ha-border bg-ha-card text-ha-muted hover:text-ha-text"
              >
                Cancel
              </Button>
            )}
            <Button
              size="sm"
              isLoading={isSaving}
              loadingText="Saving..."
              onClick={handleSave}
              leftIcon={<Save className="h-4 w-4" />}
              className="bg-ha-primary hover:bg-info/90 text-primary-foreground font-medium"
            >
              Save Settings
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export interface NodeSettingsModalProps {
  open: boolean;
  onClose: () => void;
  node: FleetNode | null;
}

export const NodeSettingsModal: React.FC<NodeSettingsModalProps> = ({ open, onClose, node }) => {
  if (!open || !node) return null;
  return (
    <OpenModal
      open={open}
      onOpenChange={onClose}
      size="lg"
      icon={<Settings className="h-5 w-5 text-info" />}
      title={`Controller Settings (${node.mac_suffix})`}
      subtitle={`${node.name || "OpenHVAC Controller"} • IP: ${node.host || "Unknown"}`}
      badge={
        <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-ha-card-subtle text-ha-text border border-ha-border">
          {node.brand ? node.brand.toUpperCase() : "UNASSIGNED"}
        </span>
      }
    >
      <NodeSettingsPane node={node} onSaved={onClose} onCancel={onClose} />
    </OpenModal>
  );
};
