import * as React from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { Button } from "@/components/ui/button";
import { Plus } from "@/components/ui/icons";
import type { UnmanagedCandidate } from "@/features/fleet";

/** A discovered adapter that isn't added yet — lives in the grid, same footprint as a device card. */
export const NewDeviceCard: React.FC<{ candidate: UnmanagedCandidate }> = ({ candidate }) => {
  const adoptCandidate = useOpenHVACStore((s) => s.adoptCandidate);
  const [adding, setAdding] = React.useState(false);
  const [failed, setFailed] = React.useState(false);

  return (
    <article className="flex flex-col rounded-[var(--radius)] border-2 border-dashed border-ha-border bg-ha-card/60 text-ha-text">
      <div className="px-4 pt-4 pb-3 space-y-1 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-medium truncate">New OpenHVAC adapter found</h3>
          <Plus className="h-5 w-5 text-ha-primary shrink-0" />
        </div>
        <p className="text-sm text-ha-muted truncate">{candidate.title}</p>
        <p className="text-sm text-ha-muted truncate">{candidate.host}</p>
        {failed && (
          <p className="text-xs text-fault">Couldn't add it. Make sure it's set up in the ESPHome integration first.</p>
        )}
      </div>
      <footer className="border-t border-ha-divider px-4 py-2.5 min-h-[61px] flex items-center">
        <Button
          isLoading={adding}
          loadingText="Adding…"
          onClick={async () => {
            setAdding(true);
            setFailed(false);
            const ok = await adoptCandidate(candidate.entry_id);
            setAdding(false);
            if (!ok) setFailed(true);
          }}
        >
          Add adapter
        </Button>
      </footer>
    </article>
  );
};
