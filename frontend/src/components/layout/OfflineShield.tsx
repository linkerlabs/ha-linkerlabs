import * as React from "react";
import { WifiOff, Clock } from "lucide-react";
import { cn, formatTelemetryTimestamp } from "@/core/utils";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";

export interface OfflineShieldProps extends React.HTMLAttributes<HTMLDivElement> {
  isOnline: boolean;
  lastSeen?: string | null;
  lastSeenFormatted?: string | null;
  showBanner?: boolean;
  bannerMessage?: string;
  children: React.ReactNode;
}

export const OfflineShield: React.FC<OfflineShieldProps> = ({
  isOnline,
  lastSeen,
  lastSeenFormatted,
  showBanner = true,
  bannerMessage = "Device is offline — Hardware actions, telemetry, and differential flashing are paused.",
  className,
  children,
  ...props
}) => {
  const hass = useOpenHVACStore((s) => s.hass);

  const formattedLastSeen = React.useMemo(() => {
    if (!lastSeen && !lastSeenFormatted) return null;
    return formatTelemetryTimestamp(lastSeen, hass, {
      withRelative: true,
      withDatePrefix: true,
      fallback: lastSeenFormatted,
    });
  }, [lastSeen, lastSeenFormatted, hass]);

  return (
    <div className={cn("relative space-y-3", className)} {...props}>
      {!isOnline && showBanner && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-lg bg-ha-card-subtle/90 border border-ha-border text-xs text-ha-muted select-none animate-in fade-in-50 duration-150">
          <div className="flex items-center gap-2">
            <WifiOff className="h-4 w-4 text-amber-400 shrink-0" />
            <span className="font-sans leading-relaxed">{bannerMessage}</span>
          </div>
          {formattedLastSeen && (
            <div className="flex items-center gap-1.5 text-ha-muted shrink-0 font-mono text-[11px] bg-ha-card px-2.5 py-1 rounded-md border border-ha-border/70 self-start sm:self-auto">
              <Clock className="h-3 w-3 text-amber-400 shrink-0" />
              <span>Last seen: {formattedLastSeen}</span>
            </div>
          )}
        </div>
      )}

      <div
        data-device-offline={!isOnline}
        className={cn("transition-all duration-200", !isOnline && "cursor-not-allowed")}
      >
        {children}
      </div>
    </div>
  );
};
