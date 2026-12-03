import * as React from "react";
import { cn } from "@/core/utils";
import { HA_ESPHOME_PATH } from "../copy";

/** The way to ESPHome's prompt. We never answer it ourselves. */
export const OpenEsphomeLink: React.FC<{ className?: string }> = ({ className }) => (
  <a
    href={HA_ESPHOME_PATH}
    target="_top"
    className={cn(
      "allow-offline inline-flex h-9 items-center rounded-md border border-ha-border px-4 text-sm font-medium",
      "text-ha-primary hover:bg-ha-card-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ha-primary",
      className
    )}
  >
    Open ESPHome
  </a>
);
