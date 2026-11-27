import React from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import type { FleetNode } from "@/features/fleet";
import type { ModalType } from "@/store/slices/types";
import {
  ChangeAcDialog,
  ChangelogDialog,
  RecipeDialog,
  UpdateAllDialog,
  VersionHistoryDialog,
} from "@/features/devices";
import { NodeSettingsModal, RestartDialog, RollbackDialog } from "@/features/node-actions";

interface ModalContext {
  node: FleetNode;
  targetVersion?: string;
  close: () => void;
}

interface ModalEntry {
  /** False only for fleet-wide dialogs; the rest render nothing until a node is selected. */
  needsNode: boolean;
  render: (ctx: ModalContext) => React.ReactNode;
}

/**
 * The one place that maps a `ModalType` to its dialog. To add a dialog: add its type to
 * `ModalType` (store/slices/types.ts) and one entry here. The live terminal is mounted separately
 * (`LiveTerminalModal`) and is not part of this registry.
 */
const MODALS: Record<Exclude<ModalType, null | "terminal">, ModalEntry> = {
  restart: { needsNode: true, render: ({ node, close }) => <RestartDialog node={node} onClose={close} /> },
  rollback: { needsNode: true, render: ({ node, close }) => <RollbackDialog node={node} onClose={close} /> },
  changelog: {
    needsNode: true,
    render: ({ node, targetVersion, close }) => (
      <ChangelogDialog node={node} targetVersion={targetVersion} onClose={close} />
    ),
  },
  settings: {
    needsNode: true,
    render: ({ node, close }) => <NodeSettingsModal open onClose={close} node={node} />,
  },
  change_ac: {
    needsNode: true,
    render: ({ node, close }) => <ChangeAcDialog nodeId={node.node_id} onClose={close} />,
  },
  recipe: {
    needsNode: true,
    render: ({ node, close }) => <RecipeDialog nodeId={node.node_id} onClose={close} />,
  },
  version_history: {
    needsNode: true,
    render: ({ node, close }) => <VersionHistoryDialog nodeId={node.node_id} onClose={close} />,
  },
  update_all: { needsNode: false, render: ({ close }) => <UpdateAllDialog onClose={close} /> },
};

export const ModalHost: React.FC = () => {
  const { type, node, targetVersion } = useOpenHVACStore((s) => s.activeModal);
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);

  if (!type || type === "terminal") return null;
  const entry = MODALS[type];
  if (entry.needsNode && !node) return null;

  const close = () => setActiveModal(null);
  // Node dialogs are guarded above; UpdateAll never reads `node`.
  return <>{entry.render({ node: node as FleetNode, targetVersion, close })}</>;
};
