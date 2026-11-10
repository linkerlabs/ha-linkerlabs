import React, { useEffect, useState } from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { RotateCcw, AlertTriangle, FileText, Loader2, Check } from "lucide-react";

export const ActionModals: React.FC = () => {
  const { activeModal, setActiveModal, restartNode, rollbackNode, getReleaseNotes } =
    useOpenHVACStore();

  const [isLoading, setIsLoading] = useState(false);
  const [releaseNotes, setReleaseNotes] = useState<string | null>(null);
  const [actionDone, setActionDone] = useState(false);

  const node = activeModal.node;
  const isOpen = activeModal.type !== null && node !== null;

  // Load changelog when changelog modal opens
  useEffect(() => {
    if (activeModal.type === "changelog" && node) {
      setIsLoading(true);
      const targetVersion = node.latest_version || node.installed_version;
      getReleaseNotes(targetVersion)
        .then((notes) => {
          setReleaseNotes(notes || "No release notes available for this version.");
        })
        .finally(() => setIsLoading(false));
    } else {
      setReleaseNotes(null);
      setActionDone(false);
    }
  }, [activeModal.type, node, getReleaseNotes]);

  const handleClose = () => {
    if (isLoading) return;
    setActiveModal(null);
    setActionDone(false);
  };

  const handleConfirmRestart = async () => {
    if (!node) return;
    setIsLoading(true);
    try {
      await restartNode(node.entry_id);
      setActionDone(true);
      setTimeout(() => handleClose(), 1200);
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmRollback = async () => {
    if (!node) return;
    setIsLoading(true);
    try {
      await rollbackNode(node.entry_id);
      setActionDone(true);
      setTimeout(() => handleClose(), 1200);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen || !node) return null;

  return (
    <>
      {/* 1. Restart Modal */}
      {activeModal.type === "restart" && (
        <Dialog open={true} onOpenChange={handleClose}>
          <DialogContent className="max-w-md bg-slate-900 border-slate-800 text-slate-100">
            <DialogHeader>
              <div className="h-10 w-10 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center mb-2">
                <RotateCcw className="h-5 w-5" />
              </div>
              <DialogTitle className="text-base text-white">
                Restart Controller ({node.mac_suffix})?
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-400 pt-1">
                This triggers a software reboot of <strong>{node.name}</strong> on IP {node.host}.
                HVAC communication will momentarily pause and resume in ~5 seconds.
              </DialogDescription>
            </DialogHeader>

            <DialogFooter className="mt-4 gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={isLoading}
                onClick={handleClose}
                className="text-xs border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700"
              >
                Cancel
              </Button>
              <Button
                size="sm"
                disabled={isLoading || actionDone}
                onClick={handleConfirmRestart}
                className="text-xs bg-amber-600 hover:bg-amber-500 text-white font-medium flex items-center gap-1.5"
              >
                {isLoading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : actionDone ? (
                  <Check className="h-3.5 w-3.5 text-emerald-300" />
                ) : null}
                <span>{actionDone ? "Rebooting..." : "Confirm Restart"}</span>
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* 2. Rollback Modal */}
      {activeModal.type === "rollback" && (
        <Dialog open={true} onOpenChange={handleClose}>
          <DialogContent className="max-w-md bg-slate-900 border-slate-800 text-slate-100">
            <DialogHeader>
              <div className="h-10 w-10 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center mb-2">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <DialogTitle className="text-base text-white">
                Rollback Active Boot Partition?
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-400 pt-1">
                The controller will immediately toggle its active partition from{" "}
                <span className="font-mono text-sky-300 font-semibold">{node.active_slot}</span> to the alternate slot{" "}
                <span className="font-mono text-sky-300 font-semibold">
                  {node.active_slot === "ota_0" ? "ota_1" : "ota_0"}
                </span>.
                Use this if a recent firmware or brand change resulted in communication errors.
              </DialogDescription>
            </DialogHeader>

            <DialogFooter className="mt-4 gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={isLoading}
                onClick={handleClose}
                className="text-xs border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700"
              >
                Cancel
              </Button>
              <Button
                size="sm"
                disabled={isLoading || actionDone}
                onClick={handleConfirmRollback}
                className="text-xs bg-rose-600 hover:bg-rose-500 text-white font-medium flex items-center gap-1.5"
              >
                {isLoading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : actionDone ? (
                  <Check className="h-3.5 w-3.5" />
                ) : null}
                <span>{actionDone ? "Partition Toggled" : "Execute Rollback"}</span>
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* 3. Changelog / Release Notes Modal */}
      {activeModal.type === "changelog" && (
        <Dialog open={true} onOpenChange={handleClose}>
          <DialogContent className="max-w-xl bg-slate-900 border-slate-800 text-slate-100 max-h-[80vh] flex flex-col">
            <DialogHeader>
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-sky-400" />
                <DialogTitle className="text-base text-white">
                  Firmware Changelog — {node.latest_version || node.installed_version}
                </DialogTitle>
              </div>
              <DialogDescription className="text-xs text-slate-400">
                Official release notes and differential update summary from GitHub Releases.
              </DialogDescription>
            </DialogHeader>

            <div className="flex-1 overflow-y-auto my-3 p-3.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed select-text">
              {isLoading ? (
                <div className="flex items-center justify-center p-8 gap-2 text-slate-400">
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
                className="text-xs border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700"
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
