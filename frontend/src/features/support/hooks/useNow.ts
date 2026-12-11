import * as React from "react";

/** `Date.now()`, refreshed every `intervalMs` while `active` (and not at all otherwise). */
export function useNow(active: boolean, intervalMs = 250): number {
  const [now, setNow] = React.useState(() => Date.now());
  React.useEffect(() => {
    if (!active) return undefined;
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [active, intervalMs]);
  return now;
}
