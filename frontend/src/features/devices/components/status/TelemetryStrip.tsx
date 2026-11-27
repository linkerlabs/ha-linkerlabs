import * as React from "react";
import { formatUptimeShort, toNumber } from "@/core/utils/formatters";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { Clock } from "@/components/ui/icons";
import { WifiBars } from "./WifiBars";

/**
 * Live vitals row for an online adapter. Subscribes to just two telemetry
 * fields, so unrelated store updates don't re-render the card.
 */
export const TelemetryStrip: React.FC<{ nodeId: string }> = ({ nodeId }) => {
  const rssi = useOpenHVACStore((s) => {
    const t = s.fleetNodes.find((n) => n.node_id === nodeId)?.advanced_telemetry;
    return toNumber(t?.wifi_rssi ?? t?.initial_rssi);
  });
  const uptime = useOpenHVACStore(
    (s) => toNumber(s.fleetNodes.find((n) => n.node_id === nodeId)?.advanced_telemetry?.uptime_s)
  );

  return (
    <div className="flex items-center gap-4 text-sm text-ha-muted">
      <span className="inline-flex items-center gap-1.5" title="Time since the adapter last restarted">
        <Clock className="h-4 w-4" aria-hidden />
        <span className="text-ha-text">{formatUptimeShort(uptime) ?? "—"}</span>
      </span>
      <WifiBars rssi={rssi} showDbm />
    </div>
  );
};
