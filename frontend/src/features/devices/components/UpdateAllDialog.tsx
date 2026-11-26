import * as React from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { selectUpdatableNodes } from "@/store/selectors";
import { OpenModal } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ArrowUpCircle } from "@/components/ui/icons";
import { TRACK_LABEL } from "../copy";
import type { ReleaseChannel } from "@/features/fleet";

/** Confirmation listing exactly which adapters will be updated, from → to. */
export const UpdateAllDialog: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const fleetNodes = useOpenHVACStore((s) => s.fleetNodes);
  const catalog = useOpenHVACStore((s) => s.catalog);
  const updateAll = useOpenHVACStore((s) => s.updateAll);
  const targets = React.useMemo(() => selectUpdatableNodes(fleetNodes), [fleetNodes]);

  return (
    <OpenModal
      open
      onOpenChange={(open) => !open && onClose()}
      size="md"
      icon={<ArrowUpCircle className="h-5 w-5" />}
      title={`Update ${targets.length} ${targets.length === 1 ? "adapter" : "adapters"}?`}
      subtitle="Each adapter installs the latest firmware for its own AC brand. Keep the indoor units powered."
      footer={
        <div className="flex justify-end gap-2 w-full">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            disabled={targets.length === 0}
            onClick={() => {
              updateAll();
              onClose();
            }}
          >
            Update
          </Button>
        </div>
      }
    >
      <ul className="divide-y divide-ha-divider">
        {targets.map((n) => {
          const brand = catalog?.brands.find((b) => b.key === n.brand);
          return (
            <li key={n.node_id} className="py-2.5 flex items-center justify-between gap-3 text-sm">
              <div className="min-w-0">
                <p className="font-medium truncate">{n.name}</p>
                <p className="text-ha-muted truncate">{brand?.brand_name ?? n.brand}</p>
              </div>
              <div className="text-right shrink-0">
                <p>
                  {n.update?.from_version ?? "—"} → {n.update?.to_version}
                </p>
                {n.update?.channel && (
                  <p className="text-xs text-ha-muted">
                    {TRACK_LABEL[n.update.channel as ReleaseChannel] ?? n.update.channel}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </OpenModal>
  );
};
