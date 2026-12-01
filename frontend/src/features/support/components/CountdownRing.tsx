import * as React from "react";

const RADIUS = 26;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

interface CountdownRingProps {
  /** 0..1 of the window that has passed. */
  fraction: number;
  /** Seconds left, shown in the middle; null while the window has not started. */
  secondsLeft: number | null;
}

/**
 * The capture window as a ring. It is drawn from the backend's own start and end times and redrawn a few times a
 * second, with no CSS animation, so it needs no reduced-motion special case and never runs ahead of the real capture.
 */
export const CountdownRing: React.FC<CountdownRingProps> = ({ fraction, secondsLeft }) => (
  <div
    role="progressbar"
    aria-label="Recording the diagnostic log"
    aria-valuemin={0}
    aria-valuemax={100}
    aria-valuenow={Math.round(fraction * 100)}
    className="relative h-16 w-16 shrink-0"
  >
    <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90" aria-hidden="true">
      <circle cx="32" cy="32" r={RADIUS} fill="none" strokeWidth="5" className="stroke-ha-divider" />
      <circle
        cx="32"
        cy="32"
        r={RADIUS}
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        className="stroke-ha-primary"
        strokeDasharray={CIRCUMFERENCE}
        strokeDashoffset={CIRCUMFERENCE * (1 - fraction)}
      />
    </svg>
    <span className="absolute inset-0 flex items-center justify-center text-sm font-medium tabular-nums">
      {secondsLeft === null ? "…" : secondsLeft}
    </span>
  </div>
);
