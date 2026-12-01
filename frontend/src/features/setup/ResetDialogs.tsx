import React from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import type { FleetNode } from "@/features/fleet";
import { ActionConfirmDialog } from "@/features/node-actions";
import { AlertTriangle, RotateCcw } from "@/components/ui/icons";

interface ResetProps {
  node: FleetNode;
  onClose: () => void;
}

/** "Re-run setup": the saved recipe and the setup state go, Wi-Fi stays, the adapter stays online. */
export const ResetSetupDialog: React.FC<ResetProps> = ({ node, onClose }) => {
  const resetSetup = useOpenHVACStore((s) => s.resetSetup);
  return (
    <ActionConfirmDialog
      open
      onClose={onClose}
      icon={<RotateCcw className="h-5 w-5" />}
      iconContainerClass="bg-warn/10 text-warn border border-warn/20"
      title={`Run the setup of ${node.name} again?`}
      description="This erases the saved connection settings and the finished-setup mark. The adapter keeps its Wi-Fi and stays online, and the setup starts again."
      confirmLabel="Run setup again"
      confirmingLabel="Resetting…"
      confirmedLabel="Done"
      confirmButtonClass="bg-warn hover:bg-warn/90 text-primary-foreground"
      onConfirm={async () => {
        await resetSetup(node, "setup");
      }}
    />
  );
};

/** "Factory reset": also erases the Wi-Fi, so the adapter is offline until someone sets it up again next to it. */
export const FactoryResetDialog: React.FC<ResetProps> = ({ node, onClose }) => {
  const resetSetup = useOpenHVACStore((s) => s.resetSetup);
  return (
    <ActionConfirmDialog
      open
      onClose={onClose}
      icon={<AlertTriangle className="h-5 w-5" />}
      iconContainerClass="bg-fault/10 text-fault border border-fault/20"
      title={`Factory reset ${node.name}?`}
      description={
        <>
          This erases the saved connection settings, the finished-setup mark and the Wi-Fi password, then restarts the
          adapter.
          <span className="block mt-2 font-medium text-warn">
            The adapter goes offline until someone joins its own setup Wi-Fi network and enters the home Wi-Fi again.
            That needs you to be next to it.
          </span>
        </>
      }
      confirmLabel="Factory reset"
      confirmingLabel="Resetting…"
      confirmedLabel="Reset sent"
      confirmButtonClass="bg-fault hover:bg-fault/90 text-primary-foreground"
      onConfirm={async () => {
        await resetSetup(node, "full");
      }}
    />
  );
};
