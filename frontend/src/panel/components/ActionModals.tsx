import React, { useEffect, useState } from "react";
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
  } = useOpenHVACStore();

  const [isLoadingNotes, setIsLoadingNotes] = useState(false);
  const [releaseNotes, setReleaseNotes] = useState<string | null>(null);

  const node = activeModal.node;
  const isOpen = activeModal.type !== null && node !== null;

  // Load changelog when changelog modal opens
  useEffect(() => {
    if (activeModal.type === "changelog" && node) {
      setIsLoadingNotes(true);
      const targetVersion = node.latest_version || node.installed_version;
      getReleaseNotes(targetVersion)
        .then((notes) => {
          setReleaseNotes(
            notes || "No release notes available for this version."
          );
        })
        .finally(() => setIsLoadingNotes(false));
    } else {
      setReleaseNotes(null);
    }
  }, [activeModal.type, node, getReleaseNotes]);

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
          <DialogContent className="max-w-xl bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] text-[var(--ha-text-primary,#f3f4f6)] max-h-[80vh] flex flex-col rounded-xl shadow-2xl">
            <DialogHeader>
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-sky-400" />
                <DialogTitle className="text-base text-[var(--ha-text-primary,#f3f4f6)] font-semibold">
                  Firmware Changelog —{" "}
                  {node.latest_version || node.installed_version}
                </DialogTitle>
              </div>
              <DialogDescription className="text-xs text-[var(--ha-text-secondary,#9ca3af)] mt-1">
                Official release notes and differential update summary from
                GitHub Releases.
              </DialogDescription>
            </DialogHeader>

            <div className="flex-1 overflow-y-auto my-3 p-3.5 rounded-lg bg-[var(--ha-bg,#0b0f19)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] font-mono text-xs text-[var(--ha-text-primary,#f3f4f6)] whitespace-pre-wrap leading-relaxed select-text shadow-inner">
              {isLoadingNotes ? (
                <div className="flex items-center justify-center p-8 gap-2 text-[var(--ha-text-secondary,#9ca3af)]">
                  <Loader2 className="h-4 w-4 animate-spin text-sky-400" />
                  <span>Loading release notes...</span>
                </div>
              ) : (
                releaseNotes
              )}
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                size="sm"
                onClick={handleClose}
                className="text-xs border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-secondary,#9ca3af)] hover:text-white"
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
