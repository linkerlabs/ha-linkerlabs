import { useState, useRef, useEffect, useCallback } from "react";

interface UseTerminalScrollOptions {
  /** Target line count or data dependency to trigger auto-scroll */
  dependency: any;
  /** Whether streaming is paused */
  isPaused?: boolean;
  /** Initial auto-scroll state */
  initialAutoScroll?: boolean;
}

export function useTerminalScroll({
  dependency,
  isPaused = false,
  initialAutoScroll = true,
}: UseTerminalScrollOptions) {
  const [autoScroll, setAutoScroll] = useState<boolean>(initialAutoScroll);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const isProgrammaticScrollRef = useRef<boolean>(false);
  const rafIdRef = useRef<number | null>(null);

  /**
   * Reliable programmatic scroll to bottom.
   * Uses requestAnimationFrame to ensure the DOM has measured new children.
   */
  const scrollToBottom = useCallback((instant = true) => {
    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
    }

    rafIdRef.current = requestAnimationFrame(() => {
      const container = scrollContainerRef.current;
      if (!container) return;

      isProgrammaticScrollRef.current = true;
      if (instant) {
        container.scrollTop = container.scrollHeight;
      } else {
        container.scrollTo({
          top: container.scrollHeight,
          behavior: "smooth",
        });
      }

      // Reset programmatic flag after scroll event has settled
      requestAnimationFrame(() => {
        setTimeout(() => {
          isProgrammaticScrollRef.current = false;
        }, 50);
      });
    });
  }, []);

  /**
   * Effect triggered when lines, layout, or pause state change.
   */
  useEffect(() => {
    if (autoScroll && !isPaused) {
      scrollToBottom();
    }
  }, [dependency, autoScroll, isPaused, scrollToBottom]);

  /**
   * Cleanup any pending animation frame on unmount.
   */
  useEffect(() => {
    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  /**
   * Handles user scroll gestures.
   * Ignores programmatic scrolls and subpixel rounding anomalies.
   */
  const handleScroll = useCallback(() => {
    // If the scroll was triggered by our own code, ignore it
    if (isProgrammaticScrollRef.current) return;

    const container = scrollContainerRef.current;
    if (!container) return;

    const { scrollTop, scrollHeight, clientHeight } = container;
    // Calculate distance to bottom with ceiling to handle subpixel DPI scaling
    const distanceFromBottom = scrollHeight - Math.ceil(scrollTop) - clientHeight;

    // If user scrolled up significantly (> 60px), detach follow lock
    if (distanceFromBottom > 60) {
      setAutoScroll(false);
    }
    // If user scrolled back within 15px of bottom, re-engage follow lock
    else if (distanceFromBottom <= 15) {
      setAutoScroll(true);
    }
  }, []);

  /**
   * Toggle auto-scroll manually from UI buttons.
   */
  const toggleAutoScroll = useCallback(() => {
    setAutoScroll((prev) => {
      const next = !prev;
      if (next) {
        scrollToBottom();
      }
      return next;
    });
  }, [scrollToBottom]);

  return {
    scrollContainerRef,
    autoScroll,
    setAutoScroll,
    scrollToBottom,
    handleScroll,
    toggleAutoScroll,
  };
}
