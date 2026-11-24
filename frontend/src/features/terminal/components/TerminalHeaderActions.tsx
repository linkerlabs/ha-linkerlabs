import React from "react";
import type { TerminalState } from "../types";
import { Button } from "@/components/ui/button";
import { cn } from "@/core/utils";
import {
  Loader2,
  Circle,
  Copy,
  Check,
  Trash2,
  Maximize2,
  Minimize2,
  Download,
  Pause,
  Play,
  WrapText,
  Clock,
  ArrowDown,
} from "lucide-react";

interface TerminalHeaderActionsProps {
  connectionState: TerminalState;
  statusDetail?: string;
  isPaused: boolean;
  onTogglePause: () => void;
  autoScroll: boolean;
  onToggleAutoScroll: () => void;
  wrapLines: boolean;
  onToggleWrap: () => void;
  showHaTimestamp: boolean;
  onToggleHaTimestamp: () => void;
  copied: boolean;
  onCopyLogs: () => void;
  hasLines: boolean;
  onExportLogs: () => void;
  onClear: () => void;
  isMaximized: boolean;
  onToggleMaximize: () => void;
}

export const TerminalHeaderActions: React.FC<TerminalHeaderActionsProps> = ({
  connectionState,
  statusDetail,
  isPaused,
  onTogglePause,
  autoScroll,
  onToggleAutoScroll,
  wrapLines,
  onToggleWrap,
  showHaTimestamp,
  onToggleHaTimestamp,
  copied,
  onCopyLogs,
  hasLines,
  onExportLogs,
  onClear,
  isMaximized,
  onToggleMaximize,
}) => {
  return (
    <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
      {/* Status Badge */}
      <div className="flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-mono border border-ha-border bg-ha-card-subtle">
        {connectionState === "connected" && (
          <>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-emerald-400 text-[11px] sm:text-xs">Online</span>
          </>
        )}
        {(connectionState === "connecting" || connectionState === "reconnecting") && (
          <>
            <Loader2 className="h-3 w-3 animate-spin text-amber-400" />
            <span className="text-amber-400 capitalize text-[11px] sm:text-xs">
              {connectionState}...
            </span>
          </>
        )}
        {connectionState === "disconnected" && (
          <>
            <Circle className="h-2 w-2 text-ha-muted" />
            <span className="text-ha-muted text-[11px] sm:text-xs">Disconnected</span>
          </>
        )}
        {connectionState === "error" && (
          <>
            <Circle className="h-2 w-2 text-rose-500" />
            <span className="text-rose-400 text-[11px] sm:text-xs" title={statusDetail}>
              Error
            </span>
          </>
        )}
      </div>

      {/* Prominent Follow Toggle Button in Top Header */}
      <Button
        variant="outline"
        size="sm"
        onClick={onToggleAutoScroll}
        className={cn(
          "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border flex items-center gap-1 transition-colors",
          autoScroll
            ? "bg-sky-500/15 text-sky-400 border-sky-500/40 shadow-xs"
            : "bg-ha-card text-ha-muted border-ha-border hover:bg-ha-card-subtle hover:text-ha-text"
        )}
        title={
          autoScroll
            ? "Following newest lines (click to lock position)"
            : "Follow OFF (click to auto-scroll to newest lines)"
        }
      >
        <ArrowDown className={cn("h-3.5 w-3.5", autoScroll && "animate-pulse")} />
        <span className="hidden sm:inline font-medium">
          {autoScroll ? "Follow ON" : "Follow OFF"}
        </span>
      </Button>

      {/* Freeze / Pause Stream Toggle */}
      <Button
        variant="outline"
        size="sm"
        onClick={onTogglePause}
        className={cn(
          "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
          isPaused
            ? "bg-amber-500/15 text-amber-400 border-amber-500/30"
            : "bg-ha-card text-ha-text hover:bg-ha-card-subtle"
        )}
        title={isPaused ? "Resume stream" : "Freeze stream for inspection"}
      >
        {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
        <span className="hidden md:inline">{isPaused ? "Resume" : "Pause"}</span>
      </Button>

      {/* Word Wrap Toggle */}
      <Button
        variant="outline"
        size="sm"
        onClick={onToggleWrap}
        className={cn(
          "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
          wrapLines
            ? "bg-ha-card-subtle text-sky-400 border-sky-500/30"
            : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"
        )}
        title="Toggle word wrap (keep disabled for aligned tables and hex frames)"
      >
        <WrapText className="h-3.5 w-3.5" />
        <span className="hidden md:inline">{wrapLines ? "Wrap ON" : "No Wrap"}</span>
      </Button>

      {/* Timestamps Toggle */}
      <Button
        variant="outline"
        size="sm"
        onClick={onToggleHaTimestamp}
        className={cn(
          "h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border flex items-center gap-1",
          showHaTimestamp
            ? "bg-ha-card-subtle text-sky-400 border-sky-500/30"
            : "bg-ha-card text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text"
        )}
        title="Toggle Home Assistant arrival timestamps"
      >
        <Clock className="h-3.5 w-3.5" />
        <span className="hidden lg:inline">
          {showHaTimestamp ? "HA Time ON" : "HA Time OFF"}
        </span>
      </Button>

      {/* Copy Clean Logs */}
      <Button
        variant="outline"
        size="sm"
        onClick={onCopyLogs}
        disabled={!hasLines}
        className="h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1"
        title="Copy clean logs (ANSI escape codes stripped)"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-400" />
            <span className="text-emerald-400 hidden sm:inline">Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Copy</span>
          </>
        )}
      </Button>

      {/* Download Logs */}
      <Button
        variant="outline"
        size="sm"
        onClick={onExportLogs}
        disabled={!hasLines}
        className="h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1"
        title="Download full log session file"
      >
        <Download className="h-3.5 w-3.5" />
        <span className="hidden md:inline">Export</span>
      </Button>

      {/* Clear Buffer */}
      <Button
        variant="outline"
        size="sm"
        onClick={onClear}
        disabled={!hasLines}
        className="h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1"
        title="Clear terminal buffer"
      >
        <Trash2 className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Clear</span>
      </Button>

      {/* Maximize / Restore Toggle */}
      <Button
        variant="outline"
        size="sm"
        onClick={onToggleMaximize}
        className="h-7 sm:h-8 px-2 sm:px-2.5 text-xs border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle flex items-center gap-1"
        title={isMaximized ? "Restore default window" : "Expand to fullscreen"}
      >
        {isMaximized ? (
          <Minimize2 className="h-3.5 w-3.5" />
        ) : (
          <Maximize2 className="h-3.5 w-3.5" />
        )}
      </Button>
    </div>
  );
};
