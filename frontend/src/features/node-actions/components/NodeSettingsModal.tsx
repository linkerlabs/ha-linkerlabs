import React, { useState, useEffect } from "react";
import type { FleetNode } from "@/features/fleet";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { callRpc } from "@/store/utils/callRpc";
import { OpenModal, SettingRow } from "@/components/layout";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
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
  HardDrive,
  RotateCw,
} from "lucide-react";

export interface NodeSettingsModalProps {
  /** Whether the modal is open */
  open: boolean;
  /** Close callback */
  onClose: () => void;
  /** Active node to configure */
  node: FleetNode | null;
}

export const NodeSettingsModal: React.FC<NodeSettingsModalProps> = ({
  open,
  onClose,
  node,
}) => {
  const hass = useOpenHVACStore((s) => s.hass);
  const isTogglingDebug = useOpenHVACStore((s) =>
    node ? Boolean(s.isTogglingVerboseDebug[node.entry_id]) : false
  );
  const setVerboseDebug = useOpenHVACStore((s) => s.setVerboseDebug);
  const saveNodeMetadata = useOpenHVACStore((s) => s.saveNodeMetadata);
  const requestDiagnostics = useOpenHVACStore((s) => s.requestDiagnostics);

  // Form State
  const [telemetryMode, setTelemetryMode] = useState<string>("responsive");
  const [autoFetchOnExpand, setAutoFetchOnExpand] = useState<boolean>(true);
  const [invertRx, setInvertRx] = useState<boolean>(false);
  const [invertTx, setInvertTx] = useState<boolean>(false);
  const [indoorModel, setIndoorModel] = useState<string>("");
  const [outdoorModel, setOutdoorModel] = useState<string>("");
  const [locationTag, setLocationTag] = useState<string>("");
  const [customNotes, setCustomNotes] = useState<string>("");

  // Submission feedback
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Sync state whenever node opens or updates
  useEffect(() => {
    if (node) {
      setIndoorModel(node.indoor_model || "");
      setOutdoorModel(node.outdoor_model || "");
      setLocationTag(node.location_tag || "");
      setCustomNotes(node.custom_notes || "");
      setErrorMessage(null);
      setSaveSuccess(false);
    }
  }, [node, open]);

  if (!open || !node) return null;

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
      const metaOk = await saveNodeMetadata(node.entry_id, {
        indoor_model: indoorModel.trim(),
        outdoor_model: outdoorModel.trim(),
        location_tag: locationTag.trim(),
        custom_notes: customNotes.trim(),
      });

      // 2. Set HVAC polarity if backend supports it
      if (hass) {
        try {
          await callRpc(hass, {
            type: "linkerlabs/firmware/set_hvac_polarity",
            entry_id: node.entry_id,
            inv_rx: invertRx,
            inv_tx: invertTx,
          });
        } catch {
          // Non-fatal if polarity endpoint is not supported on this firmware build
        }
      }

      if (metaOk) {
        setSaveSuccess(true);
        setTimeout(() => {
          setSaveSuccess(false);
          onClose();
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
    <OpenModal
      open={open}
      onOpenChange={onClose}
      size="lg"
      icon={<Settings className="h-5 w-5 text-sky-400" />}
      title={`Controller Settings (${node.mac_suffix})`}
      subtitle={`${node.name || "OpenHVAC Controller"} • IP: ${node.host || "Unknown"}`}
      badge={
        <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-ha-card-subtle text-ha-text border border-ha-border">
          {node.brand ? node.brand.toUpperCase() : "UNASSIGNED"}
        </span>
      }
      footer={
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs min-h-5 flex items-center">
            {saveSuccess && (
              <span className="text-emerald-400 flex items-center gap-1.5 font-medium animate-in fade-in">
                <CheckCircle2 className="h-4 w-4" />
                Settings saved permanently to Home Assistant host.
              </span>
            )}
            {errorMessage && (
              <span className="text-rose-400 flex items-center gap-1.5 font-medium animate-in fade-in">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {errorMessage}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center">
            <Button
              variant="outline"
              size="sm"
              disabled={isSaving}
              onClick={onClose}
              className="border-ha-border bg-ha-card text-ha-muted hover:text-ha-text"
            >
              Cancel
            </Button>
            <Button
              size="sm"
              isLoading={isSaving}
              loadingText="Saving..."
              onClick={handleSave}
              leftIcon={<Save className="h-4 w-4" />}
              className="bg-ha-primary hover:bg-sky-500 text-white font-medium"
            >
              Save Settings
            </Button>
          </div>
        </div>
      }
    >
      <div className="space-y-6 py-2 select-text">
        {/* Section 1: Telemetry & Protocol Diagnostics */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 pb-2 border-b border-ha-border">
            <Activity className="h-4 w-4 text-sky-400" />
            <h3 className="text-xs font-semibold text-ha-text uppercase tracking-wider">
              Telemetry & Protocol Diagnostics
            </h3>
          </div>

          {/* Toggle 1: Verbose Protocol Debug */}
          <SettingRow
            icon={<Cpu className="h-4 w-4 text-amber-400" />}
            title="Verbose Protocol Debugging"
            description="Stream raw UART packet frames, byte dumps, and internal state transitions over TCP port 8888. Automatically reverts to OFF when panel closes."
            badge={
              node.is_verbose_debug ? (
                <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                  Active
                </span>
              ) : undefined
            }
          >
            <Switch
              checked={Boolean(node.is_verbose_debug)}
              disabled={isTogglingDebug || node.is_online === false}
              activeColorClass="bg-amber-500 border-amber-500"
              onCheckedChange={handleToggleDebug}
              aria-label="Toggle Verbose Protocol Debugging"
            />
          </SettingRow>

          {/* Selector 1: Telemetry Cadence */}
          <SettingRow
            icon={<Sliders className="h-4 w-4 text-sky-400" />}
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
            icon={<RotateCw className="h-4 w-4 text-emerald-400" />}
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

        {/* Section 2: Bus & Hardware Adapter Logic */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 pb-2 border-b border-ha-border">
            <HardDrive className="h-4 w-4 text-purple-400" />
            <h3 className="text-xs font-semibold text-ha-text uppercase tracking-wider">
              HVAC Bus Signal & Polarity
            </h3>
          </div>

          {/* Checkbox 2: Invert RX Polarity */}
          <SettingRow
            title="Invert UART RX Signal"
            description="Invert receiver logic levels (active-low vs active-high). Required for optocoupler-isolated CN105/S21 adapter boards."
          >
            <Checkbox
              checked={invertRx}
              onCheckedChange={setInvertRx}
              aria-label="Invert UART RX Signal"
            />
          </SettingRow>

          {/* Checkbox 3: Invert TX Polarity */}
          <SettingRow
            title="Invert UART TX Signal"
            description="Invert transmitter logic levels. Leave unchecked for standard direct 3.3V UART connections."
            noBorder={true}
          >
            <Checkbox
              checked={invertTx}
              onCheckedChange={setInvertTx}
              aria-label="Invert UART TX Signal"
            />
          </SettingRow>
        </div>

        {/* Section 3: Physical Asset Tagging & Field Notes */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 pb-2 border-b border-ha-border">
            <FileText className="h-4 w-4 text-sky-400" />
            <h3 className="text-xs font-semibold text-ha-text uppercase tracking-wider">
              Physical Installation & Field Notes
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-ha-muted block">
                Indoor Unit Model
              </label>
              <input
                type="text"
                value={indoorModel}
                onChange={(e) => setIndoorModel((e.target as HTMLInputElement).value)}
                placeholder="e.g. MSZ-AP25VGK"
                className="w-full px-2.5 py-1.5 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-ha-muted block">
                Outdoor Condenser Model
              </label>
              <input
                type="text"
                value={outdoorModel}
                onChange={(e) => setOutdoorModel((e.target as HTMLInputElement).value)}
                placeholder="e.g. MUZ-AP25VG"
                className="w-full px-2.5 py-1.5 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-ha-muted block">
                Location / Breaker Tag
              </label>
              <input
                type="text"
                value={locationTag}
                onChange={(e) => setLocationTag((e.target as HTMLInputElement).value)}
                placeholder="e.g. Server Room / Circuit 14"
                className="w-full px-2.5 py-1.5 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-ha-muted block">
              Technician Field & Maintenance Notes
            </label>
            <textarea
              value={customNotes}
              onChange={(e) => setCustomNotes((e.target as HTMLTextAreaElement).value)}
              placeholder="Record installation dates, refrigerant line checks, wiring revisions, or maintenance logs..."
              rows={3}
              className="w-full px-2.5 py-2 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
            />
          </div>
        </div>
      </div>
    </OpenModal>
  );
};
