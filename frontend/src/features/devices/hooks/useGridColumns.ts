import * as React from "react";

/**
 * Column count from the panel's *own* width (not the viewport), so the HA sidebar
 * being open or collapsed is accounted for. Single source of truth for grid breakpoints.
 */
export const GRID_BREAKPOINTS = { twoColumns: 820, threeColumns: 1500 } as const;

export type GridColumns = 1 | 2 | 3;

export function columnsForWidth(width: number): GridColumns {
  if (width >= GRID_BREAKPOINTS.threeColumns) return 3;
  if (width >= GRID_BREAKPOINTS.twoColumns) return 2;
  return 1;
}

export function useGridColumns<T extends HTMLElement>(): [React.RefObject<T | null>, GridColumns] {
  const ref = React.useRef<T>(null);
  const [cols, setCols] = React.useState<GridColumns>(1);

  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const update = () => setCols(columnsForWidth(el.clientWidth));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return [ref, cols];
}
