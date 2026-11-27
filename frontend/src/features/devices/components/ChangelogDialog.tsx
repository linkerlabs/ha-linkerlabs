import React, { useEffect, useMemo, useState } from "react";
import snarkdown from "snarkdown";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import type { FleetNode } from "@/features/fleet";
import { OpenModal } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { FileText, Loader2 } from "@/components/ui/icons";

interface ChangelogDialogProps {
  node: FleetNode;
  /** Version to show; defaults to the pending update, then the installed version. */
  targetVersion?: string;
  onClose: () => void;
}

/** "What's new": GitHub release notes for one firmware version. */
export const ChangelogDialog: React.FC<ChangelogDialogProps> = ({ node, targetVersion, onClose }) => {
  const getReleaseNotes = useOpenHVACStore((s) => s.getReleaseNotes);
  const [isLoading, setIsLoading] = useState(true);
  const [notes, setNotes] = useState<string | null>(null);

  const version = targetVersion || node.update?.to_version || node.installed_version || "";
  const brand = node.brand || "";

  useEffect(() => {
    if (!version || !brand) {
      setNotes("No release notes available for unassigned brand.");
      setIsLoading(false);
      return undefined;
    }
    let cancelled = false;
    setIsLoading(true);
    getReleaseNotes(version, brand)
      .then((n) => {
        if (!cancelled) setNotes(n || "No release notes available for this version.");
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [version, brand, getReleaseNotes]);

  const html = useMemo(() => (notes ? snarkdown(notes) : ""), [notes]);

  return (
    <OpenModal
      open
      onOpenChange={onClose}
      size="lg"
      icon={<FileText className="h-5 w-5 text-info" />}
      title="What's new"
      badge={
        version ? (
          <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-info/15 text-info border border-info/30 font-medium">
            {version}
          </span>
        ) : undefined
      }
      subtitle="Release notes for this firmware version."
      footer={
        <Button
          variant="outline"
          size="sm"
          onClick={onClose}
          className="text-xs border-ha-border bg-ha-card text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle"
        >
          Close
        </Button>
      }
    >
      <div className="prose-ha p-3 sm:p-4 rounded-lg bg-ha-bg border border-ha-border select-text shadow-inner">
        {isLoading ? (
          <div className="flex items-center justify-center p-8 gap-2 text-ha-muted">
            <Loader2 className="h-4 w-4 animate-spin text-info" />
            <span>Loading release notes...</span>
          </div>
        ) : notes ? (
          <div dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <span className="text-ha-muted italic">No release notes available for this version.</span>
        )}
      </div>
    </OpenModal>
  );
};
