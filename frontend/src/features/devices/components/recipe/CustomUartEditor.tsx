import * as React from "react";
import { cn } from "@/core/utils";
import { Switch } from "@/components/ui/switch";
import { ChevronDown, Info } from "@/components/ui/icons";
import type { FleetNode, Parity, UartProfile } from "@/features/fleet";

const BAUDS = [1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200];

const SelectField: React.FC<{
  label: string;
  value: string;
  disabled: boolean;
  options: [string, string][];
  onChange: (v: string) => void;
}> = ({ label, value, disabled, options, onChange }) => (
  <label className="flex items-center justify-between gap-3 text-sm py-1.5">
    <span className={cn(disabled && "text-ha-muted")}>{label}</span>
    <select
      value={value}
      disabled={disabled}
      onChange={(e) => onChange((e.currentTarget as HTMLSelectElement).value)}
      className="rounded-md border border-ha-border bg-ha-bg text-ha-text px-2 py-1 text-sm disabled:opacity-60"
    >
      {options.map(([v, l]) => (
        <option key={v} value={v}>
          {l}
        </option>
      ))}
    </select>
  </label>
);

/** Custom overrides: line inversion up front; baud / format behind "Advanced". */
export const CustomUartEditor: React.FC<{
  node: FleetNode;
  value: UartProfile;
  onChange: (u: UartProfile) => void;
}> = ({ node, value, onChange }) => {
  const [advanced, setAdvanced] = React.useState(
    value.baud !== undefined || value.parity !== undefined || value.stop_bits !== undefined
  );
  const fmt = Boolean(node.recipe?.format_supported);
  const set = (patch: Partial<UartProfile>) => {
    const next: UartProfile = { ...value, ...patch };
    (Object.keys(next) as (keyof UartProfile)[]).forEach((k) => next[k] === undefined && delete next[k]);
    onChange(next);
  };
  return (
    <div className="space-y-3">
      <p className="text-sm text-ha-muted">
        Only change these if your installer or the AC's documentation says so. Under Advanced, anything left on
        "Brand default" keeps the brand's own setting.
      </p>
      <div className="divide-y divide-ha-divider">
        {(
          [
            ["inv_rx", "Invert RX line", "Data coming from the AC"],
            ["inv_tx", "Invert TX line", "Data going to the AC"],
          ] as const
        ).map(([key, label, hint]) => (
          <label key={key} className="flex items-center justify-between gap-3 py-2 cursor-pointer">
            <span>
              <span className="block text-sm">{label}</span>
              <span className="block text-xs text-ha-muted">{hint}</span>
            </span>
            <Switch checked={Boolean(value[key])} onCheckedChange={(v) => set({ [key]: v })} aria-label={label} />
          </label>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setAdvanced((v) => !v)}
        aria-expanded={advanced}
        className="flex items-center gap-1 text-sm font-medium text-ha-primary"
      >
        <ChevronDown className={cn("h-4 w-4 transition-transform", advanced && "rotate-180")} />
        Advanced
      </button>
      {advanced && (
        <div className="rounded-lg border border-ha-border p-3 space-y-1">
          {!fmt && (
            <p className="flex gap-2 text-xs text-ha-muted pb-1">
              <Info className="h-4 w-4 shrink-0 text-info" />
              This firmware can't change the baud rate or data format yet.
            </p>
          )}
          <SelectField
            label="Baud rate"
            disabled={!fmt}
            value={value.baud ? String(value.baud) : ""}
            options={[["", "Brand default"], ...BAUDS.map((b) => [String(b), `${b}`] as [string, string])]}
            onChange={(v) => set({ baud: v ? Number(v) : undefined })}
          />
          <SelectField
            label="Parity"
            disabled={!fmt}
            value={value.parity ?? ""}
            options={[
              ["", "Brand default"],
              ["none", "None"],
              ["even", "Even"],
              ["odd", "Odd"],
            ]}
            onChange={(v) => set({ parity: (v || undefined) as Parity | undefined })}
          />
          <SelectField
            label="Stop bits"
            disabled={!fmt}
            value={value.stop_bits ? String(value.stop_bits) : ""}
            options={[
              ["", "Brand default"],
              ["1", "1"],
              ["2", "2"],
            ]}
            onChange={(v) => set({ stop_bits: v ? (Number(v) as 1 | 2) : undefined })}
          />
        </div>
      )}
    </div>
  );
};
