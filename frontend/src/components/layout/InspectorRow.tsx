import * as React from "react";

export interface InspectorRowProps {
  label: string;
  children: React.ReactNode;
  /** Optional trailing control (copy button, link). */
  action?: React.ReactNode;
}

/** Label / value line used by read-only inspectors (device identity, build info). */
export const InspectorRow: React.FC<InspectorRowProps> = ({ label, children, action }) => (
  <div className="flex items-center justify-between gap-3 py-1.5 text-sm min-h-[36px]">
    <span className="text-ha-muted w-28 shrink-0">{label}</span>
    <span className="flex-1 min-w-0 break-words select-text">{children}</span>
    {action && <span className="shrink-0">{action}</span>}
  </div>
);
