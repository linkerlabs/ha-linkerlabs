import * as React from "react";
import type { FleetNode } from "@/features/fleet";

/**
 * Watches one install through to its end via live node state and calls `onEnd` once it finished (completed or
 * failed). A terminal state left over from an earlier install must not end this one, so call the returned
 * `begin()` right before starting an install.
 */
export function useInstallWatch(node: FleetNode | undefined, watching: boolean, onEnd: () => void): () => void {
  const sawProgress = React.useRef(false);
  const startState = React.useRef<string | undefined>(undefined);

  React.useEffect(() => {
    if (!watching || !node) return;
    if (node.ota_in_progress) {
      sawProgress.current = true;
      return;
    }
    const terminal = node.ota_state === "completed" || node.ota_state === "failed";
    if (sawProgress.current || (terminal && node.ota_state !== startState.current)) onEnd();
    // `onEnd` only switches the dialog's step: the node state is what must retrigger this.
  }, [watching, node?.ota_in_progress, node?.ota_state, node]);

  return React.useCallback(() => {
    sawProgress.current = false;
    startState.current = node?.ota_state;
  }, [node?.ota_state]);
}
