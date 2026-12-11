import * as React from "react";
import { cn } from "@/core/utils";
import type { ResizeEdge, ResizeHandleProps } from "./useResizableDialog";

const HANDLE: Record<ResizeEdge, string> = {
  e: "right-0 top-4 bottom-4 w-2 cursor-ew-resize",
  w: "left-0 top-4 bottom-4 w-2 cursor-ew-resize",
  s: "bottom-0 left-4 right-4 h-2 cursor-ns-resize",
  se: "bottom-0 right-0 h-5 w-5 cursor-nwse-resize",
  sw: "bottom-0 left-0 h-5 w-5 cursor-nesw-resize",
};

/** Invisible hit areas on the sides and bottom corners, plus a grip hint on the bottom-right. */
export const ResizeHandles: React.FC<{ handleProps: ResizeHandleProps; className?: string }> = ({
  handleProps,
  className,
}) => (
  <div className={cn("hidden sm:block", className)} aria-hidden>
    {(Object.keys(HANDLE) as ResizeEdge[]).map((edge) => (
      <div
        key={edge}
        data-edge={edge}
        title="Drag to resize · double-click to reset"
        className={cn("absolute z-20 touch-none select-none", HANDLE[edge])}
        {...handleProps}
      />
    ))}
    <span className="pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b-2 border-r-2 border-ha-muted/50 rounded-br-sm" />
  </div>
);
