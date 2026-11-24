import React from "react";

export interface NodeFieldNotesInputsProps {
  indoorModel: string;
  setIndoorModel: (val: string) => void;
  outdoorModel: string;
  setOutdoorModel: (val: string) => void;
  locationTag: string;
  setLocationTag: (val: string) => void;
  customNotes: string;
  setCustomNotes: (val: string) => void;
  rows?: number;
}

export const NodeFieldNotesInputs: React.FC<NodeFieldNotesInputsProps> = ({
  indoorModel,
  setIndoorModel,
  outdoorModel,
  setOutdoorModel,
  locationTag,
  setLocationTag,
  customNotes,
  setCustomNotes,
  rows = 3,
}) => {
  return (
    <div className="space-y-3">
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
          rows={rows}
          className="w-full px-2.5 py-2 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-xs focus:outline-none focus:border-ha-primary transition-colors"
        />
      </div>
    </div>
  );
};
