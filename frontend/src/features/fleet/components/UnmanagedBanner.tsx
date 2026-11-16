import React, { useState } from "react";
import type { UnmanagedCandidate } from "../types";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { Button } from "@/components/ui/button";
import { BannerBox } from "@/components/layout";
import { Zap, Loader2, Check } from "lucide-react";

interface UnmanagedBannerProps {
  candidates: UnmanagedCandidate[];
}

export const UnmanagedBanner: React.FC<UnmanagedBannerProps> = ({ candidates }) => {
  const adoptCandidate = useOpenHVACStore((s) => s.adoptCandidate);
  const [adoptingId, setAdoptingId] = useState<string | null>(null);
  const [adoptedIds, setAdoptedIds] = useState<Set<string>>(new Set());

  if (!candidates || candidates.length === 0) return null;

  const handleAdopt = async (candidate: UnmanagedCandidate) => {
    setAdoptingId(candidate.entry_id);
    try {
      const ok = await adoptCandidate(candidate.entry_id);
      if (ok) {
        setAdoptedIds((prev) => new Set([...prev, candidate.entry_id]));
      }
    } finally {
      setAdoptingId(null);
    }
  };

  return (
    <div className="mb-6 space-y-2">
      {candidates.map((c) => {
        const isAdopting = adoptingId === c.entry_id;
        const isAdopted = adoptedIds.has(c.entry_id);

        return (
          <BannerBox
            key={c.entry_id}
            variant="warning"
            icon={
              <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
                <Zap className="h-4 w-4" />
              </div>
            }
            title={
              <div className="flex items-center gap-2">
                <span>Unmanaged Controller Detected: {c.title}</span>
                <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-200">
                  {c.brand.toUpperCase()}
                </span>
              </div>
            }
            description={
              <div>
                Host: <span className="font-mono text-amber-100">{c.host}</span> • MAC:{" "}
                <span className="font-mono text-amber-100">{c.mac}</span>. Ready for LinkerLabs supervisor adoption.
              </div>
            }
            actions={
              <Button
                size="sm"
                disabled={isAdopting || isAdopted}
                onClick={() => handleAdopt(c)}
                className="text-xs bg-amber-600 hover:bg-amber-500 text-white shrink-0 font-medium flex items-center gap-1.5"
              >
                {isAdopting ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : isAdopted ? (
                  <Check className="h-3.5 w-3.5 text-emerald-300" />
                ) : null}
                <span>
                  {isAdopted
                    ? "Adopted"
                    : isAdopting
                    ? "Adopting..."
                    : "Adopt into LinkerLabs"}
                </span>
              </Button>
            }
          />
        );
      })}
    </div>
  );
};
