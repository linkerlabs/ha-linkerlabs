import React from "react";
import type { FilterCategory } from "../hooks/useTerminalFilter";
import { cn } from "@/core/utils";
import { Search, X } from "@/components/ui/icons";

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
            "px-2 py-0.5 rounded text-xs font-medium transition-colors",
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
            "px-2 py-0.5 rounded text-xs font-medium transition-colors",
            activeFilter === "errors"
              ? "bg-fault/20 text-fault border border-fault/40"
              : "bg-ha-card-subtle text-ha-muted hover:text-fault hover:bg-ha-border"
          )}
        >
          Errors
        </button>
        <button
          type="button"
          onClick={() => onFilterChange("bus")}
          className={cn(
            "px-2 py-0.5 rounded text-xs font-medium transition-colors",
            activeFilter === "bus"
              ? "bg-info/20 text-info border border-info/40"
              : "bg-ha-card-subtle text-ha-muted hover:text-info hover:bg-ha-border"
          )}
        >
          HVAC Bus
        </button>
        <button
          type="button"
          onClick={() => onFilterChange("system")}
          className={cn(
            "px-2 py-0.5 rounded text-xs font-medium transition-colors",
            activeFilter === "system"
              ? "bg-info/20 text-info border border-info/40"
              : "bg-ha-card-subtle text-ha-muted hover:text-info hover:bg-ha-border"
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
          className="w-full pl-7 pr-6 py-1 bg-ha-card-subtle border border-ha-border rounded text-xs font-terminal text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary"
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
