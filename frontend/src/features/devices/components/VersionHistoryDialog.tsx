import * as React from "react";
import { cn, formatTelemetryTimestamp } from "@/core/utils";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { useNode } from "@/store/selectors";
import { OpenModal } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { History } from "@/components/ui/icons";
import { TRACK_LABEL } from "../copy";
import { useCatalogBrand } from "../hooks/useDeviceActions";
import type { ReleaseChannel } from "@/features/fleet";

const strip = (v: string | null | undefined) => (v ? v.replace(/^v/, "") : v);

/** Every published version for the device's current AC brand, with install (incl. downgrade). */
export const VersionHistoryDialog: React.FC<{ nodeId: string; onClose: () => void }> = ({ nodeId, onClose }) => {
  const node = useNode(nodeId);
  const hass = useOpenHVACStore((s) => s.hass);
  const flashNode = useOpenHVACStore((s) => s.flashNode);
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);
  const brand = useCatalogBrand(node?.brand);
  const [confirming, setConfirming] = React.useState<string | null>(null);

  if (!node) return null;
  const installed = strip(node.installed_version);
  const online = node.is_online !== false;
  const busy = node.ota_in_progress || Boolean(node.action_in_progress);

  return (
    <OpenModal
      open
      onOpenChange={(open) => !open && onClose()}
      size="md"
      icon={<History className="h-5 w-5" />}
      title="Version history"
      subtitle={brand ? `${brand.brand_name} firmware for ${node.name}` : node.name}
      footer={
        <Button variant="ghost" onClick={onClose}>
          Close
        </Button>
      }
    >
      {!brand || brand.history.length === 0 ? (
        <p className="py-6 text-center text-sm text-ha-muted">No versions published for this AC brand.</p>
      ) : (
        <ul className="divide-y divide-ha-divider">
          {brand.history.map((rel) => {
            const isInstalled = strip(rel.version) === installed;
            const published = formatTelemetryTimestamp(rel.published_at, hass, { withDatePrefix: true });
            return (
              <li key={rel.version} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium">
                    {rel.version}
                    <span className="text-ha-muted font-normal">
                      {" "}
                      · {TRACK_LABEL[rel.channel as ReleaseChannel] ?? rel.channel}
                    </span>
                  </p>
                  {published && <p className="text-xs text-ha-muted">{published}</p>}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-ha-primary"
                    onClick={() => setActiveModal("changelog", node, rel.version)}
                  >
                    Notes
                  </Button>
                  {isInstalled ? (
                    <span className="text-xs text-ha-muted px-2">Installed</span>
                  ) : confirming === rel.version ? (
                    <Button
                      size="sm"
                      disabled={!online || busy}
                      onClick={async () => {
                        await flashNode(node, brand.key, rel.version);
                        onClose();
                      }}
                    >
                      Confirm install
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={!online || busy}
                      className={cn(!online && "opacity-50")}
                      onClick={() => setConfirming(rel.version)}
                    >
                      Install
                    </Button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </OpenModal>
  );
};
