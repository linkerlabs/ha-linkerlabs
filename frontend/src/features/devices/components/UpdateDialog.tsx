import * as React from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { useNode } from "@/store/selectors";
import { OpenModal } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ArrowUpCircle } from "@/components/ui/icons";
import { nodeBusy } from "../busy";
import { ReleaseNotes } from "./ReleaseNotes";

/** The one place an adapter's update is started: what it brings, then the button. */
export const UpdateDialog: React.FC<{ nodeId: string; onClose: () => void }> = ({ nodeId, onClose }) => {
  const node = useNode(nodeId);
  const updateNode = useOpenHVACStore((s) => s.updateNode);
  if (!node?.update?.to_version) return null;
  const { from_version, to_version, changes } = node.update;

  return (
    <OpenModal
      open
      onOpenChange={(open) => !open && onClose()}
      size="md"
      icon={<ArrowUpCircle className="h-5 w-5" />}
      title={`Update ${node.name}`}
      subtitle={`${from_version ?? "—"} → ${to_version}`}
      footer={
        <div className="flex justify-end gap-2 w-full">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="update"
            disabled={node.is_online === false || nodeBusy(node)}
            onClick={() => {
              updateNode(node);
              onClose();
            }}
          >
            Update
          </Button>
        </div>
      }
    >
      <div className="space-y-4 py-1">
        {changes.map((change) => (
          <section key={change.version} className="space-y-1">
            {changes.length > 1 && <h4 className="text-sm font-medium">{change.version}</h4>}
            <ReleaseNotes notes={change.notes} />
          </section>
        ))}
        <p className="text-sm text-ha-muted">
          Keep the indoor unit powered. If the new version does not start properly, the previous one comes back by itself.
        </p>
      </div>
    </OpenModal>
  );
};
