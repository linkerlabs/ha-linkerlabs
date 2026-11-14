import { createHassElement } from "@/core/boilerplate";
import { OpenHVACCardApp } from "./OpenHVACCardApp";
import styles from "../../index.css?inline";

/**
 * Custom Element Bridge for the OpenHVAC Lovelace Custom Card.
 * Uses native Constructable Stylesheets and Shadow DOM isolation.
 */
export const OpenHVACCardBridge = createHassElement({
  component: OpenHVACCardApp,
  styles,
  cardSize: 4,
  getStubConfig: (_hass, entities) => {
    if (entities && entities.length > 0) {
      const match = entities.find(
        (id) => id.includes("openhvac") || id.startsWith("sensor.openhvac_")
      );
      if (match) return { entity: match };
      return { entity: entities[0] };
    }
    return { entity: "" };
  },
});
