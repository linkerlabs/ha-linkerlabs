export type TerminalState =
  | "disconnected"
  | "connecting"
  | "connected"
  | "reconnecting"
  | "error";

export type TerminalLogLevel =
  | "rx"
  | "tx"
  | "error"
  | "warn"
  | "system"
  | "info";

export interface TerminalLine {
  /** Client-assigned, monotonically increasing: a stable React key as the 500-line window slides. */
  id?: number;
  timestamp: string;
  text: string;
  level: TerminalLogLevel;
}

export type TerminalWebSocketEvent =
  | {
      type: "line";
      line: TerminalLine;
    }
  | {
      type: "history";
      history: TerminalLine[];
    }
  | {
      type: "state";
      state: TerminalState;
      detail?: string;
      code?: string;
    };
