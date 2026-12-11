import React from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import type { FleetNode } from "@/features/fleet";
import type { ModalType } from "@/store/slices/types";
import {
  AddAdapterDialog,
  ChangeAcDialog,
  ChangelogDialog,
  RecipeDialog,
  UpdateAllDialog,
  VersionHistoryDialog,
} from "@/features/devices";
import { NodeSettingsModal, RemoveNodeDialog, RenameNodeDialog, RestartDialog, RollbackDialog } from "@/features/node-actions";
import { FactoryResetDialog, ResetSetupDialog, SetupDialog } from "@/features/setup";
import { CollectDialog } from "@/features/support";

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
 * `ModalType` (store/slices/types.ts) and one entry here. The console is not a modal: it is the
 * Terminal tab of the device detail view.
 */
const MODALS: Record<Exclude<ModalType, null>, ModalEntry> = {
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
  setup: {
    needsNode: true,
    render: ({ node, close }) => <SetupDialog nodeId={node.node_id} onClose={close} />,
  },
  reset_setup: { needsNode: true, render: ({ node, close }) => <ResetSetupDialog node={node} onClose={close} /> },
  factory_reset: { needsNode: true, render: ({ node, close }) => <FactoryResetDialog node={node} onClose={close} /> },
  rename_node: { needsNode: true, render: ({ node, close }) => <RenameNodeDialog node={node} onClose={close} /> },
  remove_node: { needsNode: true, render: ({ node, close }) => <RemoveNodeDialog node={node} onClose={close} /> },
  support: {
    needsNode: true,
    render: ({ node, close }) => <CollectDialog nodeId={node.node_id} onClose={close} />,
  },
  version_history: {
    needsNode: true,
    render: ({ node, close }) => <VersionHistoryDialog nodeId={node.node_id} onClose={close} />,
  },
  update_all: { needsNode: false, render: ({ close }) => <UpdateAllDialog onClose={close} /> },
  add_adapter: { needsNode: false, render: ({ close }) => <AddAdapterDialog onClose={close} /> },
};

export const ModalHost: React.FC = () => {
  const { type, node, targetVersion } = useOpenHVACStore((s) => s.activeModal);
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);

  if (!type) return null;
  const entry = MODALS[type];
  if (entry.needsNode && !node) return null;

  const close = () => setActiveModal(null);
  // Node dialogs are guarded above; UpdateAll never reads `node`.
  return <>{entry.render({ node: node as FleetNode, targetVersion, close })}</>;
};
