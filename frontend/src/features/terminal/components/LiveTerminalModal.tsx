import React, { useState } from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { OpenModal } from "@/components/layout";
import { cn } from "@/core/utils";
import { Terminal } from "@/components/ui/icons";
import { TerminalPane } from "./TerminalPane";

/** Standalone console (opened from the card's terminal button). The same pane also lives in the detail tabs. */
export const LiveTerminalModal: React.FC = () => {
  const activeModal = useOpenHVACStore((s) => s.activeModal);
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);
  const [isMaximized, setIsMaximized] = useState(false);

  const node = activeModal.type === "terminal" ? activeModal.node : null;
  if (!node) return null;

  return (
    <OpenModal
      open
      onOpenChange={() => setActiveModal(null)}
      size={isMaximized ? "full" : "xl"}
      bodyClassName="overflow-hidden flex flex-col flex-1 min-h-0"
      className={cn(
        "flex flex-col transition-all duration-150 ease-out",
        isMaximized
          ? "max-w-[96vw] sm:max-w-[96vw] w-[96vw] h-[92vh] sm:h-[94vh] max-h-[96vh] p-3 sm:p-5"
          : "max-h-[88vh]"
      )}
      icon={<Terminal className="h-5 w-5" />}
      iconClassName="bg-ok/10 text-ok border-ok/20"
      title={
        <div className="flex items-center gap-2">
          <span>Diagnostic Console</span>
          <span className="font-mono text-xs font-normal text-ha-muted hidden sm:inline">
            ({node.name || "OpenHVAC"} • {node.host}:{node.diag_port || 8888})
          </span>
        </div>
      }
      subtitle="Raw TCP diagnostic stream, RS-485/UART bus sniffer & silicon health monitor"
    >
      <TerminalPane
        node={node}
        isMaximized={isMaximized}
        onToggleMaximize={() => setIsMaximized((m) => !m)}
        fill={isMaximized}
      />
    </OpenModal>
  );
};
