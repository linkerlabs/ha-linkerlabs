import React, { RefObject } from "react";
import type { TerminalLine, TerminalState } from "../types";
import { TerminalLineRow } from "./TerminalLineRow";
import { cn } from "@/core/utils";
import { Terminal, Loader2, Search } from "@/components/ui/icons";

interface TerminalScreenProps {
  scrollRef: RefObject<HTMLDivElement | null>;
  onWheel: (e: WheelEvent) => void;
  onTouchStart: (e: TouchEvent) => void;
  onTouchMove: (e: TouchEvent) => void;
  lines: TerminalLine[];
  connectionState: TerminalState;
  host?: string;
  port?: number;
  /** Fill a fixed-height parent instead of sizing to the viewport. */
  fill?: boolean;
  wrapLines: boolean;
  showHaTimestamp: boolean;
  hasFilterActive: boolean;
  onResetFilters: () => void;
}

export const TerminalScreen: React.FC<TerminalScreenProps> = ({
  scrollRef,
  onWheel,
  onTouchStart,
  onTouchMove,
  lines,
  connectionState,
  host,
  port = 8888,
  fill = false,
  wrapLines,
  showHaTimestamp,
  hasFilterActive,
  onResetFilters,
}) => {
  return (
    <div
      ref={scrollRef}
      onWheel={onWheel}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      className={cn(
        "flex-1 min-w-0 max-w-full overflow-auto overscroll-contain rounded-lg p-2.5 sm:p-3 font-terminal text-xs select-text shadow-2xl border border-ha-border/80",
        "bg-[#070a11] text-slate-100",
        fill ? "min-h-0 h-full" : "min-h-[260px] sm:min-h-[360px] max-h-[50vh] sm:max-h-[56vh]"
      )}
    >
      {lines.length === 0 ? (
        <div className="h-full flex flex-col items-center justify-center text-ha-muted py-12 sm:py-16">
          {connectionState === "connecting" ? (
            <>
              <Loader2 className="h-6 w-6 animate-spin text-warn mb-2" />
              <p className="font-terminal text-xs">
                Connecting to {host}:{port}...
              </p>
              <p className="text-xs text-ha-muted/70 mt-1">
                Opening raw TCP diagnostic stream socket on demand
              </p>
            </>
          ) : hasFilterActive ? (
            <>
              <Search className="h-7 w-7 text-ha-muted/60 mb-2" />
              <p className="font-terminal text-xs">No matching log lines found</p>
              <button
                type="button"
                onClick={onResetFilters}
                className="mt-2 text-xs text-info hover:underline"
              >
                Reset filters
              </button>
            </>
          ) : (
            <>
              <Terminal className="h-8 w-8 text-ha-muted/70 mb-2" />
              <p className="font-terminal text-xs">
                {connectionState === "connected"
                  ? "Stream connected. Awaiting HVAC frames or telemetry..."
                  : "No diagnostic stream."}
              </p>
            </>
          )}
        </div>
      ) : (
        // Unwrapped lines make the list as wide as the longest one, so the screen scrolls horizontally
        // (touch, trackpad or shift+wheel) instead of cutting long frames off.
        <div className={cn("space-y-0.5", !wrapLines && "w-max min-w-full")}>
          {lines.map((l, idx) => (
            <TerminalLineRow
              key={l.id ?? idx}
              line={l}
              wrapLines={wrapLines}
              showHaTimestamp={showHaTimestamp}
            />
          ))}
        </div>
      )}
    </div>
  );
};
