import React from "react";
import type { TerminalLine } from "../types";
import { parseAnsiLine } from "../utils/ansi";
import { cn } from "@/core/utils";

interface TerminalLineRowProps {
  line: TerminalLine;
  wrapLines: boolean;
  showHaTimestamp: boolean;
}

export const TerminalLineRow: React.FC<TerminalLineRowProps> = React.memo(
  ({ line, wrapLines, showHaTimestamp }) => {
    let defaultClass = "text-ha-text";
    if (line.level === "rx") defaultClass = "text-emerald-400";
    else if (line.level === "tx") defaultClass = "text-cyan-400";
    else if (line.level === "error") defaultClass = "text-rose-400 font-semibold";
    else if (line.level === "warn") defaultClass = "text-amber-400";
    else if (line.level === "system") defaultClass = "text-purple-400";

    const tokens = parseAnsiLine(line.text, defaultClass);

    return (
      <div
        className={cn(
          "flex items-start gap-2 py-0.25 hover:bg-white/[0.04] rounded px-1 group",
          wrapLines ? "whitespace-pre-wrap break-words" : "whitespace-pre"
        )}
      >
        {showHaTimestamp && (
          <span className="text-ha-muted/50 select-none shrink-0 font-terminal text-[11px] leading-tight pt-0.5">
            {line.timestamp}
          </span>
        )}
        <div className="flex-1 font-terminal text-[11.5px] sm:text-[12px] leading-tight tracking-tight">
          {tokens.map((token, tIdx) => (
            <span key={tIdx} className={token.className}>
              {token.text}
            </span>
          ))}
        </div>
      </div>
    );
  }
);

TerminalLineRow.displayName = "TerminalLineRow";
