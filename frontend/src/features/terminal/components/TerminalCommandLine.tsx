import React from "react";
import { Button } from "@/components/ui/button";
import { Send, Loader2 } from "lucide-react";

interface TerminalCommandLineProps {
  commandInput: string;
  onCommandInputChange: (val: string) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onSendCommand: (cmd?: string) => void;
  isConnected: boolean;
  isSending: boolean;
}

export const TerminalCommandLine: React.FC<TerminalCommandLineProps> = ({
  commandInput,
  onCommandInputChange,
  onKeyDown,
  onSendCommand,
  isConnected,
  isSending,
}) => {
  return (
    <div className="w-full space-y-2">
      {/* Quick Action Chips */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs">
        <span className="text-ha-muted select-none text-[11px] sm:text-xs">
          Quick commands:
        </span>
        <button
          type="button"
          onClick={() => onSendCommand("status")}
          className="px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/60 text-ha-text border border-ha-border font-terminal text-[11px] transition-colors"
        >
          status
        </button>
        <button
          type="button"
          onClick={() => onSendCommand("info")}
          className="px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/60 text-ha-text border border-ha-border font-terminal text-[11px] transition-colors"
        >
          info
        </button>
        <button
          type="button"
          onClick={() => onSendCommand("reboot")}
          className="px-2 py-0.5 rounded bg-ha-card-subtle hover:bg-ha-border/60 text-ha-text border border-ha-border font-terminal text-[11px] transition-colors"
        >
          reboot
        </button>
        <span className="text-ha-muted/60 text-[10px] hidden md:inline ml-auto">
          Tip: Use ↑ / ↓ arrow keys in input for command history
        </span>
      </div>

      {/* Interactive Command Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSendCommand();
        }}
        className="flex items-center gap-2"
      >
        <div className="relative flex-1 min-w-0">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-400 font-terminal text-sm select-none">
            &gt;
          </span>
          <input
            type="text"
            value={commandInput}
            onChange={(e) =>
              onCommandInputChange((e.target as HTMLInputElement).value)
            }
            onKeyDown={onKeyDown}
            placeholder="Type command (e.g. status) and press Enter..."
            disabled={!isConnected || isSending}
            className="w-full pl-7 pr-3 py-2 bg-ha-bg border border-ha-border rounded-lg text-xs font-terminal text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-ha-primary focus:ring-1 focus:ring-ha-primary/30 disabled:opacity-50"
          />
        </div>
        <Button
          type="submit"
          size="sm"
          disabled={!isConnected || !commandInput.trim() || isSending}
          className="h-9 px-3 sm:px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg shrink-0 flex items-center gap-1.5"
        >
          {isSending ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Send className="h-3.5 w-3.5" />
          )}
          <span className="hidden sm:inline">Send</span>
        </Button>
      </form>
    </div>
  );
};
