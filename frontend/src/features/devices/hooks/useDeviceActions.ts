import * as React from "react";
import type { CatalogBrand, FleetNode } from "@/features/fleet";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import {
  FileText,
  History,
  RotateCcw,
  Settings,
  SwapHorizontal,
} from "@/components/ui/icons";
import type { MenuItem } from "../components/OverflowMenu";

/** Catalog entry for a brand key (undefined when unpublished or the catalog isn't loaded yet). */
export function useCatalogBrand(brandKey: string | null | undefined): CatalogBrand | undefined {
  return useOpenHVACStore((s) =>
    brandKey ? s.catalog?.brands.find((b) => b.key === brandKey) : undefined
  );
}

/** Every secondary action for a device, in one place (card menu + detail view share it). */
export function useDeviceMenu(node: FleetNode): MenuItem[] {
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);
  const online = node.is_online !== false;
  const busy = node.ota_in_progress || Boolean(node.action_in_progress);

  return React.useMemo<MenuItem[]>(
    () => [
      {
        key: "change_ac",
        label: "Change AC brand",
        icon: SwapHorizontal,
        onSelect: () => setActiveModal("change_ac", node),
        disabled: !online || busy,
      },
      {
        key: "version_history",
        label: "Version history",
        icon: History,
        onSelect: () => setActiveModal("version_history", node),
        disabled: !node.brand,
      },
      {
        key: "changelog",
        label: "What's new",
        icon: FileText,
        onSelect: () =>
          setActiveModal("changelog", node, node.update?.to_version ?? node.installed_version ?? undefined),
        disabled: !node.brand,
      },
      {
        key: "restart",
        label: "Restart adapter",
        icon: RotateCcw,
        onSelect: () => setActiveModal("restart", node),
        disabled: !online || busy,
        separated: true,
      },
      {
        key: "settings",
        label: "Settings & notes",
        icon: Settings,
        onSelect: () => setActiveModal("settings", node),
      },
    ],
    [node, online, busy, setActiveModal]
  );
}
