import React from "react";
import { ArrowDown } from "lucide-react";
import { cn } from "@/core/utils";

interface TerminalStatusBarProps {
  filteredCount: number;
  totalCount: number;
  isPaused: boolean;
  autoScroll: boolean;
  onToggleAutoScroll: () => void;
  port?: number;
}

export const TerminalStatusBar: React.FC<TerminalStatusBarProps> = ({
  filteredCount,
  totalCount,
  isPaused,
  autoScroll,
  onToggleAutoScroll,
  port = 8888,
}) => {
  return (
    <div className="flex items-center justify-between px-1 text-[11px] font-terminal text-ha-muted/80">
      <div className="flex items-center gap-3">
        <span>
          Lines:{" "}
          <strong className="text-ha-text font-medium">{filteredCount}</strong>
          {filteredCount !== totalCount && (
            <span className="text-ha-muted/60"> (of {totalCount})</span>
          )}
        </span>
        {isPaused && (
          <span className="text-amber-400 font-medium animate-pulse">
            [PAUSED]
          </span>
        )}
      </div>
      <div className="flex items-center gap-3">
        <span>TCP {port}</span>
        <button
          type="button"
          onClick={onToggleAutoScroll}
          className={cn(
            "hover:underline flex items-center gap-1",
            autoScroll ? "text-sky-400" : "text-ha-muted"
          )}
        >
          <ArrowDown className="h-3 w-3" />
          <span>{autoScroll ? "Follow ON" : "Follow OFF"}</span>
        </button>
      </div>
    </div>
  );
};
