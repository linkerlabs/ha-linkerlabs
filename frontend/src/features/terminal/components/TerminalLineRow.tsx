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
    if (line.level === "rx") defaultClass = "text-ok";
    else if (line.level === "tx") defaultClass = "text-info";
    else if (line.level === "error") defaultClass = "text-fault font-semibold";
    else if (line.level === "warn") defaultClass = "text-warn";
    else if (line.level === "system") defaultClass = "text-info";

    const tokens = parseAnsiLine(line.text, defaultClass);

    return (
      <div
        className={cn(
          "flex items-start gap-2 hover:bg-ha-card-subtle rounded px-1 group",
          // Wrapped rows reflow on every resize, so off-screen ones skip layout/paint. Not for unwrapped
          // rows: paint containment would clip long lines to the row box and kill horizontal scrolling.
          wrapLines
            ? "whitespace-pre-wrap break-words [content-visibility:auto] [contain-intrinsic-size:auto_15px]"
            : "whitespace-pre"
        )}
      >
        {showHaTimestamp && (
          <span className="text-ha-muted/50 select-none shrink-0 font-terminal text-xs leading-tight pt-0.5">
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
