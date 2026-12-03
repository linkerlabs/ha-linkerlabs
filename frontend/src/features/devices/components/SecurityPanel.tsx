import * as React from "react";
import { cn } from "@/core/utils";
import { AirConditioner, ShieldAlert, ShieldCheck, Terminal, UploadCloud, type IconComponent } from "@/components/ui/icons";
import { securitySummary, type SecurityArea } from "../copy";

const AREA_ICON: Record<SecurityArea, IconComponent> = {
  control: AirConditioner,
  updates: UploadCloud,
  diagnostics: Terminal,
};

/** What the security key protects: one verdict, then the three things it covers. */
export const SecurityPanel: React.FC<{ hasKey: boolean }> = ({ hasKey }) => {
  const summary = securitySummary(hasKey);
  const Shield = hasKey ? ShieldCheck : ShieldAlert;
  const accent = hasKey ? "text-ok" : "text-warn";
  return (
    <section aria-label="Security" className="overflow-hidden rounded-xl border border-ha-border">
      <div className={cn("flex items-center gap-3 px-4 py-3", hasKey ? "bg-ok/10" : "bg-warn/10")}>
        <Shield className={cn("h-7 w-7 shrink-0", accent)} />
        <div className="min-w-0">
          <h4 className="text-sm font-medium">{summary.title}</h4>
          <p className="text-xs text-ha-muted">{summary.note}</p>
        </div>
      </div>
      <ul className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-ha-divider border-t border-ha-border">
        {summary.areas.map((area) => {
          const Icon = AREA_ICON[area.id];
          return (
            <li key={area.id} className="min-w-0 px-4 py-3">
              <p className="flex items-center gap-2 text-xs text-ha-muted">
                <Icon className="h-4 w-4 shrink-0" />
                {area.label}
              </p>
              <p className={cn("mt-1 text-sm font-medium", !hasKey && accent)}>{area.value}</p>
              <p className="text-xs text-ha-muted">{area.detail}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
