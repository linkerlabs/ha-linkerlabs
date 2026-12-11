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
  const touchStartYRef = useRef<number | null>(null);

  /**
   * Programmatically scrolls container to bottom.
   * Uses both immediate assignment and requestAnimationFrame post-layout
   * so rapid line bursts never miss the bottom.
   */
  const scrollToBottom = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    container.scrollTop = container.scrollHeight;
    requestAnimationFrame(() => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
      }
    });
  }, []);

  /**
   * Trigger auto-scroll when new items arrive or view settings change,
   * provided autoScroll is active and not paused.
   */
  useEffect(() => {
    if (autoScroll && !isPaused) {
      scrollToBottom();
    }
  }, [dependency, autoScroll, isPaused, scrollToBottom]);

  /**
   * Human Mouse Wheel / Trackpad Gesture Handler.
   * Wheel events ONLY fire on real physical user interactions, NEVER on programmatic scrollTop updates!
   */
  const handleWheel = useCallback((e: WheelEvent) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    // User scrolled UP: Intentional inspection of previous logs -> disable follow
    if (e.deltaY < 0) {
      setAutoScroll(false);
    }
    // User scrolled DOWN: Check if they reached the bottom (within 25px tolerance)
    else if (e.deltaY > 0) {
      const { scrollTop, scrollHeight, clientHeight } = container;
      const distanceFromBottom = scrollHeight - Math.ceil(scrollTop) - clientHeight;
      if (distanceFromBottom <= 25) {
        setAutoScroll(true);
      }
    }
  }, []);

  /**
   * Mobile touch gesture start
   */
  const handleTouchStart = useCallback((e: TouchEvent) => {
    if (e.touches.length > 0) {
      touchStartYRef.current = e.touches[0].clientY;
    }
  }, []);

  /**
   * Mobile touch gesture move handler
   */
  const handleTouchMove = useCallback((e: TouchEvent) => {
    const container = scrollContainerRef.current;
    if (!container || touchStartYRef.current === null || e.touches.length === 0) return;

    const currentY = e.touches[0].clientY;
    const deltaY = touchStartYRef.current - currentY; // positive = content moving down

    if (deltaY < -10) {
      // Swiping down to view older lines
      setAutoScroll(false);
    } else if (deltaY > 10) {
      // Swiping up to view newer lines
      const { scrollTop, scrollHeight, clientHeight } = container;
      const distanceFromBottom = scrollHeight - Math.ceil(scrollTop) - clientHeight;
      if (distanceFromBottom <= 25) {
        setAutoScroll(true);
      }
    }
  }, []);

  /**
   * Explicit toggle button action (from header toolbar or bottom status bar)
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
    handleWheel,
    handleTouchStart,
    handleTouchMove,
    toggleAutoScroll,
  };
}
