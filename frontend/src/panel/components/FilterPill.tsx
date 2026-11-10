import React from "react";
import type { FilterStatus } from "@/store/useOpenHVACStore";

interface FilterPillProps {
  id: FilterStatus;
  label: string;
  count: number;
  active: boolean;
  onClick: (id: FilterStatus) => void;
}

export const FilterPill: React.FC<FilterPillProps> = ({
  id,
  label,
  count,
  active,
  onClick,
}) => {
  return (
    <button
      onClick={() => onClick(id)}
      className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-colors flex items-center gap-2 shrink-0 select-none ${
        active
          ? "bg-sky-500 text-white shadow-sm"
          : "bg-ha-bg text-ha-muted hover:text-ha-text border border-ha-border"
      }`}
    >
      <span>{label}</span>
      <span
        className={`text-xs px-2 py-0.5 rounded-full ${
          active
            ? "bg-white/20 text-white font-semibold"
            : "bg-slate-800 text-slate-300"
        }`}
      >
        {count}
      </span>
    </button>
  );
};
