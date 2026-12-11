import * as React from "react";
import { cn } from "@/core/utils";
import { formatWifiSignal } from "@/core/utils/formatters";

const HEIGHTS = ["h-1.5", "h-2.5", "h-3.5", "h-[18px]"];

/** 4-bar signal glyph. Renders "—" when the board hasn't reported RSSI. */
export const WifiBars: React.FC<{ rssi: unknown; showDbm?: boolean; className?: string }> = ({
  rssi,
  showDbm = false,
  className,
}) => {
  const wifi = formatWifiSignal(rssi as number | string | null | undefined);
  if (wifi.bars === 0) {
    return <span className={cn("text-ha-muted", className)} title="Signal strength not reported">—</span>;
  }
  const glyph = (
    <span
      role="img"
      aria-label={`Wi-Fi ${wifi.label}`}
      title={wifi.label}
      className={cn("inline-flex items-end gap-[2px] h-[18px]", wifi.color)}
    >
      {HEIGHTS.map((h, i) => (
        <span key={i} className={cn("w-[3px] rounded-[1px] bg-current", h, i >= wifi.bars && "opacity-25")} />
      ))}
    </span>
  );
  if (!showDbm) return <span className={className}>{glyph}</span>;
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      {glyph}
      <span className="tabular-nums">{wifi.raw}</span>
    </span>
  );
};
