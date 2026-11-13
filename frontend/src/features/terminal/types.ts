export interface TerminalLine {
  timestamp: string;
  text: string;
  level: "rx" | "tx" | "error" | "warn" | "system" | "info";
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
      state: "connecting" | "connected" | "reconnecting" | "disconnected" | "error";
      detail?: string;
    };
