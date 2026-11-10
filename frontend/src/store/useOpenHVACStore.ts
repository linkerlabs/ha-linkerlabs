import { create } from "zustand";
import type { RootStore } from "./slices/types";
import { createFleetSlice } from "./slices/fleetSlice";
import { createFirmwareSlice } from "./slices/firmwareSlice";
import { createTerminalSlice } from "./slices/terminalSlice";
import { createUISlice } from "./slices/uiSlice";
import type { HomeAssistant } from "@/common/types";

export type { FilterStatus, ModalType, ActiveModalState, RootStore } from "./slices/types";

export const useOpenHVACStore = create<RootStore>((set, get, store) => ({
  hass: null,
  setHass: (hass: HomeAssistant) => {
    set({ hass });
  },
  ...createFleetSlice(set, get, store),
  ...createFirmwareSlice(set, get, store),
  ...createTerminalSlice(set, get, store),
  ...createUISlice(set, get, store),
}));
