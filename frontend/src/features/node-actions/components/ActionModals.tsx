import React, { useEffect, useState, useMemo } from "react";
import snarkdown from "snarkdown";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { ActionConfirmDialog } from "./ActionConfirmDialog";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { RotateCcw, AlertTriangle, FileText, Loader2 } from "lucide-react";

export const ActionModals: React.FC = () => {
  const {
    activeModal,
    setActiveModal,
    restartNode,
    rollbackNode,
    getReleaseNotes,
    selectedBrands,
    selectedVersions,
  } = useOpenHVACStore();

  const [isLoadingNotes, setIsLoadingNotes] = useState(false);
  const [releaseNotes, setReleaseNotes] = useState<string | null>(null);

  const node = activeModal.node;
  const isOpen = activeModal.type !== null && node !== null;

  const effectiveVersion =
    activeModal.targetVersion ||
    (node ? selectedVersions[node.node_id] : undefined) ||
    node?.latest_version ||
    node?.installed_version;

  const renderedHtml = useMemo(() => {
    if (!releaseNotes) return "";
    return snarkdown(releaseNotes);
  }, [releaseNotes]);

  // Load changelog when changelog modal opens
  useEffect(() => {
    if (activeModal.type === "changelog" && node) {
      setIsLoadingNotes(true);
      const targetVersion =
        activeModal.targetVersion ||
        selectedVersions[node.node_id] ||
        node.latest_version ||
        node.installed_version;
      const targetBrand = selectedBrands[node.node_id] || node.brand;
      getReleaseNotes(targetVersion, targetBrand)
        .then((notes) => {
          setReleaseNotes(
            notes || "No release notes available for this version."
          );
        })
        .finally(() => setIsLoadingNotes(false));
    } else {
      setReleaseNotes(null);
    }
  }, [
    activeModal.type,
    activeModal.targetVersion,
    node,
    selectedVersions,
    selectedBrands,
    getReleaseNotes,
  ]);

  const handleClose = () => {
    setActiveModal(null);
  };

  if (!isOpen || !node) return null;

  return (
    <>
      {/* 1. Restart Modal (Reusable Confirm Dialog) */}
      <ActionConfirmDialog
        open={activeModal.type === "restart"}
        onClose={handleClose}
        icon={<RotateCcw className="h-5 w-5" />}
        iconContainerClass="bg-amber-500/10 text-amber-400 border border-amber-500/20"
        title={`Restart Controller (${node.mac_suffix})?`}
        description={
          <>
            This triggers a software reboot of <strong>{node.name}</strong> on IP{" "}
            {node.host}. HVAC communication will momentarily pause and resume in
            ~5 seconds.
          </>
        }
        confirmLabel="Confirm Restart"
        confirmingLabel="Rebooting..."
        confirmedLabel="Reboot Signal Sent"
        confirmButtonClass="bg-amber-600 hover:bg-amber-500 text-white"
        onConfirm={async () => {
          await restartNode(node.entry_id);
        }}
      />

      {/* 2. Rollback Modal (Reusable Confirm Dialog) */}
      <ActionConfirmDialog
        open={activeModal.type === "rollback"}
        onClose={handleClose}
        icon={<AlertTriangle className="h-5 w-5" />}
        iconContainerClass="bg-rose-500/10 text-rose-400 border border-rose-500/20"
        title="Rollback Active Boot Partition?"
        description={
          <>
            The controller will immediately toggle its active partition from{" "}
            <span className="font-mono text-sky-400 font-semibold">
              {node.active_slot}
            </span>{" "}
            to the alternate slot{" "}
            <span className="font-mono text-sky-400 font-semibold">
              {node.active_slot === "ota_0" ? "ota_1" : "ota_0"}
            </span>
            . Use this if a recent firmware or brand change resulted in
            communication errors.
          </>
        }
        confirmLabel="Execute Rollback"
        confirmingLabel="Toggling Slot..."
        confirmedLabel="Partition Toggled"
        confirmButtonClass="bg-rose-600 hover:bg-rose-500 text-white"
        onConfirm={async () => {
          await rollbackNode(node.entry_id);
        }}
      />

      {/* 3. Changelog / Release Notes Modal */}
      {activeModal.type === "changelog" && (
        <Dialog open={true} onOpenChange={handleClose}>
          <DialogContent className="max-w-xl bg-ha-card border border-ha-border text-ha-text max-h-[80vh] flex flex-col rounded-xl shadow-2xl">
            <DialogHeader>
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-sky-400" />
                <DialogTitle className="text-base text-ha-text font-semibold flex items-center gap-2">
                  <span>Firmware Changelog</span>
                  {effectiveVersion && (
                    <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium">
                      {effectiveVersion}
                    </span>
                  )}
                </DialogTitle>
              </div>
              <DialogDescription className="text-xs text-ha-muted mt-1">
                Official release notes and differential update summary from
                GitHub Releases.
              </DialogDescription>
            </DialogHeader>

            <div className="flex-1 overflow-y-auto my-3 p-4 rounded-lg bg-ha-bg border border-ha-border text-xs text-ha-text leading-relaxed select-text shadow-inner [&_h1]:text-sm [&_h1]:font-bold [&_h1]:text-ha-text [&_h1]:mb-2.5 [&_h2]:text-xs [&_h2]:font-bold [&_h2]:text-sky-400 [&_h2]:mt-3.5 [&_h2]:mb-1.5 [&_h3]:text-xs [&_h3]:font-semibold [&_h3]:text-ha-text [&_h3]:mt-2.5 [&_p]:mb-2 [&_p]:text-ha-muted [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-2 [&_ul]:space-y-1 [&_li]:text-ha-muted [&_li]:text-xs [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:bg-ha-card [&_code]:text-amber-300 [&_code]:font-mono [&_code]:text-[11px] [&_pre]:p-3 [&_pre]:rounded-lg [&_pre]:bg-slate-900/80 [&_pre]:border [&_pre]:border-ha-border/60 [&_pre]:overflow-x-auto [&_pre]:my-2 [&_a]:text-sky-400 [&_a]:underline [&_strong]:text-ha-text [&_strong]:font-semibold">
              {isLoadingNotes ? (
                <div className="flex items-center justify-center p-8 gap-2 text-ha-muted">
                  <Loader2 className="h-4 w-4 animate-spin text-sky-400" />
                  <span>Loading release notes...</span>
                </div>
              ) : releaseNotes ? (
                <div dangerouslySetInnerHTML={{ __html: renderedHtml }} />
              ) : (
                <span className="text-ha-muted italic">No release notes available for this version.</span>
              )}
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                size="sm"
                onClick={handleClose}
                className="text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text"
              >
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};
