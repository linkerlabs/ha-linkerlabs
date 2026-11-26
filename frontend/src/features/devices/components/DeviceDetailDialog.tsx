import * as React from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { useNode } from "@/store/selectors";
import { OpenModal, ResizeHandles, useResizableDialog } from "@/components/layout";
import { StatusPill } from "./StatusPill";
import { DeviceDetail } from "./DeviceDetail";
import { useDetailTabs } from "../hooks/useDetailTabs";
import { healthLabel } from "../copy";

/** Details for the multi-column layout (single column expands inline instead). */
export const DeviceDetailDialog: React.FC = () => {
  const detailNodeId = useOpenHVACStore((s) => s.detailNodeId);
  const openDetail = useOpenHVACStore((s) => s.openDetail);
  const node = useNode(detailNodeId ?? "");
  const tabs = useDetailTabs();
  const resize = useResizableDialog({ storageKey: "openhvac.detail-dialog.size" });

  // The dialog stays mounted between openings: start every device on its first tab.
  const { reset } = tabs;
  React.useEffect(() => {
    reset();
  }, [detailNodeId, reset]);

  if (!detailNodeId || !node) return null;

  return (
    <OpenModal
      open
      onOpenChange={(open) => !open && openDetail(null)}
      size={tabs.layout.dialogSize}
      contentRef={resize.ref}
      contentStyle={resize.style}
      overlay={<ResizeHandles handleProps={resize.handleProps} />}
      title={node.name}
      badge={<StatusPill health={node.health} label={healthLabel(node)} />}
      subtitle={node.area ?? undefined}
      bodyClassName={resize.fixed ? "flex flex-col" : undefined}
    >
      <div className={resize.fixed ? "py-2 flex-1 min-h-0 flex flex-col" : "py-2"}>
        <DeviceDetail node={node} tabs={tabs} fixed={resize.fixed} />
      </div>
    </OpenModal>
  );
};
