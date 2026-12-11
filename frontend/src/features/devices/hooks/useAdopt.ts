import * as React from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import type { UnmanagedCandidate } from "@/features/fleet";
import { ADOPT_NOTE, areaOptions, type AdoptNote } from "../adoption";

/** Adding one discovered adapter: the area choice, the attempt and what to say about it. Shared by the card and the walkthrough. */
export function useAdopt(candidate: UnmanagedCandidate, onAdded?: (candidate: UnmanagedCandidate) => void) {
  const adoptCandidate = useOpenHVACStore((s) => s.adoptCandidate);
  const hass = useOpenHVACStore((s) => s.hass);
  const areas = React.useMemo(() => areaOptions(hass), [hass]);
  const [areaId, setAreaId] = React.useState("");
  const [adding, setAdding] = React.useState(false);
  const [note, setNote] = React.useState<AdoptNote | null>(null);

  const add = async () => {
    setAdding(true);
    setNote(null);
    const outcome = await adoptCandidate(candidate.entry_id, areaId || undefined);
    setAdding(false);
    if (outcome === "added") onAdded?.(candidate);
    else setNote(ADOPT_NOTE[outcome]);
    return outcome;
  };

  return { areas, areaId, setAreaId, adding, note, add };
}
