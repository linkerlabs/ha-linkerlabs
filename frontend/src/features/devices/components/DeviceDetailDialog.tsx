import * as React from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { useNode } from "@/store/selectors";
import { OpenModal } from "@/components/layout";
import { StatusPill } from "./StatusPill";
import { DeviceDetail } from "./DeviceDetail";

/** Details for the multi-column layout (single column expands inline instead). */
export const DeviceDetailDialog: React.FC = () => {
  const detailNodeId = useOpenHVACStore((s) => s.detailNodeId);
  const openDetail = useOpenHVACStore((s) => s.openDetail);
  const node = useNode(detailNodeId ?? "");

  if (!detailNodeId || !node) return null;

  return (
    <OpenModal
      open
      onOpenChange={(open) => !open && openDetail(null)}
      size="lg"
      title={node.name}
      badge={<StatusPill health={node.health} />}
      subtitle={node.area ?? undefined}
    >
      <div className="py-2">
        <DeviceDetail node={node} />
      </div>
    </OpenModal>
  );
};
