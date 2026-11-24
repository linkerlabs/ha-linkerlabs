import React from "react";
import type { FilterCategory } from "../hooks/useTerminalFilter";
import { cn } from "@/core/utils";
import { Search, X } from "lucide-react";

interface TerminalToolbarProps {
  totalCount: number;
  activeFilter: FilterCategory;
  onFilterChange: (category: FilterCategory) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const TerminalToolbar: React.FC<TerminalToolbarProps> = ({
  totalCount,
  activeFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 px-1">
      {/* Category Pills */}
      <div className="flex items-center gap-1 text-xs">
        <button
          type="button"
          onClick={() => onFilterChange("all")}
          className={cn(
            "px-2 py-0.5 rounded text-[11px] font-medium transition-colors",
            activeFilter === "all"
              ? "bg-ha-primary text-white"
              : "bg-ha-card-subtle text-ha-muted hover:text-ha-text hover:bg-ha-border"
          )}
        >
          All ({totalCount})
        </button>
        <button
          type="button"
          onClick={() => onFilterChange("errors")}
          className={cn(
            "px-2 py-0.5 rounded text-[11px] font-medium transition-colors",
            activeFilter === "errors"
              ? "bg-rose-500/20 text-rose-300 border border-rose-500/40"
              : "bg-ha-card-subtle text-ha-muted hover:text-rose-400 hover:bg-ha-border"
          )}
        >
          Errors
        </button>
        <button
          type="button"
          onClick={() => onFilterChange("bus")}
          className={cn(
            "px-2 py-0.5 rounded text-[11px] font-medium transition-colors",
            activeFilter === "bus"
              ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
              : "bg-ha-card-subtle text-ha-muted hover:text-cyan-400 hover:bg-ha-border"
          )}
        >
          HVAC Bus
        </button>
        <button
          type="button"
          onClick={() => onFilterChange("system")}
          className={cn(
            "px-2 py-0.5 rounded text-[11px] font-medium transition-colors",
            activeFilter === "system"
              ? "bg-purple-500/20 text-purple-300 border border-purple-500/40"
              : "bg-ha-card-subtle text-ha-muted hover:text-purple-400 hover:bg-ha-border"
          )}
        >
          System
        </button>
      </div>

      {/* Real-time search filter */}
      <div className="relative min-w-[140px] sm:min-w-[200px]">
        <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ha-muted pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange((e.target as HTMLInputElement).value)}
          placeholder="Search stream..."
          className="w-full pl-7 pr-6 py-1 bg-ha-card-subtle border border-ha-border rounded text-[11px] font-terminal text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 text-ha-muted hover:text-ha-text"
          >
            <X className="h-3 w-3" />
          </button>
        )}
      </div>
    </div>
  );
};
