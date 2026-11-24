import React, { useEffect, useState, useMemo } from "react";
import snarkdown from "snarkdown";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { ActionConfirmDialog } from "./ActionConfirmDialog";
import { ManualOtaModal } from "@/features/firmware/manual";
import { NodeSettingsModal } from "./NodeSettingsModal";
import { OpenModal } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { RotateCcw, AlertTriangle, FileText, Loader2 } from "lucide-react";

export const ActionModals: React.FC = () => {
  const activeModal = useOpenHVACStore((s) => s.activeModal);
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);
  const restartNode = useOpenHVACStore((s) => s.restartNode);
  const rollbackNode = useOpenHVACStore((s) => s.rollbackNode);
  const getReleaseNotes = useOpenHVACStore((s) => s.getReleaseNotes);
  const selectedBrands = useOpenHVACStore((s) => s.selectedBrands);
  const selectedVersions = useOpenHVACStore((s) => s.selectedVersions);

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
        node.installed_version ||
        "";
      const targetBrand = selectedBrands[node.node_id] || node.brand || "";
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
    selectedVersions,
    selectedBrands,
    getReleaseNotes,
  ]);

  const handleClose = () => {
    setActiveModal(null);
  };

  if (!isOpen || !node) return null;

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
              ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
              : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
          }
          title={isRollback ? "Rollback Active Boot Partition?" : `Restart Controller (${node.mac_suffix})?`}
          description={
            isRollback ? (
              <>
                The controller will immediately toggle its active partition from{" "}
                <span className="font-mono text-sky-400 font-semibold">{node.active_slot}</span> to the alternate slot{" "}
                <span className="font-mono text-sky-400 font-semibold">
                  {node.active_slot === "ota_0" ? "ota_1" : "ota_0"}
                </span>
                . Use this if a recent firmware or brand change resulted in communication errors.
              </>
            ) : (
              <>
                This triggers a software reboot of <strong>{node.name}</strong> on IP {node.host}. HVAC
                communication will momentarily pause and resume in ~5 seconds.
              </>
            )
          }
          confirmLabel={isRollback ? "Execute Rollback" : "Confirm Restart"}
          confirmingLabel={isRollback ? "Toggling Slot..." : "Rebooting..."}
          confirmedLabel={isRollback ? "Partition Toggled" : "Reboot Signal Sent"}
          confirmButtonClass={
            isRollback
              ? "bg-rose-600 hover:bg-rose-500 text-white"
              : "bg-amber-600 hover:bg-amber-500 text-white"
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
          icon={<FileText className="h-5 w-5 text-sky-400" />}
          title="Firmware Changelog"
          badge={
            effectiveVersion ? (
              <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 font-medium">
                {effectiveVersion}
              </span>
            ) : undefined
          }
          subtitle="Official release notes and differential update summary from GitHub Releases."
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
                <Loader2 className="h-4 w-4 animate-spin text-sky-400" />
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
