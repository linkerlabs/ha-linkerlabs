import * as React from "react";
import { cn } from "@/core/utils";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { TelemetrySlot } from "@/components/layout";
import { CopyableText } from "@/components/ui/CopyButton";
import { StatusDot } from "@/components/ui/StatusDot";
import type { FleetNode } from "@/features/fleet";
import { buildDiagnostics, type DiagField } from "../diagnostics/diagnosticsModel";
import { WifiBars } from "./status/WifiBars";

type Kind = "text" | "wifi" | "copy";

/** [section, field, label, how to render]. Values come from the Diagnostics model. */
const PICKS: ReadonlyArray<readonly [string, string, string, Kind]> = [
  ["connection", "uptime", "Running for", "text"],
  ["connection", "wifi", "Wi\u2011Fi", "wifi"],
  ["bus", "link", "AC link", "text"],
  ["power", "supply", "Supply", "text"],
  ["connection", "ip", "IP address", "copy"],
  ["firmware", "slot", "Partition", "text"],
];

const Value: React.FC<{ field: DiagField | undefined; kind: Kind; rssi: unknown }> = ({ field, kind, rssi }) => {
  const value = field?.value ?? null;
  if (value === null) return <TelemetrySlot value={null} />;

  if (kind === "copy") return <CopyableText value={value} label={field?.label} mono />;

  if (kind === "wifi") {
    return (
      <WifiBars rssi={rssi} showDbm />
    );
  }

  const tone = field?.tone === "fault" ? "fault" : field?.tone === "warn" ? "warn" : field?.ok ? "ok" : null;
  return (
    <span className="inline-flex items-center gap-2 min-w-0">
      {tone && <StatusDot tone={tone} />}
      <span
        className={cn(
          "truncate select-text",
          field?.code && "font-mono",
          field?.tone === "warn" && "text-warn",
          field?.tone === "fault" && "text-fault"
        )}
      >
        {value}
      </span>
    </span>
  );
};

/**
 * The few live facts worth seeing without opening Diagnostics. Same values and wording as the
 * Diagnostics tab (it reads the same model), just six of them. Hidden while offline.
 */
export const AtAGlance: React.FC<{ node: FleetNode }> = ({ node }) => {
  const hass = useOpenHVACStore((s) => s.hass);
  const sections = React.useMemo(() => buildDiagnostics(node, hass), [node, hass]);
  const t = node.advanced_telemetry ?? {};
  const rssi = t.wifi_rssi ?? t.initial_rssi ?? null;

  return (
    <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-3">
      {PICKS.map(([sec, key, label, kind]) => (
        <div key={`${sec}.${key}`} className="min-w-0">
          <dt className="text-xs text-ha-muted">{label}</dt>
          <dd className="text-sm min-w-0">
            <Value field={sections.find((s) => s.key === sec)?.fields.find((f) => f.key === key)} kind={kind} rssi={rssi} />
          </dd>
        </div>
      ))}
    </dl>
  );
};
