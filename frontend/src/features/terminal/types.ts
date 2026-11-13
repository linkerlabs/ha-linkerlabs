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
    };
