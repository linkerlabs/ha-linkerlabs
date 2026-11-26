import React, { useEffect, useState, useMemo } from "react";
import snarkdown from "snarkdown";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { ActionConfirmDialog } from "./ActionConfirmDialog";
import { ManualOtaModal } from "@/features/firmware/manual";
import { NodeSettingsModal } from "./NodeSettingsModal";
import { OpenModal } from "@/components/layout";
import { ChangeAcDialog } from "@/features/devices/components/ChangeAcDialog";
import { RecipeDialog } from "@/features/devices/components/RecipeDialog";
import { VersionHistoryDialog } from "@/features/devices/components/VersionHistoryDialog";
import { UpdateAllDialog } from "@/features/devices/components/UpdateAllDialog";
import { Button } from "@/components/ui/button";
import { RotateCcw, AlertTriangle, FileText, Loader2 } from "@/components/ui/icons";

export const ActionModals: React.FC = () => {
  const activeModal = useOpenHVACStore((s) => s.activeModal);
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);
  const restartNode = useOpenHVACStore((s) => s.restartNode);
  const rollbackNode = useOpenHVACStore((s) => s.rollbackNode);
  const getReleaseNotes = useOpenHVACStore((s) => s.getReleaseNotes);

  const [isLoadingNotes, setIsLoadingNotes] = useState(false);
  const [releaseNotes, setReleaseNotes] = useState<string | null>(null);

  const node = activeModal.node;
  const isOpen = activeModal.type !== null && node !== null;

  const effectiveVersion =
    activeModal.targetVersion || node?.update?.to_version || node?.installed_version || undefined;

  const renderedHtml = useMemo(() => {
    if (!releaseNotes) return "";
    return snarkdown(releaseNotes);
  }, [releaseNotes]);

  // Load changelog when changelog modal opens
  useEffect(() => {
    if (activeModal.type === "changelog" && node) {
      setIsLoadingNotes(true);
      const targetVersion =
        activeModal.targetVersion || node.update?.to_version || node.installed_version || "";
      const targetBrand = node.brand || "";
      if (targetVersion && targetBrand) {
        getReleaseNotes(targetVersion, targetBrand)
          .then((notes) => {
            setReleaseNotes(
              notes || "No release notes available for this version."
            );
          })
          .finally(() => setIsLoadingNotes(false));
      } else {
        setReleaseNotes("No release notes available for unassigned brand.");
        setIsLoadingNotes(false);
      }
    } else {
      setReleaseNotes(null);
    }
  }, [
    activeModal.type,
    activeModal.targetVersion,
    node,
    getReleaseNotes,
  ]);

  const handleClose = () => {
    setActiveModal(null);
  };

  if (activeModal.type === "update_all") {
    return <UpdateAllDialog onClose={handleClose} />;
  }

  if (!isOpen || !node) return null;

  if (activeModal.type === "change_ac") {
    return <ChangeAcDialog nodeId={node.node_id} onClose={handleClose} />;
  }

  if (activeModal.type === "recipe") {
    return <RecipeDialog nodeId={node.node_id} onClose={handleClose} />;
  }

  if (activeModal.type === "version_history") {
    return <VersionHistoryDialog nodeId={node.node_id} onClose={handleClose} />;
  }

  const isConfirmModal = activeModal.type === "restart" || activeModal.type === "rollback";
  const isRollback = activeModal.type === "rollback";

  return (
    <>
      {/* 1 & 2. Reusable Node Confirmation Dialog (Restart / Rollback) */}
      {isConfirmModal && (
        <ActionConfirmDialog
          open={true}
          onClose={handleClose}
          icon={isRollback ? <AlertTriangle className="h-5 w-5" /> : <RotateCcw className="h-5 w-5" />}
          iconContainerClass={
            isRollback
              ? "bg-fault/10 text-fault border border-fault/20"
              : "bg-warn/10 text-warn border border-warn/20"
          }
          title={isRollback ? "Go back to the previous version?" : `Restart ${node.name}?`}
          description={
            isRollback ? (
              <>
                The adapter will switch back to the firmware it ran before the last install. Use this
                if the last update or brand change stopped your AC from responding.
              </>
            ) : (
              <>
                The adapter restarts and reconnects in about 5 seconds. Your AC keeps running; control
                pauses briefly.
              </>
            )
          }
          confirmLabel={isRollback ? "Go back" : "Restart"}
          confirmingLabel={isRollback ? "Switching…" : "Restarting…"}
          confirmedLabel={isRollback ? "Switched" : "Restart sent"}
          confirmButtonClass={
            isRollback
              ? "bg-fault hover:bg-fault/90 text-primary-foreground"
              : "bg-warn hover:bg-warn/90 text-primary-foreground"
          }
          onConfirm={async () => {
            if (isRollback) {
              await rollbackNode(node.entry_id);
            } else {
              await restartNode(node.entry_id);
            }
          }}
        />
      )}

      {/* 3. Changelog / Release Notes Modal */}
      {activeModal.type === "changelog" && (
        <OpenModal
          open={true}
          onOpenChange={handleClose}
          size="lg"
          icon={<FileText className="h-5 w-5 text-info" />}
          title="What's new"
          badge={
            effectiveVersion ? (
              <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-info/15 text-info border border-info/30 font-medium">
                {effectiveVersion}
              </span>
            ) : undefined
          }
          subtitle="Release notes for this firmware version."
          footer={
            <Button
              variant="outline"
              size="sm"
              onClick={handleClose}
              className="text-xs border-ha-border bg-ha-card text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle"
            >
              Close
            </Button>
          }
        >
          <div className="prose-ha p-3 sm:p-4 rounded-lg bg-ha-bg border border-ha-border select-text shadow-inner">
            {isLoadingNotes ? (
              <div className="flex items-center justify-center p-8 gap-2 text-ha-muted">
                <Loader2 className="h-4 w-4 animate-spin text-info" />
                <span>Loading release notes...</span>
              </div>
            ) : releaseNotes ? (
              <div dangerouslySetInnerHTML={{ __html: renderedHtml }} />
            ) : (
              <span className="text-ha-muted italic">No release notes available for this version.</span>
            )}
          </div>
        </OpenModal>
      )}

      {/* 4. Manual OTA Modal */}
      <ManualOtaModal
        open={activeModal.type === "manual_ota"}
        onClose={handleClose}
        node={node}
      />

      {/* 5. Controller Settings Modal */}
      <NodeSettingsModal
        open={activeModal.type === "settings"}
        onClose={handleClose}
        node={node}
      />
    </>
  );
};
