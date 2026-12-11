import type { StateCreator } from "zustand";
import type { RootStore, SetupSlice } from "./types";
import { sendNodeCommand } from "../utils/nodeCommand";

export const createSetupSlice: StateCreator<RootStore, [], [], SetupSlice> = (_set, get) => ({
  completeSetup: (node) => sendNodeCommand(get, { type: "linkerlabs/node/setup_complete", entry_id: node.entry_id }),

  resetSetup: (node, scope) =>
    sendNodeCommand(get, { type: "linkerlabs/node/setup_reset", entry_id: node.entry_id, scope }),
});
