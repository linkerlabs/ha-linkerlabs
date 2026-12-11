import * as React from "react";
import type { CatalogBrand, FleetNode } from "@/features/fleet";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { TRIAL_HINT, nodeBusy } from "../busy";
import {
  FileText,
  History,
  Pencil,
  AlertTriangle,
  RotateCcw,
  Settings,
  SwapHorizontal,
  Trash2,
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
  const busy = nodeBusy(node);

  return React.useMemo<MenuItem[]>(
    () => [
      {
        key: "rename_node",
        label: "Rename",
        icon: Pencil,
        onSelect: () => setActiveModal("rename_node", node),
      },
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
        key: "reset_setup",
        label: "Run setup again",
        icon: RotateCcw,
        onSelect: () => setActiveModal("reset_setup", node),
        disabled: !online || busy || !node.setup.supported,
        separated: true,
      },
      {
        key: "factory_reset",
        label: "Factory reset",
        icon: AlertTriangle,
        onSelect: () => setActiveModal("factory_reset", node),
        disabled: !online || busy || !node.setup.supported || !node.setup.can_reset_full,
        hint: node.trial_active ? TRIAL_HINT : undefined,
        destructive: true,
      },
      {
        key: "settings",
        label: "Settings & notes",
        icon: Settings,
        onSelect: () => setActiveModal("settings", node),
      },
      {
        key: "remove_node",
        label: "Remove from LinkerLabs",
        icon: Trash2,
        onSelect: () => setActiveModal("remove_node", node),
        disabled: busy,
        separated: true,
        destructive: true,
      },
    ],
    [node, online, busy, setActiveModal]
  );
}
