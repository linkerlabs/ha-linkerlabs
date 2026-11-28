import * as React from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { Button } from "@/components/ui/button";
import { Plus } from "@/components/ui/icons";
import type { UnmanagedCandidate } from "@/features/fleet";
import {
  ADOPT_ACTION,
  ADOPT_NOTE,
  CANDIDATE_HINT,
  CANDIDATE_TITLE,
  HA_INTEGRATIONS_PATH,
  areaOptions,
  type AdoptNote,
} from "../adoption";

const NOTE_TONE: Record<AdoptNote["tone"], string> = { info: "text-info", warn: "text-warn", fault: "text-fault" };

/** A discovered adapter that isn't added yet — lives in the grid, same footprint as a device card. */
export const NewDeviceCard: React.FC<{ candidate: UnmanagedCandidate }> = ({ candidate }) => {
  const adoptCandidate = useOpenHVACStore((s) => s.adoptCandidate);
  const hass = useOpenHVACStore((s) => s.hass);
  const areas = React.useMemo(() => areaOptions(hass), [hass]);
  const [areaId, setAreaId] = React.useState("");
  const [adding, setAdding] = React.useState(false);
  const [note, setNote] = React.useState<AdoptNote | null>(null);

  return (
    <article className="flex flex-col rounded-[var(--radius)] border-2 border-dashed border-ha-border bg-ha-card/60 text-ha-text">
      <div className="px-4 pt-4 pb-3 space-y-1 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-medium truncate">{CANDIDATE_TITLE[candidate.stage]}</h3>
          <Plus className="h-5 w-5 text-ha-primary shrink-0" />
        </div>
        <p className="text-sm text-ha-muted truncate">{candidate.title}</p>
        {candidate.host && <p className="text-sm text-ha-muted truncate">{candidate.host}</p>}
        <p className="text-xs text-ha-muted">{CANDIDATE_HINT[candidate.stage]}</p>
        {areas.length > 0 && (
          <label className="block pt-2 text-xs text-ha-muted">
            Area
            <select
              value={areaId}
              disabled={adding}
              onChange={(e) => setAreaId((e.target as HTMLSelectElement).value)}
              className="mt-1 block w-full h-9 rounded-lg border border-ha-border bg-ha-card px-3 text-sm text-ha-text focus:outline-none focus:border-ha-primary disabled:opacity-60"
            >
              <option value="">No area</option>
              {areas.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
          </label>
        )}
        {note && (
          <p className={`text-xs ${NOTE_TONE[note.tone]}`}>
            {note.text}
            {note.openHomeAssistant && (
              <>
                {" "}
                <a className="underline" href={HA_INTEGRATIONS_PATH} target="_top">
                  Open Home Assistant
                </a>
              </>
            )}
          </p>
        )}
      </div>
      <footer className="border-t border-ha-divider px-4 py-2.5 min-h-[61px] flex items-center">
        <Button
          isLoading={adding}
          loadingText="Adding…"
          onClick={async () => {
            setAdding(true);
            setNote(null);
            const outcome = await adoptCandidate(candidate.entry_id, areaId || undefined);
            setAdding(false);
            if (outcome !== "added") setNote(ADOPT_NOTE[outcome]);
          }}
        >
          {ADOPT_ACTION[candidate.stage]}
        </Button>
      </footer>
    </article>
  );
};
