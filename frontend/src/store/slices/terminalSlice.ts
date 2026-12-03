import type { StateCreator } from "zustand";
import type { RootStore, TerminalSlice } from "./types";
import type { TerminalLine, TerminalState } from "@/features/terminal";
import { callRpc } from "../utils/callRpc";

export const createTerminalSlice: StateCreator<RootStore, [], [], TerminalSlice> = (_set, get) => ({
  subscribeTerminal: async (
    entryId: string,
    onLine: (line: TerminalLine) => void,
    onHistory?: (lines: TerminalLine[]) => void,
    onState?: (state: TerminalState, detail?: string, code?: string) => void
  ) => {
    const { hass } = get();
    if (!hass?.connection) return () => {};

    try {
      const unsub = await hass.connection.subscribeMessage<any>(
        (event) => {
          if (event?.type === "line" && event.line) {
            onLine(event.line);
          } else if (event?.type === "history" && Array.isArray(event.history)) {
            onHistory?.(event.history);
          } else if (event?.type === "state" && event.state) {
            onState?.(event.state, event.detail, event.code);
          }
        },
        {
          type: "linkerlabs/terminal/subscribe",
          entry_id: entryId,
        }
      );
      return unsub;
    } catch (err: unknown) {
      // Home Assistant rejects with a plain `{ code, message }` object, not an Error
      const failure = err as { code?: unknown; message?: unknown } | null;
      const msg = typeof failure?.message === "string" ? failure.message : String(err);
      onState?.("error", msg, typeof failure?.code === "string" ? failure.code : undefined);
      return () => {};
    }
  },

  sendTerminalData: async (entryId: string, data: string) => {
    const resp = await callRpc<{ success: boolean }>(get().hass, {
      type: "linkerlabs/terminal/send",
      entry_id: entryId,
      data,
    });
    return resp?.success ?? false;
  },
});
