import React, { useState } from "react";
import type { FleetNode } from "@/features/fleet";
import { cn } from "@/core/utils";
import { useTerminalSession } from "../hooks/useTerminalSession";
import { useTerminalFilter } from "../hooks/useTerminalFilter";
import { useTerminalScroll } from "../hooks/useTerminalScroll";
import { TerminalHeaderActions } from "./TerminalHeaderActions";
import { TerminalToolbar } from "./TerminalToolbar";
import { TerminalScreen } from "./TerminalScreen";
import { TerminalStatusBar } from "./TerminalStatusBar";
import { TerminalCommandLine } from "./TerminalCommandLine";

interface TerminalPaneProps {
  node: FleetNode;
  /** Fill a fixed-height parent (detail tab). The screen scrolls, the pane never grows. */
  fill?: boolean;
  className?: string;
}

/**
 * The whole diagnostic console (stream, filters, command line) as one unit.
 * The TCP stream lives exactly as long as this component is mounted, so the detail tab that renders
 * it only while visible connects on demand and disconnects on leave.
 */
export const TerminalPane: React.FC<TerminalPaneProps> = ({
  node,
  fill = false,
  className,
}) => {
  const session = useTerminalSession(node, true);
  const { searchQuery, setSearchQuery, activeFilter, setActiveFilter, filteredLines, resetFilters } =
    useTerminalFilter(session.lines);

  const [wrapLines, setWrapLines] = useState(false);
  const [showHaTimestamp, setShowHaTimestamp] = useState(false);

  const scroll = useTerminalScroll({
    dependency: filteredLines.length,
    isPaused: session.isPaused,
    initialAutoScroll: true,
  });

  return (
    <div className={cn("flex flex-col gap-2 min-h-0 min-w-0", fill && "h-full", className)}>
      <TerminalHeaderActions
        connectionState={session.connectionState}
        statusDetail={session.statusDetail}
        isPaused={session.isPaused}
        onTogglePause={() => session.setIsPaused((p) => !p)}
        autoScroll={scroll.autoScroll}
        onToggleAutoScroll={scroll.toggleAutoScroll}
        wrapLines={wrapLines}
        onToggleWrap={() => setWrapLines((p) => !p)}
        showHaTimestamp={showHaTimestamp}
        onToggleHaTimestamp={() => setShowHaTimestamp((p) => !p)}
        copied={session.copied}
        onCopyLogs={() => session.handleCopyLogs(filteredLines, showHaTimestamp)}
        hasLines={filteredLines.length > 0}
        onExportLogs={session.handleExportLogs}
        onClear={session.handleClear}
      />
      <TerminalToolbar
        totalCount={session.lines.length}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      {session.connectionState === "error" && session.statusDetail && (
        <p role="alert" className="rounded-md border border-fault/40 px-2.5 py-1.5 text-xs text-fault">
          {session.statusDetail}
        </p>
      )}
      <div className={cn("flex flex-col", fill ? "flex-1 min-h-0" : "flex-1")}>
        <TerminalScreen
          scrollRef={scroll.scrollContainerRef}
          onWheel={scroll.handleWheel}
          onTouchStart={scroll.handleTouchStart}
          onTouchMove={scroll.handleTouchMove}
          lines={filteredLines}
          connectionState={session.connectionState}
          host={node.host}
          port={node.diag_port}
          fill={fill}
          wrapLines={wrapLines}
          showHaTimestamp={showHaTimestamp}
          hasFilterActive={searchQuery !== "" || activeFilter !== "all"}
          onResetFilters={resetFilters}
        />
      </div>
      <TerminalStatusBar
        filteredCount={filteredLines.length}
        totalCount={session.lines.length}
        isPaused={session.isPaused}
        autoScroll={scroll.autoScroll}
        onToggleAutoScroll={scroll.toggleAutoScroll}
        port={node.diag_port}
      />
      <TerminalCommandLine
        commandInput={session.commandInput}
        onCommandInputChange={session.setCommandInput}
        onKeyDown={session.handleInputKeyDown}
        onSendCommand={session.handleSendCommand}
        isConnected={session.connectionState === "connected"}
        isSending={session.isSending}
      />
    </div>
  );
};
