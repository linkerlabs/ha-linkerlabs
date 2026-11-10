import { createHassElement } from "@/core/boilerplate";
import { OpenHVACPanelApp } from "./OpenHVACPanelApp";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import styles from "../../index.css?inline";

/**
 * Custom Element Bridge for the OpenHVAC Management Panel.
 * Uses native Constructable Stylesheets and Shadow DOM isolation.
 */
export const OpenHVACPanelBridge = createHassElement({
  component: OpenHVACPanelApp,
  styles,
  onHassChange: (hass) => useOpenHVACStore.getState().setHass(hass),
});
