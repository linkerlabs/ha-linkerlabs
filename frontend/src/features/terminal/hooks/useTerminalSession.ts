import { useState, useEffect, useCallback, useRef } from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import type { FleetNode } from "@/features/fleet";
import type { TerminalLine, TerminalState } from "../types";
import { stripAnsi } from "../utils/ansi";
import { diagErrorText } from "../errors";

function formatTerminalTimestamp(date: Date = new Date()): string {
  const pad = (n: number, z = 2) => String(n).padStart(z, "0");
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}.${pad(date.getMilliseconds(), 3)}`;
}

export function useTerminalSession(node: FleetNode | null, isOpen: boolean) {
  const subscribeTerminal = useOpenHVACStore((s) => s.subscribeTerminal);
  const sendTerminalData = useOpenHVACStore((s) => s.sendTerminalData);

  const [lines, setLines] = useState<TerminalLine[]>([]);
  const nextLineId = useRef(0);
  const withId = (l: TerminalLine): TerminalLine => ({ ...l, id: nextLineId.current++ });
  const [connectionState, setConnectionState] = useState<TerminalState>("connecting");
  const [statusDetail, setStatusDetail] = useState<string>("");
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Command input & shell history
  const [commandInput, setCommandInput] = useState<string>("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [isSending, setIsSending] = useState<boolean>(false);

  // Key the stream on the stable entry id, never on the `node` object: in the detail tab `node`
  // is the live fleet node and gets a new identity on every telemetry tick, which would tear the
  // stream down, clear the lines and replay the history (the screen jumping back to the top).
  const entryId = node?.entry_id;

  // On-demand connection lifecycle: connects on open, disconnects on close
  useEffect(() => {
    if (!isOpen || !entryId) return;

    setLines([]);
    setConnectionState("connecting");
    setStatusDetail("");
    setIsPaused(false);

    let unsub: (() => void) | undefined;
    let isMounted = true;

    subscribeTerminal(
      entryId,
      (line: TerminalLine) => {
        if (!isMounted) return;
        setLines((prev) => [...prev.slice(-499), withId(line)]);
      },
      (history: TerminalLine[]) => {
        if (!isMounted) return;
        setLines(history.map(withId));
      },
      (state: TerminalState, detail?: string, code?: string) => {
        if (!isMounted) return;
        setConnectionState(state);
        setStatusDetail(state === "error" ? diagErrorText(code, detail) : "");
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
  }, [isOpen, entryId, subscribeTerminal]);

  const handleClear = useCallback(() => {
    setLines([]);
  }, []);

  // Clean copy stripping ANSI escape sequences
  const handleCopyLogs = useCallback(
    (linesToCopy: TerminalLine[], includeTimestamp = false) => {
      if (linesToCopy.length === 0) return;
      const rawText = linesToCopy
        .map((l) => {
          const clean = stripAnsi(l.text);
          return includeTimestamp ? `[${l.timestamp}] ${clean}` : clean;
        })
        .join("\n");
      navigator.clipboard.writeText(rawText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    },
    []
  );

  // Clean export as downloadable log file
  const handleExportLogs = useCallback(() => {
    if (lines.length === 0) return;
    const cleanLines = lines.map(
      (l) => `[${l.timestamp}] ${stripAnsi(l.text)}`
    );
    const content = cleanLines.join("\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const dateStr = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
    const nodeTag = node?.clean_mac || node?.name || "openhvac";
    a.download = `diag_${nodeTag}_${dateStr}.log`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [lines, node]);

  // Shell command dispatch
  const handleSendCommand = useCallback(
    async (cmdToSend?: string) => {
      const cmd = (cmdToSend ?? commandInput).trim();
      if (!cmd || !node || isSending) return;

      setIsSending(true);
      try {
        const nowStr = formatTerminalTimestamp();
        setLines((prev) => [
          ...prev.slice(-499),
          withId({ timestamp: nowStr, text: `> ${cmd}`, level: "tx" }),
        ]);

        setCommandHistory((prev) => [...prev.slice(-49), cmd]);
        setHistoryIndex(-1);

        await sendTerminalData(node.entry_id, cmd);
        if (!cmdToSend) setCommandInput("");
      } finally {
        setIsSending(false);
      }
    },
    [commandInput, node, isSending, sendTerminalData]
  );

  // History cycling (ArrowUp / ArrowDown)
  const handleInputKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (commandHistory.length === 0) return;
        const nextIdx =
          historyIndex === -1
            ? commandHistory.length - 1
            : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIdx);
        setCommandInput(commandHistory[nextIdx]);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (historyIndex === -1) return;
        const nextIdx = historyIndex + 1;
        if (nextIdx >= commandHistory.length) {
          setHistoryIndex(-1);
          setCommandInput("");
        } else {
          setHistoryIndex(nextIdx);
          setCommandInput(commandHistory[nextIdx]);
        }
      }
    },
    [commandHistory, historyIndex]
  );

  return {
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
  };
}
