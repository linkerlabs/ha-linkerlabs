import * as React from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { useNode } from "@/store/selectors";
import { OpenModal } from "@/components/layout";
import { OpenHvacMark } from "@/components/ui/OpenHvacMark";
import { StatusPill } from "./StatusPill";
import { BrandChip } from "./brand/BrandChip";
import { DeviceDetail } from "./DeviceDetail";
import { useDetailTabs, useRequestedDetailTab } from "../hooks/useDetailTabs";
import { healthLabel } from "../copy";

/** Details for the multi-column layout (single column expands inline instead). */
export const DeviceDetailDialog: React.FC = () => {
  const detailNodeId = useOpenHVACStore((s) => s.detailNodeId);
  const openDetail = useOpenHVACStore((s) => s.openDetail);
  const node = useNode(detailNodeId ?? "");
  const tabs = useDetailTabs();

  // The dialog stays mounted between openings: start every device on its first tab.
  const { reset } = tabs;
  React.useEffect(() => {
    reset();
  }, [detailNodeId, reset]);
  // Declared after the reset above so a requested tab wins over "start on the first tab".
  useRequestedDetailTab(detailNodeId, tabs.setTab);

  if (!detailNodeId || !node) return null;

  return (
    <OpenModal
      open
      onOpenChange={(open) => !open && openDetail(null)}
      size={tabs.layout.dialogSize}
      resizable={{ storageKey: "openhvac.detail-dialog.size" }}
      icon={<OpenHvacMark className="h-[18px]" />}
      iconClassName="text-ha-text"
      title={node.name}
      badge={<StatusPill health={node.health} label={healthLabel(node)} />}
      subtitle={
        <span className="inline-flex items-center gap-2">
          <BrandChip node={node} />
          {node.area}
        </span>
      }
    >
      {({ fixed }) => (
        <div className={fixed ? "py-2 flex-1 min-h-0 flex flex-col" : "py-2"}>
          <DeviceDetail node={node} tabs={tabs} fixed={fixed} />
        </div>
      )}
    </OpenModal>
  );
};
