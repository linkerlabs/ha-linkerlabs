import React from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { previousFirmwareLabel, revertWarning, type FleetNode } from "@/features/fleet";
import { ActionConfirmDialog } from "./ActionConfirmDialog";
import { RotateCcw, AlertTriangle } from "@/components/ui/icons";

interface NodeConfirmProps {
  node: FleetNode;
  onClose: () => void;
}

export const RestartDialog: React.FC<NodeConfirmProps> = ({ node, onClose }) => {
  const restartNode = useOpenHVACStore((s) => s.restartNode);
  return (
    <ActionConfirmDialog
      open
      onClose={onClose}
      icon={<RotateCcw className="h-5 w-5" />}
      iconContainerClass="bg-warn/10 text-warn border border-warn/20"
      title={`Restart ${node.name}?`}
      description="The adapter restarts and reconnects in about 5 seconds. Your AC keeps running; control pauses briefly."
      confirmLabel="Restart"
      confirmingLabel="Restarting…"
      confirmedLabel="Restart sent"
      confirmButtonClass="bg-warn hover:bg-warn/90 text-primary-foreground"
      onConfirm={async () => {
        await restartNode(node.entry_id);
      }}
    />
  );
};

export const RollbackDialog: React.FC<NodeConfirmProps> = ({ node, onClose }) => {
  const rollbackNode = useOpenHVACStore((s) => s.rollbackNode);
  const prev = node.previous_firmware;
  const warning = prev ? revertWarning(prev) : null;
  return (
    <ActionConfirmDialog
      open
      onClose={onClose}
      icon={<AlertTriangle className="h-5 w-5" />}
      iconContainerClass="bg-fault/10 text-fault border border-fault/20"
      title="Go back to the previous firmware?"
      description={
        <>
          The adapter will switch to {previousFirmwareLabel(prev) ?? "the firmware in its other slot"} and restart. Use
          this if the last update or brand change stopped your AC from responding.
          {warning && <span className="block mt-2 font-medium text-warn">{warning}</span>}
        </>
      }
      confirmLabel="Go back"
      confirmingLabel="Switching…"
      confirmedLabel="Switched"
      confirmButtonClass="bg-fault hover:bg-fault/90 text-primary-foreground"
      onConfirm={async () => {
        await rollbackNode(node.entry_id);
      }}
    />
  );
};
