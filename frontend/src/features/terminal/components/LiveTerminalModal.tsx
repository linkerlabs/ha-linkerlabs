import React, { useEffect, useRef, useState, useCallback } from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import type { TerminalLine } from "../types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Terminal,
  Copy,
  Check,
  Trash2,
  ArrowDown,
  Send,
  Loader2,
  Circle,
} from "lucide-react";

function formatTerminalTimestamp(date: Date = new Date()): string {
  const pad = (n: number, z = 2) => String(n).padStart(z, "0");
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}.${pad(date.getMilliseconds(), 3)}`;
}

export const LiveTerminalModal: React.FC = () => {
  const { activeModal, setActiveModal, subscribeTerminal, sendTerminalData } =
    useOpenHVACStore();

  const node = activeModal.type === "terminal" ? activeModal.node : null;
  const isOpen = activeModal.type === "terminal" && node !== null;

  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [connectionState, setConnectionState] = useState<
    "connecting" | "connected" | "reconnecting" | "disconnected" | "error"
  >("connecting");
  const [statusDetail, setStatusDetail] = useState<string>("");
  const [autoScroll, setAutoScroll] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const [commandInput, setCommandInput] = useState<string>("");
  const [isSending, setIsSending] = useState<boolean>(false);

  const terminalScrollRef = useRef<HTMLDivElement>(null);

  // Strictly on-demand connection: connects on mount, disconnects on unmount
  useEffect(() => {
    if (!isOpen || !node) return;

    setLines([]);
    setConnectionState("connecting");
    setStatusDetail("");

    let unsub: (() => void) | undefined;
    let isMounted = true;

    subscribeTerminal(
      node.entry_id,
      (line: TerminalLine) => {
        if (!isMounted) return;
        setLines((prev) => [...prev.slice(-499), line]);
      },
      (history: TerminalLine[]) => {
        if (!isMounted) return;
        setLines(history);
      },
      (state: string, detail?: string) => {
        if (!isMounted) return;
        setConnectionState(
          state as "connecting" | "connected" | "reconnecting" | "disconnected" | "error"
        );
        if (detail) setStatusDetail(detail);
      }
    ).then((cleanup) => {
      if (!isMounted) {
        cleanup();
      } else {
        unsub = cleanup;
      }
    });

    return () => {
      isMounted = false;
      if (unsub) {
        unsub();
      }
    };
  }, [isOpen, node, subscribeTerminal]);

  // Handle sticky auto-scrolling
  useEffect(() => {
    if (autoScroll && terminalScrollRef.current) {
      terminalScrollRef.current.scrollTop =
        terminalScrollRef.current.scrollHeight;
    }
  }, [lines, autoScroll]);

  const handleScroll = () => {
    if (!terminalScrollRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } =
      terminalScrollRef.current;
    const isAtBottom = scrollHeight - scrollTop - clientHeight < 40;
    if (isAtBottom !== autoScroll) {
      setAutoScroll(isAtBottom);
    }
  };

  const handleClose = () => {
    setActiveModal(null);
  };

  const handleCopyLogs = () => {
    if (lines.length === 0) return;
    const rawText = lines
      .map((l) => `[${l.timestamp}] ${l.text}`)
      .join("\n");
    navigator.clipboard.writeText(rawText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setLines([]);
  };

  const handleSendCommand = useCallback(
    async (cmdToSend?: string) => {
      const cmd = (cmdToSend ?? commandInput).trim();
      if (!cmd || !node || isSending) return;

      setIsSending(true);
      try {
        // Optimistically show user input in console
        const nowStr = formatTerminalTimestamp();
        setLines((prev) => [
          ...prev.slice(-499),
          { timestamp: nowStr, text: `> ${cmd}`, level: "tx" },
        ]);

        await sendTerminalData(node.entry_id, cmd);
        if (!cmdToSend) setCommandInput("");
      } finally {
        setIsSending(false);
      }
    },
    [commandInput, node, isSending, sendTerminalData]
  );

  if (!isOpen || !node) return null;

  return (
    <Dialog open={true} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[92vh] flex flex-col p-4 sm:p-6 bg-slate-950 border border-slate-800 text-slate-100 rounded-xl shadow-2xl">
        {/* Terminal Header */}
        <DialogHeader className="border-b border-slate-800 pb-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
                <Terminal className="h-5 w-5" />
              </div>
              <div>
                <DialogTitle className="text-base text-white font-semibold flex items-center gap-2">
                  <span>Diagnostic Stream</span>
                  <span className="font-mono text-xs font-normal text-slate-400">
                    ({node.name || "OpenHVAC"} • {node.host}:8888)
                  </span>
                </DialogTitle>
                <DialogDescription className="text-xs text-slate-400 mt-0.5">
                  On-demand raw diagnostic TCP stream and RS-485/UART bus monitor
                </DialogDescription>
              </div>
            </div>

            {/* Connection Indicator & Quick Action Toolbar */}
            <div className="flex items-center gap-2 pr-6">
              {/* Status Indicator */}
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border border-slate-800 bg-slate-900">
                {connectionState === "connected" && (
                  <>
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-emerald-400">Online (8888)</span>
                  </>
                )}
                {(connectionState === "connecting" || connectionState === "reconnecting") && (
                  <>
                    <Loader2 className="h-3 w-3 animate-spin text-amber-400" />
                    <span className="text-amber-400 capitalize">{connectionState}...</span>
                  </>
                )}
                {connectionState === "disconnected" && (
                  <>
                    <Circle className="h-2 w-2 text-slate-500" />
                    <span className="text-slate-400">Disconnected</span>
                  </>
                )}
                {connectionState === "error" && (
                  <>
                    <Circle className="h-2 w-2 text-rose-500" />
                    <span className="text-rose-400" title={statusDetail}>
                      Error
                    </span>
                  </>
                )}
              </div>

              {/* Copy Button */}
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyLogs}
                disabled={lines.length === 0}
                className="h-8 px-2.5 text-xs border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 flex items-center gap-1.5"
                title="Copy console logs to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </Button>

              {/* Clear Button */}
              <Button
                variant="outline"
                size="sm"
                onClick={handleClear}
                disabled={lines.length === 0}
                className="h-8 px-2.5 text-xs border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 flex items-center gap-1.5"
                title="Clear terminal buffer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear</span>
              </Button>

              {/* Auto Scroll Lock Toggle */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setAutoScroll((prev) => !prev)}
                className={`h-8 px-2.5 text-xs border-slate-800 flex items-center gap-1.5 ${
                  autoScroll
                    ? "bg-slate-800 text-sky-400 border-sky-500/30"
                    : "bg-slate-900 text-slate-400 hover:bg-slate-800"
                }`}
                title="Toggle sticky auto-scroll"
              >
                <ArrowDown className="h-3.5 w-3.5" />
                <span>{autoScroll ? "Follow ON" : "Follow OFF"}</span>
              </Button>
            </div>
          </div>
        </DialogHeader>

        {/* Terminal Log Console Body */}
        <div
          ref={terminalScrollRef}
          onScroll={handleScroll}
          className="my-3 flex-1 overflow-y-auto max-h-[58vh] min-h-[360px] bg-[#070a10] border border-slate-800/80 rounded-lg p-3 font-mono text-xs leading-relaxed select-text shadow-inner"
        >
          {lines.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-500 py-16">
              {connectionState === "connecting" ? (
                <>
                  <Loader2 className="h-6 w-6 animate-spin text-amber-400 mb-2" />
                  <p>Connecting to {node.host}:8888...</p>
                  <p className="text-[11px] text-slate-600 mt-1">
                    Opening raw TCP diagnostic stream socket on demand
                  </p>
                </>
              ) : (
                <>
                  <Terminal className="h-8 w-8 text-slate-600 mb-2" />
                  <p>Stream connected. Awaiting HVAC frames or telemetry...</p>
                </>
              )}
            </div>
          ) : (
            <div className="space-y-0.5">
              {lines.map((l, idx) => {
                let colorClass = "text-slate-300";
                if (l.level === "rx") colorClass = "text-emerald-400";
                else if (l.level === "tx") colorClass = "text-cyan-400";
                else if (l.level === "error")
                  colorClass = "text-rose-400 font-semibold";
                else if (l.level === "warn") colorClass = "text-amber-400";
                else if (l.level === "system") colorClass = "text-purple-400";

                return (
                  <div
                    key={idx}
                    className="flex items-start gap-2 py-0.5 hover:bg-slate-900/50 rounded px-1"
                  >
                    <span className="text-slate-600 select-none shrink-0 font-mono text-[11px]">
                      {l.timestamp}
                    </span>
                    <span className={`break-all ${colorClass}`}>
                      {l.text}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Command Bar & Quick Actions Footer */}
        <div className="pt-2 border-t border-slate-800 space-y-2">
          {/* Quick Action Chips */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500 select-none">Quick commands:</span>
            <button
              type="button"
              onClick={() => handleSendCommand("status")}
              className="px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] transition-colors"
            >
              status
            </button>
            <button
              type="button"
              onClick={() => handleSendCommand("reboot")}
              className="px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] transition-colors"
            >
              reboot
            </button>
            <button
              type="button"
              onClick={() => handleSendCommand("info")}
              className="px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] transition-colors"
            >
              info
            </button>
          </div>

          {/* Interactive Command Input Field */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendCommand();
            }}
            className="flex items-center gap-2"
          >
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-mono text-sm select-none">
                &gt;
              </span>
              <input
                type="text"
                value={commandInput}
                onChange={(e) => setCommandInput((e.target as HTMLInputElement).value)}
                placeholder="Type command or packet bytes (e.g. status) and press Enter..."
                disabled={connectionState !== "connected" || isSending}
                className="w-full pl-7 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 disabled:opacity-50"
              />
            </div>
            <Button
              type="submit"
              size="sm"
              disabled={
                connectionState !== "connected" ||
                !commandInput.trim() ||
                isSending
              }
              className="h-9 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg flex items-center gap-1.5"
            >
              {isSending ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Send className="h-3.5 w-3.5" />
              )}
              <span>Send</span>
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};
