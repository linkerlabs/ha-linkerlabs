import React, { useState } from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { OpenModal } from "@/components/layout";
import { cn } from "@/core/utils";
import { Terminal } from "lucide-react";

import { useTerminalSession } from "../hooks/useTerminalSession";
import { useTerminalFilter } from "../hooks/useTerminalFilter";
import { useTerminalScroll } from "../hooks/useTerminalScroll";
import { TerminalHeaderActions } from "./TerminalHeaderActions";
import { TerminalToolbar } from "./TerminalToolbar";
import { TerminalScreen } from "./TerminalScreen";
import { TerminalStatusBar } from "./TerminalStatusBar";
import { TerminalCommandLine } from "./TerminalCommandLine";

export const LiveTerminalModal: React.FC = () => {
  const { activeModal, setActiveModal } = useOpenHVACStore();

  const node = activeModal.type === "terminal" ? activeModal.node : null;
  const isOpen = activeModal.type === "terminal" && node !== null;

  // Terminal connection and streaming session hook
  const {
    lines,
    connectionState,
    statusDetail,
    isPaused,
    setIsPaused,
    copied,
    commandInput,
    setCommandInput,
    isSending,
    handleClear,
    handleCopyLogs,
    handleExportLogs,
    handleSendCommand,
    handleInputKeyDown,
  } = useTerminalSession(node, isOpen);

  // Search and filter pipeline hook
  const {
    searchQuery,
    setSearchQuery,
    activeFilter,
    setActiveFilter,
    filteredLines,
    resetFilters,
  } = useTerminalFilter(lines);

  // View preferences
  const [isMaximized, setIsMaximized] = useState<boolean>(false);
  const [wrapLines, setWrapLines] = useState<boolean>(false);
  const [showHaTimestamp, setShowHaTimestamp] = useState<boolean>(false);

  // Human input-driven auto-scroll hook (wheel/touch gestures, zero programmatic feedback loops)
  const {
    scrollContainerRef,
    autoScroll,
    handleWheel,
    handleTouchStart,
    handleTouchMove,
    toggleAutoScroll,
  } = useTerminalScroll({
    dependency: filteredLines.length,
    isPaused,
    initialAutoScroll: true,
  });

  if (!isOpen || !node) return null;

  const handleClose = () => setActiveModal(null);

  return (
    <OpenModal
      open={true}
      onOpenChange={handleClose}
      size={isMaximized ? "full" : "xl"}
      bodyClassName="overflow-hidden flex flex-col flex-1 min-h-0"
      className={cn(
        "flex flex-col transition-all duration-150 ease-out",
        isMaximized
          ? "max-w-[96vw] sm:max-w-[96vw] w-[96vw] h-[92vh] sm:h-[94vh] max-h-[96vh] p-3 sm:p-5"
          : "max-h-[88vh]"
      )}
      icon={<Terminal className="h-5 w-5" />}
      iconClassName="bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
      title={
        <div className="flex items-center gap-2">
          <span>Diagnostic Console</span>
          <span className="font-mono text-xs font-normal text-ha-muted hidden sm:inline">
            ({node.name || "OpenHVAC"} • {node.host}:{node.diag_port || 8888})
          </span>
        </div>
      }
      subtitle="Raw TCP diagnostic stream, RS-485/UART bus sniffer & silicon health monitor"
      headerActions={
        <TerminalHeaderActions
          connectionState={connectionState}
          statusDetail={statusDetail}
          isPaused={isPaused}
          onTogglePause={() => setIsPaused((prev) => !prev)}
          autoScroll={autoScroll}
          onToggleAutoScroll={toggleAutoScroll}
          wrapLines={wrapLines}
          onToggleWrap={() => setWrapLines((prev) => !prev)}
          showHaTimestamp={showHaTimestamp}
          onToggleHaTimestamp={() => setShowHaTimestamp((prev) => !prev)}
          copied={copied}
          onCopyLogs={() => handleCopyLogs(filteredLines, showHaTimestamp)}
          hasLines={filteredLines.length > 0}
          onExportLogs={handleExportLogs}
          onClear={handleClear}
          isMaximized={isMaximized}
          onToggleMaximize={() => setIsMaximized((prev) => !prev)}
        />
      }
      footer={
        <TerminalCommandLine
          commandInput={commandInput}
          onCommandInputChange={setCommandInput}
          onKeyDown={handleInputKeyDown}
          onSendCommand={handleSendCommand}
          isConnected={connectionState === "connected"}
          isSending={isSending}
        />
      }
    >
      <div className="flex flex-col flex-1 min-h-0 space-y-2">
        <TerminalToolbar
          totalCount={lines.length}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <TerminalScreen
          scrollRef={scrollContainerRef}
          onWheel={handleWheel}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          lines={filteredLines}
          connectionState={connectionState}
          host={node.host}
          port={node.diag_port}
          isMaximized={isMaximized}
          wrapLines={wrapLines}
          showHaTimestamp={showHaTimestamp}
          hasFilterActive={searchQuery !== "" || activeFilter !== "all"}
          onResetFilters={resetFilters}
        />

        <TerminalStatusBar
          filteredCount={filteredLines.length}
          totalCount={lines.length}
          isPaused={isPaused}
          autoScroll={autoScroll}
          onToggleAutoScroll={toggleAutoScroll}
          port={node.diag_port}
        />
      </div>
    </OpenModal>
  );
};
