import * as React from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { Button } from "@/components/ui/button";
import { Plus } from "@/components/ui/icons";
import type { UnmanagedCandidate } from "@/features/fleet";
import { ADOPT_ACTION, CANDIDATE_HINT, CANDIDATE_TITLE } from "../adoption";

/**
 * A discovered adapter that isn't added yet: a highlighted banner above the grid. It only announces the
 * adapter; adding it (area, name, AC brand) happens in the one walkthrough dialog, so the two can never disagree.
 */
export const NewDeviceCard: React.FC<{ candidate: UnmanagedCandidate }> = ({ candidate }) => {
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);
  return (
    <article
      className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-[var(--radius)] border-2 border-ha-primary bg-ha-primary/10 px-4 py-3 text-ha-text shadow-[0_0_0_4px_color-mix(in_srgb,var(--ha-primary)_15%,transparent)]"
    >
      <span className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Plus className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1 space-y-0.5">
        <h3 className="text-base font-medium">{CANDIDATE_TITLE[candidate.stage]}</h3>
        <p className="text-sm text-ha-muted truncate">
          {candidate.title}
          {candidate.host ? ` · ${candidate.host}` : ""}
        </p>
        <p className="text-xs text-ha-muted">{CANDIDATE_HINT[candidate.stage]}</p>
      </div>
      <Button className="shrink-0 self-start sm:self-center" onClick={() => setActiveModal("add_adapter")}>
        {ADOPT_ACTION[candidate.stage]}
      </Button>
    </article>
  );
};
