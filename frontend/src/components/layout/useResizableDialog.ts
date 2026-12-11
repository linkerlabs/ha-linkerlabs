import * as React from "react";

export type ResizeEdge = "e" | "w" | "s" | "se" | "sw";

interface Size {
  w: number;
  h: number;
}

export interface UseResizableDialogOptions {
  minWidth?: number;
  minHeight?: number;
  /** Gap kept between the dialog and the viewport edge while dragging. */
  margin?: number;
  /** localStorage key; omit for a session-only size. */
  storageKey?: string;
}

/** Props for a resize handle; the edge comes from the element's `data-edge`. */
export interface ResizeHandleProps {
  onPointerDown: (e: React.PointerEvent<HTMLElement>) => void;
  onPointerMove: (e: React.PointerEvent<HTMLElement>) => void;
  onPointerUp: (e: React.PointerEvent<HTMLElement>) => void;
  onPointerCancel: (e: React.PointerEvent<HTMLElement>) => void;
  onDoubleClick: () => void;
}

interface DragState {
  edge: ResizeEdge;
  startX: number;
  startY: number;
  startW: number;
  startH: number;
  next: Size;
  moved: boolean;
  raf: number;
}

function readStored(key: string | undefined): Size | null {
  if (!key) return null;
  try {
    const raw = JSON.parse(localStorage.getItem(key) ?? "null");
    return raw && Number.isFinite(raw.w) && Number.isFinite(raw.h) ? { w: raw.w, h: raw.h } : null;
  } catch {
    return null;
  }
}

function writeStored(key: string | undefined, size: Size | null) {
  if (!key) return;
  try {
    if (size) localStorage.setItem(key, JSON.stringify(size));
    else localStorage.removeItem(key);
  } catch {
    /* storage unavailable: size stays session-only */
  }
}

const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), Math.max(lo, hi));

/**
 * Drag-to-resize for a centred dialog.
 *
 * The dialog stays centred, so each edge follows the pointer by growing the box on both sides
 * (delta x2). While dragging, size is written straight to the element inside one
 * requestAnimationFrame per frame: zero React renders mid-drag. State commits once on release.
 * Double-click any handle to return to the automatic size.
 */
export function useResizableDialog({
  minWidth = 560,
  minHeight = 420,
  margin = 24,
  storageKey,
}: UseResizableDialogOptions = {}) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const drag = React.useRef<DragState | null>(null);
  const [size, setSize] = React.useState<Size | null>(() => readStored(storageKey));
  const [dragging, setDragging] = React.useState(false);

  const apply = (el: HTMLElement, s: Size) => {
    el.style.width = `${s.w}px`;
    el.style.height = `${s.h}px`;
  };

  const handleProps = React.useMemo<ResizeHandleProps>(() => {
    const finish = (e: React.PointerEvent<HTMLElement>, commit: boolean) => {
      const d = drag.current;
      if (!d) return;
      cancelAnimationFrame(d.raf);
      drag.current = null;
      e.currentTarget.releasePointerCapture?.(e.pointerId);
      setDragging(false);
      const el = ref.current;
      if (el) {
        delete el.dataset.resizing;
        el.style.willChange = "";
      }
      if (commit && d.moved) {
        if (el) apply(el, d.next);
        setSize(d.next);
        writeStored(storageKey, d.next);
      }
    };

    return {
      onPointerDown: (e) => {
        const el = ref.current;
        if (e.button !== 0 || !el) return;
        const rect = el.getBoundingClientRect();
        drag.current = {
          edge: e.currentTarget.dataset.edge as ResizeEdge,
          startX: e.clientX,
          startY: e.clientY,
          startW: rect.width,
          startH: rect.height,
          next: { w: rect.width, h: rect.height },
          moved: false,
          raf: 0,
        };
        e.currentTarget.setPointerCapture(e.pointerId);
        e.preventDefault();
      },
      onPointerMove: (e) => {
        const d = drag.current;
        const el = ref.current;
        if (!d || !el) return;
        const dx = e.clientX - d.startX;
        const dy = e.clientY - d.startY;
        let { w, h } = d.next;
        // x2: the dialog is centred, so both sides move together.
        if (d.edge.includes("e")) w = d.startW + 2 * dx;
        if (d.edge === "w" || d.edge === "sw") w = d.startW - 2 * dx;
        if (d.edge.includes("s")) h = d.startH + 2 * dy;
        d.next = {
          w: clamp(w, minWidth, window.innerWidth - margin * 2),
          h: clamp(h, minHeight, window.innerHeight - margin * 2),
        };
        if (!d.moved) {
          d.moved = true;
          // Once per drag: lift the max-width cap, flag the drag for CSS (no shadow, no hit-testing,
          // no transitions) and hint the compositor. None of this costs a React render.
          el.style.maxWidth = "none";
          el.style.willChange = "width, height";
          el.dataset.resizing = "true";
          setDragging(true); // one render: switches the content to "fill the box" layout
        }
        if (!d.raf) {
          d.raf = requestAnimationFrame(() => {
            d.raf = 0;
            apply(el, d.next);
          });
        }
      },
      onPointerUp: (e) => finish(e, true),
      onPointerCancel: (e) => finish(e, false),
      onDoubleClick: () => {
        setSize(null);
        writeStored(storageKey, null);
      },
    };
  }, [minWidth, minHeight, margin, storageKey]);

  const style = React.useMemo<React.CSSProperties | undefined>(
    () => (size ? { width: `min(${size.w}px, 100%)`, height: size.h, maxWidth: "none" } : undefined),
    [size]
  );

  const reset = React.useCallback(() => {
    setSize(null);
    writeStored(storageKey, null);
  }, [storageKey]);

  return {
    /** Attach to the dialog box (OpenModal `contentRef`). */
    ref,
    /** Apply to the dialog box (OpenModal `contentStyle`). */
    style,
    handleProps,
    /** True once the user has set a size (or is dragging): content should fill the box. */
    fixed: size !== null || dragging,
    reset,
  };
}
