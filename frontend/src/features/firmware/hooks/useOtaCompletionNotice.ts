import { useEffect, useState, useRef } from "react";

/**
 * Encapsulates the 5-second completion / stability sealing notification
 * countdown and auto-dismissal lifecycle across Card and Fleet Hub views.
 */
export function useOtaCompletionNotice(
  otaState?: string,
  statusMessage?: string | null,
  durationSeconds: number = 5
): {
  showNotice: boolean;
  countdown: number;
  dismissNotice: () => void;
} {
  const [dismissed, setDismissed] = useState(false);
  const [countdown, setCountdown] = useState(durationSeconds);
  const prevOtaStateRef = useRef<string | undefined>(otaState);

  const isCompleted =
    otaState === "completed" ||
    (Boolean(statusMessage) &&
      (statusMessage!.toLowerCase().includes("sealed") ||
        statusMessage!.toLowerCase().includes("completed")));

  useEffect(() => {
    // If transitioning into active flashing, reset dismissal & countdown
    if (
      otaState === "flashing" ||
      otaState === "downloading" ||
      otaState === "verifying_slot" ||
      otaState === "rebooting"
    ) {
      setDismissed(false);
      setCountdown(durationSeconds);
      prevOtaStateRef.current = otaState;
      return undefined;
    }

    if (isCompleted && !dismissed) {
      const interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setDismissed(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      prevOtaStateRef.current = otaState;
      return () => clearInterval(interval);
    }

    if (!isCompleted) {
      setDismissed(false);
      setCountdown(durationSeconds);
    }

    prevOtaStateRef.current = otaState;
    return undefined;
  }, [otaState, statusMessage, isCompleted, dismissed, durationSeconds]);

  const dismissNotice = () => {
    setDismissed(true);
  };

  return {
    showNotice: Boolean(isCompleted && !dismissed && countdown > 0),
    countdown,
    dismissNotice,
  };
}
