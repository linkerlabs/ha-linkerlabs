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
      type: "state";
      state: "connecting" | "connected" | "disconnected" | "error";
      detail?: string;
    };
